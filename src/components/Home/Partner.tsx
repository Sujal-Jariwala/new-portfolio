import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import PixelArt from "../common/PixelArt";
import SectionHead from "../common/SectionHead";
import { sprites } from "../../data/sprites";
import {
  findPartner,
  party,
  type Form,
  type Partner as PartnerData,
  type PartnerId,
} from "../../data/portfolio";
import { setPartner, type PartnerRequest } from "../../scripts/partner";
import { reveal } from "../common/reveal";

/*
 * The partner section. It starts as a shelf of Poké Balls, one per Pokémon.
 * Open one and a Pokédex unfolds with just that Pokémon on its screen and its
 * entry beside it. Tap the Pokémon to Mega Evolve it (with a choice of stones
 * when it has two Mega forms), and tap again to revert. "Return to the Poké
 * Ball" goes back to the shelf.
 *
 * Nothing is saved, so each visit starts at the shelf; the current Pokémon is
 * shared with the rest of the page through scripts/partner.ts.
 */

type Phase =
  | "ball" // closed, waiting
  | "opening" // the Poké Ball pops open
  | "arriving" // the partner materializes
  | "out" // idle, in its current form
  | "choosing" // picking one of two Mega Stones
  | "evolving"
  | "recalling" // going back into the Poké Ball
  | "closing"; // the Pokédex folds shut

const OPEN_MS = 820;
const ARRIVE_MS = 900;
const RECALL_MS = 480;
const CLOSE_MS = 820; // the Pokédex folding shut (global.css: .dex-closing)
const EVOLVE_MS = 1900;
const SWAP_MS = 1330; // the white flash hides the swap to the Mega form

const BALL: Pick<Form, "colour" | "flames"> = {
  colour: "#e43b44",
  flames: ["#f4f4f4", "#ff6f6f", "#e43b44", "#b13e53"],
};

const flames = Array.from({ length: 14 }, (_, i) => ({
  left: 8 + ((i * 29) % 84),
  delay: (i * 0.41) % 3,
  time: 2.2 + ((i * 0.7) % 1.8),
}));

const typeColour: Record<string, string> = {
  Fire: "#e0612a",
  Flying: "#6d8ed8",
  Dragon: "#5d4fd8",
  Psychic: "#d8486f",
  Fighting: "#b8402e",
  Ghost: "#6a4aa8",
  Poison: "#a040a0",
};

const formOf = (p: PartnerData, mega: string | null) =>
  p.megas.find((m) => m.key === mega)?.form ?? p.base;

