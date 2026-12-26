/* One field of dots. Every dot is a safety report. draw(A,B,p) blends two arrangements. */
(function(){
const rnd=s=>{let a=s;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const S={
 capsule(W,H,N){const L=Math.min(W*.86,H*1.12),R=L*.2,a=-.5,ca=Math.cos(a),sa=Math.sin(a),h=L/2-R,area=4*h*R+Math.PI*R*R;let s=Math.sqrt(area/N*1.1547)*.9,pts;
  for(let k=0;k<60;k++){pts=[];let j=0;for(let y=-R+s/2;y<R;y+=s*.866,j++)for(let x=-L/2+(j%2?s/2:0);x<=L/2;x+=s){const dx=Math.max(Math.abs(x)-h,0);if(dx*dx+y*y<=R*R&&Math.abs(x)>s*.55)pts.push([x,y])}if(pts.length<=N)break;s*=1.004}
  pts.sort((p,q)=>p[0]-q[0]);return{o:Array.from({length:N},(_,i)=>{const p=pts[Math.floor(i*pts.length/N)];return[W/2+p[0]*ca-p[1]*sa,H/2+p[0]*sa+p[1]*ca,p[0]>0?1:0,1]})}},
 stream(W,H,N){const r=rnd(7);return{o:Array.from({length:N},()=>[r()*W,r()*H,r()<.12?1:0,.6+r()*.7])}},
 cases(W,H,N){const rows=11,g=Math.min(H*.84/rows,W/19),len=[];let tot=0;for(let j=0;j<rows;j++){const l=1-.055*j-(j%3)*.07;len.push(l);tot+=l}
  const o=[],x0=W*.06,y0=(H-g*(rows-1))/2;for(let j=0;j<rows;j++){const n=j==rows-1?N-o.length:Math.round(N*len[j]/tot),per=Math.ceil(n/3),w=W*.88*len[j];for(let i=0;i<n;i++){const c=Math.floor(i/3),t=i%3;o.push([x0+w*c/per,y0+j*g+(t-1)*g*.24,j<2&&c<per*.34?1:0,.95])}}return{o}},
 reports(W,H,N){const hs=[.3,.38,.34,.48,.44,.58,.54,.68,.8,1],b=hs.length,tot=hs.reduce((a,c)=>a+c),o=[],bw=W*.88/b;for(let j=0;j<b;j++){const n=j==b-1?N-o.length:Math.round(N*hs[j]/tot),cols=5,st=Math.min(bw*.72/cols,H*.86/(N*1/tot/cols));for(let i=0;i<n;i++)o.push([W*.06+j*bw+bw*.14+(i%cols)*st,H*.93-Math.floor(i/cols)*st,j==b-1?1:0,1])}return{o}},
 signal(W,H,N){const r=rnd(21),n=()=>(r()+r()+r()+r()-2),k=Math.round(N*.085),cx=W*.7,cy=H*.3,R=Math.min(W,H)*.115;return{o:Array.from({length:N},(_,i)=>{const q=(i*37)%N;if(q<k){const a=q*2.39996,d=R*.8*Math.sqrt(q/k);return[cx+d*Math.cos(a),cy+d*Math.sin(a),1,1.25]}let x,y,g=0;do{const u=r();x=W*(.04+.92*u);y=H*(.86-.42*u+.24*n())}while((Math.hypot(x-cx,y-cy)<R*1.5||y<4||y>H-4)&&g++<40);return[x,y,0,.95]}),ring:[cx,cy,R*1.22]}}
};
const mix=(a,b,p)=>a+(b-a)*p,ease=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
class Field{
 constructor(cv,n){this.cv=cv;this.x=cv.getContext('2d');this.base=n;this.cur='capsule';this.size()}
 size(){const b=this.cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);this.W=b.width;this.H=b.height;this.cv.width=b.width*d;this.cv.height=b.height*d;this.x.setTransform(d,0,0,d,0,0);this.N=this.W<520?Math.min(this.base,520):this.base;this.c={}}
 get(s){if(s==='open')s='stream';return this.c[s]||(this.c[s]=S[s](this.W,this.H,this.N))}
 draw(a,b,p){const A=this.get(a),B=this.get(b),x=this.x,N=this.N,r=Math.sqrt(this.W*this.H/N)*(this.W<520?.17:.16),bk=Array.from({length:7},()=>[]);x.clearRect(0,0,this.W,this.H);
  for(let i=0;i<N;i++){const dl=((i*61)%100)/100*.35,q=ease(Math.max(0,Math.min(1,(p-dl)/.65))),m=A.o[i],n=B.o[i];bk[Math.round(mix(m[2],n[2],q)*6)].push(mix(m[0],n[0],q),mix(m[1],n[1],q),r*mix(m[3],n[3],q))}
  bk.forEach((l,k)=>{const f=k/6;x.fillStyle=`rgb(${mix(150,242,f)|0},${mix(162,107,f)|0},${mix(182,29,f)|0})`;x.beginPath();for(let i=0;i<l.length;i+=3){x.moveTo(l[i]+l[i+2],l[i+1]);x.arc(l[i],l[i+1],l[i+2],0,6.2832)}x.fill()});
  const g=(A.ring?1-p:0)+(B.ring?p:0),R=B.ring||A.ring;if(R&&g>.02){const e=Math.max(0,g*2-1);x.strokeStyle='#16181D';x.lineWidth=2.5;x.beginPath();x.arc(R[0],R[1],R[2],-1.2,-1.2+6.2832*e);x.stroke()}}
 to(s,ms=1300){cancelAnimationFrame(this.f);const from=this.to_||this.cur;if(from===s&&!this.moving){this.draw(s,s,1);return Promise.resolve()}
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){this.to_=this.cur=s;this.draw(s,s,1);return Promise.resolve()}
  this.to_=s;this.moving=true;const t0=performance.now();return new Promise(ok=>{const go=t=>{const p=Math.min(1,(t-t0)/ms);this.draw(from,s,p);if(p<1)this.f=requestAnimationFrame(go);else{this.cur=s;this.moving=false;ok()}};this.f=requestAnimationFrame(go)})}
}
window.Field=Field;
})();
