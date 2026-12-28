/* the portfolio wall: what is on it, and how it is built and hung. Used by portfolio.html, and by the
   home page, which needs to know what the far end of the wormhole looks like. */
var Gallery=(function(){
/* ---- the work. Edit words here. ---- */
var PROJECTS={
  map:{who:'Election results and policy maps',say:'Berkeley elections by precinct since 2014, the big races across Alameda County, and 600-foot buffers around Berkeley childcare centers. Spin the globe for 2024 results in the Bay Area, Berkeley, and California.'},
  count:{who:'Berkeley City Council, D1, 2026',say:'Certified results of the ranked-choice count, from the Alameda County Registrar of Voters. Daria Wrubel won by 162 votes.',links:[['Watch the rounds','d1/index.html']]},
  cecilia:{name:'this campaign',who:'Berkeley City Council, D7, 2024',say:'I led Cecilia’s fundraising and parts of our student outreach, and helped her craft political and communications strategy to bridge the student-resident gap.',
    with:['SEIU 1021, UAW Region 6, California Working Families Party, Alameda County Green Party, Cal Young Democratic Socialists of America, East Bay Democratic Socialists of America, Our Revolution East Bay, Wellstone Democratic Renewal Club, Cal Berkeley Democrats, Berkeley People’s Alliance, Berkeley Tenants Union, Telegraph for People, ACCE Action, 350 Bay Area Action, REAL Action, Gen-Z for Change, Evolve California, LPAC, LGBTQ+ Victory Fund, Daily Californian Editorial Board','Pamela Y. Price, Nikki Fortunato Bas, Kate Harrison, Jovanka Beckles, Noelia Corzo, Ana Vasudeo, Leah Simon-Weisberg, Soli Alpert, Robin D. López, Victor Aguilar Jr., George Syrop, Alfred Twu']},
  kara:{name:'this campaign',who:'Oakland City Council, D2, 2025',say:'As Kara’s Communications Director, I helped Kara develop her personal narrative as a first-time candidate, and I developed all her graphic designs, website, and other communication materials.',
    with:['Alameda Labor Council, SEIU 1021, IFPTE 21, IAFF Local 55, OEA, ACCE, Oakland Rising Action, APEN Action, Wellstone Democratic Renewal Club, Sierra Club, California Working Families Party, CWA Strong, NUHW, East Bay Action, Oakland Tenants Union','AG Rob Bonta, Asm. Mia Bonta, Mayor Kevin Jenkins, Sup. Nikki Fortunato Bas']},
  gould:{name:'this campaign',who:'Emeryville City Council, 2024',say:'I built Sam’s messaging from scratch, then designed the logo, mailers, door hangers, and signs that carried it.',
    with:['Alameda Labor Council, UNITE HERE 2, IAFF Local 55, East Bay Stonewall Democratic Club, LYDEB, East Bay YIMBY, Moms Demand Action, East Bay for Everyone']},
  ousd:{who:'School board, Districts 2 and 4, 2026',say:'Mailer in English and Chinese for the Wellstone Democratic Renewal Club PAC.'},
  andrew:{who:'Berkeley City Council, D5, 2024',say:'Website and mailer design.',aside:'design work does not reflect my support'},
  daria:{name:'this campaign',who:'Berkeley City Council, D1, 2026',say:'I was Daria’s campaign manager, and in that role did communications, graphic design, web management, volunteer recruitment and management, PDI management and mailer targeting, and just about everything else it takes to run a winning local campaign.'},
  thao:{who:'Oakland, 2024',say:'Mailer design, in English and Chinese.',aside:'design work does not reflect my support'}
};
var FILM='Script, coordination, and production by Sam Kaplan Pettus. Videography, editing, and production by <a href="https://www.davesuchanek.com/">Dave Suchanek</a>.';
var W='assets/work-samples/',P='assets/portfolio/';
/* the eight frames: where each hangs (left, top, width in hundredths of the wall), what colour
   is behind the glass, where the opening sits inside its
   frame, and the shape of the opening when it isn't square. Every frame is cut from one real photograph */
var WINDOWS=[
  {id:'daria',name:"Daria Wrubel",frame:'kara',cap:"Daria Campaign Management and Comms",at:[1, 1, 30.5],back:'transparent',w:1100,h:1040,hole:[0,0,100,100],ar:1.0577,
    /* no frame: a little set that floats together, and opens into a gallery of its own (room, below).
       Laptop, door hanger, and a mailer going into a sketched mailbox */
    set:[['daria-website',0,3,68,-1.4],['daria-hanger',69,4,28,3],['daria-mailbox',8,41,58,.6]]},
  {id:'count',name:"District 1 results",cap:"D1 Ranked Choice Results",go:'d1/index.html',at:[35.5, 2.5, 41],back:'#081A44',w:1500,h:868,hole:[13.469,5.591,52.053,50.599],ar:1.7778,   /* a TV studio, on a TV */
    host:[71.5,15.4,4.4]},   /* him: left edge, width, and how far his feet stand up from the bottom */
  {id:'map',name:"Mapping Projects",frame:'kara',cap:"Mapping Projects",at:[81, 1, 17],back:'transparent',w:931,h:1293,hole:[0,0,100,100],ar:0.7200,
    /* an old globe with election results on it, which turns (globe.js). It opens into three maps, and each of those (go, below) opens its page */
    set:[['globe',0,0,100,0]]},
  {id:'kara',name:"Kara Murray-Badal",cap:"Kara for Oakland D2",at:[13, 81, 33],back:'transparent',w:1200,h:860,hole:[0,0,100,100],ar:1.3953,
    /* a set, like Daria's */
    set:[['kara-website',25.5,2,50,1.2],['kara-story',10,39,44,-1.6],['door-hanger',67,19,18.5,4]]},
  {id:'cecilia',name:"Cecilia Lunaparra",under:1,cap:"Cecilia for Berkeley D7",at:[53, 83, 35],back:'transparent',w:1023,h:560,hole:[0,0,100,100],ar:1.8268,
    set:[['cecilia-video',4.4,15.5,42.5,-.6],['back-to-back',54.2,12.5,40,1.8]]},   /* an open book; under: the picture lies beneath the pieces */
  /* other work: loose sets, like Kara's */
  {id:'gould',name:"Sam Gould",frame:'kara',cap:"Sam Gould for Emeryville",other:'Other work',at:[1, 131, 23.5],back:'transparent',w:1200,h:900,hole:[0,0,100,100],ar:1.3333,
    set:[['gould-yard-sign',55,1,43,2],['gould-mailer',0,5,62,-1.6],['gould-spread',36,45,63,1.2]]},
  {id:'ousd',name:"Oakland school board",frame:'kara',cap:"Oakland school board mailer",at:[28, 131, 20],back:'transparent',w:1000,h:850,hole:[0,0,100,100],ar:1.1765,
    set:[['ousd-mailer',25,41,74,1.8,'back'],['ousd-mailer',0,1,78,-1.8]]},
  {id:'andrew',name:"Todd Andrew",frame:'kara',cap:"Todd Andrew for Berkeley D5",at:[52, 131, 20.5],back:'transparent',w:1000,h:850,hole:[0,0,100,100],ar:1.1765,
    set:[['andrew-mac',0,3,49,0],['andrew-letter',43,0,57,2],['andrew-front',34,46,60,-1.6]]},
  {id:'thao',name:"No on the Thao recall",frame:'kara',cap:"No on the Thao recall",at:[76.5, 131, 20.5],back:'transparent',w:1000,h:850,hole:[0,0,100,100],ar:1.1765,
    set:[['thao-mailer',25,3,74,1.8,'back'],['thao-mailer',0,43,74,-2]]}
];
/* the collage. id, window, name, image, width, height, then inside the window:
   left, top, width (hundredths of the opening), tilt; extras. Later ones sit on top. */
var BITS=[
  /* Kara's pieces hang in her own gallery: middle of the piece across and down the screen (in hundredths), then width */
  ['kara-story','kara','Kara’s Story',P+'tv-kara-story.webp',1184,882,14.5,26,34,-1.2,{yt:'iKwJpISDKNo',bare:1}],
  ['door-hanger','kara','Door hanger',P+'kara-hanger.webp',329,925,33.3,31,12.5,2,{bare:1}],
  ['kara-mobile','kara','Mobile site in Chinese',W+'3.webp',287,600,66.2,23,9.5,-2],
  ['kara-website','kara','Website',P+'kara-computer.webp',1111,898,85,38,34,1,{bare:1}],
  ['bonta-mailer','kara','AG Bonta mailer',P+'kara-dem.webp',1147,793,12,77,28,-1.5,{back:P+'kara-dem-back.webp'}],
  ['coalition-mailer','kara','Coalition mailer',P+'kara-coalition.webp',1147,793,31,82,25,1.6],
  ['community-mailer','kara','Community mailer',W+'14.webp',858,600,49,87,21,-1.4],
  ['chinatown-hanger','kara','Chinatown mailer',P+'kara-chinatown.webp',1365,743,66.5,80,25,1.4,{back:P+'kara-chinatown-back.webp'}],
  ['kara-vision','kara','Kara’s Vision',P+'tv-kara-vision.webp',1184,882,87,78,28,.8,{yt:'LD3Ols5PFXg',bare:1}],
  ['kara-yard-sign','kara','Yard sign',P+'kara-sign.webp',1059,793,67.5,54,17,-1.6],
  ['back-to-back','cecilia','Back to back',P+'cecilia-back-to-back.webp',862,775,86,27,20,1.8],
  ['cecilia-video','cecilia','Cecilia Lunaparra for Berkeley District 7',P+'tv-cecilia.webp',1184,882,15.5,29,26,-.6,{yt:'KsRctf88LmQ',bare:1}],
  /* small snapshots: these files are only about 250 pixels wide, so they hang small */
  ['cec-forum','cecilia','Candidate forum',P+'photo-28.webp',248,158,10,71,14,-1.8],
  ['cec-party','cecilia','House party',P+'photo-25.webp',246,164,27,82,14,1.6],
  ['cec-coalition','cecilia','Coalition event',P+'photo-26.webp',226,228,43,76,12.5,-1.2],
  ['cec-rally','cecilia','Rally',P+'photo-23.webp',208,278,58,79,11,1.8],
  ['cec-team','cecilia','Field team',P+'photo-27.webp',252,175,74,80,14,-1.4],
  ['cec-night','cecilia','Election night',P+'photo-29.webp',241,260,90,66,11.5,-1.6],
  /* Daria's gallery, laid out like Kara's */
  ['daria-website','daria','Campaign website',P+'daria-laptop.webp',1190,710,13,20,25,-1.2,{bare:1}],
  ['three-reasons','daria','Three reasons',P+'daria-reasons.webp',1200,750,50,12,17,-1,{tool:'three-reasons/index.html',tag:'Scroll through it',say:'A section I designed for Daria’s campaign website. Scroll, and each reason slides up over the last.'}],
  ['daria-hanger','daria','Door hanger',P+'daria-hanger.webp',372,963,28.5,25,12,2,{bare:1,back:P+'daria-hanger-back.webp'}],
  ['daria-mailbox','daria','In the mail',P+'daria-mailbox.webp',809,819,89.5,24,20,.8,{bare:1}],
  ['office-website','daria','Council office website',P+'daria-office.webp',1265,706,69,14,24,1.2],
  ['brand-guide','daria','Brand guide',P+'daria-brand.webp',793,793,73,41,14,-1.6],
  ['daria-mailer','daria','Mayor Ishii mailer',P+'daria-mayor.webp',1248,962,10.5,59,20,1.4,{back:P+'daria-mayor-back.webp'}],
  ['families-mailer','daria','Berkeley families mailer',P+'daria-families.webp',1248,962,28,67,20,-1.4,{back:P+'daria-families-back.webp'}],
  ['tenants-mailer','daria','Tenants mailer',P+'daria-tenants.webp',1247,679,11.5,86,21,-1.2,{back:P+'daria-tenants-back.webp'}],
  ['maio-mailer','daria','Linda Maio mailer',P+'daria-maio.webp',1247,679,48,86,22,1.2],
  ['logo-sheet','daria','Logo sheet',P+'daria-logos.webp',1059,793,68.5,68,17,1.4],
  ['drop-flock','daria','Drop Flock page',P+'daria-flock.webp',1233,868,89,56,20,-1.4],
  ['matching-funds','daria','Matching-funds tool',W+'7.webp',1106,600,88,84,22,1.2,{tool:'matching-funds/index.html',say:'Berkeley’s public financing program asks contributors to sign a short receipt so their donation can be matched 6-to-1. Traditionally that meant printing, signing, scanning, and emailing it back. This form does the same thing online: fill it out, sign on your screen, and submit, no printer or scanner needed. After I designed this native, custom version, many campaigns in Berkeley started popping up with paid third-party versions. This copy is a demo, so nothing you type is sent or saved.'}],
  ['d1-final','count','The result',P+'d1-tv-race.webp',1160,820,0.000,0.000,58.000,0,{flat:1}],
  ['d1-precincts','count','By precinct',P+'d1-tv-map.webp',850,610,57.500,0.000,42.500,0,{flat:1}],
  ['d1-rounds','count','Round by round',P+'d1-tv-rounds.webp',850,220,57.500,53.333,42.500,0,{flat:1}],
  ['d1-lead','count','The call',P+'d1-tv-win.webp',2000,317,0.000,71.778,100.000,0,{flat:1}],
  /* the globe's gallery, laid out like Kara's */
  ['globe','map','Election results globe',P+'globe-results.webp',931,1293,50,16.5,13,0,{bare:1}],
  ['berkeley','map','Berkeley precincts',P+'map-old-2016.webp',1167,927,18.5,50,34,-1.4,{go:'precinct-map.html'}],
  ['county','map','County precincts',P+'map-old-county.webp',1167,927,81.5,50,34,1.4,{go:'precinct-map.html#county'}],
  ['buffers','map','Buffer zone analysis',P+'map-old-buffers.webp',1167,927,50,79,26,-.6,{go:'buffers/index.html'}],
  ['gould-mailer','gould','Mailer',P+'gould-front.webp',1027,793,15,46,41,-1.4,{back:P+'gould-back.webp'}],
  ['gould-spread','gould','Walk piece',P+'gould-walk.webp',1227,793,84,52,44,1.4],
  ['gould-yard-sign','gould','Yard sign',P+'gould-sign.webp',1227,793,50,85,30,-1],
  /* a gallery of one: it hangs large under the words */
  ['ousd-mailer','ousd','Mailer',P+'ousd-front.webp',1227,793,50,63,64,-1,{back:P+'ousd-back.webp'}],
  /* the Mac is a real one (credit at the foot of portfolio.html). Its screen shows the campaign website */
  ['andrew-mac','andrew','Campaign website',P+'andrew-imac.webp',1376,1401,14,28,24,0,{bare:1}],
  ['andrew-front','andrew','Mailer 1',P+'andrew-front.webp',1027,793,84,26,34,1.4,{back:P+'andrew-back.webp'}],
  ['andrew-letter','andrew','Mailer 2',P+'andrew-letter.webp',1027,793,17,77,34,-1.4,{back:P+'andrew-times.webp'}],
  ['andrew-housing','andrew','Mailer 3',P+'andrew-housing.webp',1027,793,82,76,34,-1,{back:P+'andrew-housing-back.webp'}],
  ['thao-mailer','thao','Mailer',P+'thao-front.webp',1227,793,50,63,64,-1,{back:P+'thao-inside.webp'}]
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
  if(v.set)v.view.style.overflow='visible';   /* loose things: nothing to crop them */
  (v.set||[]).forEach(function(q){          /* q: which piece, left, top, width, tilt, and 'back' to show its other side */
    var p=v.bits.filter(function(b){return b.id===q[0];})[0],m=document.createElement('img');
    m.src=q[5]?p.back:p.src;m.alt='';m.width=p.w;m.height=p.h;m.draggable=false;m.className='one';
    m.style.cssText='left:'+q[1]+'%;top:'+q[2]+'%;width:'+q[3]+'%;--a:'+q[4]+'deg';
    v.view.appendChild(m);q.el=m;q.w=p.w;q.h=p.h;
  });
  v.bits.forEach(function(p){
    var b=document.createElement('button');b.type='button';b.tabIndex=-1;
    b.className='bit'+(p.back?' two':'')+(p.bare?' bare':'')+(p.flat?' flat':'');
    b.setAttribute('aria-label',p.name);
    b.style.cssText='--a:'+p.a+'deg;left:'+p.at[0]+'%;top:'+p.at[1]+'%;width:'+p.at[2]+'%';
    var im=function(src,c){return '<img'+(c||'')+' src="'+src+'" alt="" width="'+p.w+'" height="'+p.h+'"'+(i>2?' loading="lazy"':'')+' draggable="false">';};
    b.innerHTML='<span class="turn">'+im(p.src)+(p.back?im(p.back,' class="back"'):'')+'</span>'+(p.go||p.tool?'<span class="tag">'+esc(p.tag||(p.tool?'Try the '+p.name.toLowerCase():p.name))+'</span>':'');
    if(!v.set)v.view.appendChild(b);p.el=b;
  });
  if(v.other){v.head=document.createElement('h2');v.head.className='other';
    v.head.innerHTML='<button type="button" aria-expanded="false">'+esc(v.other)+'</button>';v.open=false;sec=v;
    v.head.firstChild.onclick=function(){v.open=!v.open;hang();};wall.appendChild(v.head);}   /* a new section starts here, folded until its heading is clicked */
  v.sec=sec;
  if(PROJECTS[v.id].aside){var n=document.createElement('p');n.className='aside';n.style.setProperty('--d','-'+(i*2.3%7).toFixed(1)+'s');n.textContent='('+PROJECTS[v.id].aside+')';el.appendChild(n);v.aside=1;}   /* a floating bracket under the label */
  wall.appendChild(el);
  if(v.host)puppet(v);
});
hang();
}