export default function Partner() {
  const [phase, setPhase] = useState<Phase>("ball");
  const [id, setId] = useState<PartnerId | null>(null);
  const [mega, setMegaKey] = useState<string | null>(null);
  const [picked, setPicked] = useState<PartnerId | null>(null); // the Poké Ball being opened
  const timers = useRef<number[]>([]);
  const sprite = useRef<HTMLButtonElement>(null);

  // The latest state, for the async moves and the event listener below.
  const now = useRef({ phase, id, mega });
  now.current = { phase, id, mega };

  const wait = (ms: number) =>
    new Promise<void>((resolve) => {
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      timers.current.push(window.setTimeout(resolve, reduce ? 0 : ms));
    });

  // Flames burst out of the stage in the colours of whoever is on it (drawn by scripts/motion.ts).
  const burst = (ramp: Form["flames"], count = 90, power = 2.6) => {
    const r = sprite.current?.getBoundingClientRect();
    if (r)
      dispatchEvent(
        new CustomEvent("ember-burst", {
          detail: {
            x: r.left + r.width / 2,
            y: r.top + r.height / 2,
            count,
            power,
            ramp,
          },
        }),
      );
  };

  /* ---------- the moves ---------- */

  const release = async (pid: PartnerId) => {
    if (now.current.id) {
      setPhase("recalling");
      await wait(RECALL_MS);
    } else {
      setPicked(pid);
      setPhase("opening");
      await wait(OPEN_MS);
      burst(BALL.flames, 60, 2.2);
    }
    setId(pid);
    setMegaKey(null);
    setPhase("arriving");
    setPartner({ id: pid, mega: null });
    await wait(ARRIVE_MS);
    setPhase("out");
  };

  const evolve = async (key: string) => {
    const p = findPartner(now.current.id);
    if (!p) return;
    setPhase("evolving");
    await wait(SWAP_MS);
    setMegaKey(key);
    burst(formOf(p, key).flames);
    await wait(EVOLVE_MS - SWAP_MS);
    setPhase("out");
    setPartner({ id: p.id, mega: key });
  };

  const revert = () => {
    const p = findPartner(now.current.id);
    if (!p) return;
    setMegaKey(null);
    setPartner({ id: p.id, mega: null });
    burst(p.base.flames, 30, 1.6);
  };

  const recall = async () => {
    setPhase("recalling");
    await wait(RECALL_MS);
    setPhase("closing");
    await wait(CLOSE_MS);
    setId(null);
    setMegaKey(null);
    setPicked(null);
    setPhase("ball");
    setPartner({ id: null, mega: null });
  };

  /** Mega Evolve, asking which stone first if there are two. */
  const tryEvolve = (key?: string) => {
    const p = findPartner(now.current.id);
    if (!p) return;
    if (key) evolve(key);
    else if (p.megas.length > 1) setPhase("choosing");
    else evolve(p.megas[0].key);
  };

  useEffect(() => {
    // Requests from elsewhere (the Mega Stone in the bag, the Konami code)
    // play out here, with the animations.
    const onRequest = async (e: Event) => {
      e.preventDefault();
      if (!["ball", "out", "choosing"].includes(now.current.phase)) return;
      const req = (e as CustomEvent<PartnerRequest>).detail;
      const target = req.id ?? now.current.id ?? party[0].id;
      if (now.current.id !== target) {
        await release(target);
        await wait(250);
        now.current = { ...now.current, id: target, mega: null };
      }
      if (req.mega === now.current.mega) return;
      if (now.current.mega) revert();
      if (req.mega) tryEvolve(req.mega === "choose" ? undefined : req.mega);
    };
    addEventListener("partner-request", onRequest);
    return () => {
      removeEventListener("partner-request", onRequest);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  /* ---------- what's on stage ---------- */

  const current = findPartner(id);
  const form = current ? formOf(current, mega) : null;
  const megaForm = current?.megas.find((m) => m.key === mega);
  const theme = form ?? BALL;
  const busy =
    phase === "opening" ||
    phase === "arriving" ||
    phase === "evolving" ||
    phase === "recalling" ||
    phase === "closing";
  const shelf = phase === "ball" || phase === "opening";

  const onStage = () => {
    if (busy) return;
    if (phase === "choosing") setPhase("out");
    else if (mega) revert();
    else tryEvolve();
  };

  const hint =
    phase === "out" && !mega
      ? "▼ Tap to Mega Evolve ▼"
      : phase === "choosing"
        ? "▼ Choose a Mega form ▼"
        : null;

  const status = (() => {
    if (!current || !form) return null;
    const name = current.base.name;
    if (phase === "arriving") return <span>▶ Go, {name}!</span>;
    if (phase === "recalling") return <span>▶ {name}, return!</span>;
    if (phase === "closing") return <span>▶ See you, {name}!</span>;
    if (phase === "choosing")
      return <span>▶ {name} has two Mega forms. Which one?</span>;
    if (phase === "evolving")
      return (
        <span>
          ▶{" "}
          {current.via
            ? `${name} is using ${current.via}…`
            : `${name} is reacting to the Mega Stone…`}
        </span>
      );
    if (megaForm)
      return (
        <span>
          ▶ {name} Mega Evolved into{" "}
          <span style={{ color: form.colour }}>{form.name}</span>! Tap it again
          to revert.
        </span>
      );
    return <span className="text-dim">▶ Tap {name} to Mega Evolve it…</span>;
  })();

  return (
    <section id="partner" className="section-pad">
      <div className="container-px">
        <SectionHead
          num="01"
          title="Partner"
          lead={
            party.length > 1
              ? "Every trainer has a partner. Mine are waiting in these Poké Balls: open one to see it in the Pokédex, then hand it a Mega Stone."
              : "Every trainer has a partner. Mine is waiting in this Poké Ball: open it, then hand it a Mega Stone."
          }
        />

        {shelf ? (
          /* The shelf: one Poké Ball per Pokémon. */
          <div
            {...reveal("pop")}
            className="pixel-box relative overflow-hidden px-6 pt-10 pb-12 [--bc:var(--color-ink)]"
            style={{
              background:
                "radial-gradient(ellipse at 50% 70%, rgb(228 59 68 / 0.16) 0 30%, transparent 60%), repeating-linear-gradient(0deg, light-dark(#eef3fa, #141831) 0 8px, light-dark(#f4f7fc, #171c3a) 8px 16px)",
            }}
          >
            <p className="text-center font-display text-[10px] text-gold uppercase">
              <span
                className={phase === "ball" ? "animate-blink" : "opacity-0"}
              >
                ▼ Choose your partner ▼
              </span>
            </p>
            <div
              className="mt-10 flex flex-wrap items-end justify-center gap-x-[clamp(14px,4vw,64px)] gap-y-8"
              role="group"
              aria-label="Poké Balls"
            >
              {party.map((p, i) => {
                const isPicked = picked === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={phase === "opening"}
                    onClick={() => release(p.id)}
                    aria-label={`Open the ${p.ball.name}`}
                    className={`group flex flex-col items-center gap-3 border-0 bg-transparent p-0 transition-[opacity,translate] duration-500 ${phase === "opening" && !isPicked ? "translate-y-6 opacity-0" : ""}`}
                  >
                    <span
                      className={`block ${isPicked ? "ball-opening" : "ball-idle"}`}
                      style={{
                        animationDelay: isPicked ? "0s" : `${i * 0.8}s`,
                      }}
                    >
                      <PixelArt
                        sprite={sprites[p.ball.sprite]}
                        scale={4}
                        className="h-auto w-[clamp(72px,30vw,150px)] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-2.5 group-hover:scale-105 group-focus-visible:-translate-y-2.5"
                      />
                    </span>
                    <span
                      className="h-2.5 w-[70%] bg-black/35 [clip-path:ellipse(50%_50%)] transition-[width] duration-300 group-hover:w-[55%]"
                      aria-hidden="true"
                    />
                    <span className="font-display text-[10px] text-muted uppercase group-hover:text-ink">
                      {p.ball.name}
                    </span>
                    <span className="-mt-1.5 font-display text-[8px] text-gold uppercase">
                      <span className="font-body text-sm">★</span> {p.tag}
                    </span>
                  </button>
                );
              })}
            </div>
            {phase === "opening" && (
              <div
                className="ball-flash pointer-events-none absolute inset-0 z-[3] bg-[#f4f4f4] opacity-0"
                aria-hidden="true"
              />
            )}
          </div>
        ) : (
          /* The Pokédex: just the Pokémon you opened. */
          <div
            key="dex"
            className={`dex dex-open ${phase === "closing" ? "dex-closing" : ""}`}
          >
            {/* left half: lens, lights, the screen with the Pokémon */}
            <div className="dex-half">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-3">
                  <span
                    className={`dex-lens ${busy ? "dex-lens-on" : ""}`}
                    aria-hidden="true"
                  />
                  <span className="dex-led bg-[#e43b44]" aria-hidden="true" />
                  <span className="dex-led bg-[#ffcd75]" aria-hidden="true" />
                  <span className="dex-led bg-[#38b764]" aria-hidden="true" />
                </span>
                <span className="font-display text-[9px] text-[#ffe0e0] uppercase">
                  Pokédex
                </span>
              </div>

              <div className="dex-bezel mt-5">
                <div
                  className="dex-screen relative grid min-h-[380px] place-items-center overflow-hidden px-4 pt-10 pb-14 max-sm:min-h-[330px]"
                  style={{
                    background: `radial-gradient(circle at 50% 52%, color-mix(in srgb, ${theme.flames[2]} 30%, transparent) 0 20%, color-mix(in srgb, ${theme.flames[3]} 16%, transparent) 20% 38%, transparent 38%), repeating-linear-gradient(0deg, #141831 0 6px, #171c3a 6px 12px)`,
                  }}
                >
                  {/* rising flames */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    aria-hidden="true"
                  >
                    {flames.map((f, i) => (
                      <span
                        key={i}
                        className="absolute bottom-12 size-2 animate-rise opacity-0"
                        style={{
                          left: `${f.left}%`,
                          animationDelay: `${f.delay}s`,
                          animationDuration: `${phase === "evolving" ? 0.9 : f.time}s`,
                          background: theme.flames[1],
                          boxShadow: `0 8px 0 0 ${theme.flames[2]}, 0 16px 0 0 ${theme.flames[3]}`,
                        }}
                      />
                    ))}
                  </div>

                  {/* rings that pulse out while evolving */}
                  {phase === "evolving" && (
                    <div
                      className="pointer-events-none absolute inset-0 grid place-content-center"
                      aria-hidden="true"
                    >
                      {[0, 0.3, 0.6].map((d) => (
                        <span
                          key={d}
                          className="col-start-1 row-start-1 size-10 animate-ring opacity-0"
                          style={{
                            animationDelay: `${d}s`,
                            boxShadow: `0 0 0 4px ${theme.colour}`,
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {/* the column of light it travels in */}
                  {(phase === "arriving" || phase === "recalling") && (
                    <div
                      key={phase}
                      className="pointer-events-none absolute inset-x-0 bottom-12 flex h-[80%] justify-center"
                      aria-hidden="true"
                    >
                      <div
                        className="partner-beam h-full w-[120px] shrink-0"
                        style={{
                          background: `linear-gradient(to top, color-mix(in srgb, ${theme.flames[1]} 75%, transparent), color-mix(in srgb, ${theme.flames[0]} 30%, transparent) 65%, transparent)`,
                        }}
                      />
                    </div>
                  )}

                  {/* platform */}
                  <div
                    className="absolute inset-x-0 bottom-10 flex justify-center"
                    aria-hidden="true"
                  >
                    <div className="h-6 w-[220px] shrink-0 bg-[color:light-dark(#c9d6ee,#232a4d)] shadow-[0_-6px_0_0_light-dark(#dfe8f6,#2b3466),14px_0_0_0_light-dark(#c9d6ee,#232a4d),-14px_0_0_0_light-dark(#c9d6ee,#232a4d)]" />
                  </div>

                  {hint && (
                    <p
                      key={hint}
                      className="absolute inset-x-0 top-4 z-[3] animate-blink text-center font-display text-[9px] whitespace-nowrap text-gold uppercase"
                    >
                      {hint}
                    </p>
                  )}

                  <button
                    ref={sprite}
                    type="button"
                    onClick={onStage}
                    disabled={busy}
                    aria-label={
                      phase === "choosing"
                        ? "Cancel"
                        : mega
                          ? `Revert to ${current?.base.name}`
                          : `Mega Evolve ${current?.base.name}`
                    }
                    className={`relative z-[2] border-0 bg-transparent p-0 ${phase === "evolving" ? "animate-shake" : phase === "out" || phase === "choosing" ? "animate-hover hover:-translate-y-1" : ""}`}
                  >
                    {form && (
                      <span
                        key={`sprite-${id}`}
                        className={`block ${phase === "evolving" ? "animate-silhouette" : phase === "arriving" ? "materialize" : phase === "recalling" ? "recalling" : ""}`}
                      >
                        <PixelArt
                          sprite={sprites[form.sprite]}
                          scale={
                            sprites[form.sprite].rows[0].length > 32 ? 4.5 : 9
                          }
                          label={`${form.name}, pixel art`}
                          className={`pixel-aura h-auto w-[min(300px,58vw)] ${megaForm ? "animate-aura" : ""}`}
                          style={
                            {
                              "--aura": megaForm ? form.flames[2] : form.colour,
                              "--aura-2": form.flames[1],
                            } as CSSProperties
                          }
                        />
                      </span>
                    )}
                  </button>

                  {/* two Mega Stones: pick one */}
                  {phase === "choosing" && current && (
                    <div
                      className="absolute inset-x-3 bottom-16 z-[4] flex flex-wrap justify-center gap-3"
                      role="group"
                      aria-label="Choose a Mega form"
                    >
                      {current.megas.map((m, i) => (
                        <button
                          key={m.key}
                          type="button"
                          onClick={() => evolve(m.key)}
                          className="btn animate-pop-in gap-2.5 bg-panel px-3.5 py-3 text-[9px]"
                          style={{ animationDelay: `${i * 0.08}s` }}
                        >
                          <span
                            className="size-2.5 rotate-45"
                            style={{
                              background: m.form.colour,
                              boxShadow: "0 0 0 2px #10111d",
                            }}
                            aria-hidden="true"
                          />
                          {m.form.name}
                        </button>
                      ))}
                    </div>
                  )}

                  {phase === "evolving" && (
                    <div
                      className="pointer-events-none absolute inset-0 z-[3] animate-flash bg-[#f4f4f4] opacity-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </div>

              {/* buttons under the screen */}
              <div
                className="mt-5 flex items-center justify-between gap-4"
                aria-hidden="true"
              >
                <span className="flex items-center gap-4">
                  <span className="dex-round" />
                  <span className="dex-pill bg-[#e43b44]" />
                  <span className="dex-pill bg-[#41a6f6]" />
                </span>
                <span className="dex-dpad" />
              </div>
            </div>

            {/* right half: the entry. It swings open on its hinge. */}
            <div className="dex-half dex-unfold flex flex-col gap-5">
              <div className="dex-info flex flex-col items-start gap-4 px-5 py-5">
                <p className="font-display text-[9px] text-lime uppercase">
                  {current ? `No. ${current.dex}` : "No. ???"}
                  {current?.legendary && (
                    <span className="text-gold">
                      {" "}
                      · <span className="font-body text-sm">★</span> Legendary
                    </span>
                  )}
                  {megaForm?.form.sprite === "megaX" && (
                    <span className="text-gold">
                      {" "}
                      · <span className="font-body text-sm">★</span> My
                      favourite
                    </span>
                  )}
                </p>
                <h3
                  key={`name-${form?.name ?? "ball"}`}
                  className="animate-swap text-[clamp(16px,2.2vw,22px)] leading-normal uppercase"
                  style={{
                    color: theme.colour,
                    textShadow: `3px 3px 0 ${theme.flames[3]}, 6px 6px 0 var(--color-shadow)`,
                  }}
                >
                  {form?.name ?? "??????"}
                </h3>
                <p className="flex min-h-[30px] gap-2.5">
                  {(form?.types ?? ["???"]).map((t) => (
                    <span
                      key={t}
                      className="chip"
                      style={
                        {
                          "--chip-bg": typeColour[t] ?? "#333c57",
                          "--chip-fg": "#f4f4f4",
                        } as CSSProperties
                      }
                    >
                      {t}
                    </span>
                  ))}
                </p>
                <dl className="grid w-full gap-1.5 border-y-4 border-dashed border-panel-2 py-3">
                  {(
                    [
                      ["Ability", form?.ability ?? "???", "text-ink"],
                      [
                        "Mega forms",
                        current
                          ? current.megas.map((m) => (
                              <span key={m.key} className="block">
                                {m.form.name}
                              </span>
                            ))
                          : "???",
                        "text-flame",
                      ],
                      [
                        "Form",
                        megaForm
                          ? current!.megas.length > 1
                            ? `Mega ${megaForm.label} ✦`
                            : "Mega ✦"
                          : current
                            ? "Base"
                            : "???",
                        megaForm ? "text-gold" : "text-muted",
                      ],
                    ] as [string, ReactNode, string][]
                  ).map(([k, v, c]) => (
                    <div key={k} className="flex justify-between gap-4">
                      <dt className="self-center font-display text-[10px] whitespace-nowrap text-muted uppercase">
                        {k}
                      </dt>
                      <dd className={`text-right ${c}`}>{v}</dd>
                    </div>
                  ))}
                </dl>
                <p
                  key={`entry-${form?.name ?? "ball"}`}
                  className="animate-swap text-[22px]"
                >
                  {form?.entry}
                </p>
              </div>

              {/* the blue keys */}
              <div className="grid grid-cols-5 gap-1.5" aria-hidden="true">
                {Array.from({ length: 10 }, (_, i) => (
                  <span
                    key={i}
                    className={`dex-key ${phase === "evolving" && i % 3 === 0 ? "bg-[#73eff7]" : ""}`}
                  />
                ))}
              </div>

              <div
                className="dex-status min-h-[3.4em] px-3.5 py-3 text-[20px]"
                aria-live="polite"
              >
                {status}
              </div>

              <div className="mt-auto flex items-center justify-between gap-3 max-sm:justify-center">
                <span className="flex gap-3 max-sm:hidden" aria-hidden="true">
                  <span className="dex-led bg-[#f4f4f4]" />
                  <span className="dex-led bg-[#f4f4f4]" />
                </span>
                <button
                  type="button"
                  onClick={recall}
                  disabled={busy}
                  className="btn px-3.5 py-2.5 text-[9px] whitespace-nowrap"
                >
                  ◀ Return to the Poké Ball
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
