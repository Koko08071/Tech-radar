// The circumference follows the edition counts. Scale the dash units to one full turn.
export function makeOrbitRing(counts) {
  const total = counts.reduce((sum,n)=>sum+n,0);
  let offset = 0;
  const arcs = counts.map((n,i)=>{
    const span = total ? n/total*100 : 0;
    const gap = n===total ? 0 : Math.min(1.65, span*.16);
    const color = ['product','tool','analysis'][i];
    const arc = n ? `<circle data-slice="${i}" r="43" cx="50" cy="50" pathLength="100"
        stroke="var(--${color})" stroke-dasharray="${span-gap} 100" stroke-dashoffset="${-offset-gap/2}"/>` : `<g data-slice="${i}"/>`;
    offset += span;
    return arc;
  });
  return `<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke-width="7">
    <g transform="rotate(-90 50 50)">${arcs.join('')}</g></svg>`;
}