/* him, on the studio floor. Same rules as the cutouts on the home page: he hangs off the pointer on a spring, flies,
   spins and bounces. The set is his room: he can't leave it, and he lands back on its floor and gets to his feet.
   Everything is in the set's own pixels; cx, cy is his middle and a his lean */
function puppet(v){
  var SPRING=130,GRIP=4,AIR=3,BOUNCE=.55,FAST=2200,ROOM=[.02,.03,.98];   /* left, top and right of the screen */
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

/* hang everything: by hand on a big screen, one column on a phone. Each row starts below whatever the row above
   really ends with, label included: the labels keep their size when the pictures shrink, so a fixed spot would overlap.
   at: left, top and width in hundredths of the wall; tops only count against the first piece of the same row */
function hang(){
  var u=wall.clientWidth/100,small=phone.matches,gap=small?36:26+1.4*u,foot=0,end=0,row=0,from=-99,PH={kara:[0,100],count:[0,100],map:[20,60],cecilia:[2,96],daria:[6,88],gould:[2,96],ousd:[6,88],andrew:[8,84],thao:[8,84]};
  WINDOWS.forEach(function(v){
    var x=v.at[0],w=v.at[2],fresh=small||v.at[1]-from>20,cap=v.el.querySelector('.cap');
    if(fresh){from=v.at[1];row=foot?foot+gap:small?0:from*u;}
    if(v.head){
      v.head.style.top=row+'px';end=Math.max(end,row+(small?14:6)*u);row+=small?64:36+4*u;
      v.head.firstChild.setAttribute('aria-expanded',v.open);
    }
    var shut=!!v.sec&&!v.sec.open;v.el.classList.toggle('shut',shut);
    if(shut){v.el.style.left=v.el.style.top=0;v.el.style.width=w+'%';return;}
    if(small){x=PH[v.id][0];w=PH[v.id][1];}
    var t=small?row:row+(v.at[1]-from)*u;
    v.el.style.left=x+'%';v.el.style.width=w+'%';v.el.style.top=t+'px';
    foot=Math.max(foot,t+w*u*v.h/v.w+(cap?cap.offsetHeight+10:0)+(v.aside?small?64:44:0));
    end=Math.max(end,foot+(small?20:12));
  });
  wall.style.height=end+'px';
}

/* make sure the section this piece hangs in is open */
function unfold(v){if(v.sec&&!v.sec.open){v.sec.open=true;hang();}}

return {unfold:unfold,PROJECTS:PROJECTS,WINDOWS:WINDOWS,BITS:BITS,FILM:FILM,build:build,hang:hang};
})();
