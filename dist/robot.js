(() => {
  const sequence = document.querySelector('.arrival-sequence');
  const stage = sequence.querySelector('.arrival-stage');
  const intro = sequence.querySelector('.chain-hero');
  const scene = sequence.querySelector('.robot-scene');
  const display = scene.querySelector('.robot-display');
  const canvas = display.querySelector('canvas');
  const header = document.querySelector('.topbar');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const smooth = value => {
    const t = Math.min(1, Math.max(0, value));
    return t * t * (3 - 2 * t);
  };

  const vertexShader = `
    attribute vec3 position, normal, color;
    attribute float glow;
    uniform vec4 pose;
    uniform vec2 projection;
    varying vec3 N, V, paint;
    varying float emission;
    vec3 rotate(vec3 p) {
      float cy=cos(pose.x), sy=sin(pose.x), cx=cos(pose.y), sx=sin(pose.y);
      vec3 yaw=vec3(cy*p.x+sy*p.z,p.y,cy*p.z-sy*p.x);
      return vec3(yaw.x,cx*yaw.y-sx*yaw.z,sx*yaw.y+cx*yaw.z);
    }
    void main(){
      vec3 view=rotate(position)+vec3(0.,pose.z,-pose.w);
      float depth=-view.z;
      gl_Position=vec4(view.xy*projection,depth*1.004-.2004,depth);
      N=rotate(normal);V=-view;paint=color;emission=glow;
    }`;
  const fragmentShader = `
    precision mediump float;
    varying vec3 N,V,paint;
    varying float emission;
    void main(){
      vec3 n=normalize(N),view=normalize(V),r=reflect(-view,n);
      float key=max(0.,dot(n,normalize(vec3(-.6,.85,1.))));
      float edge=pow(1.-clamp(dot(view,n),0.,1.),3.);
      float silver=pow(max(0.,dot(r,normalize(vec3(.05,.85,.68)))),10.);
      float softbox=pow(max(0.,dot(r,normalize(vec3(-.58,.55,.7)))),36.);
      float blue=pow(max(0.,dot(r,normalize(vec3(-.91,.1,.38)))),7.);
      float violet=pow(max(0.,dot(r,normalize(vec3(.86,.4,.2)))),6.);
      vec3 lit=paint*(.24+.85*key)+vec3(.73,.81,.92)*silver*.47+softbox*.8;
      lit+=blue*vec3(.06,.53,.82)+violet*vec3(.6,.3,.85)+edge*vec3(.12,.16,.26);
      lit=mix(lit,paint*(1.+emission*.2),clamp(emission,0.,1.));
      gl_FragColor=vec4(lit,1.);
    }`;

  function makeRenderer() {
    const mesh = window.portfolioRobotModel;
    if (!mesh) return null;
    const gl = canvas.getContext('webgl', {alpha:true, antialias:true, powerPreference:'low-power'});
    if (!gl) return null;
    function compile(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      return shader;
    }
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexShader));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragmentShader));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    for (const [name, values, size] of [
      ['position', mesh.positions, 3], ['normal', mesh.normals, 3],
      ['color', mesh.colors, 3], ['glow', mesh.glow, 1],
    ]) {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(values), gl.STATIC_DRAW);
      const attribute = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(attribute);
      gl.vertexAttribPointer(attribute, size, gl.FLOAT, false, 0, 0);
    }
    const projection = gl.getUniformLocation(program, 'projection');
    const pose = gl.getUniformLocation(program, 'pose');
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0,0,0,0);
    return (p,w,h) => {
      const ratio = Math.min(1.7, devicePixelRatio || 1, 1850/Math.max(w,h));
      const width = Math.max(1,Math.round(w*ratio)), height=Math.max(1,Math.round(h*ratio));
      if(canvas.width!==width || canvas.height!==height){canvas.width=width;canvas.height=height;}
      gl.viewport(0,0,width,height);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      const travel=smooth((p-.1)/.84), framing=Math.max(1,h/w*.84);
      gl.uniform2f(projection,2.65*h/w,2.65);
      gl.uniform4f(pose,-1.02+.95*travel,-.19+.22*travel,-1.72*(1-travel)+.03, (9.5-5.4*travel)*framing);
      gl.drawArrays(gl.TRIANGLES,0,mesh.positions.length/3);
      display.dataset.rendered='';
    };
  }

  let renderer=null, attempted=false, frame=0;
  function layout() {
    sequence.toggleAttribute('data-live',!reduced.matches);
    stage.style.setProperty('--arr-height', intro.offsetHeight+'px');
    stage.style.setProperty('--arr-header', header.offsetHeight+'px');
    sequence.style.setProperty('--arr-height', intro.offsetHeight+'px');
    sequence.style.setProperty('--arr-header', header.offsetHeight+'px');
    schedule();
  }
  function draw() {
    frame=0;
    const rect=sequence.getBoundingClientRect();
    const pinTop=Math.min(header.offsetHeight,innerHeight-stage.offsetHeight);
    const p=reduced.matches?1:(pinTop-rect.top)/Math.max(1,sequence.offsetHeight-stage.offsetHeight);
    const alpha=reduced.matches?1:smooth((p-.07)/.33);
    stage.style.setProperty('--intro-opacity',String(reduced.matches?1:1-smooth((p-.03)/.3)));
    stage.style.setProperty('--head-opacity',String(alpha));
    scene.toggleAttribute('data-shown',alpha>.5);
    intro.inert=!reduced.matches && p>.36;
    scene.inert=!reduced.matches && alpha<.5;
    if(alpha<.001 || rect.bottom<0 || rect.top>innerHeight) return;
    if(!attempted) {
      attempted=true;
      try {renderer=makeRenderer();} catch(error){console.warn('Robot preview is using the still image.',error);}
    }
    if(renderer) renderer(p,display.clientWidth,display.clientHeight);
    else {
      const level=smooth((p-.12)/.72);
      display.style.transform=reduced.matches?'none':'translateY('+((1-level)*32)+'%) scale('+(.46+level*.54)+')';
    }
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(draw);}
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();renderer=null;delete display.dataset.rendered;schedule();
  });
  canvas.addEventListener('webglcontextrestored',()=>{attempted=false;display.style.transform='';schedule();});
  addEventListener('scroll',schedule,{passive:true});
  reduced.addEventListener('change',layout);
  new ResizeObserver(layout).observe(intro);
  new ResizeObserver(layout).observe(header);
  addEventListener('resize',layout);
  layout();
})();
