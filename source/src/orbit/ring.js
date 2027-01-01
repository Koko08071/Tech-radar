export function makeOrbitRing(counts) {
  const serial = makeOrbitRing.serial = (makeOrbitRing.serial || 0) + 1;
  const total = counts.reduce((sum, n) => sum + n, 0);
  const paint = [
    ['#ff503b', '#ff9277', '#ef3929', '#ad241c', '#f45437', '#761817'],
    ['#f7f3eb', '#ffffff', '#dbd7d4', '#a49f9b', '#e2deda', '#736f71'],
    ['#799afc', '#aecbff', '#5577ed', '#304dab', '#6588ea', '#20316d']
  ];
  const point = (r, a) => [r * Math.cos(a), .65 * r * Math.sin(a)];
  const xy = ([x, y], z = 0) => x.toFixed(2) + ' ' + (y + z).toFixed(2);
  const grad = (id, vector, stops) => `<linearGradient id="${id}" ${vector}>` +
    stops.map(([p, color]) => `<stop offset="${p}%" stop-color="${color}"/>`).join('') + '</linearGradient>';
  let cursor = -Math.PI / 2;
  const slices = counts.map((n, i) => {
    if (!n) return { order: -2, svg: `<g data-slice="${i}"/>` };
    const span = Math.PI * 2 * n / total;
    const gap = n === total ? 0 : Math.min(.034, span * .16);
    const a = cursor + gap, b = cursor + span - gap;
    cursor += span;
    const radius = gap ? Math.min(8, 28 * (b - a)) : 0;
    const o = radius / 100, h = radius / 66;
    const depth = 23;
    let p = point(100, a + o), face = 'M' + xy(p), walls = '';
    // Only extrude viewer-facing edges. Split circular arcs at the two silhouettes.
    const edge = (q, command = () => 'L') => {
      face += command(0) + xy(q);
      if (q[0] < p[0] - .001) {
        walls += `<path d="M${xy(p)}${command(0)}${xy(q)}L${xy(q,depth)}${command(depth)}${xy(p,depth)}Z"/>`;
      }
      p = q;
    };
    const arc = (r,u,v) => {
      const cmd = z => `A${r} ${r * .65} 0 0 ${+((v > u) !== !!z)} `;
      for (const t of v > u ? [0, Math.PI] : [Math.PI, 0]) {
        if ((u - t) * (v - t) < 0) edge(point(r,t),cmd);
      }
      edge(point(r,v),cmd);
    };
    const bend = (r,t) => z => 'Q' + xy(point(r,t),z) + ' ';
    arc(100, a + o, b - o);
    if (gap) {
      edge(point(100 - radius,b), bend(100,b));
      edge(point(66 + radius,b));
      edge(point(66,b - h), bend(66,b));
    } else { p = point(66,b); face += 'ZM' + xy(p); }
    arc(66, b - h, a + h);
    if (gap) {
      edge(point(66 + radius,a), bend(66,a));
      edge(point(100 - radius,a));
      edge(point(100,a + o), bend(100,a));
    }
    const id = 'orbit-' + serial + '-' + i;
    const [top, light, shade, side, shine, dark] = paint[i];
    return { order: Math.sin((a+b)/2), svg: `<g data-slice="${i}">
      <defs>${grad(id+'-lid','x1="15%" x2="60%" y2="100%"',[[0,light],[42,top],[100,shade]])}
      ${grad(id+'-edge','gradientUnits="userSpaceOnUse" x1="-100" x2="100"',[[0,dark],[13,side],[32,shine],[59,side],[91,dark],[100,side]])}</defs>
      <g fill="url(#${id}-edge)" stroke="url(#${id}-edge)" stroke-width=".65">${walls}</g>
      <path d="${face}Z" fill="url(#${id}-lid)" stroke="#fff" stroke-opacity=".33" stroke-width=".9"/>
    </g>` };
  });
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-106 -71 212 165" aria-hidden="true">' +
    slices.sort((a,b) => a.order - b.order).map(s => s.svg).join('') + '</svg>';
}
