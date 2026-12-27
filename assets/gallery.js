/* the portfolio wall: what is on it, and how it is built and hung. Used by portfolio.html, and by the
   home page, which needs to know what the far end of the wormhole looks like. */
var Gallery=(function(){
/* ---- the work. Edit words here. ---- */
var PROJECTS={
  terrain:{who:'Independent research, ongoing',say:'An open-source tool evaluating strategic labor leverage across all 3,143 U.S. counties.',links:[['Open Terrain','https://laborterrain.org'],['Jobs board','https://laborterrain.org/output/jobs.html']]},
  map:{who:'Election results and policy maps',say:'Berkeley elections by precinct since 2014, the big races across Alameda County, and 600-foot buffers around Berkeley childcare centers. 1915 base map: U.S. Geological Survey.'},
  count:{who:'Berkeley City Council, D1, 2026',say:'Certified results of the ranked-choice count, from the Alameda County Registrar of Voters. Daria Wrubel won by 162 votes.',links:[['Watch the rounds','d1/index.html']]},
  cecilia:{name:'this campaign',who:'Berkeley City Council, D7, 2024',say:'Berkeley’s toughest turnout district. On staff, I ran the money and the student field program — and we won.',did:['Fundraising & a citywide donor network','Student field & turnout program','Policy & senior campaign strategy'],
    with:['SEIU 1021, UAW Region 6, California Working Families Party, Alameda County Green Party, Cal Young Democratic Socialists of America, East Bay Democratic Socialists of America, Our Revolution East Bay, Wellstone Democratic Renewal Club, Cal Berkeley Democrats, Berkeley People’s Alliance, Berkeley Tenants Union, Telegraph for People, ACCE Action, 350 Bay Area Action, REAL Action, Gen-Z for Change, Evolve California, LPAC, LGBTQ+ Victory Fund, Daily Californian Editorial Board','Pamela Y. Price, Nikki Fortunato Bas, Kate Harrison, Jovanka Beckles, Noelia Corzo, Ana Vasudeo, Leah Simon-Weisberg, Soli Alpert, Robin D. López, Victor Aguilar Jr., George Syrop, Alfred Twu']},
  kara:{name:'this campaign',who:'Oakland City Council, D2, 2025',say:'Full identity and comms for a first-time candidate in a crowded six-way special.',did:['Logo & full visual identity','Door hangers, including bilingual Chinatown','Digital ad program','Mail, yard signs & AAPI materials'],
    with:['Alameda Labor Council, SEIU 1021, IFPTE 21, IAFF Local 55, OEA, ACCE, Oakland Rising Action, APEN Action, Wellstone Democratic Renewal Club, Sierra Club, California Working Families Party, CWA, Strong NUHW, East Bay Action, Oakland Tenants Union','AG Rob Bonta, Asm. Mia Bonta, Mayor Kevin Jenkins, Sup. Nikki Fortunato Bas']},
  gould:{name:'this campaign',who:'Emeryville City Council, 2024',say:'Messaging built from zero, then the print program to carry it.',did:['Messaging strategy from scratch','Logo & wordmark','Door hangers, mailers & signage'],
    with:['Alameda Labor Council, UNITE HERE 2, IAFF Local 55, East Bay Stonewall Democratic Club, LYDEB, East Bay YIMBY, Moms Demand Action, East Bay for Everyone']},
  daria:{name:'this campaign',who:'Berkeley City Council, D1, 2026',say:'Logo, brand system, and the campaign website.',did:['Logo & visual identity','Website + matching-funds tool','Launch collateral']},
  thao:{who:'Against the recall of Mayor Sheng Thao, Oakland',say:''}
};
var FILM='Script, coordination, and production by Sam Kaplan Pettus. Videography, editing, and production by <a href="https://www.davesuchanek.com/">Dave Suchanek</a>.';
var W='assets/work-samples/',P='assets/portfolio/';
/* the eight frames: where each hangs (left, top, width in hundredths of the wall), what colour
   is behind the glass, where the opening sits inside its
   frame, and the shape of the opening when it isn't square. Every frame is cut from one real photograph */
var WINDOWS=[
  {id:'daria',name:"Daria Wrubel",frame:'kara',cap:"Daria Campaign Management and Comms",at:[7, 1, 35],back:'transparent',w:1100,h:1040,hole:[0,0,100,100],ar:1.0577,
    /* no frame: a little set that floats together, and opens into a gallery of its own (room, below).
       Laptop, door hanger, and a mailer going into a sketched mailbox */
    set:[['daria-website',0,3,68,-1.4],['daria-hanger',69,4,28,3],['daria-mailbox',8,41,58,.6]]},
  {id:'count',name:"District 1 results",cap:"D1 Ranked Choice Results",at:[53, 4, 45],back:'#081A44',w:1294,h:767,hole:[17.728,12.366,47.572,45.143],ar:1.7778,
    host:[65.5,11.6,16.6]},   /* him: left edge, width, and how far his feet stand up from the bottom */
  {id:'terrain',name:"Terrain",paper:'paper',cap:"Personal Labor Research",at:[12, 39, 27],back:'transparent',w:1200,h:1440,hole:[0,0,100,100],ar:.8333},
  {id:'map',name:"Mapping Projects",frame:'kara',cap:"Mapping Projects",at:[63, 39, 21.5],back:'transparent',w:931,h:1293,hole:[0,0,100,100],ar:0.7200,
    /* an old globe with the Bay Area on it. It opens into three maps, and each of those (go, below) opens its page */
    set:[['globe',0,0,100,0]]},
  {id:'kara',name:"Kara Murray-Badal",cap:"Kara for Oakland D2",at:[4, 81, 44],back:'transparent',w:1200,h:860,hole:[0,0,100,100],ar:1.3953,
    /* a set, like Daria's */
    set:[['kara-website',25.5,2,50,1.2],['kara-story',10,39,44,-1.6],['door-hanger',67,19,18.5,4]]},
  {id:'cecilia',name:"Cecilia Lunaparra",paper:'book',under:1,cap:"Cecilia for Berkeley D7",at:[52, 83.5, 43],back:'transparent',w:1023,h:560,hole:[0,0,100,100],ar:1.8268},   /* an open book; under: the picture lies beneath the pieces */
  {id:'gould',name:"Sam Gould",cap:"Sam Gould for Emeryville",other:'Other work',at:[8, 130, 46],back:'#0F2B52',w:1460,h:891,hole:[29.247,9.315,41.096,78.451],ar:0.8584},
  {id:'thao',name:"Sheng Thao recall",cap:"No on the Thao recall",at:[62, 130, 24.5],back:'#F3EAD6',w:683,h:790,hole:[18.448,11.266,62.518,76.329],ar:0.7081}
];
/* the collage. id, window, name, image, width, height, then inside the window:
   left, top, width (hundredths of the opening), tilt; extras. Later ones sit on top. */
var BITS=[
  ['terrain-jobs-board','terrain','Jobs board',P+'paper-jobs.webp',1000,1294,5.99,6.29,83.33,2.7],
  ['terrain-method','terrain','How the model works',P+'paper-method.webp',1000,1294,9.94,4.04,83.33,-1.9],
  ['terrain-theory','terrain','Theory of change',P+'paper-theory.webp',1000,1294,7.13,5.68,83.33,1.4],
  ['terrain-spread','terrain','Every county, by leverage',P+'paper-results.webp',1000,1294,9.10,4.55,83.33,-0.9],
  ['terrain-paper','terrain','Working paper',P+'paper-cover.webp',1000,1294,8.16,5.10,83.33,0.2],
  /* Kara's pieces hang in her own gallery: middle of the piece across and down the screen (in hundredths), then width */
  ['kara-story','kara','Kara’s Story',P+'tv-kara-story.webp',1184,882,14.5,26,34,-1.2,{yt:'iKwJpISDKNo',bare:1}],
  ['door-hanger','kara','Door hanger',P+'kara-hanger.webp',329,925,33.3,31,12.5,2,{bare:1}],
  ['kara-mobile','kara','Mobile site in Chinese',W+'3.webp',287,600,66.2,23,9.5,-2],
  ['kara-website','kara','Website',P+'kara-computer.webp',1111,898,85,38,34,1,{bare:1}],
  ['bonta-mailer','kara','AG Bonta mailer',W+'9.webp',867,600,12,77,28,-1.5,{back:W+'10.webp'}],
  ['coalition-mailer','kara','Coalition mailer',W+'8.webp',853,600,31,82,25,1.6],
  ['community-mailer','kara','Community mailer',W+'14.webp',858,600,49,87,21,-1.4],
  ['chinatown-hanger','kara','Chinatown door hanger',W+'12.webp',1063,600,66.5,80,25,1.4,{back:W+'13.webp'}],
  ['kara-vision','kara','Kara’s Vision',P+'tv-kara-vision.webp',1184,882,87,78,28,.8,{yt:'LD3Ols5PFXg',bare:1}],
  ['kara-yard-sign','kara','Yard sign',W+'11.webp',783,600,67.5,54,17,-1.6],
  ['back-to-back','cecilia','Back to back',P+'cecilia-back-to-back.webp',862,775,54.2,12.5,40,1.8],
  ['cecilia-video','cecilia','Cecilia Lunaparra for Berkeley District 7',P+'tv-cecilia.webp',1184,882,4.4,15.5,42.5,-.6,{yt:'KsRctf88LmQ',bare:1}],
  /* Daria's gallery, laid out like Kara's */
  ['daria-website','daria','Campaign website',P+'daria-laptop.webp',1190,710,13,20,25,-1.2,{bare:1}],
  ['daria-hanger','daria','Door hanger',P+'daria-hanger.webp',372,963,28.5,25,12,2,{bare:1,back:P+'daria-hanger-back.webp'}],
  ['daria-mailbox','daria','In the mail',P+'daria-mailbox.webp',809,819,89.5,24,20,.8,{bare:1}],
  ['office-website','daria','Council office website',P+'daria-office.webp',1265,706,69,14,24,1.2],
  ['brand-guide','daria','Brand guide',W+'22.webp',717,600,73,41,16,-1.6],
  ['daria-mailer','daria','Mayor Ishii mailer',P+'daria-mayor.webp',1248,962,10.5,59,20,1.4,{back:P+'daria-mayor-back.webp'}],
  ['families-mailer','daria','Berkeley families mailer',P+'daria-families.webp',1248,962,28,67,20,-1.4,{back:P+'daria-families-back.webp'}],
  ['tenants-mailer','daria','Tenants mailer',P+'daria-tenants.webp',1247,679,11.5,86,21,-1.2,{back:P+'daria-tenants-back.webp'}],
  ['maio-mailer','daria','Linda Maio mailer',P+'daria-maio.webp',1247,679,48,86,22,1.2],
  ['logo-sheet','daria','Logo sheet',W+'21.webp',820,600,68.5,68,17,1.4],
  ['drop-flock','daria','Drop Flock page',P+'daria-flock.webp',1233,868,89,56,20,-1.4],
  ['matching-funds','daria','Matching-funds tool',W+'7.webp',1106,600,88,84,22,1.2],
  ['d1-final','count','The result',P+'d1-tv-race.webp',1160,820,0.000,0.000,58.000,0,{flat:1}],
  ['d1-precincts','count','By precinct',P+'d1-tv-map.webp',850,610,57.500,0.000,42.500,0,{flat:1}],
  ['d1-rounds','count','Round by round',P+'d1-tv-rounds.webp',850,220,57.500,53.333,42.500,0,{flat:1}],
  ['d1-lead','count','The call',P+'d1-tv-win.webp',2000,317,0.000,71.778,100.000,0,{flat:1}],
  /* the globe's gallery, laid out like Kara's */
  ['globe','map','Bay Area globe',P+'map-globe-bay.webp',931,1293,50,16.5,13,0,{bare:1}],
  ['berkeley','map','Berkeley precincts',P+'map-old-2016.webp',1167,927,18.5,50,34,-1.4,{go:'precinct-map.html'}],
  ['county','map','County precincts',P+'map-old-county.webp',1167,927,81.5,50,34,1.4,{go:'precinct-map.html#county'}],
  ['buffers','map','Buffer zone analysis',P+'map-old-buffers.webp',1167,927,50,79,26,-.6,{go:'buffers/index.html'}],
  ['gould-mailer','gould','Campaign mailer',W+'5.webp',772,600,-12,-2,106,-1.2],
  ['gould-yard-sign','gould','Yard sign',W+'16.webp',913,600,50,-2,57,1.2],
  ['gould-mailer-back','gould','Campaign mailer, other side',W+'6.webp',777,600,49,31,57,1.6],
  ['gould-spread','gould','Mailer spread',W+'15.webp',909,600,-3,66,106,-1.4],
  ['thao-back','thao','Mailer, inside',W+'18.webp',915,600,-4,48,108,1.6],
  ['thao-front','thao','Mailer',W+'17.webp',920,600,-3,-1,107,-1.4]
].map(function(p){var o={id:p[0],win:p[1],name:p[2],src:p[3],w:p[4],h:p[5],at:[p[6],p[7],p[8]],a:p[9]};for(var k in p[10]||{})o[k]=p[10][k];return o;});

var wall=null,phone=matchMedia('(max-width:760px)');
function pc(n){return (n*100).toFixed(2)+'% ';}
function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;');}

function build(el){
wall=el;var sec=null;
WINDOWS.forEach(function(v,i){
  var el=document.createElement('div'),R=function(n){return ((i*7919+n*104729+331)%1000)/1000;};   /* steady "random" */
  el.className='win'+(v.under?' under':'');
  el.style.cssText='--back:'+v.back+';--t:'+(6+R(1)*3.5).toFixed(1)+'s;--d:-'+(R(2)*9).toFixed(1)+'s;--x:'+((R(3)-.5)*14).toFixed(1)+'px;--y:'+(5+R(4)*4).toFixed(1)+'px';
  el.innerHTML='<div class="float"><div class="box"><div class="view" style="left:'+(v.hole[0]-.2)+'%;top:'+(v.hole[1]-.2)+'%;width:'+(v.hole[2]+.4)+'%;height:'+(v.hole[3]+.4)+'%'+(v.round?';border-radius:50%':'')+(v.clip?';clip-path:polygon('+v.clip.map(function(q){return pc(q[0])+pc(q[1]);}).join(',')+')':'')+'"></div>'+
    '<img class="wood" src="'+P+'frames/'+(v.frame||v.id)+'.webp" alt="" width="'+v.w+'" height="'+v.h+'"'+(v.frame?' style="aspect-ratio:'+v.w+'/'+v.h+'"':'')+' draggable="false">'+
    (v.guy?'<img class="guy" src="assets/sam-sticker.webp" alt="" width="433" height="1200" style="left:'+v.guy[0]+'%;bottom:'+v.guy[1]+'%;width:'+v.guy[2]+'%">':'')+
    '</div><button type="button" class="open"></button>'+(v.host?'<div class="host" style="left:'+v.host[0]+'%;width:'+v.host[1]+'%"><img src="assets/sam-sticker.webp" alt="" width="433" height="1200" draggable="false"></div>':'')+'</div><span class="cap">'+esc(v.cap||v.name)+'</span>';
  v.el=el;v.box=el.querySelector('.box');v.view=el.querySelector('.view');v.btn=el.querySelector('.open');
  v.btn.setAttribute('aria-label',v.name+'. '+PROJECTS[v.id].who);
  v.bits=BITS.filter(function(b){return b.win===v.id;});
  (v.set||[]).forEach(function(q){          /* q: which piece, left, top, width, tilt */
    var p=v.bits.filter(function(b){return b.id===q[0];})[0],m=document.createElement('img');
    m.src=p.src;m.alt='';m.width=p.w;m.height=p.h;m.draggable=false;m.className='one';
    m.style.cssText='left:'+q[1]+'%;top:'+q[2]+'%;width:'+q[3]+'%;--a:'+q[4]+'deg';
    v.view.appendChild(m);q.el=m;q.w=p.w;q.h=p.h;
  });
  v.bits.forEach(function(p){
    var b=document.createElement('button');b.type='button';b.tabIndex=-1;
    b.className='bit'+(p.back?' two':'')+(p.bare?' bare':'')+(p.flat?' flat':'');
    b.setAttribute('aria-label',p.name);
    b.style.cssText='--a:'+p.a+'deg;left:'+p.at[0]+'%;top:'+p.at[1]+'%;width:'+p.at[2]+'%';
    var im=function(src,c){return '<img'+(c||'')+' src="'+src+'" alt="" width="'+p.w+'" height="'+p.h+'"'+(i>2?' loading="lazy"':'')+' draggable="false">';};
    b.innerHTML='<span class="turn">'+im(p.src)+(p.back?im(p.back,' class="back"'):'')+'</span>'+(p.go?'<span class="tag">'+esc(p.name)+'</span>':'');
    if(!v.set)v.view.appendChild(b);p.el=b;
  });
  if(v.other){v.head=document.createElement('h2');v.head.className='other';
    v.head.innerHTML='<button type="button" aria-expanded="false">'+esc(v.other)+'</button>';v.open=false;sec=v;
    v.head.firstChild.onclick=function(){v.open=!v.open;hang();};wall.appendChild(v.head);}   /* a new section starts here, folded until its heading is clicked */
  v.sec=sec;
  wall.appendChild(el);
  if(v.host)puppet(v);
});
hang();
}

/* him, on the studio floor. Same rules as the cutouts on the home page: he hangs off the pointer on a spring, flies,
   spins and bounces. The set is his room: he can't leave it, and he lands back on its floor and gets to his feet.
   Everything is in the set's own pixels; cx, cy is his middle and a his lean */
function puppet(v){
  var SPRING=130,GRIP=4,AIR=3,BOUNCE=.55,FAST=2200,ROOM=[.03,.02,.97];   /* left, top and right of the set */
  var el=v.el.querySelector('.host'),still=matchMedia('(prefers-reduced-motion: reduce)');
  var W=1,H=1,hx=1,hy=1,I=1,bx=0,by=0,cx=0,cy=0,vx=0,vy=0,a=0,w=0,out=false,down=0,held=null,raf=0,last=0;
  el.style.bottom='calc('+v.host[2]+'% + var(--lab,0px))';
  function survey(){
    var old=W;W=v.box.offsetWidth||1;H=v.box.offsetHeight||1;hx=el.offsetWidth*.42;hy=el.offsetHeight/2;I=(hx*hx+hy*hy)/3;
    var x=cx-bx,y=cy-by;bx=el.offsetLeft+el.offsetWidth/2;by=el.offsetTop+hy;cx=bx+x*W/old;cy=by+y*W/old;
  }
  function draw(){el.style.transform='translate('+((cx-bx)/W*100/v.host[1]*100).toFixed(3)+'%,'+(cy-by).toFixed(1)+'px) rotate('+a.toFixed(4)+'rad)';}
  function lean(){return Math.atan2(Math.sin(a),Math.cos(a));}
  function edge(nx,ny,at){           /* one side of the room: push him back in by his deepest corner */
    var c=Math.cos(a),s=Math.sin(a),far=-1e9,px=0,py=0;
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){
      var X=q[0]*hx*c-q[1]*hy*s,Y=q[0]*hx*s+q[1]*hy*c,d=at-((cx+X)*nx+(cy+Y)*ny);
      if(d>far){far=d;px=X;py=Y;}
    });
    if(far<=0)return false;
    cx+=nx*far;cy+=ny*far;
    var into=(vx-w*py)*nx+(vy+w*px)*ny;if(into>=0)return true;
    var arm=px*ny-py*nx,hit=-(1+(into<-60?BOUNCE:0))*into/(1+arm*arm/I);
    vx+=hit*nx;vy+=hit*ny;w+=arm*hit/I;
    return true;
  }
  function step(t){
    if(held){
      var c=Math.cos(a),s=Math.sin(a),rx=held.gx*c-held.gy*s,ry=held.gx*s+held.gy*c;
      var fx=SPRING*(held.px-cx-rx)-GRIP*(vx-w*ry),fy=SPRING*(held.py-cy-ry)-GRIP*(vy+w*rx);
      vx+=(fx-AIR*vx)*t;vy+=(fy-AIR*vy)*t;w+=((rx*fy-ry*fx)/I-1.2*w)*t;
    }else{
      vy+=H*3.6*t;vx-=.3*vx*t;w-=.5*w*t;
      if(down>0){vx-=5*vx*t;if(Math.hypot(vx,vy)<H*.9)w-=(70*lean()+11*w)*t;}   /* on the floor and slowing: up he gets */
    }
    var q=Math.hypot(vx,vy);if(q>FAST){vx*=FAST/q;vy*=FAST/q;}
    w=Math.max(-18,Math.min(18,w));cx+=vx*t;cy+=vy*t;a+=w*t;
    edge(1,0,ROOM[0]*W);edge(-1,0,-ROOM[2]*W);edge(0,1,ROOM[1]*H);
    down=edge(0,-1,-(by+hy))?.12:down-t;
  }
  function frame(now){
    var t=Math.min(.034,Math.max(0,(now-last)/1000)),n=Math.max(1,Math.ceil(t*240));last=now;
    for(var i=0;i<n;i++)step(t/n);
    if(!held&&down>0&&Math.abs(lean())<.012&&Math.abs(w)<.12&&Math.abs(vx)<6&&Math.abs(vy)<30)return rest();
    draw();raf=requestAnimationFrame(frame);
  }
  function rest(){cancelAnimationFrame(raf);raf=0;cy=by;a=w=vx=vy=0;out=false;draw();el.classList.remove('air');}
  function at(e){var b=v.box.getBoundingClientRect(),k=b.width/W||1;return [(e.clientX-b.left)/k,(e.clientY-b.top)/k];}
  var press=null;
  el.addEventListener('pointerdown',function(e){
    if(press||e.button!==0)return;
    survey();press={id:e.pointerId,x:e.clientX,y:e.clientY,at:at(e)};
    try{el.setPointerCapture(e.pointerId);}catch(err){}
  });
  el.addEventListener('pointermove',function(e){
    if(!press||e.pointerId!==press.id)return;
    var p=at(e);
    if(!held){
      if(Math.hypot(e.clientX-press.x,e.clientY-press.y)<5)return;
      var dx=press.at[0]-cx,dy=press.at[1]-cy,c=Math.cos(a),s=Math.sin(a);
      held={gx:dx*c+dy*s,gy:dy*c-dx*s};
      if(Math.hypot(held.gx,held.gy)<hy*.4)held.gy=-hy*.4;   /* held dead centre he would never swing */
      out=true;el.classList.add('held','air');v.el.style.zIndex=9;
      if(!still.matches&&!raf){last=performance.now();raf=requestAnimationFrame(frame);}
    }
    held.px=p[0];held.py=p[1];
    if(still.matches){cx=Math.max(ROOM[0]*W+hx,Math.min(ROOM[2]*W-hx,p[0]));draw();}   /* no swinging: he just slides along the floor */
  });
  function drop(e){
    if(!press||e.pointerId!==press.id)return;
    press=null;var was=held;held=null;el.classList.remove('held');v.el.style.zIndex='';
    if(!was){if(e.type==='pointerup'&&!document.body.classList.contains('zoomed'))v.btn.click();return;}
    if(still.matches)rest();
  }
  el.addEventListener('pointerup',drop);el.addEventListener('pointercancel',drop);
  el.addEventListener('click',function(e){e.stopPropagation();});
  addEventListener('resize',function(){if(cx||cy){survey();if(!out)cy=by;draw();}});
  survey();cx=bx;cy=by;
}

