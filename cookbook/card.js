(()=>{
 const $=id=>document.getElementById(id);
 const de=document.documentElement.lang==='de', t=(en,ger)=>de?ger:en;
 const c=$('postcard'), g=c.getContext('2d'), inp=$('phrase');
 const src=new URLSearchParams(location.search).get('utm_source');
 const source=['quest','fhd','printable','family','grannies','calle','grandpa','hamm','library','instagram'].includes(src)?src:'direct';
 if(source!=='direct')document.querySelectorAll('header nav a').forEach(el=>{
   const dest=new URL(el.href);dest.searchParams.set('utm_source',source);
   const medium=new URLSearchParams(location.search).get('utm_medium');
   if(['editorial','community','creator','chat','directory','social'].includes(medium))dest.searchParams.set('utm_medium',medium);
   dest.searchParams.set('utm_campaign','handful');el.href=dest.href;
 });
 const campaign='cookbook-'+document.documentElement.lang+'-'+source;
 document.querySelectorAll('[data-store]').forEach(a=>{
   const url=new URL(a.href);
   if(a.dataset.store==='apple') url.searchParams.set('ct',campaign);
   else url.searchParams.set('referrer','utm_source=scandora.eu&utm_medium=website&utm_campaign='+campaign);
   a.href=url.href;
 });
 const live=location.hostname==='scandora.eu'&&location.protocol==='https:'&&location.pathname.startsWith('/cookbook/');
 const route=live?'scandora.eu/cookbook/'+(de?'de':''):'scandora.eu';
 const link=live?'https://scandora.eu/cookbook/'+(de?'de':'')+'?utm_source=family&utm_medium=chat&utm_campaign=handful':'';
 // Count actions without recording any text, photos or card data.
 document.querySelectorAll('a[download], #copy-invite, #copy-challenge').forEach(el=>{
   el.addEventListener('click',()=>{
     const action=el.id || el.getAttribute('href').split('/').pop().split('-')[0];
     window.trackEvent?.('cookbook_action',{action,source,language:document.documentElement.lang});
   });
 });
 const phrase=()=>inp.value.trim()||inp.defaultValue;
 function setFont(n){g.font='italic '+n+'px Georgia, serif'}
 function wrap(text,max){
   const lines=[];let current='';
   for(const word of text.split(/\s+/u)){
     const next=current?current+' '+word:word;
     if(g.measureText(next).width<max){current=next;continue}
     if(current)lines.push(current);
     current='';
     for(const letter of Array.from(word)){
       if(g.measureText(current+letter).width>max){lines.push(current);current=''}
       current+=letter;
     }
   }
   if(current)lines.push(current);
   return lines;
 }
 function draw(){
   const navy='#19375a',red='#aa3724',cream='#fff9eb',yellow='#ffbd24';
   g.fillStyle=cream;g.fillRect(0,0,1080,1350);
   for(let i=0;i<30;i++)for(let j=0;j<2;j++){
     g.fillStyle=['#ffe2bf','#ec9770','#c6593c'][i%2+j];
     g.fillRect(i*36,j*36,36,36);g.fillRect(i*36,1278+j*36,36,36)
   }
   g.textAlign='center';g.fillStyle=red;g.font='bold 34px sans-serif';
   g.fillText(t('IN OUR KITCHEN','BEI UNS IN DER KÜCHE'),540,202);
   function ellipse(x,y,rx,ry,r,f){
     g.fillStyle=f;g.beginPath();g.ellipse(x,y,rx,ry,r,0,2*Math.PI);g.fill();
   }
   ellipse(470,344,61,24,.46,'#336049');ellipse(600,343,60,21,-.51,'#789039');
   ellipse(538,362,59,43,-.2,yellow);ellipse(520,351,22,6,-.46,'#fff0bd');
   const q=t('“','„')+phrase()+t('”','“');let size=117,lines=[];
   for(;size>=45;size-=2){setFont(size);lines=wrap(q,896);if(lines.length*size*1.14<=505) break}
   g.fillStyle=navy;
   lines.forEach((s,i)=>g.fillText(s,540,674+(i-(lines.length-1)/2)*size*1.14+size*.28,914));
   g.fillStyle=red;g.fillRect(463,994,154,4);
   g.fillStyle=navy;g.font='italic 46px Georgia, serif';
   g.fillText(t('What did your family say?','Was sagt ihr beim Kochen?'),540,1095);
   g.fillStyle=red;g.font='bold 32px sans-serif';g.fillText(route,540,1195);
   const preview=$('result');
   preview.alt=q;
   preview.src=c.toDataURL('image/png');
   $('save').href=preview.src;
 }
 draw();inp.addEventListener('input',()=>{draw();$('card-status').textContent=''});
 async function copy(s,status){
   const box=$(status);
   try{await navigator.clipboard.writeText(s);box.textContent=t('Copied. Paste into your chat.','Kopiert. Jetzt im Chat einfügen.')}
   catch{
     box.textContent=t('Select and copy the message.','Text markieren und kopieren.');
     const el=document.createElement('textarea');el.readOnly=true;el.rows=4;
     el.setAttribute('aria-label',t('Message to copy','Nachricht zum Kopieren'));el.value=s;box.append(el);el.select();
   }
 }
 $('copy-invite').onclick=()=>copy($('message').textContent,'invite-status');
 $('copy-challenge').onclick=()=>{
   const words=t('In our kitchen it’s “'+phrase()+'” What’s the line everyone in your family knows? Want to make your own three-recipe book?','Bei uns heißt es „'+phrase()+'“ Welchen Spruch kennt bei euch jeder? Habt ihr Lust auf ein eigenes Kochbuch mit drei Rezepten?');
   copy(words+' '+(link||t('I can send you the blank pages.','Ich kann dir die leeren Vorlagen schicken.')),'card-status');
 }
})();
