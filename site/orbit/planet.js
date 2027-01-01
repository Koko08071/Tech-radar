// Orthographic night hemisphere. Match the proportions of the still image in orbit.css.
const vert = `
attribute vec2 pos;
varying vec2 uv;
void main() {
  gl_Position = vec4(pos,0.,1.);
  uv = (pos * vec2(1.,-1.) + 1.) * .5;
}`;

const frag = `
precision highp float;
varying vec2 uv;
uniform sampler2D lights, clouds;
uniform float t, px;
uniform vec2 cursor;
const float radius = .93;

void main() {
  vec2 p = vec2(uv.x-.5, uv.y*.54-.14);
  vec2 normal = vec2(p.x, radius-p.y);
  float d = radius - length(normal);
  float edge = abs(d);
  float alpha = smoothstep(-px,px,d);
  float offset = .092 + .055*sin(.19*t) + cursor.x*.072;
  float dx = p.x-offset;
  float sun = exp(-abs(dx)*10.);
  float center = exp(-abs(p.x)*4.);
  float atmosphere = exp(-edge*42.);
  float beam = exp(-edge*360.);
  vec3 ember = vec3(1.,.16,.045);
  vec3 ice = vec3(.19,.33,.65);
  vec3 planet = vec3(0.);
  if (d > -px) {
    float z = sqrt(max(0.,radius*radius - dot(normal,normal)));
    float tilt = .74 + .05*cursor.y;
    float latitude = asin((normal.y*cos(tilt)-z*sin(tilt))/radius);
    float longitude = atan(normal.x,normal.y*sin(tilt)+z*cos(tilt));
    // Textures are clipped to [28 E,196 E] x [62 N,34 S].
    vec2 coords = (vec2(84.,62.) + degrees(vec2(longitude,-latitude))) / vec2(168.,96.);
    coords.x += .079*sin(t*.082) + cursor.x*.021;
    float bulbs = texture2D(lights,coords).r;
    vec2 weather = coords + vec2(.018*sin(.13*t),.012*cos(.1*t));
    float fog = texture2D(clouds,weather).r;
    float crest = texture2D(clouds,weather+vec2(.0002,.001)).r;
    float relief = max(0.,fog + (fog-crest)*1.35);
    float dusk = exp(-edge*13.);
    float spec = exp(-abs(dx)*8.-edge*15.);
    vec3 reflected = mix(vec3(.38,.55,.83),vec3(1.,.43,.29),center);
    planet = vec3(.014,.02,.034)+reflected*(.04+.21*dusk);
    planet += (.19 + dusk*.90) * reflected * relief + vec3(1.,.4,.15)*spec*(.4+relief);
    planet += vec3(1.,.62,.31)*pow(bulbs,.83)*1.8*(1.-.68*fog) * smoothstep(.002,.03,edge);
    planet += vec3(.08,.15,.30)*dusk;
  }
  // Premultiplied halo and inner scattering cross in front of the masthead.
  vec3 rim = mix(ice,ember,smoothstep(.04,.56,center));
  vec3 light = rim*(.43*atmosphere+beam*.93) + vec3(1.,.66,.47)*exp(-edge*1100.);
  light += ember*(sun*exp(-edge*21.) + .37*exp(-length(vec2(dx,d*1.25))*9.));
  light += vec3(1.,.67,.35)*(1.5*sun*beam+1.8*exp(-length(vec2(dx,edge*2.))*55.));
  light += vec3(1.,.85,.69)*exp(-abs(dx)*67.-edge*460.)*3.;
  float a = alpha + (1.-alpha)*clamp(max(light.r,light.b)*.68,0.,1.);
  gl_FragColor = vec4(min(vec3(1.),light+alpha*planet),a);
}`;

async function loadMap(name) {
  for (let attempt=0; attempt<2; attempt++) {
    const image = new Image();
    image.src = '/orbit/' + name + '.webp';
    try {
      await image.decode();
      return image;
    } catch (error) {
      if (attempt || !navigator.onLine) throw error;
      await new Promise(resolve => setTimeout(resolve, 600));
    }
  }
}

export async function makePlanet(canvas) {
  const gl = canvas.getContext('webgl', {alpha:true, antialias:false, depth:false, powerPreference:'low-power'});
  if (!gl || gl.getParameter(gl.MAX_TEXTURE_SIZE) < 4096) return;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vert],[gl.FRAGMENT_SHADER, frag]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  const pos = gl.getAttribLocation(program, 'pos');
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
  const uniform = name => gl.getUniformLocation(program,name);
  const names = ['lights','clouds'];
  const maps = await Promise.all(names.map(loadMap));
  maps.forEach((map,i) => {
    gl.activeTexture(gl.TEXTURE0+i);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,gl.LUMINANCE,gl.UNSIGNED_BYTE,map);
    gl.uniform1i(uniform(names[i]),i);
  });
  const time=uniform('t'), pointer=uniform('cursor'), pixel=uniform('px');
  let width=0;
  const resize = () => {width = Math.min(2400,Math.ceil(canvas.clientWidth*Math.min(devicePixelRatio,1.5)))};
  new ResizeObserver(resize).observe(canvas);
  resize();
  return (seconds,x,y) => {
    if (canvas.width !== width) {
      canvas.width = width;
      canvas.height = Math.round(width*.54);
      gl.viewport(0,0,width,canvas.height);
      gl.uniform1f(pixel,.62 / width);
    }
    gl.uniform1f(time,seconds);
    gl.uniform2f(pointer,x,y);
    gl.drawArrays(gl.TRIANGLES,0,3);
  };
}
