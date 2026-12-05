// Coordinates use Y up and +Z toward the viewer. All triangles have independent vertices.
(() => {
  const positions=[],normals=[],colors=[],glow=[];
  const metal=[.34,.38,.47], pearl=[.64,.7,.79], graphite=[.085,.1,.15], black=[.016,.024,.051];
  const steel=[.18,.23,.3], teal=[.28,.99,.91], violet=[.59,.38,.97];
  function vertex(point,normal,color,light){positions.push(...point);normals.push(...normal);colors.push(...color);glow.push(light)}
  function unit(a){const n=Math.hypot(...a)||1;return a.map(v=>v/n)}
  function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
  function delta(a,b){return a.map((v,i)=>v-b[i])}
  function surface(fn,cols,rows,color,light=0,reverse=false){
    const grid=[];
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
      const u=i/cols,v=j/rows;
      const du=delta(fn(u+.0001,v),fn(u-.0001,v)),dv=delta(fn(u,v+.0001),fn(u,v-.0001));
      const normal=unit(reverse?cross(dv,du):cross(du,dv));
      grid.push([fn(u,v),normal,typeof color==='function'?color(u,v):color,light]);
    }
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const a=j*(cols+1)+i,b=a+1,c=a+cols+1,d=c+1;
      for(const k of [a,b,d,a,d,c])vertex(...grid[k]);
    }
  }
  function planar(a,b,c,color,light=0){
    const n=unit(cross(delta(b,a),delta(c,a)));
    for(const p of [a,b,c])vertex(p,n,color,light);
  }
  // Rounded rectangular shells with smooth corner normals and crisp seams at each horizontal band.
  const power=(x,k)=>Math.sign(x)*Math.pow(Math.abs(x),k);
  function ringShape(rows,color,exponent=.53){
    for(let j=1;j<rows.length;j++){
      const lo=rows[j-1],hi=rows[j];
      surface((u,v)=>{
        const [y,w,d,z]=lo.map((x,i)=>x+(hi[i]-x)*v),angle=u*Math.PI*2;
        return [w*power(Math.sin(angle),exponent),y,z+d*power(Math.cos(angle),exponent)];
      },88,1,color);
    }
  }
  function ear(side,x,y,z,radius,length,color){
    const tiers=[[0,.85],[.12,1],[.82,1],[1,.84],[1.01,.005]];
    for(let i=1;i<tiers.length;i++){
      const [x0,r0]=tiers[i-1],[x1,r1]=tiers[i];
      surface((u,v)=>{
        const a=u*Math.PI*2,r=radius*(r0+(r1-r0)*v);
        return [side*(x+length*(x0+(x1-x0)*v)),y+r*Math.cos(a),z+r*Math.sin(a)];
      },56,1,color,0,side<0);
    }
  }
  // An inset curved display follows the brow, narrowing at the temples.
  function visor(width,yMid,height,depth,color){
    surface((u,v)=>{
      const a=(u-.5)*2,b=v*2-1;
      const h=height*(1-.30*Math.pow(Math.abs(a),5));
      return [a*width,yMid+b*h+.085*a*a,depth-.23*a*a-.055*b*b];
    },58,14,color);
  }
  function lens(x,y,rx,ry,depth,color,light){
    surface((u,v)=>{
      const a=u*Math.PI*2,r=.001+.999*v;
      const dx=rx*power(Math.cos(a),.57)*r;
      return [x+dx,y+ry*power(Math.sin(a),.57)*r+.1*Math.sign(x)*dx,depth-.32*(x+dx)**2+.018*(1-r*r)];
    },42,4,color,light,true);
  }
  // Collar and articulated neck.
  ringShape([[-1.24,.05,.05,-.17],[-1.21,.60,.4,-.14],[-1.14,.65,.43,-.12],[-1.08,.60,.42,-.12]],metal);
  for(let i=0;i<5;i++){const y=-1.12+i*.075;ringShape([[y,.43,.34,-.13],[y+.027,.49,.39,-.13],[y+.06,.45,.36,-.13]],i%2?steel:graphite)}
  // Main helmet: a short jaw, broad temples, radiused crown.
  ringShape([[-.94,.16,.25,.02],[-.84,.48,.46,.025],[-.60,.72,.58,0],[-.32,.87,.65,-.015],[.18,.94,.7,-.04],[.55,.92,.68,-.055],[.81,.79,.59,-.045],[.99,.56,.43,-.05],[1.07,.27,.23,-.065],[1.085,.002,.002,-.065]],metal);
  ringShape([[.40,.94,.66,-.015],[.47,.955,.72,-.002],[.60,.91,.70,-.018],[.74,.85,.64,-.026],[.90,.71,.54,-.036],[1.02,.49,.38,-.04],[1.09,.21,.16,-.055],[1.097,.002,.002,-.055]],pearl);
  visor(.934,.105,.367,.806,graphite);
  visor(.898,.112,.325,.836,black);
  for(const side of [-1,1]){
    lens(side*.38,.14,.245,.105,.846,steel,0);
    lens(side*.38,.15,.215,.072,.869,side<0?teal:violet,.95);
    lens(side*.38,.164,.168,.022,.886,[.82,.99,1],1);
    ear(side,.84,.02,-.02,.44,.23,graphite);
    ear(side,1.055,.02,-.02,.34,.073,pearl);
    ear(side,1.12,.02,-.02,.23,.043,steel);
    ear(side,1.155,.02,-.02,.08,.019,side<0?teal:violet);
    // Cast cheek plates taper toward the chin beneath the glass.
    const points=[[.87,-.12,.49],[.81,-.38,.57],[.48,-.75,.51],[.22,-.77,.54],[.44,-.45,.70],[.66,-.28,.71]].map(([x,y,z])=>[side*x,y,z]);
    const mid=[side*.59,-.47,.716];
    for(let i=0;i<points.length;i++){
      const a=points[i],b=points[(i+1)%points.length];const n=cross(delta(a,mid),delta(b,mid));
      if(n[2]>0)planar(mid,a,b,i%3?metal:pearl);else planar(mid,b,a,i%3?metal:pearl);
    }
  }
  // Recessed grille and machined vent slats.
  visor(.39,-.49,.14,.681,graphite);
  for(let i=0;i<4;i++)visor(.29-i*.018,-.40-i*.054,.011,.708,steel);
  window.portfolioRobotModel={positions:new Float32Array(positions),normals:new Float32Array(normals),colors:new Float32Array(colors),glow:new Float32Array(glow)};
})();
