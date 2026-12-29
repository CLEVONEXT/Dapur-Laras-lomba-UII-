import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import products from './products.js';
import Cup from './Cup.jsx';
import Splash from './Splash.jsx';
import './style.css';

const WA=''; // nomor WhatsApp, format 62xxxxxxxxxx
const N=products.length;
const region=p=>p.origin||'Menu minuman';
const Order=()=>WA?<a className="cta" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">Pesan lewat WhatsApp</a>
  :<button className="cta" disabled>Nomor pemesanan belum tersedia</button>;

function App(){
  const [{i,prev,dir},set]=useState({i:0,prev:null,dir:1});
  const [open,setOpen]=useState(false),[small,setSmall]=useState(false),[nav,setNav]=useState(false);
  const drag=useRef(null),stage=useRef(null),modal=useRef(null),lock=useRef(0);
  const go=(to,d)=>set(s=>{const n=(to+N)%N;return n===s.i?s:{i:n,prev:s.i,dir:d||(to>s.i?1:-1)}});
  const step=d=>go(i+d,d);
  const p=products[i];
  useEffect(()=>{const k=e=>{if(open)return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)};
    addEventListener('keydown',k);return()=>removeEventListener('keydown',k)});
  useEffect(()=>{let y=0;const s=()=>{setSmall(scrollY>40&&scrollY>y);y=scrollY};
    addEventListener('scroll',s,{passive:true});return()=>removeEventListener('scroll',s)},[]);
  useEffect(()=>{open?modal.current.showModal():modal.current.close()},[open]);
  const tilt=(x,y)=>{stage.current.style.setProperty('--x',x);stage.current.style.setProperty('--y',y)};
  const move=e=>{const r=stage.current.getBoundingClientRect();
    if(drag.current!==null)return tilt((e.clientX-drag.current)/r.width*2,0);
    if(e.pointerType==='mouse')tilt((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5)};
  const up=e=>{if(drag.current===null)return;const dx=e.clientX-drag.current;drag.current=null;tilt(0,0);
    if(Math.abs(dx)>50)step(dx<0?1:-1)};
  const wheel=e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&Math.abs(e.deltaX)>20&&Date.now()>lock.current){
    lock.current=Date.now()+900;step(Math.sign(e.deltaX))}};
  
  const bg={backgroundImage:'url("/bg/wood.jpg")'};
  return <>
    <Splash/>
    <header className={small?'small':''}>
      <a className="logo" href="#beranda">Kedai Mama Lia</a>
      <button className="burger" aria-expanded={nav} onClick={()=>setNav(!nav)}>Navigasi</button>
      <nav className={nav?'show':''} onClick={()=>setNav(false)}>
        {[['Beranda','beranda'],['Menu','menu'],['Tentang Kami','tentang'],['Kontak','kontak']].map(([t,h])=><a key={h} href={'#'+h}>{t}</a>)}
      </nav>
    </header>
    <main id="beranda">
      <h1>Rasa yang punya asal.</h1>
      <section id="menu" className="show-case" aria-roledescription="carousel">
        <div ref={stage} className="stage" style={{'--d':dir}}
          onPointerDown={e=>{if(!e.target.closest('button')){drag.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}}}
          onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={()=>tilt(0,0)} onWheel={wheel}>
          <div className="bg" style={bg}/>
          <span className="hint">{p.type==='Minuman'?'↻ Seret gelas untuk memutar, seret latar untuk ganti':'↔ Seret untuk berganti'}</span>
          {prev!==null&&<div key={'o'+i} className="food out"><img src={products[prev].image} alt=""/></div>}
          <div key={'f'+i} className="food in" onClick={()=>setOpen(true)}>
            {p.type==='Minuman'?<Cup src={p.image} label={p.name}/>
            :<img className={p.type} src={p.image} alt={p.name} draggable="false"/>}</div>
          <div key={'c'+i} className="caption"><small>{region(p)}</small><h2>{p.name}</h2></div>
          <div className="arrows"><button aria-label="Sebelumnya" onClick={()=>step(-1)}>←</button><button aria-label="Berikutnya" onClick={()=>step(1)}>→</button></div>
          <div className="dots">{products.map((q,n)=><button key={q.id} aria-label={q.name} aria-current={n===i} onClick={()=>go(n)}/>)}</div>
        </div>
        <aside key={i} aria-live="polite">
          <small>{p.origin?'Asal: '+p.origin:p.type}</small>
          <h3>{p.name}</h3><em>{p.sub}</em><p>{p.desc}</p>
          <dl><div><dt>Kategori</dt><dd>{p.type}</dd></div><div><dt>Karakter rasa</dt><dd>Segera dilengkapi</dd></div></dl>
          <button className="cta" onClick={()=>setOpen(true)}>Lihat Selengkapnya</button>
        </aside>
      </section>
      <div className="rail">{products.map((q,n)=><button key={q.id} aria-current={n===i} onClick={()=>go(n)}>
        <img src={q.image} alt="" loading="lazy"/>{q.name}</button>)}</div>
      <section className="info" id="tentang"><h2>Tentang Kami</h2><p>Cerita Kedai Mama Lia akan ditambahkan di sini.</p></section>
      <section className="info" id="kontak"><h2>Kontak</h2><p>Alamat, jam buka, dan nomor pemesanan akan ditambahkan di sini.</p><Order/></section>
    </main>
    <dialog ref={modal} onClose={()=>setOpen(false)} style={{backgroundImage:'linear-gradient(#1a100bb3,#1a100bb3),url("/bg/wood.jpg")'}}>
      <button className="close" onClick={()=>setOpen(false)}>Tutup</button>
      <img src={p.image} alt={p.name}/>
      <div><small>{region(p)} · {p.type}</small><h3>{p.name}</h3><p>{p.desc}</p><p>Foto tambahan belum tersedia.</p><Order/></div>
    </dialog>
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