/* hang everything: by hand on a big screen, one column with the small ones paired on a phone */
function hang(){
  var u=wall.clientWidth/100,end=0,y=0,small=phone.matches,PH={terrain:[10,80],kara:[0,100],count:[0,100],map:[20,60],cecilia:[2,96],daria:[6,88],gould:[0,100],thao:[17,66]};
  WINDOWS.forEach(function(v){
    var x=v.at[0],t=v.at[1],w=v.at[2];
    if(v.head){
      if(small)y+=22;var ht=small?y-16:t-7;v.head.style.top=ht*u+'px';end=Math.max(end,ht+(small?14:6));
      v.head.firstChild.setAttribute('aria-expanded',v.open);
    }
    var shut=!!v.sec&&!v.sec.open;v.el.classList.toggle('shut',shut);
    if(shut){v.el.style.left=v.el.style.top=0;v.el.style.width=w+'%';return;}
    if(small){x=PH[v.id][0];w=PH[v.id][1];t=y;y+=w*v.h/v.w+16;}
    v.el.style.left=x+'%';v.el.style.width=w+'%';v.el.style.top=t*u+'px';
    end=Math.max(end,t+w*v.h/v.w+(small?10:4));
  });
  wall.style.height=end*u+'px';
}

/* make sure the section this piece hangs in is open */
function unfold(v){if(v.sec&&!v.sec.open){v.sec.open=true;hang();}}

return {unfold:unfold,PROJECTS:PROJECTS,WINDOWS:WINDOWS,BITS:BITS,FILM:FILM,build:build,hang:hang};
})();
