const whatsapp = ''; // International number, digits only
const machines = [
 ['walk-behind','Walk-Behind Power Trowel','Smooth concrete floors and slabs with replaceable 14″ blades. Choose gasoline for sites without electricity or electric for quieter indoor operation.','Gasoline or electric'],
 ['ride-on','Ride-On Power Trowel','Cover large warehouse and industrial floors with less operator fatigue.','Gasoline'],
 ['groove-cutter','Groove Cutting Machine','Cut precise joints in concrete floors and pavements to help control cracking.','Joint cutting'],
 ['dewatering','Vacuum Dewatering Pump','Remove excess water from fresh concrete to improve surface hardness and reduce finishing time on roads and slabs.','Vacuum dewatering'],
 ['screed','Vibrator Screed','Compact and level fresh slabs evenly in one pass to prepare the surface for finishing.','Vibration and levelling']
];
const photos = machines.map((_,i)=>i?'machine'+(i-1)+'.webp':'hero.webp');
const photo = i=>'<img class="'+(i?'':'walk')+'" src="'+photos[i]+'" alt="'+machines[i][1]+'">';
cards.innerHTML=machines.map(([id,name],i)=>'<a href="#'+id+'">'+photo(i)+name+' →</a>').join('');
for(const item of ['14″ Power Trowel Blades','14″ Spring Steel Floating Disc','Texture Brush · 2 ft, 4 ft or 6 ft']){
 const button=document.createElement('button');
 button.innerHTML=item+'<span>Enquire →</span>';
 button.onclick=()=>quote('Spares',item);
 parts.append(button);
}
const nav=document.querySelector('nav');
menu.onclick=()=>nav.classList.toggle('open');
nav.onclick=()=>nav.classList.remove('open');
function route(){
 const hash=location.hash||'#home';
 const i=machines.findIndex(([id])=>'#'+id===hash);
 nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash===(i<0?hash:'#products')));
 if(i<0){detail.close();return}
 const [,name,description,spec]=machines[i];
 detail.innerHTML='<button aria-label="Close" class="close" onclick="detail.close()">×</button>'+photo(i)+'<h2>'+name+'</h2><p>'+description+'</p><hr><p>'+(i<2?'Power':'Operation')+' · '+spec+'</p><button class="yellow">Get a Quote →</button>';
 detail.lastElementChild.onclick=()=>quote('Machine',name);
 detail.showModal();
}
detail.onclose=()=>{if(machines.some(([id])=>'#'+id===location.hash)) history.replaceState(null,'','#products')};
window.onhashchange=route;
route();
let current=0;
const heading=hero.querySelector('h1'), summary=hero.querySelector('p');
const original=[heading.innerHTML,summary.textContent];
function slide(step){
 current=(current+step+machines.length)%machines.length;
 const [id,name,desc]=machines[current];
 heading.innerHTML=current?name.replace(/ (\w+)$/,'<br><em>$1</em>'):original[0];
 summary.textContent=current?desc:original[1];
 hero.querySelector('progress').value=current+1;
 num.textContent='0'+(current+1);
 caption.href='#'+id;
 caption.textContent=name+' →';
 hero.classList.toggle('alternate',!!current);
 hero.style.setProperty('--photo','url('+photos[current]+')');
}
const form=contactForm.querySelector('form');
function quote(type='Machine',message=''){
 form.elements.Request.value=type;
 form.elements.Message.value=message;
 notice.textContent=whatsapp?'':'Choose the SMAK Dynamics contact in WhatsApp to send your enquiry.';
 copy.textContent='Copy enquiry';
 contactForm.showModal();
}
const enquiry=()=>Array.from(new FormData(form)).filter(([,v])=>v).map(pair=>pair.join(': ')).join('\n');
form.onsubmit=e=>{
 e.preventDefault();
 window.open('https://wa.me/'+whatsapp+'?text='+encodeURIComponent(enquiry()),'_blank','noopener');
};
copy.onclick=async()=>{
 try{await navigator.clipboard.writeText(enquiry());copy.textContent='Copied'}
 catch{notice.textContent=enquiry()}
};
