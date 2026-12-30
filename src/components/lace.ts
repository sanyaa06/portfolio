// Each strip samples a closed curve along u and a tube cross-section along v.
const vertex = `
attribute vec2 uv;
uniform float turn, twist, time, layer, kind;
varying vec3 normal, position;
vec3 curve(float u) {
  float a = turn;
  float r = .46 - .055*layer;
  vec3 p = vec3(.45+r*cos(u), (.25-.025*layer)*sin(u), .24*sin(u*2.+twist+layer*.4));
  if (kind > .5) p = vec3(1.26*cos(u), .29*sin(u), .62*sin(u));
  if (kind > 1.5) {
    float t = time + layer;
    p = vec3(1.26*cos(t), .29*sin(t), .62*sin(t));
  }
  return vec3(mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy,p.z);
}
void main(){
  float u=uv.x, v=uv.y;
  vec3 tangent=normalize(curve(u+.001)-curve(u-.001));
  vec3 side=normalize(cross(tangent,vec3(0,0,1)));
  normal=side*cos(v)+cross(side,tangent)*sin(v);
  float size=layer<.5 ? .054+.023*sin(u+twist) : .012;
  if(kind>.5) size=.005;
  if(kind>1.5){
    normal=vec3(cos(v)*sin(u),sin(v)*sin(u),cos(u));
    size=.046;
  }
  position=curve(u)+size*normal;
  gl_Position=vec4(position.x*.71,position.y*.93,-position.z,1.-position.z*.16);
}`;
const fragment = `
precision highp float;
varying vec3 normal, position;
void main(){
  vec3 n=normalize(normal);
  vec3 r=reflect(normalize(vec3(position.xy*.24,-1.)),n);
  float h=r.y+.33*r.x+.22*sin(r.z*5.+position.x*3.);
  vec3 tint=.5+.5*cos(5.*r.x+3.*r.z+vec3(0.,2.,4.));
  vec3 color=vec3(.70,.69,.80)+.21*tint;
  color*=.68+.31*smoothstep(-.5,.15,h);
  color+=.27*exp(-12.*pow(abs(h+.45),2.));
  color-=.36*exp(-260.*h*h);
  color+=.48*(1.-smoothstep(.02,.12,abs(h-.13)));
  color+=.26*pow(abs(r.x),8.)+.25*pow(1.-abs(n.z),3.);
  gl_FragColor=vec4(color,1.);
}`;

export function createLace(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl',{alpha:true,antialias:true});
  if (!gl) return null;
  const program=gl.createProgram()!;
  for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const){
    const shader=gl.createShader(type)!;
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){
    gl.deleteProgram(program);
    return null;
  }
  gl.viewport(0,0,canvas.width,canvas.height);
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const tau=Math.PI*2;
  const points:number[]=[];
  const steps=144, sides=16;
  for(let i=0;i<steps;i++){
    for(let j=0;j<=sides;j++) points.push(i*tau/steps,j*tau/sides,(i+1)*tau/steps,j*tau/sides);
  }
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(points),gl.STATIC_DRAW);
  const uv=gl.getAttribLocation(program,'uv');
  gl.enableVertexAttribArray(uv);
  gl.vertexAttribPointer(uv,2,gl.FLOAT,false,0,0);
  const locations=['turn','layer','kind','time','twist'].map(name=>gl.getUniformLocation(program,name));
  function strip(angle:number,layer:number,kind:number){
    gl!.uniform1f(locations[0],angle);
    gl!.uniform1f(locations[1],layer);
    gl!.uniform1f(locations[2],kind);
    gl!.drawArrays(gl!.TRIANGLE_STRIP,0,points.length/2);
  }
  return {
    draw(symmetry:number, twist:number, density:number, time:number, rotation:number){
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(locations[3],time);
      gl.uniform1f(locations[4],twist);
      for(let i=0;i<symmetry;i++)
        for(let j=0;j<density;j++) strip(rotation+i*tau/symmetry+j*.063,j,0);
      for(const angle of [-.31,.32]){
        strip(angle,0,1);
        strip(angle,angle*6,2);
      }
    },
    dispose(){gl.deleteBuffer(buffer);gl.deleteProgram(program)}
  };
}
