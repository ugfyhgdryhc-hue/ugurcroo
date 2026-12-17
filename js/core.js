// Canvas 2D: projected mechanical rings, dust and an independent warp renderer.
const Core = (()=>{
 const canvas=document.querySelector('#core'), ctx=canvas.getContext('2d');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let phase=0, last=0, w=0,h=0, active=true;
 const dust=Array.from({length:145},(_,i)=>({a:i*2.39996,r:((i*73)%997)/997,z:((i*37)%113)/113}));
 function resize(c){let r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);c.width=Math.round(r.width*d);c.height=Math.round(r.height*d);return [r.width,r.height,d]}
 function fit(){let s=resize(canvas);w=s[0];h=s[1];ctx.setTransform(s[2],0,0,s[2],0,0)}
 new ResizeObserver(fit).observe(canvas);fit();
 function draw(t){if(!w||!h){requestAnimationFrame(draw);return}let dt=Math.min(40,t-last||16);last=t;if(!reduced)phase+=dt*.00019;
 ctx.clearRect(0,0,w,h);let cx=w*.5,cy=h*.49,R=Math.min(w*.40,h*.365);
 const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,R*1.5);glow.addColorStop(0,'#ff9a3b40');glow.addColorStop(.35,'#d36a1922');glow.addColorStop(.75,'#8d431214');glow.addColorStop(1,'#00000000');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
 function p(r,a,z=0){let x=r*Math.cos(a),y=r*Math.sin(a),zz=z;let yy=y*.94-zz*.34;let depth=y*.34+zz*.94;let k=1/(1+depth*.16);return [cx+x*R*k,cy+yy*R*k]}
 function path(points,stroke,width=1,fill=null){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}}
 function arc(r,z,a=0,b=Math.PI*2,col='#b98a54',width=1){let pts=[];for(let i=0;i<=100;i++)pts.push(p(r,a+(b-a)*i/100,z));path(pts,col,width)}
 // Crosshair and instrument scale
 ctx.strokeStyle='#b8a47b35';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(cx-R*1.25,cy);ctx.lineTo(cx+R*1.25,cy);ctx.moveTo(cx,cy-R*1.25);ctx.lineTo(cx,cy+R*1.25);ctx.stroke();
 arc(1.18,0,0,Math.PI*2,'#8d806244');arc(1.12,0,0,Math.PI*2,'#a9977155');
 for(let i=0;i<120;i++){let a=i*Math.PI/60;path([p(1.13,a),p(i%5===0?1.18:1.15,a)],i%5===0?'#bca77c':'#796c4e',i%5===0?1.3:.7)}
 // Outer machined casing, segmented bevels
 for(let i=0;i<64;i++){let a=i*Math.PI*2/64+phase*.15,b=a+Math.PI*2/64*.91;let light=(Math.sin(a-1.1)+1)/2;let c=`rgb(${Math.round(58+light*55)},${Math.round(47+light*42)},${Math.round(31+light*29)})`;
 path([p(.91,a,-.10),p(1.07,a,-.10),p(1.07,b,-.10),p(.91,b,-.10)],'#3c3020',.8,c);
 path([p(1.07,a,-.10),p(1.07,a,.07),p(1.07,b,.07),p(1.07,b,-.10)],'#453624',.7,'#30281d');
 path([p(.91,a,-.10),p(.91,a,.07),p(.91,b,.07),p(.91,b,-.10)],'#44321f',.7,'#251c13');
 if(i%4===0){let [x,y]=p(1.00,(a+b)/2,-.11);ctx.fillStyle='#1c1711';ctx.beginPath();ctx.arc(x,y,Math.max(1.4,R*.013),0,7);ctx.fill();ctx.strokeStyle='#aa8d60';ctx.stroke()}}
 arc(1.07,-.10,0,7,'#b3986c',1.4);arc(.91,-.10,0,7,'#d4a36a',1.2);
 // Interlocking luminous rings
 for(let j=0;j<4;j++){let r=.82-j*.145,z=-.09-j*.025;arc(r,z,0,7,'#714621',3);arc(r,z,0,7,'#ff9b46',.9);
 for(let i=0;i<9;i++){let a=i*2*Math.PI/9+phase*(j%2?1:-1)*(j+1)*.65;ctx.shadowColor='#ff7a25';ctx.shadowBlur=R*.045;arc(r,z-.008,a,a+.36,'#ffae61',2.2);ctx.shadowBlur=0;path([p(r-.025,a,z),p(r+.025,a,z)],'#ffc486',1.3)}}
 // radial spokes
 for(let i=0;i<12;i++){let a=i*Math.PI/6-phase*.1;path([p(.27,a,-.12),p(.88,a,-.12)],'#a666303e',1);}
 let g=ctx.createRadialGradient(cx,cy,0,cx,cy,R*.25);g.addColorStop(0,'#fff5c5');g.addColorStop(.12,'#ffce77');g.addColorStop(.35,'#ff8229bb');g.addColorStop(1,'#ff5d1000');ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,R*.25,0,7);ctx.fill();
 for(const d of dust){let a=d.a+phase*(.3+d.z),r=.25+d.r*1.1;let [x,y]=p(r,a,(d.z-.5)*.5);ctx.fillStyle=`rgba(255,${145+Math.floor(d.z*75)},100,${.15+d.z*.5})`;ctx.fillRect(x,y,1+d.z*1.3,1+d.z*1.3)}
 if(active)requestAnimationFrame(draw)}requestAnimationFrame(draw);
 function warp(c,duration,done){let [ww,hh,d]=resize(c),ct=c.getContext('2d');ct.setTransform(d,0,0,d,0,0);let start=performance.now();let stars=Array.from({length:360},(_,i)=>({a:i*2.39996,r:((i*97)%997)/997,z:((i*43)%991)/991}));
 function frame(t){let q=Math.min(1,(t-start)/duration);ct.fillStyle='#0c0c0a';ct.fillRect(0,0,ww,hh);let x=ww/2,y=hh/2;
 if(!reduced){for(let s of stars){let z=(s.z+q*q*3)%1;let r=(.04+z*z)*Math.max(ww,hh)*.8*s.r;let a=s.a;let len=1+q*28*z;ct.strokeStyle=`rgba(255,${130+Math.floor(s.r*100)},100,${.25+z*.65})`;ct.lineWidth=.6+z*1.6;ct.beginPath();ct.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);ct.lineTo(x+Math.cos(a)*(r+len),y+Math.sin(a)*(r+len));ct.stroke()}}
 if(q<1)requestAnimationFrame(frame);else done()}requestAnimationFrame(frame)}return {warp};
})();
