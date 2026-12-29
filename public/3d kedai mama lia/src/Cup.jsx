import React,{useEffect,useRef} from 'react';
// Putaran 3D semu: foto dibungkus ke bentuk gelas, baris demi baris.
export default function Cup({src,label}){
  const ref=useRef(null),s=useRef({a:0,x:null,t:0});
  useEffect(()=>{
    const c=ref.current,img=new Image();let raf,dead=false;
    const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
    img.onload=()=>{if(dead)return;
      const h=Math.min(600,img.height),w=Math.round(img.width*h/img.height);c.width=w;c.height=h;
      const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0,w,h);
      const from=g.getImageData(0,0,w,h),to=g.createImageData(w,h),F=from.data,T=to.data;
      const rows=[];for(let y=0;y<h;y++){let l=0,r=w-1;while(l<w&&F[(y*w+l)*4+3]<128)l++;while(r>l&&F[(y*w+r)*4+3]<128)r--;rows.push([(l+r)/2,Math.max(0,(r-l)/2)])}
      const draw=a=>{const cos=Math.cos(a),sin=Math.sin(a),shine=Math.sin(a*.5)*.25;
        for(let y=0;y<h;y++){const [m,R]=rows[y];for(let x=0;x<w;x++){
          const i=(y*w+x)*4,n=R?Math.max(-1,Math.min(1,(x-m)/R)):0,z=Math.sqrt(1-n*n);
          const j=(y*w+Math.round(m+R*(n*cos+z*sin)))*4;
          const src=F[j+3]>127?j:i,light=.74+.26*z,gl=Math.max(0,1-Math.abs(n+.55-shine)*9)*55;
          T[i]=F[src]*light+gl;T[i+1]=F[src+1]*light+gl;T[i+2]=F[src+2]*light+gl;T[i+3]=F[i+3];
        }}g.putImageData(to,0,0)};
      let last=null;
      const loop=t=>{const st=s.current;
        if(st.x===null&&!calm)st.a+=(Math.sin(t/1400)*.45-st.a)*.03;
        if(last===null||Math.abs(st.a-last)>.004){draw(st.a);last=st.a}
        raf=requestAnimationFrame(loop)};
      raf=requestAnimationFrame(loop);
    };
    img.src=src;
    return()=>{dead=true;cancelAnimationFrame(raf)};
  },[src]);
  const end=e=>{e.stopPropagation();s.current.x=null};
  return <canvas ref={ref} role="img" aria-label={label} className="Minuman"
    onPointerDown={e=>{e.stopPropagation();s.current.x=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}}
    onPointerMove={e=>{const st=s.current;if(st.x===null)return;e.stopPropagation();st.a+=(e.clientX-st.x)*.012;st.x=e.clientX}}
    onPointerUp={end} onPointerCancel={end} onClick={e=>e.stopPropagation()}/>;
}
