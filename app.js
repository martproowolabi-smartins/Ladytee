
(function(){
  var NUM='2348145947116', root=document.documentElement;
  function wa(t){return 'https://wa.me/'+NUM+'?text='+encodeURIComponent(t)}
  document.querySelectorAll('[data-book],[data-msg]').forEach(function(a){
    var m=a.dataset.msg||(a.dataset.book?"Hello Lady Tee Creations, I'd like to book "+a.dataset.book+". My date and location: ":"Hello Lady Tee Creations, I'd like to make a booking. ");
    a.href=wa(m);a.target='_blank';a.rel='noopener';
  });


  var tabs=document.querySelectorAll('.tabs button');
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(x){x.setAttribute('aria-pressed',x===t)});
    document.querySelectorAll('.gallery button').forEach(function(b){b.hidden=!!t.dataset.f&&b.dataset.c.split(' ').indexOf(t.dataset.f)<0});
  })});
  var $=function(i){return document.getElementById(i)},now=new Date();
  $('pD').min=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
  $('send').addEventListener('click',function(){
    if($('pD').value&&!$('pD').checkValidity()){$('pD').reportValidity();return}
    var m="Hello Lady Tee Creations, I'd like to book.\nService: "+$('pS').value+"\nDate: "+($('pD').value||'not decided')+"\nWhere: "+$('pW').value+"\nArea: "+($('pA').value||'-')+"\nName: "+($('pN').value||'-');
    window.open('https://wa.me/'+NUM+'?text='+encodeURIComponent(m),'_blank','noopener');
  });
  var v=$('reel'),p=$('pause');
  function label(){p.textContent=v.paused?'Play':'Pause'}
  v.addEventListener('play',label);v.addEventListener('pause',label);
  p.addEventListener('click',function(){v.paused?v.play():v.pause()});
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){v.removeAttribute('autoplay');v.pause()}
  label();
  var lb=document.getElementById('lb'),im=document.getElementById('lbImg');
  document.querySelectorAll('.gallery button').forEach(function(b){b.addEventListener('click',function(){var p=b.querySelector('img');im.src=p.src;im.alt=p.alt;lb.showModal()})});
  document.getElementById('lbClose').addEventListener('click',function(){lb.close()});
})();

(function(){
  var root=document.documentElement,tb=document.getElementById('theme'),sel=document.getElementById('lang');
  function save(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function mark(){tb.setAttribute('aria-pressed',root.dataset.theme==='dark')}
  mark();
  tb.addEventListener('click',function(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';save('theme',root.dataset.theme);mark()});
  var T={"About": ["About", "Nípa wa", "Game da mu"], "Services": ["Wetin we dey do", "Àwọn iṣẹ́", "Ayyuka"], "Works done": ["Work wey we don do", "Iṣẹ́ tí a ti ṣe", "Ayyukan da muka yi"], "Customer reviews": ["Wetin customers talk", "Èrò àwọn oníbàárà", "Ra'ayoyin abokan ciniki"], "Contact": ["Contact", "Kàn sí wa", "Tuntuɓe mu"], "Book now": ["Book now", "Ṣètò báyìí", "Yi ajiya yanzu"], "More than": ["Pass", "Ju ìṣaralóge", "Fiye da"], "makeup.": ["makeup.", "lọ.", "kwalliya."], "View our work": ["See our work", "Wo iṣẹ́ wa", "Duba aikinmu"], "Bringing out the beauty already in you": ["We dey bring out the beauty wey dey inside you", "Mímú ẹwà tó wà nínú rẹ jáde", "Fito da kyan da ke tare da ke"], "Everything for your look, in one place": ["Everything for your look, for one place", "Gbogbo ohun fún ìrísí rẹ, níbìkan", "Duk abin da kike buƙata, a wuri ɗaya"], "Makeup": ["Makeup", "Ìṣaralóge", "Kwalliya"], "Photoshoots and video": ["Photoshoot and video", "Fọ́tò àti fídíò", "Hotuna da bidiyo"], "Wig installation": ["Wig installation", "Fífi wíìgì sórí", "Saka gashin wig"], "Nails": ["Nails", "Èékánná", "Farata"], "Home service": ["Home service", "Iṣẹ́ nílé", "Hidima a gida"], "Learn the craft": ["Learn the work", "Kọ́ iṣẹ́ náà", "Koyi sana'ar"], "What clients say": ["Wetin clients talk", "Ohun tí àwọn oníbàárà sọ", "Abin da abokan ciniki suka ce"], "Plan your look": ["Plan your look", "Ṣètò ìrísí rẹ", "Tsara kwalliyarki"], "Book your date": ["Book your date", "Ṣètò ọjọ́ rẹ", "Zaɓi ranarki"], "Service": ["Service", "Iṣẹ́", "Aiki"], "Date": ["Date", "Ọjọ́", "Rana"], "Where": ["Where", "Ibo", "Ina"], "Your name": ["Your name", "Orúkọ rẹ", "Sunanki"], "Area or address": ["Area or address", "Àdúgbò tàbí àdírẹ́sì", "Unguwa ko adireshi"], "Continue on WhatsApp": ["Continue for WhatsApp", "Tẹ̀síwájú lórí WhatsApp", "Ci gaba a WhatsApp"], "Book on WhatsApp": ["Book for WhatsApp", "Ṣètò lórí WhatsApp", "Yi ajiya ta WhatsApp"], "Your date is held only after a deposit.": ["We go hold your date only after you pay deposit.", "A ó di ọjọ́ rẹ mú lẹ́yìn owó ìdógò nìkan.", "Sai an biya kafin alkalami za a riƙe ranarki."], "All": ["All", "Gbogbo", "Duka"], "Bridal": ["Bride", "Ìyàwó", "Amarya"]},nodes=[],w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
  while((n=w.nextNode())){var k=n.nodeValue.trim();if(Object.prototype.hasOwnProperty.call(T,k))nodes.push([n,k])}
  function setLang(l){
    var i=['pcm','yo','ha'].indexOf(l);if(i<0)l='en';
    nodes.forEach(function(p){p[0].nodeValue=i<0?p[1]:T[p[1]][i]});
    root.lang=l;sel.value=l;save('lang',l);
  }
  sel.addEventListener('change',function(){setLang(sel.value)});
  var l='en';try{l=localStorage.getItem('lang')||'en'}catch(e){}
  setLang(l);
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})});
    root.classList.add('anim');
    document.querySelectorAll('h2').forEach(function(h){io.observe(h)});
  }
  var d=document.getElementById('lb');
  d.addEventListener('click',function(e){if(e.target===d)d.close()});
})();
