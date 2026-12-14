/* Column-major matrices; right-handed world, camera looks down -Z. */
window.AetherMath = (()=>{
const I=()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o};
const T=(x,y,z)=>{const m=I();m[12]=x;m[13]=y;m[14]=z;return m};
const S=(x,y,z)=>{const m=I();m[0]=x;m[5]=y;m[10]=z;return m};
const R=(x=0,y=0,z=0)=>{let a=I(),b=I(),c=I();a[5]=a[10]=Math.cos(x);a[6]=Math.sin(x);a[9]=-a[6];b[0]=b[10]=Math.cos(y);b[8]=Math.sin(y);b[2]=-b[8];c[0]=c[5]=Math.cos(z);c[1]=Math.sin(z);c[4]=-c[1];return mul(mul(b,a),c)};
const trs=(p=[0,0,0],r=[0,0,0],s=[1,1,1])=>mul(T(...p),mul(R(...r),S(...s)));
const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{let l=Math.hypot(...a)||1;return a.map(v=>v/l)};
const look=(eye,target)=>{const z=norm(sub(eye,target)),x=norm(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1])};
const perspective=(fov,aspect,n=.1,f=130)=>{const t=1/Math.tan(fov/2);return new Float32Array([t/aspect,0,0,0,0,t,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0])};
const point=(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]];
const normal=(m,p)=>norm([m[0]*p[0]+m[4]*p[1]+m[8]*p[2],m[1]*p[0]+m[5]*p[1]+m[9]*p[2],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]]);
const color=h=>{let v=h.replace('#','');return [0,2,4].map(i=>parseInt(v.slice(i,i+2),16)/255)};
const mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},rand=(seed=1)=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
return {I,mul,T,S,R,trs,sub,dot,cross,norm,look,perspective,point,normal,color,mix,clamp,ease,rand};})();
