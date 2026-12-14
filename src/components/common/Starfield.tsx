/**
 * Twinkling pixel starfield with parallax and the odd shooting star, behind the
 * whole page. All of it is CSS (styles/starfield.css), so this renders to plain
 * HTML and ships no JavaScript.
 */
export default function Starfield() {
  return (
    <div className="starfield" aria-hidden="true">
      {[1, 2, 3].map((depth) => (
        <div key={depth} className={`star-depth star-depth-${depth}`}>
          <i className={`stars stars-${depth}a`} />
          <i className={`stars stars-${depth}b`} />
          {depth === 3 && <i className="stars stars-big" />}
        </div>
      ))}
      <i className="shooting-star" />
      <i className="shooting-star shooting-star-2" />
    </div>
  );
}
