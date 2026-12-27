// Building facades: every lit window looks into a real room (ray against a box, per pixel).
export const FACADE=`flat varying vec4 vD,vT;flat varying vec3 vNe;varying vec3 vLP,vLN,vVl;float gGl,gR;vec3 gEm;
float ngt(vec2 p){return texture2D(uNoise,p).g;}
// room interior: p position in the opening, d ray (x along wall, y up, z inwards), s room size, D depth
vec3 room(vec2 p,vec3 d,vec2 s,float D,float r,vec3 lamp,bool office){
  float tx=(d.x>0.?s.x-p.x:p.x)/max(abs(d.x),1e-4),ty=(d.y>0.?s.y-p.y:p.y)/max(abs(d.y),1e-4),tz=D/max(d.z,1e-4);float t=min(tx,min(ty,tz));vec3 h=vec3(p,0.)+d*t;
  vec3 wall=mix(vec3(.78,.7,.6),mix(vec3(.62,.66,.72),vec3(.72,.55,.46),h11(r*7.1)),h11(r*13.7));vec3 c;
  if(ty<=tx&&ty<=tz){if(d.y>0.){vec2 q=vec2(h.x/s.x-.5,h.z/D-.5);c=vec3(.8)+vec3(5.)*(office?smoothstep(.34,.3,abs(q.x))*smoothstep(.06,.04,abs(fract(q.y*3.)-.5)):smoothstep(.16,.13,length(q*vec2(s.x/D,1.))));}else c=vec3(.34,.24,.17)*(.8+.3*step(.5,fract(h.x*3.)));}
  else if(tz<=tx){c=wall;float f=h.x/s.x;float cab=step(h.y,.45+.75*h11(r+floor(f*3.)*3.3))*step(.35,h11(r*3.+floor(f*3.)));c=mix(c,wall*vec3(.34,.3,.28),cab*.85);float pic=step(abs(fract(f*2.)-.5),.24)*step(abs(h.y-1.75),.34)*step(.5,h11(r*5.+floor(f*2.)));c=mix(c,mix(vec3(.2,.28,.36),vec3(.6,.32,.2),h11(r+floor(f*2.))),pic);}
  else{c=wall*.82;float sh=step(.62,fract(h.y*1.7))*step(.4,h11(r*9.));c*=1.-.3*sh;}
  vec3 L=vec3(s.x*.5,s.y-.25,D*.5)-h;return c*lamp*(.22+1.5/(1.+dot(L,L)*.55));}
void facade(inout vec3 alb){gEm=vec3(0.);gGl=0.;gR=.85;float sd=vD.w*97.;
  if(vLN.y>.5){alb=vec3(.07)+.05*ngt(vLP.xz*.05);return;}
  bool sx=abs(vLN.x)>.5;float sg=sx?sign(vLN.x):sign(vLN.z);float u=sx?vLP.z+vD.z*.5:vLP.x+vD.x*.5,W=sx?vD.z:vD.x,y=vLP.y,H=vD.y;float st=vT.x;
  vec3 v=normalize(vVl);vec3 ray=sx?vec3(v.z,v.y,-v.x*sg):vec3(v.x,v.y,-v.z*sg);ray.z=max(ray.z,.02);float dist=length(vVl);
  vec3 tone=mix(mix(vec3(.34,.31,.3),vec3(.46,.42,.36),h11(sd+3.)),mix(vec3(.4,.25,.2),vec3(.23,.27,.34),h11(sd+5.)),step(.52,h11(sd+1.)));
  vec2 cs=st<.5?vec2(3.3,3.1):st<1.5?vec2(1.9,3.7):st<2.5?vec2(1.7,3.9):vec2(2.7,3.2);
  float n=max(1.,floor(W/cs.x));cs.x=W/n;float base=H>9.?4.2:3.6;vec2 fwv=fwidth(vec2(u,y));float fine=smoothstep(.09,.02,max(fwv.x,fwv.y));
  // wall material: brick, tile or concrete panels, with rain streaks
  float br=1.;if(st>2.5||(st<.5&&h11(sd+8.)>.55)){vec2 b=vec2(u*4.,y*11.);b.x+=.5*mod(floor(b.y),2.);vec2 q=abs(fract(b)-.5);br=mix(1.,.72+.28*smoothstep(.5,.44,q.x)*smoothstep(.5,.4,q.y),fine)*(.86+.28*mix(.5,h21(floor(b)),fine));}
  else{vec2 q=abs(fract(vec2(u/cs.x,(y-base)/cs.y))-.5);br=1.-.4*smoothstep(.485,.497,max(q.x,q.y))*smoothstep(.3,.08,max(fwv.x,fwv.y));}
  alb=tone*br*(.72+.5*ngt(vec2(u,y)*.07+sd));alb*=.78+.35*ngt(vec2(u*.35,y*.02)+sd);alb*=1.-.35*smoothstep(2.5,0.,H-y);
  float wash=step(.45,h11(sd+12.));gEm+=tone*mix(vec3(1.,.66,.36),vNe*.8+.2,step(.75,h11(sd+13.)))*wash*exp(-max(y-base,0.)*.17)*.13*br;
  if(y<base){ // shops
    float k=max(1.,floor(W/5.2)),sw=W/k,ci=floor(u/sw),cu=u-ci*sw,r=h21(vec2(ci,sd));bool open=r<.74;float top=base-.95;
    vec2 a=vec2(.26,.42),b=vec2(sw-.26,top);vec2 f1=max(fwv,vec2(1e-4));float gl=smoothstep(a.x-f1.x,a.x+f1.x,cu)*smoothstep(b.x+f1.x,b.x-f1.x,cu)*smoothstep(a.y-f1.y,a.y+f1.y,y)*smoothstep(b.y+f1.y,b.y-f1.y,y);
    if(open){vec3 lamp=r<.34?vec3(1.,.78,.52):r<.52?vec3(.86,.94,1.):r<.62?mix(vNe,vec3(1.),.35):vec3(1.,.88,.7);vec2 s=vec2(sw-.5,top+.35);vec2 p=clamp(vec2(cu-.25,y-.05),vec2(.01),s-.01);
      vec3 in0=room(p,ray,s,5.5,r*41.+ci,lamp,true);
      // back shelves and a front display, soft-edged so nothing breaks into squares
      float tz=4.9/ray.z;vec2 h=p+ray.xy*tz;if(h.x>0.&&h.x<s.x&&h.y>.1&&h.y<2.3){float ry=h.y*2.4,row=floor(ry),ix=h.x*(3.2+h11(row+r*9.)*2.),id=floor(ix);vec2 q=vec2(fract(ix),fract(ry));float it=smoothstep(.02,.16,q.x)*smoothstep(.98,.84,q.x)*smoothstep(.12,.2,q.y)*smoothstep(.92,.7,q.y);vec3 g=mix(vec3(.75,.7,.62),.35+.65*cos(6.283*(h21(vec2(id,row+r*50.))+vec3(0.,.33,.67))),.24);in0=mix(in0*.5,g*lamp*(.35+.55*h21(vec2(id*3.+1.,row+r*20.))),it*fine)+lamp*.25*smoothstep(.1,.0,q.y)*fine;}
      tz=.9/ray.z;h=p+ray.xy*tz;float dh=.62+.3*h11(floor(h.x/1.3)+r*31.);if(h.x>.1&&h.x<s.x-.1&&h.y<dh&&h.y>0.){float q=fract(h.x/1.3);float m=smoothstep(.06,.12,q)*smoothstep(.94,.88,q);in0=mix(in0,lamp*mix(vec3(.2,.13,.09),vec3(.42,.4,.38),h11(floor(h.x/1.3)+r*7.))*(.45+.5*smoothstep(dh-.1,dh,h.y)),m*.95);}
      float mul=smoothstep(.03,.045,abs(fract(cu/sw*3.+.5)-.5)*sw/3.);
      gEm+=in0*gl*.5*mix(.25,1.,mul);alb=mix(alb,vec3(.012),gl);gGl=gl;
    }else{float s=abs(fract(y*5.5)-.5)*2.;alb=mix(alb,vec3(.3,.31,.33)*(.6+.4*mix(.7,s,fine)),gl);gR=mix(gR,.45,gl);}
    // lit fascia over the shop
    float fa=smoothstep(top+.12,top+.16,y)*smoothstep(base-.1,base-.14,y);vec3 fc=mix(vNe,vec3(1.,.93,.84),step(.55,h11(ci+sd+2.)));alb=mix(alb,vec3(.05),fa);gEm+=fc*fa*(open?.42:.05)*(.75+.25*smoothstep(0.,.5,abs(cu-sw*.5)));gEm+=fc*(open?1.3:.0)*smoothstep(.05,.02,abs(y-top-.06));
  }else{
    float yy=y-base;vec2 c=vec2(u/cs.x,yy/cs.y),id=floor(c),f=c-id;float top=step(yy+cs.y*.9,H-base+.4);
    vec2 a,b;if(st<.5){a=vec2(.13,.06);b=vec2(.87,.8);}else if(st<1.5){a=vec2(.05,.24);b=vec2(.95,.88);}else if(st<2.5){a=vec2(.03,.04);b=vec2(.97,.96);}else{a=vec2(.17,.22);b=vec2(.83,.8);}
    vec2 fw=max(fwv/cs,1e-4)*.8;vec2 e0=smoothstep(a-fw,a+fw,f),e1=1.-smoothstep(b-fw,b+fw,f);float win=e0.x*e0.y*e1.x*e1.y*top;float lod=smoothstep(.45,1.2,max(fw.x,fw.y));win=mix(win,(b.x-a.x)*(b.y-a.y)*top,lod);
    vec2 m=vec2(.05,.05)/cs;vec2 g0=smoothstep(a+m-fw,a+m+fw,f),g1=1.-smoothstep(b-m-fw,b-m+fw,f);float pane=mix(g0.x*g0.y*g1.x*g1.y,.8,lod);if(st<.5||st>2.5)pane*=mix(smoothstep(.02,.03,abs(f.x-.5)*1.),.95,lod);
    bool off=st>.5&&st<2.5;float unit=off?floor(id.x/4.)+floor(id.y)*17.:id.x+id.y*31.;float r=h21(vec2(unit,sd+id.y)),r2=h21(id+sd+7.);float on=step(r,vT.z*1.15)*(off?1.:step(.12,r2));on=mix(on,vT.z,lod);
    vec3 lamp=off?mix(vec3(.88,.95,1.),vec3(1.,.87,.66),step(.45,h11(sd+id.y*step(st,1.5)))):mix(vec3(1.,.72,.42),mix(vec3(1.,.88,.7),vec3(.66,.8,1.),step(.82,r2)),step(.55,h21(id*3.+sd)));
    vec3 in0=lamp*.62;if(lod<.95&&on>.01)in0=mix(room(clamp(f*cs,vec2(.02),cs-.02),ray,cs,off?6.:3.6,h21(id+sd)*37.,lamp,off),lamp*.62,lod);
    // curtains and blinds
    if(!off){float cw=.1+.5*r2*step(.35,r2);float cx=min(f.x-a.x,b.x-f.x)/(b.x-a.x)*2.;float cu=1.-smoothstep(cw-.03,cw+.03,cx);vec3 cl=mix(vec3(.9,.8,.64),mix(vec3(.75,.42,.36),vec3(.55,.66,.75),h11(r2*9.)),.45*step(.6,r2));in0=mix(in0,lamp*cl*.55*(.86+.14*sin(f.x*70.*fine)),cu*(1.-lod));}
    else{float bl=step(.45,r2)*smoothstep(b.y-.5*r2-.02,b.y-.5*r2,f.y);in0=mix(in0,lamp*.42*(.85+.15*sin(yy*75.*fine)),bl*(1.-lod));}
    gEm+=in0*win*pane*on*(.2+.38*r2);vec3 fr=st>1.5&&st<2.5?vec3(.05,.055,.065):vec3(.12,.115,.11);alb=mix(alb,mix(fr,vec3(.012,.015,.022),pane),win);gGl=win*pane;
    // reveal shadow, sill and slab edge give depth
    float rv=smoothstep(a.x-.06,a.x,f.x)*smoothstep(b.x+.06,b.x,f.x);alb*=1.-.45*rv*smoothstep(b.y+.09,b.y+.01,f.y)*step(b.y,f.y)*(1.-lod);alb=mix(alb,tone*1.45,rv*smoothstep(a.y-.05,a.y-.035,f.y)*step(f.y,a.y)*.8*(1.-lod)*step(st,.5+3.*step(2.5,st)));
    if(st<.5)alb=mix(alb,tone*1.35,smoothstep(.0,.02,f.y)*(1.-smoothstep(.045,.06,f.y))*.8*(1.-lod));
    if(st>1.5&&st<2.5){float ed=smoothstep(W-.28,W-.22,u)+smoothstep(.28,.22,u);gEm+=vNe*ed*step(.62,h11(sd+9.))*1.5;float crown=smoothstep(H-7.,H,y)*step(.5,h11(sd+10.));gEm+=mix(vNe,vec3(1.,.8,.55),.4)*crown*(1.-win)*.3;}
    gEm+=vNe*smoothstep(H-.38,H-.32,y)*step(.55,h11(sd+4.))*2.;
  }
  gR=mix(gR,.07,gGl);}`;
