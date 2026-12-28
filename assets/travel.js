/* Getting from page to page. The header stays put; everything else on the page has weight.
   Leaving, each piece winds up a little and is flung off. Arriving, each swings in from the other side on a
   spring and settles. Which way depends on where you are going:
     along the menu   Portfolio, Resume, Contact sit side by side, so the pages pass left or right
     into a project   the page goes up and the project comes from below; coming back is the reverse
     home             the page drops away, and the home page itself pulls its logo and words out of the header
   Leaving the home page is done in index.html. Loaded in the head, before anything is drawn, so the next page can
   start off screen. Without session storage, or with reduced motion, links are just links. */
var Travel=(function(){
  var ROOT=new URL('..',document.currentScript.src),doc=document.documentElement,still=matchMedia('(prefers-reduced-motion: reduce)');
  var MENU=['portfolio','resume','contact'],TAKEN='samkp-travel',busy=false,running=[],pass=false,held='';
  function key(u){                   /* 'home', 'portfolio', 'd1' ... or null for somewhere else */
    if(u.origin!==ROOT.origin&&u.protocol!=='file:'||u.pathname.indexOf(ROOT.pathname)!==0)return null;
    var p=u.pathname.slice(ROOT.pathname.length).replace(/(^|\/)index(\.html)?$/,'$1').replace(/\.html$/,'').replace(/\/$/,'');
    return p===''?'home':/^(portfolio|resume|contact|consulting|precinct-map|matching-funds|daria-site|three-reasons|d1|buffers)$/.test(p)?p:null;
  }
  var here=key(location),came=null;
  function way(from,to){             /* which way things move, as [x, y] */
    if(to==='home')return [0,1];
    if(from==='home')return [0,-1];
    var a=MENU.indexOf(from),b=MENU.indexOf(to);
    if(a<0||b<0)return b<0?[0,-1]:[0,1];
    return b>a?[-1,0]:[1,0];
  }
  function bobs(){                   /* the header's idle drift, so it carries on where it was */
    return [].map.call(document.querySelectorAll('#mark,nav.quiet a'),function(e){
      return e.getAnimations().filter(function(a){return a.animationName;})[0]||null;});
  }
  function send(to,extra){           /* a note for the next page */
    var n={at:Date.now(),from:here,to:to};for(var k in extra||{})n[k]=extra[k];
    try{sessionStorage.setItem(TAKEN,JSON.stringify(n));}catch(e){}
  }
  try{came=JSON.parse(sessionStorage.getItem(TAKEN));sessionStorage.removeItem(TAKEN);}catch(e){}
  if(came&&(came.to!==here||Date.now()-came.at>9000||still.matches))came=null;

  /* the pieces of the page you can see: anything big and plain is taken apart into what is in it */
  var WHOLE='.win,.cv-entry,.card,.sheet,.ways li,.room .bit,.about,svg,iframe,img,details,p,h1,h2,h3,ul.key';
  function pieces(){
    var out=[],W=doc.clientWidth,H=innerHeight,top=document.querySelector('.top');
    function seen(el){
      if(/^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT|LINK|DIALOG)$/.test(el.tagName)||el===top||el.matches('.sr-only,.homeward,#landed'))return false;
      var c=getComputedStyle(el);if(c.display==='none')return false;
      if(c.visibility==='hidden'&&!doc.classList.contains('arriving'))return false;
      var r=el.getBoundingClientRect();
      return (r.width>1&&r.height>1&&r.bottom>-20&&r.top<H+20&&r.right>0&&r.left<W)||(!r.height&&el.children.length>0);
    }
    function open(el,deep){
      if(!seen(el))return;
      if(top&&el.contains(top)){[].forEach.call(el.children,function(k){open(k,deep);});return;}
      var r=el.getBoundingClientRect(),c=getComputedStyle(el),kids=[].filter.call(el.children,seen);
      var plain=c.backgroundColor==='rgba(0, 0, 0, 0)'&&c.backgroundImage==='none'&&c.boxShadow==='none';
      var words=[].some.call(el.childNodes,function(n){return n.nodeType===3&&n.data.trim();});
      if(deep<6&&plain&&!words&&kids.length&&!el.matches(WHOLE)&&(r.height>H*.3||!r.height||kids.length===1)){kids.forEach(function(k){open(k,deep+1);});return;}
      if(r.height)out.push({el:el,r:r});
    }
    [].forEach.call(document.body.children,function(k){open(k,0);});
    return out.slice(0,60);
  }
  function any(a,b){return a+Math.random()*(b-a);}
  function run(el,frames,o){o.fill='both';o.easing='linear';o.composite='add';var a=el.animate(frames,o);running.push(a);return a;}
  /* how far a piece has to go to be clear of the screen, that way */
  function clear(r,d){return d[0]?(d[0]<0?r.right:doc.clientWidth-r.left)+80:(d[1]<0?r.bottom:innerHeight-r.top)+80;}
  /* a piece leaves later the further it is from the side it goes out of */
  function turn(r,d){
    var W=doc.clientWidth,x=(r.left+r.width/2)/W,y=(r.top+r.height/2)/innerHeight,q=d[0]?(d[0]<0?x:1-x):(d[1]<0?y:1-y);
    return Math.max(0,Math.min(1,q));
  }
  function lock(on){                 /* nothing thrown may stretch the page or show a scrollbar */
    if(on){var bar=innerWidth-doc.clientWidth;held=document.body.style.paddingRight;doc.style.overflow='hidden';if(bar>0)document.body.style.paddingRight=bar+'px';}
    else{doc.style.overflow='';document.body.style.paddingRight=held;}
  }
  function out(d,then){
    var list=pieces(),last=0,W=doc.clientWidth,k=Math.min(1,W/900);
    lock(true);
    list.forEach(function(p){
      var far=clear(p.r,d),spin=any(5,13)*k*(Math.random()<.5?-1:1)*Math.min(1,320/Math.max(p.r.width,160)),wait=turn(p.r,d)*130+any(0,45),ms=any(400,480),f=[];
      for(var i=0;i<=24;i++){
        var t=i/24,q=-.045*Math.sin(Math.PI*Math.min(1,t/.42))*(t<.42?1:0)+Math.pow(Math.max(0,(t-.22)/.78),2.1);   /* wind up, then go */
        f.push({translate:(d[0]*far*q)+'px '+(d[1]*far*q)+'px',rotate:spin*Math.pow(t,1.6)+'deg'});
      }
      p.el.style.willChange='translate,rotate';
      run(p.el,f,{duration:ms,delay:wait});last=Math.max(last,wait+ms);
    });
    /* the header stays, or comes back into view if it had scrolled off, and the wordmark goes back to its place */
    var top=document.querySelector('.top'),mark=document.getElementById('mark'),up=-(top?top.getBoundingClientRect().top:0);
    if(top){
      if(Math.abs(up)>1)run(top,[{translate:'0px 0px'},{translate:'0px '+up*.75+'px',offset:.4},{translate:'0px '+up+'px'}],{duration:380});
      if(document.body.classList.contains('zoomed')){var z=top.animate([{opacity:0},{opacity:1}],{duration:380,fill:'both'});running.push(z);}
      if(mark&&mark.style.translate&&mark.style.translate!=='none'){
        var m=mark.style.translate.split(' ').map(parseFloat),s=mark.querySelector('img').style.rotate;
        run(mark,[{translate:'0px 0px'},{translate:(-m[0])+'px '+(-(m[1]||0))+'px'}],{duration:320});
        if(s)running.push(mark.querySelector('img').animate([{rotate:s},{rotate:'0rad'}],{duration:320,fill:'both'}));
      }
      var small=document.querySelector('.homeward');if(small)running.push(small.animate([{},{opacity:0}],{duration:200,fill:'both'}));
    }
    setTimeout(then,Math.min(660,last)+10);
  }
  function into(d,from){             /* d is the way things are moving, so they start on the side it comes from */
    var back=[-d[0],-d[1]],list=pieces(),W=doc.clientWidth,k=Math.min(1,W/900),last=null,end=0;
    lock(true);
    list.forEach(function(p){
      var far=clear(p.r,back),wait=turn(p.r,d)*190+any(0,60),stiff=any(62,92),soft=2*Math.sqrt(stiff)*.74,f=[],x=1,v=0,sp=70,a=any(5,11)*k*(Math.random()<.5?-1:1)*Math.min(1,320/Math.max(p.r.width,160)),w=0,N=66,T=1.15,S=T/N/8;
      for(var i=0;i<=N;i++){
        var rest=i/N<.75?1:1-Math.pow((i/N-.75)/.25,2)*(3-2*(i/N-.75)/.25);
        f.push({translate:(back[0]*far*x*rest)+'px '+(back[1]*far*x*rest)+'px',rotate:a*rest+'deg'});
        for(var j=0;j<8;j++){v+=(-stiff*x-soft*v)*S;x+=v*S;w+=(-sp*a-6.6*w)*S;a+=w*S;}
      }
      p.el.style.willChange='translate,rotate';
      var m=run(p.el,f,{duration:T*1000,delay:wait});if(wait>=end){end=wait;last=m;}
    });
    /* the gold line slides along to the page you are on */
    var on=document.querySelector('nav.quiet a[aria-current=page]'),was=from&&document.querySelectorAll('nav.quiet a')[MENU.indexOf(from)];
    if(on&&was&&was!==on){
      var A=was.getBoundingClientRect(),B=on.getBoundingClientRect();
      try{running.push(on.animate([{transformOrigin:'0 0',transform:'translateX('+(A.left-B.left)+'px) scaleX('+A.width/B.width+')'},{transformOrigin:'0 0',transform:'none'}],{duration:620,easing:'cubic-bezier(.3,1.35,.5,1)',pseudoElement:'::after'}));}catch(e){}
    }
    doc.classList.remove('arriving');
    if(last)last.finished.then(calm,function(){});else calm();
  }
  function calm(){                   /* everything exactly as the page itself has it */
    running.forEach(function(a){try{var e=a.effect&&a.effect.target;a.cancel();if(e&&!(a.effect.pseudoElement))e.style.willChange='';}catch(x){}});
    running=[];busy=false;lock(false);doc.classList.remove('arriving');
  }
  function go(url,a){                /* leave for url. a: the link, if there is one, so it is followed as a link */
    var u=new URL(url,location.href),to=key(u);
    function follow(){if(a){pass=true;a.click();pass=false;}else location.href=u.href;}
    if(!to||to===here&&u.pathname===location.pathname||still.matches||here==='home'){follow();return;}
    if(busy)return;busy=true;
    out(way(here,to),function(){
      send(to,{t:bobs().map(function(b){return b?b.currentTime:null;})});follow();
      setTimeout(function(){if(busy&&!document.hidden)calm();},6000);      /* the page never came: put this one back */
    });
  }
  function warm(e){                  /* fetch the next page while the pointer is on its way */
    var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.warm||a.target)return;
    var u=new URL(a.href,location.href),k=key(u);if(!k||k===here||!/^http/.test(u.protocol))return;
    a.warm=true;var l=document.createElement('link');l.rel='prefetch';l.href=u.href.split('#')[0];document.head.appendChild(l);
  }
  document.addEventListener('pointerover',warm,{passive:true});
  if(here!=='home')addEventListener('click',function(e){
    if(pass||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target&&a.target!=='_self'||a.hasAttribute('download'))return;
    var u=new URL(a.href,location.href),to=key(u);if(!to||to===here||still.matches)return;
    e.preventDefault();go(u.href,a);
  });
  addEventListener('pageshow',function(e){
    if(!e.persisted)return;
    calm();try{sessionStorage.removeItem(TAKEN);}catch(x){}
    if(here!=='home'&&!still.matches&&!document.body.classList.contains('zoomed')){busy=true;into([0,1]);}      /* the Back button: it drops back in */
  });
  if(came){
    var css=document.createElement('style');
    css.textContent='html.arriving{overflow:hidden}html.arriving body>:not(.top):not(.homeward):not(:has(>.top)){visibility:hidden!important}html.arriving body>:not(.top):not(.homeward):not(:has(>.top)) *{visibility:hidden!important}';
    document.head.appendChild(css);doc.classList.add('arriving','bare');
    /* until the paper texture has loaded, the flat color it averages out to, so the ground doesn't blink */
    css.textContent+='html.bare body.field{background:#CE4F1E}html.bare body.field::before{opacity:0}';
    var tex=new Image(),textured=function(){doc.classList.remove('bare');};tex.src=new URL('assets/texture.jpg',ROOT);tex.decode().then(textured,textured);
    setTimeout(function(){doc.classList.remove('arriving');},2600);        /* never leave a page blank */
    if(here!=='home')document.addEventListener('DOMContentLoaded',function(){
      var gone=(Date.now()-came.at);
      bobs().forEach(function(b,i){if(b&&came.t&&came.t[i]!=null)b.currentTime=came.t[i]+gone;});
      if(document.body.classList.contains('zoomed')||location.hash&&here==='portfolio'){doc.classList.remove('arriving');return;}
      busy=true;
      var near=[].filter.call(document.images,function(i){return i.getBoundingClientRect().top<innerHeight;}).map(function(i){i.loading='eager';return i.decode().catch(function(){});});
      Promise.race([Promise.all(near.concat(document.fonts.ready)),new Promise(function(f){setTimeout(f,450);})]).then(function(){
        requestAnimationFrame(function(){try{into(way(came.from,here),came.from);}catch(e){calm();}});
      });
    });
  }
  return {go:go,send:send,came:came,still:still};
})();
