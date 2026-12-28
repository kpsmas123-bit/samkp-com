/* The way from the home page into the portfolio. A hole opens in the orange paper at the word you
   clicked, the whole page twists down into it, past a shaft of the wooden window frames, and comes
   out at the gallery wall. One WebGL2 pass. If a browser can't do it, the link just works as a link. */
var Wormhole=(function(){
  var FR=`#version 300 es
precision highp float; precision highp sampler2DArray;
uniform sampler2D wall,win,paper; uniform sampler2DArray woods;
uniform vec2 V,c0,c1,snapO,snapS; uniform float px,rim,snapK,zEnd;
uniform vec4 A,B; uniform vec2 cA,cB;            /* zoom, roll, twist, iris at shutter open and close */
uniform vec4 size[6],hole[6]; /* size: w,h,layer,- ; hole: centre and half size in 0..1 */
uniform float settle;
out vec4 o;
vec2 rot(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
vec3 sheet(vec2 s){vec2 u=abs(mod(s/V+1.,2.)-1.);return texture(paper,u).rgb;}
float box(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
vec3 shaft(vec2 q,float z){
  vec3 acc=vec3(0);float left=1.;
  for(int j=0;j<6;j++){
    vec2 sz=size[j].xy,u=hole[j].xy+q/sz; bool last=j==5;
    float on=sz.x*z/V.x,lit=smoothstep(-3.6,-.35,log(on)); lit=max(lit,settle);
    vec2 h=abs(u-hole[j].xy);
    vec4 t=vec4(0);
    if(u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.)
      t=last?textureLod(win,u,max(0.,log2(float(textureSize(win,0).x)/(sz.x*z*px)))):textureLod(woods,vec3(u,size[j].z),max(0.,log2(1024./(sz.x*z*px))));
    bool oval=size[j].w>.5; float open=(!last&&(oval?length(h/hole[j].zw)<1.:(h.x<hole[j].z&&h.y<hole[j].w)))?1.:0.;
    vec3 back=vec3(0);
    if(open<.5){
      float d=box((u-.5)*sz-vec2(0,sz.y*.02),sz*vec2(.46,.48))/sz.x; if(oval)d=(length((u-.5)/.48)-1.)*.45;
      vec2 s=q*zEnd*(last?1.:.5)+c1;
      back=sheet(s)*(last?1.:1.-.42*exp(-max(d,0.)*26.));
      t.rgb+=(1.-t.a)*back; t.a=1.;
    }
    acc+=left*mix(vec3(.17,.05,.02)*t.a,t.rgb,lit);
    left*=1.-t.a; if(left<.01)break;
  }
  return acc;
}
vec3 look(vec2 p,float k){
  vec4 m=mix(A,B,k);vec2 d=p-mix(cA,cB,k);float z=exp(m.x),r=max(length(d),1.);
  d=rot(d,-m.y-m.z*log(r/(min(V.x,V.y)*.5)));
  vec2 q=d/z,w=c0+q;
  float in0=(length(q)-m.w*rim)*z,g=m.w>0.?1.-smoothstep(-1.,1.,in0):0.;
  vec3 c=vec3(0);
  if(g<1.){vec2 u=(w-snapO)/snapS; c=(u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.)?textureLod(wall,u,max(0.,log2(snapK/(z*px)))).rgb:sheet(w);
    c*=1.-.3*exp(-max(in0,0.)/(rim*z*.12))*step(.001,m.w);}
  if(g>0.)c=mix(c,shaft(q,z)*(1.-.6*exp(min(in0,0.)/(rim*z*.16))),g);
  return c;
}
void main(){
  vec2 p=vec2(gl_FragCoord.x,V.y*px-gl_FragCoord.y)/px;
  float n=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));vec3 c=vec3(0);
  for(int i=0;i<4;i++)c+=look(p,(float(i)+n)/4.);
  o=vec4(c/4.,1);
}`;
  var cv,gl,pr,U={},ready=false,dead=false,raf=0,WINS,order={},tex=new Image();
  tex.src='assets/texture.jpg';
  function make(kind,unit){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(kind,t);
    gl.texParameteri(kind,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(kind,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(kind,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);return t;}
  function send(unit,c){gl.activeTexture(gl.TEXTURE0+unit);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);}
  function sheet(w,h){var c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c;}
  function wood(v){return v.el.querySelector('.wood');}

  function prep(wins){
    WINS=wins;if(ready)return true;if(dead)return false;
    if(!wins.every(function(v){var i=wood(v);return i.complete&&i.naturalWidth;})||!tex.complete)return false;
    try{
      cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');cv.addEventListener('wheel',function(e){e.preventDefault();},{passive:false});
      gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)throw 0;
      pr=gl.createProgram();
      [[gl.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}'],[gl.FRAGMENT_SHADER,FR]].forEach(function(s){
        var h=gl.createShader(s[0]);gl.shaderSource(h,s[1]);gl.compileShader(h);
        if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(h);gl.attachShader(pr,h);});
      gl.linkProgram(pr);gl.useProgram(pr);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
      ['wall','win','paper','woods'].forEach(function(n,i){make(i===3?gl.TEXTURE_2D_ARRAY:gl.TEXTURE_2D,i);gl.uniform1i(gl.getUniformLocation(pr,n),i);});
      gl.activeTexture(gl.TEXTURE3);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,11,gl.RGBA8,1024,1024,wins.length);
      var c=sheet(1024,1024),x=c.getContext('2d');
      wins.forEach(function(v,i){order[v.id]=i;x.clearRect(0,0,1024,1024);x.drawImage(wood(v),0,0,1024,1024);
        gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,1024,1024,1,gl.RGBA,gl.UNSIGNED_BYTE,c);});
      gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
      cv.addEventListener('webglcontextlost',function(){dead=true;ready=false;stop();});
      ready=true;
    }catch(e){dead=true;}
    return ready;
  }
  function u(n,k){var l=n in U?U[n]:U[n]=gl.getUniformLocation(pr,n),a=[].slice.call(arguments,1);gl['uniform'+a.length+'f'].apply(gl,[l].concat(a));}

  /* the orange paper, as the page paints it */
  function ground(x,X,Y,W,H){
    x.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--field').trim()||'#C6572A';x.fillRect(X-W*2,Y-H*3,W*5,H*7);
    grain(x,X,Y,W,H);
  }
  function grain(x,X,Y,W,H){
    var k=Math.max(W/tex.naturalWidth,H/tex.naturalHeight),w=tex.naturalWidth*k,h=tex.naturalHeight*k;
    x.save();x.globalAlpha=.55;x.globalCompositeOperation='soft-light';
    for(var i=-1;i<2;i++)for(var j=-1;j<2;j++){x.save();x.beginPath();x.rect(X+i*W,Y+j*H,W+.5,H+.5);x.clip();
      x.translate(X+i*W+(i?W:0),Y+j*H+(j?H:0));x.scale(i?-1:1,j?-1:1);x.drawImage(tex,(W-w)/2,(H-h)/2,w,h);x.restore();}
    x.restore();
  }
  function shade(x,c,y,b){x.shadowColor=c;x.shadowOffsetY=y;x.shadowBlur=b;}
  function opening(x,X,Y,w,h,q,c){
    if(c){c.forEach(function(p){x.lineTo(X+p[0]*w,Y+p[1]*h);});x.closePath();return;}
    if(!q){x.rect(X,Y,w,h);return;}
    var a=q[0]*w,b=q[1]*h,c=q[2]*w,d=q[3]*h,P=Math.PI;
    x.ellipse(X+a,Y+b,a,b,0,P,1.5*P);x.ellipse(X+w-a,Y+b,a,b,0,1.5*P,2*P);
    if(c)x.ellipse(X+w-c,Y+h-d,c,d,0,0,.5*P);else x.lineTo(X+w,Y+h);
    if(c)x.ellipse(X+c,Y+h-d,c,d,0,.5*P,P);else x.lineTo(X,Y+h);x.closePath();
  }
  /* one window with its collage, in its own pixels; k is how many canvas pixels each one gets */
  function paint(x,v,k,shadow){
    var W=v.box.offsetWidth,H=v.box.offsetHeight,h=v.hole,vx=(h[0]-.2)/100*W,vy=(h[1]-.2)/100*H,vw=(h[2]+.4)/100*W,vh=(h[3]+.4)/100*H,im=wood(v);
    if(shadow){x.save();shade(x,'rgba(40,14,0,.34)',16*k,40*k);x.drawImage(im,0,0,W,H);x.restore();}
    if(v.under)x.drawImage(im,0,0,W,H);
    x.save();x.beginPath();opening(x,vx,vy,vw,vh,v.round,v.clip);x.clip();x.fillStyle=v.back;x.fillRect(vx,vy,vw,vh);
    (v.set?v.set.map(function(q){return {pic:q.el,at:[q[1],q[2],q[3]],a:q[4],w:q.w,h:q.h,bare:1};}):v.bits).forEach(function(p){
      var i=p.pic||p.el.querySelector('img');if(!i.complete||!i.naturalWidth)return;
      var w=p.at[2]/100*vw,hh=w*p.h/p.w;x.save();x.translate(vx+p.at[0]/100*vw+w/2,vy+p.at[1]/100*vh+hh/2);x.rotate(p.a*Math.PI/180);
      if(!p.flat)shade(x,p.bare?'rgba(10,40,60,.35)':'rgba(20,14,8,.36)',(p.bare?4:5)*k,(p.bare?14:12)*k);
      if(!p.bare){x.fillStyle='#FAF5E6';x.fillRect(-w/2,-hh/2,w,hh);x.shadowColor='transparent';}
      x.drawImage(i,-w/2,-hh/2,w,hh);x.restore();
    });
    x.restore();if(!v.under)x.drawImage(im,0,0,W,H);
    if(v.host){var hs=v.el.querySelector('.host img'),u=W*v.host[1]/100/433;   /* the studio host */
      if(hs.complete&&hs.naturalWidth)x.drawImage(hs,W*v.host[0]/100,H*(1-v.host[2]/100)-1200*u,433*u,1200*u);}
    var g=v.el.querySelector('.guy');
    if(g&&g.complete&&g.naturalWidth){var gw=W*v.guy[2]/100,gh=gw*1200/433;x.drawImage(g,W*v.guy[0]/100,H*(1-v.guy[1]/100)-gh,gw,gh);}
  }
  /* where a window sits on screen right now, sway included */
  function place(v,wall){
    var r=wall.getBoundingClientRect(),s=r.width/wall.offsetWidth,f=v.el.querySelector('.float'),m=new DOMMatrix();
    var t=getComputedStyle(f).transform,ox=f.offsetWidth/2,oy=f.offsetHeight/2;
    m.translateSelf(r.left,r.top).scaleSelf(s,s).translateSelf(v.el.offsetLeft,v.el.offsetTop).translateSelf(ox,oy);
    if(t&&t!=='none')m.multiplySelf(new DOMMatrix(t));
    m.translateSelf(-ox,-oy);
    var h=v.hole,c=new DOMPoint((h[0]+h[2]/2)/100*v.box.offsetWidth,(h[1]+h[3]/2)/100*v.box.offsetHeight).matrixTransform(m);
    return {m:m,s:s,a:Math.atan2(m.b,m.a),x:c.x,y:c.y,w:v.box.offsetWidth*s,h:v.box.offsetHeight*s};
  }
  function words(x,el,rest){
    var r=el.getBoundingClientRect(),c=getComputedStyle(el);if(!r.width)return;
    if(c.backgroundColor!=='rgba(0, 0, 0, 0)'){x.save();shade(x,'rgba(40,14,0,.24)',5,12);x.fillStyle=c.backgroundColor;x.fillRect(r.left,r.top,r.width,r.height);x.restore();}   /* the paper label */
    x.font=c.fontWeight+' '+c.fontSize+' '+c.fontFamily;x.fillStyle=c.color;x.textBaseline='middle';x.textAlign='center';
    var n=el.firstChild,g=document.createRange(),lines=[],m,re=/\S+/g;      /* line by line, broken where the page breaks it */
    if(!n||n.nodeType!==3){x.fillText(el.textContent,r.left+r.width/2,r.top+r.height/2+1);return;}
    while((m=re.exec(n.data))){g.setStart(n,m.index);g.setEnd(n,re.lastIndex);var q=g.getBoundingClientRect(),l=lines[lines.length-1];
      if(l&&Math.abs(l.y-q.top)<q.height/2)l.t+=' '+m[0];else lines.push({t:m[0],y:q.top,h:q.height});}
    lines.forEach(function(l){x.fillText(l.t,r.left+r.width/2,l.y+l.h/2+1);});
  }
  function canvasFor(){
    var W=document.documentElement.clientWidth,H=innerHeight,mx=W*.12,my=H*.5,k=Math.min(devicePixelRatio||1,2,3400/(W+2*mx),3400/(H+2*my));
    var c=sheet((W+2*mx)*k,(H+2*my)*k),x=c.getContext('2d');x.setTransform(k,0,0,k,mx*k,my*k);
    return {c:c,x:x,k:k,W:W,H:H,mx:mx,my:my};
  }
  /* a picture of the gallery wall, from the copy the home page keeps out of sight */
  function gallery(root,wall){
    var f=canvasFor(),x=f.x;ground(x,0,0,f.W,f.H);
    WINS.forEach(function(v){
      if(v.el.classList.contains('shut'))return;
      var p=place(v,wall);if(p.y-p.h>f.H+f.my)return;
      x.save();x.transform(p.m.a,p.m.b,p.m.c,p.m.d,p.m.e,p.m.f);paint(x,v,f.k*p.s,true);x.restore();
      words(x,v.el.querySelector('.cap'));
    });
    things(x,root.querySelector('.top'),f.k);
    var a=root.querySelector('nav [aria-current]'),r=a.getBoundingClientRect();
    x.fillStyle='#F2B417';x.fillRect(r.left,r.bottom-5,r.width,1);
    return f;
  }
  /* a picture of an ordinary page: its images, words, icons and buttons, wherever they have drifted to */
  function linear(el,stop){
    var m=new DOMMatrix(),o=1,z=0;
    for(var e=el;e&&e.nodeType===1&&e!==stop;e=e.parentNode){
      var c=getComputedStyle(e),l=new DOMMatrix();
      if(c.rotate&&c.rotate!=='none')l.rotateSelf(parseFloat(c.rotate)||0);
      if(c.scale&&c.scale!=='none')l.scaleSelf(parseFloat(c.scale)||1);
      if(c.transform!=='none'){var t=new DOMMatrix(c.transform);t.e=t.f=0;l.multiplySelf(t);}
      m=l.multiply(m);o*=+c.opacity;if(c.visibility==='hidden'&&!stop)o=0;z=Math.max(z,parseInt(c.zIndex)||0);
    }
    return {m:m,o:o,z:z};
  }
  function things(x,root,k){
    var list=[],lim=innerHeight*1.5;
    root.querySelectorAll('*').forEach(function(el){
      var r=el.getBoundingClientRect(),n=el.localName;if(!r.width||r.bottom<-lim/3||r.top>lim||el.closest('.sr-only'))return;
      var c=getComputedStyle(el),face=n==='img'||n==='path'||c.backgroundColor!=='rgba(0, 0, 0, 0)',text=[];
      if(!face||n==='a')el.childNodes.forEach(function(t){if(t.nodeType===3&&t.data.trim())text.push(t);});
      if(!face&&!text.length)return;
      var g=linear(el,root.host||null);if(root.getRootNode()!==document)g.o=1;if(g.o<.02)return;
      list.push({el:el,n:n,r:r,c:c,g:g,face:face,text:text});
    });
    list.sort(function(a,b){return a.g.z-b.g.z;});
    list.forEach(function(q){
      var el=q.el,m=q.g.m;
      var hero=el.closest('.hero'),cut=hero&&hero.getBoundingClientRect().bottom<innerHeight-2;
      if(cut){x.save();x.beginPath();x.rect(-innerWidth,-innerHeight,innerWidth*3,innerHeight+hero.getBoundingClientRect().bottom);x.clip();}
      function at(r){x.save();x.globalAlpha=q.g.o;x.translate(r.left+r.width/2,r.top+r.height/2);x.transform(m.a,m.b,m.c,m.d,0,0);}
      if(q.face){
        at(q.r);var w=el.offsetWidth,h=el.offsetHeight;
        if(q.n==='img'){if(el.complete&&el.naturalWidth){if(el.closest('.me,.logo'))shade(x,'rgba(20,10,0,.3)',8*k,20*k);x.drawImage(el,-w/2,-h/2,w,h);}}
        else if(q.n==='path'){
          var v=el.ownerSVGElement,s=v.getBoundingClientRect(),b=v.viewBox.baseVal;x.restore();at(s);
          var e=v.clientWidth/b.width;x.scale(e,e);x.translate(-b.width/2,-b.height/2);x.fillStyle=q.c.fill;x.fill(new Path2D(el.getAttribute('d')));
        }else{shade(x,'rgba(10,20,40,.2)',10*k,24*k);x.fillStyle=q.c.backgroundColor;x.beginPath();
          if(x.roundRect)x.roundRect(-w/2,-h/2,w,h,parseFloat(q.c.borderTopLeftRadius)||0);else x.rect(-w/2,-h/2,w,h);x.fill();}
        x.restore();
      }
      q.text.forEach(function(t){
        var re=/\S+/g,w;
        while((w=re.exec(t.data))){
          var a=document.createRange();a.setStart(t,w.index);a.setEnd(t,w.index+w[0].length);var r=a.getBoundingClientRect();if(!r.width)continue;
          at(r);x.font=q.c.fontWeight+' '+q.c.fontSize+' '+q.c.fontFamily;if('letterSpacing' in x)x.letterSpacing=q.c.letterSpacing==='normal'?'0px':q.c.letterSpacing;
          x.textAlign='center';x.textBaseline='alphabetic';var f=x.measureText('x'),up=(f.fontBoundingBoxAscent-f.fontBoundingBoxDescent)/2;
          var word=q.c.textTransform==='uppercase'?w[0].toUpperCase():w[0],s=/^(rgba?\([^)]*\)) (\S+)px (\S+)px/.exec(q.c.textShadow);
          if(s){x.fillStyle=s[1];x.fillText(word,+s[2],up+ +s[3]);}
          x.fillStyle=q.c.color;x.fillText(word,0,up);x.restore();
        }
      });
      if(cut)x.restore();
    });
  }
  function page(root){
    var f=canvasFor(),x=f.x;x.fillStyle='#C6572A';x.fillRect(-f.mx,-f.my,f.W+2*f.mx,f.H+2*f.my);
    things(x,root,f.k);grain(x,0,0,f.W,f.H);         /* on the home page the paper texture lies over everything */
    return f;
  }

  var S;
  function smooth(a,b,t){t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*(3-2*t);}
  function ease(t){return t<.45?.5*Math.pow(t/.45,2.6):1-.5*Math.pow((1-t)/.55,2.6);}
  function state(t){var e=ease(t),b=Math.sin(Math.PI*e);return {z:e*S.L,r:e*Math.PI*2,w:b*b*S.twist,i:smooth(0,.3,t),x:S.a.x+(S.b.x-S.a.x)*smooth(.1,.8,t),y:S.a.y+(S.b.y-S.a.y)*smooth(.1,.8,t)};}
  function draw(t,dt){
    var a=state(Math.max(0,t-dt)),b=state(Math.min(1,t+dt));
    u('A',a.z,a.r,a.w,a.i);u('B',b.z,b.r,b.w,b.i);u('cA',a.x,a.y);u('cB',b.x,b.y);u('settle',smooth(.72,.97,t));
    gl.drawArrays(gl.TRIANGLES,0,3);
  }
  /* get the far end ready ahead of time, so nothing hitches when the word is clicked */
  function aim(f){
    if(!ready)return false;
    try{send(1,f.c);var c=sheet(f.W,f.H);ground(c.getContext('2d'),0,0,f.W,f.H);send(2,c);S={f:f};return true;}catch(e){dead=true;ready=false;return false;}
  }
  /* go: from the page as it is now, down the hole at (X,Y) */
  function start(f,X,Y,ms,done){
    if(!ready||!S||!S.f||S.f.W!==f.W||S.f.H!==f.H)return false;
    stop();
    try{
      var W=f.W,H=f.H,g=S.f,px=Math.min(devicePixelRatio||1,W<760?1.5:1.6,2300/W);
      cv.width=Math.round(W*px);cv.height=Math.round(H*px);cv.style.cssText='position:fixed;left:0;top:0;z-index:100;touch-action:none;width:'+W+'px;height:'+H+'px';px=cv.width/W;
      gl.viewport(0,0,cv.width,cv.height);
      var rim=.15*Math.min(W,H)+20,ow,oh;
      ['kara','cecilia','map','gould','daria'].forEach(function(id,j){
        var v=WINS.filter(function(q){return q.id===id;})[0],h=v.pane||v.hole,cx=(h[0]+h[2]/2)/100,cy=(h[1]+h[3]/2)/100;
        var s=j?.93*Math.min(ow/v.w,oh/v.h):1.86*rim/Math.hypot(v.w,v.h);
        gl.uniform4f(gl.getUniformLocation(pr,'size['+j+']'),v.w*s,v.h*s,order[id],id==='map'?1:0);
        gl.uniform4f(gl.getUniformLocation(pr,'hole['+j+']'),cx,cy,h[2]/200,h[3]/200);
        var tight=v.round?(id==='map'?.74:.96):1;ow=v.w*s*h[2]/100*tight;oh=v.h*s*h[3]/100*tight;
      });
      /* when we arrive, the last frame has gone past the edges of the screen and only the wall is left */
      var k=1.15*Math.max(W/ow,H/oh),tw=W+2*g.mx,th=H+2*g.my;
      gl.uniform4f(gl.getUniformLocation(pr,'size[5]'),tw/k,th/k,0,0);
      gl.uniform4f(gl.getUniformLocation(pr,'hole[5]'),.5,.5,0,0);
      S={f:g,L:Math.log(k),a:{x:X,y:Y},b:{x:W/2,y:H/2},twist:W<760?.75:.95};
      send(0,f.c);
      u('V',W,H);u('px',px);u('c0',X,Y);u('c1',W/2,H/2);u('zEnd',k);u('rim',rim);
      u('snapO',-f.mx,-f.my);u('snapS',W+2*f.mx,H+2*f.my);u('snapK',f.k);
      draw(0,0);
    }catch(err){dead=true;ready=false;return false;}
    document.body.appendChild(cv);
    var t0=0,last=0;
    raf=requestAnimationFrame(function go(now){
      if(!t0){t0=now;last=now;}
      var t=Math.min(1,(now-t0)/ms),dt=Math.min(40,now-last)/ms*.3;last=now;
      draw(t,t<1?dt:0);
      if(t<1){raf=requestAnimationFrame(go);return;}
      raf=0;var pic='';try{pic=cv.toDataURL('image/jpeg',.9);}catch(e){}
      done(pic);
    });
    return true;
  }
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;if(cv)cv.remove();}
  if(tex.decode)tex.decode().catch(function(){});
  /* the home page now scrolls to the portfolio instead of falling. It only borrows gallery() for the picture that
     covers the page load; the trip down the hole (prep, aim, start) is kept but not used. */
  return {hang:function(w){WINS=w;},paper:tex,prep:prep,gallery:gallery,page:page,aim:aim,start:start,stop:stop,draw:function(t){draw(t,.004);},get canvas(){return cv;},get on(){return !!raf;}};
})();
