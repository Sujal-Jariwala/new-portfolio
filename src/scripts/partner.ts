/**
 * Your partner, shared by the whole site: which one is out of its Poké Ball
 * (null while it's still inside) and which Mega form it's in (null for base).
 *
 * It lives on <html data-partner data-mega>, so static parts of the page (the
 * trainer card, the contact corner, the follower) show the right partner with
 * plain CSS: see lib/partner-css.ts. Nothing is saved: every visit starts
 * with the Poké Ball closed.
 */
import { findPartner, type PartnerId } from '../data/portfolio';

export interface PartnerState {
  id: PartnerId | null;
  mega: string | null;
}

/** 'choose' lets the partner section ask which stone, for two Mega forms. */
export interface PartnerRequest {
  id?: PartnerId;
  mega: string | 'choose' | null;
}

export function readPartner(): PartnerState {
  const root = document.documentElement;
  const partner = findPartner(root.getAttribute('data-partner'));
  if (!partner) return { id: null, mega: null };
  const mega = root.getAttribute('data-mega');
  return { id: partner.id, mega: partner.megas.some((m) => m.key === mega) ? mega : null };
}

/** Switches everywhere on the page at once, and tells the islands. */
export function setPartner(state: PartnerState) {
  const root = document.documentElement;
  if (state.id) root.setAttribute('data-partner', state.id);
  else root.removeAttribute('data-partner');
  if (state.id && state.mega) root.setAttribute('data-mega', state.mega);
  else root.removeAttribute('data-mega');
  dispatchEvent(new CustomEvent<PartnerState>('partner-change', { detail: state }));
}

/**
 * Asks for a partner or form change (the Mega Stone, the Konami code). The
 * partner section plays it out with its animations if it's on the page;
 * anywhere else it just happens.
 */
export function requestPartner(request: PartnerRequest) {
  const handled = !dispatchEvent(new CustomEvent<PartnerRequest>('partner-request', { detail: request, cancelable: true }));
  if (handled) return;
  const current = readPartner();
  const partner = findPartner(request.id ?? current.id) ?? findPartner('charizard')!;
  const mega = request.mega === 'choose' ? partner.megas[0].key : request.mega;
  setPartner({ id: partner.id, mega });
}
