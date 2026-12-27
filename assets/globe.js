/* The globe turns. Drag it, or give it a push and it settles on the nearest of its three maps: the Bay Area,
   Berkeley, California. Each is real 2024 results, drawn on one picture (globe-skin.webp) wrapped around a ball
   and laid over the photograph of the stand. If WebGL isn't there, the still picture underneath is what you see. */
var Globe=(function(){
  var CX=494,CY=442.5,R=434,W=931,H=1293,LEAN=23*Math.PI/180,THIRD=Math.PI*2/3;   /* the ball, in the photo's own pixels */
  var yaw=0,speed=0,raf=0,last=0,held=null,views=[],skin=null,nudge=null,shown=false,from=0,next=null;
  var still=matchMedia('(prefers-reduced-motion: reduce)');
  var FS=`#version 300 es
precision highp float; uniform sampler2D skin; uniform float yaw,px; out vec4 o; const float PI=3.14159265;
void main(){
  vec2 q=vec2(gl_FragCoord.x,-gl_FragCoord.y)/px+vec2(-434.,434.);   /* from the middle of the ball, y down */
  vec2 p=q/437.; float d=length(q),z=sqrt(max(.0004,1.-dot(p,p)));
  float c=cos(-${LEAN}),s=sin(-${LEAN}); vec2 r=vec2(p.x*c+p.y*s,p.y*c-p.x*s);
  vec2 uv=vec2((atan(r.x,z)+yaw)/(2.*PI)+.5,.5+asin(clamp(r.y,-1.,1.))/PI);
  vec2 a=dFdx(uv),b=dFdy(uv); a.x-=floor(a.x+.5); b.x-=floor(b.x+.5);
  vec3 t=textureGrad(skin,uv,a*.7,b*.7).rgb*255.;
  float l=max(0.,p.x*.46-p.y*.42+z*.78),sh=.4+.68*l-.12*pow(1.-z,3.);
  vec2 h=vec2((p.x-.52)*.8+(p.y+.36)*.6,-(p.x-.52)*.6+(p.y+.36)*.8);
  float g=.42*exp(-(h.x*h.x*26.+h.y*h.y*9.))+.1*exp(-(pow(p.x+.72,2.)*60.+pow(p.y-.1,2.)*5.));
  vec3 k=(t*sh+(250.-t*sh)*g)*vec3(1.,.985,.94)/255.;
  float on=clamp((433.-d)*px+.5,0.,1.);                               /* and leave the two pins showing */
  on*=clamp((length(q-vec2(-176.,-424.5))-40.)/10.,0.,1.)*clamp((length(q-vec2(188.,409.5))-16.)/10.,0.,1.);
  o=vec4(k*on,on);
}`.replace(/-0\./g,'-0.');
  function start(v){
    var gl=v.cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return false;
    var pr=gl.createProgram(),ok=true;
    [[gl.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}'],[gl.FRAGMENT_SHADER,FS]].forEach(function(s){
      var h=gl.createShader(s[0]);gl.shaderSource(h,s[1]);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)){ok=false;console.warn(gl.getShaderInfoLog(h));}gl.attachShader(pr,h);});
    if(!ok)return false;
    gl.linkProgram(pr);gl.useProgram(pr);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,skin);gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    v.gl=gl;v.yaw=gl.getUniformLocation(pr,'yaw');v.px=gl.getUniformLocation(pr,'px');
    v.cv.addEventListener('webglcontextlost',function(){v.gl=null;v.cv.style.display='none';});
    return true;
  }
  function draw(){
    views.forEach(function(v){
      if(!skin||!v.near||v.dead)return;
      var r=v.cv.getBoundingClientRect();if(!r.width||getComputedStyle(v.cv).visibility==='hidden')return;
      if(!v.gl&&!start(v)){v.dead=true;v.cv.remove();return;}
      var n=Math.round(Math.min(1100,Math.max(v.cv.offsetWidth,r.width)*Math.min(2,devicePixelRatio||1)));
      if(v.cv.width!==n){v.cv.width=v.cv.height=n;v.gl.viewport(0,0,n,n);}
      v.gl.uniform1f(v.px,n/(2*R));v.gl.uniform1f(v.yaw,yaw);v.gl.drawArrays(v.gl.TRIANGLES,0,3);
    });
  }
  function frame(now){
    var t=Math.min(.04,Math.max(0,(now-last)/1000));last=now;raf=0;
    if(nudge){                                  /* the first time it comes into view: once around, slowly, so you know it turns */
      nudge.t+=t/6;var k=Math.min(1,nudge.t);yaw=Math.PI*2*(k*k*(3-2*k));if(k===1){nudge=null;yaw=0;}
    }else if(!held){
      if(Math.abs(speed)>1.1)speed*=Math.exp(-.9*t);
      else{                                     /* slowing down: it comes to rest facing a map */
        var to=Math.round((yaw+speed*.35)/THIRD)*THIRD;if(next&&(to-next.at)*next.way<0)to=next.at;speed+=((to-yaw)*9-speed*5)*t;
        if(Math.abs(to-yaw)<.0015&&Math.abs(speed)<.01){yaw=to%(Math.PI*2);speed=0;next=null;draw();return;}
      }
      yaw+=speed*t;
    }
    draw();if(nudge||!held)go();
  }
  function go(){if(!raf){if(!speed&&!nudge)last=performance.now();raf=requestAnimationFrame(frame);}}
  function push(n){nudge=null;next=null;last=performance.now();if(still.matches){yaw=(Math.round(yaw/THIRD)+n)*THIRD;draw();}else{speed=n*4.2;go();}}

  /* img: a still picture of the globe; grab: the button over it that a drag starts on */
  function attach(img,grab){
    var cv=document.createElement('canvas'),v={cv:cv,near:false};cv.className='ball';cv.setAttribute('aria-hidden','true');
    cv.style.cssText='left:'+(CX-R)/W*100+'%;top:'+(CY-R)/H*100+'%;width:'+2*R/W*100+'%;height:'+2*R/H*100+'%';
    img.parentNode.insertBefore(cv,img.nextSibling);views.push(v);
    new IntersectionObserver(function(l){
      v.near=l[l.length-1].isIntersecting;if(!v.near)return;
      if(!skin){skin=new Image();var s=skin;skin=null;s.onload=function(){skin=s;first();};s.src='assets/portfolio/globe-skin.webp';}
      else draw();
      function first(){draw();if(!shown&&!still.matches){shown=true;nudge={t:0};last=performance.now();go();}}
    },{threshold:.35}).observe(cv);
    var press=null,moved=false;grab.classList.add('spins');
    grab.addEventListener('pointerdown',function(e){
      moved=false;if(e.button!==0||!skin||v.dead)return;
      var r=cv.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;
      if(Math.hypot(dx,dy)>r.width*.5)return;
      press={id:e.pointerId,x:e.clientX,y:e.clientY,r:r.width/2};
    });
    grab.addEventListener('pointermove',function(e){
      if(!press||e.pointerId!==press.id)return;
      var now=performance.now();
      if(!held){
        if(Math.hypot(e.clientX-press.x,e.clientY-press.y)<5)return;
        moved=true;nudge=next=null;held={at:now-16};speed=0;from=Math.round(yaw/THIRD)*THIRD;grab.classList.add('spun');
        try{grab.setPointerCapture(e.pointerId);}catch(err){}
      }
      var d=-((e.clientX-press.x)*Math.cos(LEAN)-(e.clientY-press.y)*Math.sin(LEAN))/press.r,t=Math.max(.004,(now-held.at)/1000);
      press.x=e.clientX;press.y=e.clientY;held.at=now;yaw+=d;speed=speed*.6+.4*Math.max(-14,Math.min(14,d/t));draw();
    });
    function up(e){
      if(!press||e.pointerId!==press.id)return;press=null;if(!held)return;
      if(performance.now()-held.at>90)speed=0;held=null;grab.classList.remove('spun');
      var d=yaw-from;if(Math.abs(d)>.3)next={way:Math.sign(d),at:from+Math.sign(d)*THIRD};   /* a fair pull carries it on to the next map */
      if(next&&speed*next.way<0)next=null;
      if(still.matches){speed=0;yaw=next?next.at:Math.round(yaw/THIRD)*THIRD;draw();}else{last=performance.now();if(!raf)raf=requestAnimationFrame(frame);}
    }
    grab.addEventListener('pointerup',up);grab.addEventListener('pointercancel',up);
    grab.addEventListener('click',function(e){if(moved){moved=false;e.stopImmediatePropagation();e.preventDefault();}},true);   /* a spin is not a click */
  }
  addEventListener('resize',function(){draw();});
  return {attach:attach,push:push,draw:draw,get yaw(){return yaw;}};
})();
