(function(){
"use strict";
const VIDEO="https://www.youtube.com/watch?v=kFzz-a0tMss";

const CATS=[
  ["persecucion",{es:"Persecución",en:"Chase"},{es:"Ganar distancia y alargar la persecución",en:"Gain distance and extend the chase"}],
  ["antituneleo",{es:"Anti-tuneleo",en:"Anti-tunnel"},{es:"Que no te saquen del juego al desengancharte",en:"Survive right after the unhook"}],
  ["antislug",{es:"Anti-slug",en:"Anti-slug"},{es:"Levantarte del suelo y escapar",en:"Get up and get away"}],
  ["rescate",{es:"Rescates",en:"Saves"},{es:"Salvar compañeros del gancho, del hombro o del golpe",en:"Hook, shoulder and body-block saves"}],
  ["curacion",{es:"Curación",en:"Healing"},{es:"Curarte rápido sin depender de nadie",en:"Reset fast"}],
  ["generadores",{es:"Generadores",en:"Generators"},{es:"Reparar más rápido",en:"Faster repairs"}],
  ["sigilo",{es:"Sigilo",en:"Stealth"},{es:"Que el asesino no te encuentre",en:"Stay unseen"}],
  ["informacion",{es:"Información",en:"Information"},{es:"Ver al asesino en todo momento",en:"Always know where the killer is"}],
  ["sabotaje",{es:"Sabotaje",en:"Sabotage"},{es:"Que no logre colgar a nadie",en:"Deny hooks"}],
  ["diversion",{es:"Distracción y diversión",en:"Distraction & fun"},{es:"Hacerle perder tiempo al asesino",en:"Waste the killer's time"}],
  ["final",{es:"Final de partida",en:"Endgame"},{es:"Abrir puertas y escapar",en:"Open the gates and escape"}]
];

const T={
  es:{kicker:"Dead by Daylight · Sobreviviente",titulo:"40 combos de ventajas para Sobreviviente",
      sub:"Las mejores parejas de ventajas, explicadas en corto. Pasa el ratón (o toca) cada icono para ver su efecto oficial.",
      parche:"Efectos del parche 10.3.0",verVideo:"▶ Video original (CallMeOriginall)",
      todas:"Todas",buscar:"Buscar ventaja o personaje…",combos:"combos",verEn:"Ver en el video",
      vacio:"Ningún combo coincide con la búsqueda.",general:"General (todos)",
      indiceT:"Elige la sección",indiceS:"Toca una fila para ir a esa sección, o un par de iconos para ir directo al combo.",
      thSec:"Sección",thCombos:"Combos (toca uno para ir)",thN:"Nº",verTodas:"Ver las 40 combinaciones",arriba:"↑ Secciones",
      pie1:'Combos del video <a href="'+VIDEO+'" target="_blank" rel="noopener">«40 of the BEST Survivor Perk Combinations in Dead By Daylight»</a> de CallMeOriginall (20-nov-2026). Nombres y efectos: texto oficial del juego en español e inglés (parche 10.3.0), con términos de México.',
      pie2:"Dead by Daylight, iconos e imágenes © Behaviour Interactive. Iconos vía la wiki oficial de DBD; datos vía dbd.tricky.lol. Guía de fans sin relación oficial."},
  en:{kicker:"Dead by Daylight · Survivor",titulo:"40 Survivor Perk Combos",
      sub:"The best perk pairs, explained short. Hover (or tap) any icon to see its official effect.",
      parche:"Effects from patch 10.3.0",verVideo:"▶ Original video (CallMeOriginall)",
      todas:"All",buscar:"Search perk or character…",combos:"combos",verEn:"Watch in video",
      vacio:"No combo matches your search.",general:"General (all)",
      indiceT:"Pick a section",indiceS:"Tap a row to jump to that section, or an icon pair to jump straight to the combo.",
      thSec:"Section",thCombos:"Combos (tap one to jump)",thN:"#",verTodas:"See all 40 combos",arriba:"↑ Sections",
      pie1:'Combos from <a href="'+VIDEO+'" target="_blank" rel="noopener">"40 of the BEST Survivor Perk Combinations in Dead By Daylight"</a> by CallMeOriginall (Nov 20, 2026). Names and effects: official in-game text in English and Spanish (patch 10.3.0).',
      pie2:"Dead by Daylight, icons and images © Behaviour Interactive. Icons via the official DBD wiki; data via dbd.tricky.lol. Unofficial fan guide."}
};

let lang=(new URLSearchParams(location.search).get("lang")||localStorage.getItem("dbd-lang")||"es");
if(!T[lang]) lang="es";
let filtro="todas", texto="";
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const seg=t=>{const [m,s]=t.split(":").map(Number);return m*60+s;};
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");

function owner(p){return p.o==="General"?T[lang].general:p.o;}

function perkHTML(id){
  const p=VENTAJAS[id], a=lang==="es"?p.es:p.en, b=lang==="es"?p.en:p.es;
  return '<button class="perk" type="button" data-id="'+id+'" aria-label="'+esc(a)+'">'+
    '<span class="rombo"><img src="'+p.img+'" alt="" loading="lazy" width="88" height="88"></span>'+
    '<span class="pn">'+esc(a)+'</span><span class="pn2">'+esc(b)+'</span><span class="po">'+esc(owner(p))+'</span></button>';
}

function coincide(c){
  if(filtro!=="todas"&&c.cat!==filtro) return false;
  if(!texto) return true;
  const h=c.p.map(id=>{const p=VENTAJAS[id];return p.es+" "+p.en+" "+p.o;}).join(" ")+" "+c.es.join(" ")+" "+c.en.join(" ");
  return norm(h).includes(texto);
}

function render(){
  const t=T[lang];
  document.documentElement.lang=lang;
  document.title=lang==="es"?"DBD · 40 combos de ventajas de Sobreviviente":"DBD · 40 Survivor Perk Combos";
  document.querySelectorAll("[data-i]").forEach(el=>{el.innerHTML=t[el.dataset.i];});
  document.querySelectorAll(".idioma button").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
  $("#buscar").placeholder=t.buscar;

  // filtros
  const cuenta={};COMBOS.forEach(c=>cuenta[c.cat]=(cuenta[c.cat]||0)+1);
  $("#filtros").innerHTML='<button data-f="todas" class="'+(filtro==="todas"?"on":"")+'">'+t.todas+'<b>'+COMBOS.length+'</b></button>'+
    CATS.map(([k,n])=>'<button data-f="'+k+'" class="'+(filtro===k?"on":"")+'">'+n[lang]+'<b>'+cuenta[k]+'</b></button>').join("");

  // tabla índice
  const nom=id=>lang==="es"?VENTAJAS[id].es:VENTAJAS[id].en;
  $("#tabla").innerHTML='<thead><tr><th>'+t.thSec+'</th><th class="c-combos">'+t.thCombos+'</th><th class="c-n">'+t.thN+'</th></tr></thead><tbody>'+
    CATS.map(([k,n,d])=>{
      const lista=COMBOS.filter(c=>c.cat===k);
      return '<tr data-sec="'+k+'" tabindex="0" class="'+(filtro===k?"on":"")+'">'+
        '<td class="c-sec"><div class="sec"><img src="img/escenarios/'+k+'.jpg" alt="" loading="lazy"><span><b>'+n[lang]+'</b><small>'+d[lang]+'</small></span></div></td>'+
        '<td class="c-combos"><div class="minis">'+lista.map(c=>'<a class="mini" href="#c'+c.n+'" data-c="'+c.n+'" title="#'+c.n+' · '+esc(nom(c.p[0]))+' + '+esc(nom(c.p[1]))+'">'+
          '<img src="'+VENTAJAS[c.p[0]].img+'" alt="'+esc(nom(c.p[0]))+'"><img src="'+VENTAJAS[c.p[1]].img+'" alt="'+esc(nom(c.p[1]))+'"></a>').join("")+'</div></td>'+
        '<td class="c-n">'+lista.length+'</td></tr>';
    }).join("")+
    '<tr data-sec="todas" tabindex="0" class="fila-todas'+(filtro==="todas"?" on":"")+'"><td colspan="3">'+t.verTodas+' →</td></tr></tbody>';

  // secciones
  let total=0;
  $("#contenido").innerHTML=CATS.map(([k,n,d])=>{
    const lista=COMBOS.filter(c=>c.cat===k&&coincide(c));
    if(!lista.length) return "";
    total+=lista.length;
    return '<section class="seccion" id="'+k+'">'+
      '<div class="banner"><img src="img/escenarios/'+k+'.jpg" alt="" loading="lazy"><div><h2>'+n[lang]+'</h2><p><span class="num">'+lista.length+' '+t.combos+'</span> · '+d[lang]+'</p></div></div>'+
      '<div class="grid">'+lista.map(c=>{
        const nota=c["nota_"+lang];
        return '<article class="combo" id="c'+c.n+'">'+
          '<div class="combo-top"><span class="combo-n">#'+String(c.n).padStart(2,"0")+'</span>'+
          '<a class="t" href="'+VIDEO+'&t='+seg(c.t)+'s" target="_blank" rel="noopener" title="'+t.verEn+'">'+c.t+'</a></div>'+
          '<div class="par">'+perkHTML(c.p[0])+'<span class="mas">+</span>'+perkHTML(c.p[1])+'</div>'+
          '<ul>'+c[lang].map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>'+
          (nota?'<p class="nota">'+esc(nota)+'</p>':"")+
        '</article>';}).join("")+'</div></section>';
  }).join("");
  $("#vacio").hidden=total>0;
}

// ficha emergente
const ficha=$("#ficha");
let fijo=null;
function mostrar(btn){
  const p=VENTAJAS[btn.dataset.id], a=lang==="es"?p.es:p.en, b=lang==="es"?p.en:p.es;
  ficha.innerHTML='<h3>'+esc(a)+'</h3><div class="alt">'+esc(b)+'</div><div class="due">'+esc(owner(p))+'</div><div class="desc">'+(lang==="es"?p.de:p.dn)+'</div>';
  ficha.hidden=false;
  const r=btn.getBoundingClientRect(), w=ficha.offsetWidth, h=ficha.offsetHeight;
  let x=r.left+r.width/2-w/2; x=Math.max(10,Math.min(x,innerWidth-w-10));
  let y=r.bottom+8; if(y+h>innerHeight-10) y=Math.max(10,r.top-h-8);
  ficha.style.left=x+"px"; ficha.style.top=y+"px";
}
function ocultar(){ficha.hidden=true;fijo=null;}
const fino=matchMedia("(hover:hover)").matches;
document.addEventListener("mouseover",e=>{const b=e.target.closest(".perk");if(b&&fino&&!fijo)mostrar(b);});
document.addEventListener("mouseout",e=>{const b=e.target.closest(".perk");if(b&&fino&&!fijo&&!b.contains(e.relatedTarget))ficha.hidden=true;});
document.addEventListener("focusin",e=>{const b=e.target.closest(".perk");if(b)mostrar(b);});
document.addEventListener("focusout",e=>{if(e.target.closest(".perk")&&!fijo)ficha.hidden=true;});
document.addEventListener("click",e=>{
  const b=e.target.closest(".perk");
  if(b){ if(fijo===b){ocultar();} else {fijo=b;mostrar(b);} return; }
  const m=e.target.closest("[data-c]");
  if(m){e.preventDefault();irCombo(+m.dataset.c);return;}
  const fila=e.target.closest("tr[data-sec]");
  if(fila){irSeccion(fila.dataset.sec);return;}
  const f=e.target.closest("[data-f]");
  if(f){filtro=f.dataset.f;render();if(filtro!=="todas"){const s=document.getElementById(filtro);if(s)s.scrollIntoView({block:"start"});}return;}
  const l=e.target.closest("[data-lang]");
  if(l){lang=l.dataset.lang;localStorage.setItem("dbd-lang",lang);ocultar();render();return;}
  if(fijo) ocultar();
});
addEventListener("scroll",()=>{if(!ficha.hidden)ocultar();$("#arriba").classList.toggle("ver",$("#indice").getBoundingClientRect().bottom<0);},{passive:true});
addEventListener("keydown",e=>{const fila=e.target.closest&&e.target.closest("tr[data-sec]");if(fila&&(e.key==="Enter"||e.key===" ")){e.preventDefault();irSeccion(fila.dataset.sec);}});
function irSeccion(k){
  filtro=k;texto="";$("#buscar").value="";render();
  const s=k==="todas"?$("#barra"):document.getElementById(k);
  if(s) s.scrollIntoView({block:"start"});
}
function irCombo(n){
  const c=COMBOS.find(x=>x.n===n);
  if(filtro!=="todas"&&filtro!==c.cat) filtro=c.cat;
  texto="";$("#buscar").value="";render();
  const el=document.getElementById("c"+n);
  el.scrollIntoView({block:"center"});
  el.classList.remove("brillo");void el.offsetWidth;el.classList.add("brillo");
}
addEventListener("keydown",e=>{if(e.key==="Escape")ocultar();});
$("#buscar").addEventListener("input",e=>{texto=norm(e.target.value.trim());render();});

render();
})();
