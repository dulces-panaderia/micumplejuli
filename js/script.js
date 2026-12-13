(function(){
  // ====== DATOS PARA COMPLETAR ======
  var WHATSAPP = '5493865510384';   // 549 + código de área + número, sin 0 ni 15
  var LUGAR    = 'Villa Ángela, Monte Bello, Tucumán';   // se usa para el botón de Google Maps
  var FECHA    = '2027-01-09T22:00:00-03:00';             // cuenta regresiva (hora Argentina)
  var ALIAS    = 'juulitello.mp';                          // alias de la sección de regalos
  // ==================================
  var $=function(s){return document.querySelector(s)};
  var splash=$('#splash'),started=false,done=false;
  function toast(t){var e=$('#toast');e.textContent=t;e.classList.add('on');setTimeout(function(){e.classList.remove('on')},2200)}

  // brillos en la portada
  var hero=$('#inicio'),fx=hero.querySelector('.fx');
  for(var i=0;i<9;i++){var s=document.createElement('i');s.className='sp';s.style.setProperty('--c',['#f6d77a','#fff3b0','#e2c4fa'][i%3]);
    s.style.cssText+='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:'+(-Math.random()*3)+'s;animation-duration:'+(2+Math.random()*3)+'s';fx.appendChild(s)}

  // revelado al hacer scroll
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12}):null;
  function reveals(){document.querySelectorAll('.rv').forEach(function(e,i){
    if(hero.contains(e)){setTimeout(function(){e.classList.add('in')},200+i*200)}else if(io){io.observe(e)}else e.classList.add('in')})}

  // música de fondo (arranca al tocar el sello)
  var bgm=$('#bgm'),mus=$('#mus'),musOn=false;bgm.volume=.7;
  function setMus(on){musOn=on;mus.classList.toggle('on',on);mus.setAttribute('aria-label',on?'Silenciar música':'Activar música');
    if(on){var p=bgm.play();if(p&&p.catch)p.catch(function(){musOn=false;mus.classList.remove('on')})}else bgm.pause()}
  mus.addEventListener('click',function(e){e.stopPropagation();setMus(!musOn)});
  document.addEventListener('visibilitychange',function(){if(document.hidden){bgm.pause()}else if(musOn){var p=bgm.play();if(p&&p.catch)p.catch(function(){})}});

  // apertura del sobre
  function finish(){if(done)return;done=true;document.body.classList.add('ready');splash.classList.add('out');document.body.classList.remove('locked');reveals();window.scrollTo(0,0)}
  function open(){
    if(started){finish();return}
    started=true;setMus(true);splash.classList.add('open');
    setTimeout(function(){splash.classList.add('go')},2000);
    setTimeout(finish,2600);
  }
  splash.addEventListener('click',open);
  $('#seal').addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});

  // cuenta regresiva
  var target=new Date(FECHA).getTime();
  function tick(){var t=Math.max(0,Math.floor((target-Date.now())/1000));
    $('#d').textContent=Math.floor(t/86400);$('#h').textContent=Math.floor(t%86400/3600);
    $('#mi').textContent=Math.floor(t%3600/60);$('#s').textContent=t%60}
  tick();setInterval(tick,1000);

  // calendario enero 2027 (el 1 cae viernes; semana desde lunes; 31 días)
  var cal=$('#cal'),html='';
  'LMXJVSD'.split('').forEach(function(l){html+='<div class="d h">'+l+'</div>'});
  for(var b0=0;b0<4;b0++)html+='<div class="d"></div>';
  for(var d=1;d<=31;d++)html+=d===9?'<div class="d me"><span>9</span></div>':'<div class="d">'+d+'</div>';
  cal.innerHTML=html;

  // enlaces
  var maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(LUGAR);
  $('#mapa').href=maps;$('#como').href=maps;
  $('#agenda').href='https://www.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Mis 15 años · Juli Tello')+
    '&dates=20270110T010000Z/20270110T050000Z&details='+encodeURIComponent('¡Te espero para celebrar mis 15 años! Dress code: elegante. El lila y dorado es de uso exclusivo de la quinceañera.')+
    '&location='+encodeURIComponent('Villa Ángela, Monte Bello')+'&sf=true&output=xml';

  // carrusel de fotos
  var trk=$('#trk'),sl=trk.children,dots=$('#dots'),cur=0,pause=0;
  for(var k=0;k<sl.length;k++){(function(k){var d=document.createElement('i');d.addEventListener('click',function(){go(k,true)});dots.appendChild(d)})(k)}
  function mark(){cur=Math.round(trk.scrollLeft/trk.clientWidth);for(var k=0;k<dots.children.length;k++)dots.children[k].classList.toggle('on',k===cur)}
  function go(k,user){if(user)pause=Date.now()+9000;k=(k+sl.length)%sl.length;trk.scrollTo({left:k*trk.clientWidth,behavior:'smooth'})}
  trk.addEventListener('scroll',function(){window.requestAnimationFrame(mark)},{passive:true});
  trk.addEventListener('pointerdown',function(){pause=Date.now()+9000});
  document.querySelector('.nv.p').addEventListener('click',function(){go(cur-1,true)});
  document.querySelector('.nv.n').addEventListener('click',function(){go(cur+1,true)});
  mark();
  if(!window.matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(function(){if(!document.hidden&&Date.now()>pause&&done)go(cur+1)},4200);

  // regalos
  $('#alias').textContent=ALIAS;
  $('#copy').addEventListener('click',function(){
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(ALIAS).then(function(){toast('Alias copiado')},function(){toast(ALIAS)})}else toast(ALIAS)});

  // invitación personalizada (?i=CODIGO  |  ?n=Nombre&p=3  |  #CODIGO) -> se crea con generador.html
  function dec(s){try{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';var t=decodeURIComponent(escape(atob(s)));var k=t.lastIndexOf('|');return{name:t.slice(0,k),n:parseInt(t.slice(k+1),10)}}catch(e){return null}}
  var q=new URLSearchParams(location.search),G=null;
  if(q.get('i'))G=dec(q.get('i'));
  else if(q.get('n'))G={name:q.get('n'),n:parseInt(q.get('p')||'1',10)};
  else if(location.hash.length>1)G=dec(location.hash.slice(1));
  if(!G&&window.INV_DEMO)G=window.INV_DEMO;
  if(G){G.name=String(G.name||'').trim().slice(0,80);G.n=Math.min(99,Math.max(1,G.n||1))}
  var personas='';
  if(G&&G.name){
    personas=G.n===1?'1 persona':G.n+' personas';
    $('#guestbox').hidden=false;$('#nbox').hidden=true;$('#gname').textContent=G.name;
    $('#gcount').textContent='Válida para '+personas;
    $('#lguest').textContent='Para '+G.name;
  }

  // confirmación por WhatsApp (el mensaje se arma con los datos del link)
  $('#f').addEventListener('submit',function(e){
    e.preventDefault();
    var t;
    if(G&&G.name){
      t='¡Hola! Confirmo la asistencia de '+G.name+' ('+personas+') a los 15 años de Juli Tello el sábado 9 de enero. ¡Nos vemos en la fiesta!';
    }else{
      var inp=$('#n'),n=inp.value.trim();
      if(!n){inp.focus();toast('Escribí tu nombre para confirmar');return}
      t='¡Hola! Soy '+n+' y confirmo mi asistencia a los 15 años de Juli Tello el sábado 9 de enero. ¡Nos vemos en la fiesta!';
    }
    window.open('https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(t),'_blank','noopener');
    toast('¡Gracias por confirmar!');
  });
})();
