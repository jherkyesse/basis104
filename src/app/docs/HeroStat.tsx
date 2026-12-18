interface Side {
  name: string;
  value: string;
}

/**
 * The headline of a measurement: the multiple, what it means, and the two
 * numbers it comes from, so the claim is never a bare "406×".
 */
function HeroStat({
  value,
  unit,
  label,
  from,
  to,
}: {
  /** The multiple, e.g. "406×". */
  value: string;
  /** The word that says which way, right after the number: "faster". */
  unit: string;
  /** What the multiple measures, in a sentence. */
  label: string;
  /** The usual way: the larger number. */
  from: Side;
  /** basis104: the smaller number. */
  to: Side;
}) {
  return (
    <div className="docsHero">
      <div className="docsHeroFigure">
        <span className="docsHeroValue">
          {value}
          <span className="docsHeroUnit">{unit}</span>
        </span>
        <span className="docsHeroLabel">{label}</span>
      </div>
      <dl className="docsHeroCompare">
        <div className="docsHeroSide">
          <dt>{from.name}</dt>
          <dd>{from.value}</dd>
        </div>
        <span className="docsHeroArrow" aria-hidden="true">
          →
        </span>
        <div className="docsHeroSide" data-ours="">
          <dt>{to.name}</dt>
          <dd>{to.value}</dd>
        </div>
      </dl>
    </div>
  );
}

export default HeroStat;
