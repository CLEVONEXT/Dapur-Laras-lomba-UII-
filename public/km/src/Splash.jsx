import React,{useEffect,useState} from 'react';
const ITEMS=['gado-gado','es-teh','marmie','es-jeruk','rujak-cingur','marsus'];
export default function Splash(){
  const [stage,setStage]=useState('show'); // show → leave → done
  useEffect(()=>{
    if(stage==='done')return;
    document.body.style.overflow='hidden';
    const t=setTimeout(()=>setStage(stage==='show'?'leave':'done'),stage==='show'?5400:600);
    return()=>{clearTimeout(t);document.body.style.overflow=''};
  },[stage]);
  if(stage==='done')return null;
  return <div className={`splash ${stage}`} onClick={()=>setStage('leave')}>
    {ITEMS.map((n,k)=><i key={n} style={{'--k':k}}><img src={`/menu/${n}.webp`} alt=""/></i>)}
    <img className="logo-splash" src="/logo.webp" alt="Logo Kedai Mama Liya"/>
    <p>Selamat datang<small>Rasa yang punya asal.</small></p>
    <span aria-hidden="true"/>
    <button>Lewati</button>
  </div>;
}
