const labels={
 en:['Work','Projects','Writing','About','Now','Gallery','Privacy','RSS','Back to top'],
 fr:['Parcours','Projets','Carnet','À propos','En ce moment','Galerie','Confidentialité','RSS','Haut de page'],
 hi:['काम','प्रोजेक्ट','लेख','मेरे बारे में','आजकल','तस्वीरें','गोपनीयता','RSS','ऊपर जाएँ']
}
const flags=document.querySelectorAll('[data-lang]')
const links=document.querySelectorAll('header nav a,.more-links a')
function choose(code){
 if(!Object.hasOwn(labels,code))code='en'
 const names=labels[code]
 document.querySelector('header').lang=code
 document.querySelector('footer').lang=code
 flags.forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===code))
 links.forEach((a,i)=>{
  a.textContent=names[i]
  if(i<4){
   if(a.hash==='#'+document.body.dataset.section)a.setAttribute('aria-current','page')
   a.href='/?lang='+code+a.hash
  }
 })
 const up=document.querySelector('#up')
 up.textContent=names[8]+' ↑'
 up.onclick=()=>scrollTo(0,0)
}
let initial=document.documentElement.lang
try{if(initial==='en')initial=localStorage.getItem('ag_lang')||navigator.language.slice(0,2)}catch{}
choose(initial)
flags.forEach(b=>b.onclick=()=>{
 try{localStorage.setItem('ag_lang',b.dataset.lang)}catch{}
 choose(b.dataset.lang)
})
const filters=document.querySelectorAll('[data-cat]')
filters.forEach(btn=>btn.onclick=()=>{
 filters.forEach(other=>other.setAttribute('aria-pressed',btn===other))
 document.querySelectorAll('[data-cats]').forEach(row=>row.hidden=btn.dataset.cat!=='all'&&!row.dataset.cats.split(',').includes(btn.dataset.cat))
})
