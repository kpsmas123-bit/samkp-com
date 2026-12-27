/* The wordmark hangs off the pointer on a spring, flies when let go, bounces off the sides and top of
   the page and the top of the menu row, then rights itself and drifts on. A plain click still goes home.
   Positions are in page coordinates, so it scrolls with the page. */
(function(){
  var SPRING=130,GRIP=4,AIR_HELD=3,AIR_FREE=.45,BOUNCE=.82,TOP_SPEED=2600,SLACK=6,ROOM=8;
  var el=document.getElementById('mark'),menu=document.querySelector('nav.quiet');
  if(!el||!menu)return;
  /* a small copy of the wordmark drifts in the top right whenever the real one is out of sight */
  var home=document.createElement('a'),small=el.querySelector('img').cloneNode();
  home.className='homeward';home.href=el.getAttribute('href');home.appendChild(small);document.body.appendChild(home);
  new IntersectionObserver(function(seen){home.classList.toggle('show',!seen[seen.length-1].isIntersecting);}).observe(el);
  var face=el.querySelector('img'),still=matchMedia('(prefers-reduced-motion: reduce)');
  var x=0,y=0,bx=0,by=0,cx=0,cy=0,vx=0,vy=0,a=0,w=0,hx=1,hy=1,inertia=1;
  var awake=false,grab=null,press=null,dragged=false,raf=0,last=0,slow=0;

  function survey(){
    hx=face.offsetWidth/2;hy=face.offsetHeight/2;inertia=(hx*hx+hy*hy)/3;
    var f=face.getBoundingClientRect();
    cx=f.left+f.width/2+scrollX;cy=f.top+f.height/2+scrollY;bx=cx-x;by=cy-y;
  }
  function draw(){x=cx-bx;y=cy-by;el.style.translate=x+'px '+y+'px';face.style.rotate=a+'rad';}
  function lean(){return Math.atan2(Math.sin(a),Math.cos(a));}
  function reach(){var c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a));return {x:hx*c+hy*s,y:hx*s+hy*c};}
  function knock(nx,ny,rx,ry){
    var into=(vx-w*ry)*nx+(vy+w*rx)*ny;
    if(into>=0)return;
    var arm=rx*ny-ry*nx,hit=-(1+(into<-40?BOUNCE:0))*into/(1+arm*arm/inertia);
    vx+=hit*nx;vy+=hit*ny;w+=arm*hit/inertia;
  }
  function edge(nx,ny,deep){
    var c=Math.cos(a),s=Math.sin(a),far=-1e9,p=null;
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){
      var u=q[0]*hx,v=q[1]*hy,X=u*c-v*s,Y=u*s+v*c,d=-(X*nx+Y*ny);
      if(d>far){far=d;p={x:X,y:Y};}
    });
    cx+=nx*deep;cy+=ny*deep;knock(nx,ny,p.x,p.y);
  }
  function room(){return {w:document.documentElement.clientWidth,t:0,b:menu.getBoundingClientRect().top+scrollY};}
  function collide(){
    /* the strip is shallow, so it can only tip as far as it still fits */
    var r=room(),most=Math.max(0,Math.asin(Math.min(1,(r.b-r.t)/2/Math.hypot(hx,hy)))-Math.atan2(hy,hx)),l=lean();
    if(Math.abs(l)>most){a=l<0?-most:most;if(w*l>0)w*=-.4;}
    var e=reach();
    if(cx<e.x)edge(1,0,e.x-cx);else if(cx>r.w-e.x)edge(-1,0,cx-r.w+e.x);
    if(cy<r.t+e.y)edge(0,1,r.t+e.y-cy);else if(cy>r.b-e.y)edge(0,-1,cy-r.b+e.y);
  }
  function push(dt){
    var crowded=false;
    if(grab){
      var c=Math.cos(a),s=Math.sin(a),rx=grab.gx*c-grab.gy*s,ry=grab.gx*s+grab.gy*c;
      var fx=SPRING*(grab.px+scrollX-cx-rx)-GRIP*(vx-w*ry),fy=SPRING*(grab.py+scrollY-cy-ry)-GRIP*(vy+w*rx);
      vx+=(fx-AIR_HELD*vx)*dt;vy+=(fy-AIR_HELD*vy)*dt;w+=((rx*fy-ry*fx)/inertia-1.2*w)*dt;
    }else{
      var calm=Math.max(0,1-Math.hypot(vx,vy)/140);
      vx-=AIR_FREE*vx*dt;vy-=AIR_FREE*vy*dt;w-=((.35+2.2*calm)*w+5*calm*lean())*dt;
      if(calm>.5){                   /* slow and close to an edge: ease away, so the drift has room */
        var e=reach(),r=room();
        var ox=cx<e.x+ROOM?1:cx>r.w-e.x-ROOM?-1:0,oy=cy<r.t+e.y+ROOM?1:cy>r.b-e.y-ROOM?-1:0;
        if(ox||oy){crowded=true;vx+=ox*90*dt;vy+=oy*90*dt;}
      }
    }
    var v=Math.hypot(vx,vy);if(v>TOP_SPEED){vx*=TOP_SPEED/v;vy*=TOP_SPEED/v;}
    w=Math.max(-22,Math.min(22,w));
    cx+=vx*dt;cy+=vy*dt;a+=w*dt;
    return crowded;
  }
  function rest(){vx=vy=w=a=0;awake=false;draw();el.classList.remove('loose');}
  function frame(now){
    var t=Math.min(.04,Math.max(0,(now-last)/1000)),n=Math.max(1,Math.ceil(t*200)),crowded=false;
    last=now;
    for(var i=0;i<n;i++){crowded=push(t/n);collide();}
    var v=Math.hypot(vx,vy);
    slow=!grab&&v<30?slow+t:0;
    if(!grab&&(!crowded||slow>6)&&v<10&&Math.abs(w)<.04&&Math.abs(lean())<.02){raf=0;rest();return;}
    draw();raf=requestAnimationFrame(frame);
  }
  function lift(e){
    if(!awake){el.classList.add('loose');survey();awake=true;vx=vy=w=0;}
    slow=0;el.classList.add('held');
    var dx=press.x+scrollX-cx,dy=press.y+scrollY-cy,c=Math.cos(a),s=Math.sin(a);
    grab={px:e.clientX,py:e.clientY,dx:dx,dy:dy,gx:dx*c+dy*s,gy:dy*c-dx*s};
    try{el.setPointerCapture(e.pointerId);}catch(err){}
    if(!still.matches&&!raf){last=performance.now();raf=requestAnimationFrame(frame);}
  }
  function drop(e){
    if(!press||e.pointerId!==press.id)return;
    press=null;if(!grab)return;
    grab=null;el.classList.remove('held');
    if(!raf)rest();
  }
  el.addEventListener('dragstart',function(e){e.preventDefault();});
  el.addEventListener('pointerdown',function(e){
    if(press||e.button!==0)return;
    press={id:e.pointerId,x:e.clientX,y:e.clientY};dragged=false;
  });
  addEventListener('pointermove',function(e){
    if(!press||e.pointerId!==press.id)return;
    if(!grab){                       /* it only comes loose once you really pull it */
      if(Math.hypot(e.clientX-press.x,e.clientY-press.y)<SLACK)return;
      dragged=true;lift(e);
    }
    grab.px=e.clientX;grab.py=e.clientY;
    if(!raf){cx=e.clientX+scrollX-grab.dx;cy=e.clientY+scrollY-grab.dy;collide();vx=vy=w=a=0;draw();}
  });
  addEventListener('pointerup',drop);addEventListener('pointercancel',drop);el.addEventListener('lostpointercapture',drop);
  el.addEventListener('click',function(e){if(dragged&&e.detail)e.preventDefault();dragged=false;});
  addEventListener('resize',function(){
    if(!awake&&!x&&!y)return;
    survey();var e=reach(),r=room();cx=Math.max(e.x,Math.min(r.w-e.x,cx));cy=Math.max(r.t+e.y,Math.min(r.b-e.y,cy));draw();
  });
})();
