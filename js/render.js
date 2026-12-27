// Rendering core: shared city lighting for every material, planar reflections, live car cubemap,
// volumetric light, bloom, ambient occlusion, exposure and the final grade.
import * as T from 'three';
import {HALF} from './map.js';
import {clamp,damp} from './util.js';

export const U={uLight:{value:null},uSdf:{value:null},uNoise:{value:null},uNrm:{value:null},uRefl:{value:null},uReflM:{value:new T.Matrix4()},uReflOn:{value:0},uCube:{value:null},uTime:{value:0},uWet:{value:1},uCubeOn:{value:1}};
export const QUALITY={
  low:{scale:1,refl:.34,cube:64,cubeEvery:8,steps:6,ao:0,shadow:1024,msaa:0,blur:0,part:160,cap:.92e6,lod:.5,half:1,headSh:0,mfar:260,layers:0},
  medium:{scale:1,refl:.4,cube:128,cubeEvery:3,steps:10,ao:0,shadow:1024,msaa:0,blur:1,part:260,cap:1.5e6,lod:.7,half:1,headSh:0,mfar:380,layers:0},
  high:{scale:1,refl:.5,cube:192,cubeEvery:2,steps:14,ao:1,shadow:2048,msaa:4,blur:1,part:420,cap:3e6,lod:1,half:0,headSh:1,mfar:800,layers:1},
  ultra:{scale:1.3,refl:.75,cube:256,cubeEvery:1,steps:22,ao:1,shadow:4096,msaa:4,blur:1,part:420,cap:9e6,lod:1.3,half:0,headSh:1,mfar:900,layers:1},
};
export const LAYER_NOREFL=1,LAYER_DETAIL=2; // 1: never mirrored, 2: mirrored only on high quality

const PARS=`
varying vec3 vWP;uniform sampler2D uLight,uSdf,uNoise,uNrm,uRefl;uniform samplerCube uCube;uniform float uTime,uReflOn,uWet,uCubeOn;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 cityLight(vec3 p,vec3 n){
  vec2 uv=(p.xz+n.xz*2.2)/${(HALF*2).toFixed(1)}+.5;float h=max(p.y,0.);
  vec3 c=textureLod(uLight,uv,clamp(h*.22,0.,5.)).rgb;
  return c*mix(1.,.68+.32*n.y,.75)*8.6/(1.+h*h*.0045);}
vec3 envS(vec3 r,float l){return uCubeOn>.5?min(textureLod(uCube,r,l).rgb,vec3(14.)):vec3(.02,.022,.035)+vec3(.12,.07,.05)*smoothstep(.25,.0,abs(r.y-.08));}
`;
// Gives a standard material the baked city light and optional custom fragment hooks.
export function patch(m,o={}){
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,U,o.uniforms||{});
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;\n'+(o.vpars||''))
      .replace('#include <begin_vertex>','#include <begin_vertex>\n'+(o.vert||''))
      .replace('#include <project_vertex>',`#include <project_vertex>
        {vec4 w=vec4(transformed,1.);
        #ifdef USE_INSTANCING
        w=instanceMatrix*w;
        #endif
        vWP=(modelMatrix*w).xyz;}`+(o.vertEnd||''));
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+PARS+(o.pars||''))
      .replace('#include <color_fragment>','#include <color_fragment>\n'+(o.color||''))
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+(o.rough||''))
      .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n'+(o.metal||''))
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+(o.normal||''))
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+(o.emis||''))
      .replace('#include <lights_fragment_end>',`{vec3 wn=inverseTransformDirection(normal,viewMatrix);vec3 cl=cityLight(vWP,wn);
        ${o.light||''}
        #if defined(RE_IndirectDiffuse)
        irradiance+=cl;
        #endif
        }
        #include <lights_fragment_end>
        ${o.after||''}`)
      .replace('#include <shadowmap_pars_fragment>',`#include <shadowmap_pars_fragment>
float keyShadow(){float s=1.;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
DirectionalLightShadow d=directionalLightShadows[0];s=receiveShadow?getShadow(directionalShadowMap[0],d.shadowMapSize,d.shadowIntensity,d.shadowBias,d.shadowRadius,vDirectionalShadowCoord[0]):1.;
#endif
return s;}`)
      .replace('#include <opaque_fragment>',(o.out||'')+'\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey=()=>o.key||m.uuid;
  return m;
}
// One material for almost every prop: colour, metalness, roughness and glow live in vertex attributes.
export const uber=patch(new T.MeshStandardMaterial({vertexColors:true}),{key:'uber',vpars:'attribute vec3 aMat;varying vec3 vMat;',vert:'vMat=aMat;',pars:'varying vec3 vMat;',
  rough:'roughnessFactor=vMat.y;',metal:'metalnessFactor=vMat.x;',emis:'totalEmissiveRadiance+=diffuseColor.rgb*vMat.z;',
  after:`{vec3 V=normalize(cameraPosition-vWP),N=inverseTransformDirection(normal,viewMatrix),R=reflect(-V,N);float f=pow(1.-saturate(dot(N,V)),5.);
   reflectedLight.indirectSpecular+=envS(R,vMat.y*7.)*(material.specularColor*(1.-vMat.y*.6)+f*.35*(1.-vMat.y));}`});

export function part(g,color,metal=0,rough=.7,glow=0){
  g=g.index?g.toNonIndexed():g;const n=g.attributes.position.count,c=new T.Color(color),C=new Float32Array(n*3),M=new Float32Array(n*3);
  for(let i=0;i<n;i++){C.set([c.r,c.g,c.b],i*3);M.set([metal,rough,glow],i*3)}
  g.setAttribute('color',new T.BufferAttribute(C,3));g.setAttribute('aMat',new T.BufferAttribute(M,3));g.deleteAttribute('uv');g.deleteAttribute('uv1');return g}
export function merge(list){let n=0;for(const g of list)n+=g.attributes.position.count;const out=new T.BufferGeometry();
  for(const[k,s]of[['position',3],['normal',3],['color',3],['aMat',3]]){const a=new Float32Array(n*s);let o=0;for(const g of list){a.set(g.attributes[k].array,o);o+=g.attributes[k].array.length}out.setAttribute(k,new T.BufferAttribute(a,s))}
  for(const g of list)g.dispose();return out}
export const box=(w,h,d,x=0,y=0,z=0,ry=0,rx=0,rz=0)=>{const g=new T.BoxGeometry(w,h,d);if(rx)g.rotateX(rx);if(rz)g.rotateZ(rz);if(ry)g.rotateY(ry);return g.translate(x,y,z)};
export const cyl=(a,b,h,s,x=0,y=0,z=0)=>new T.CylinderGeometry(a,b,h,s).translate(x,y,z);

function noiseTextures(){ // tiling PBR detail: R grain, G mid, B puddles, A cracks + matching normal map
  const S=512,r=(x,y,s)=>{let h=(x*374761393+y*668265263+s*1274126177)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967295};
  const vn=(x,y,p,s)=>{const X=x*p/S,Y=y*p/S,i=Math.floor(X),j=Math.floor(Y),f=X-i,g=Y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),q=(a,b)=>r((a%p+p)%p,(b%p+p)%p,s);
    return(q(i,j)*(1-u)+q(i+1,j)*u)*(1-v)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*v};
  const d=new Uint8Array(S*S*4),H=new Float32Array(S*S);
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){const k=y*S+x,g=r(x,y,1)*.55+vn(x,y,256,2)*.45,m=vn(x,y,32,3)*.6+vn(x,y,64,4)*.4,
      b=vn(x,y,4,5)*.5+vn(x,y,8,6)*.28+vn(x,y,16,7)*.14+vn(x,y,32,8)*.08,c1=Math.abs(vn(x,y,6,9)*.7+vn(x,y,24,10)*.3-.5),cr=clamp(1-c1*70);
    d[k*4]=g*255;d[k*4+1]=m*255;d[k*4+2]=clamp((b-.2)/.6)*255;d[k*4+3]=cr*255;H[k]=g*.8+m*.5-cr*.6}
  const n=new Uint8Array(S*S*4);for(let y=0;y<S;y++)for(let x=0;x<S;x++){const k=y*S+x,dx=H[y*S+(x+1)%S]-H[y*S+(x+S-1)%S],dy=H[((y+1)%S)*S+x]-H[((y+S-1)%S)*S+x];n.set([128-dx*110,128-dy*110,255,255],k*4)}
  const mk=a=>{const t=new T.DataTexture(a,S,S);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t};
  U.uNoise.value=mk(d);U.uNrm.value=mk(n)}

const FS='varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const quad=(frag,uniforms,defines={})=>new T.ShaderMaterial({vertexShader:FS,fragmentShader:'varying vec2 vUv;\n'+frag,uniforms,defines,depthTest:false,depthWrite:false});

export class Renderer{
  constructor(canvas){
    const r=this.gl=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',stencil:false});
    r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;r.toneMapping=T.NoToneMapping;r.info.autoReset=false;
    r.outputColorSpace=T.LinearSRGBColorSpace;
    noiseTextures();
    this.scene=new T.Scene();this.scene.fog=new T.FogExp2(0x0b0c18,.0017);
    this.cam=new T.PerspectiveCamera(60,1,.12,2600);this.cam.layers.enable(LAYER_NOREFL);this.cam.layers.enable(LAYER_DETAIL);
    this.mirror=new T.PerspectiveCamera();this.fsScene=new T.Scene();this.fsCam=new T.Camera();
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));this.fs=new T.Mesh(g);this.fs.frustumCulled=false;this.fsScene.add(this.fs);
    // lights: one key light that follows the nearest street lamp, one headlight, weak sky
    this.key=new T.DirectionalLight(0xffc089,.55);this.key.castShadow=true;const c=this.key.shadow.camera;c.left=c.bottom=-26;c.right=c.top=26;c.near=1;c.far=70;this.key.shadow.bias=-.0006;this.key.shadow.normalBias=.03;this.key.shadow.radius=3;
    this.head=new T.SpotLight(0xe6eeff,330,130,.56,.8,1.55);this.head.castShadow=true;this.head.shadow.bias=-.002;this.head.shadow.mapSize.set(512,512);this.head.shadow.camera.near=.6;
    this.scene.add(this.key,this.key.target,this.head,this.head.target,new T.HemisphereLight(0x5a6cab,0x33222c,1.05));
    this.black=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);this.black.needsUpdate=true;this.dummyCube=new T.WebGLCubeRenderTarget(4).texture;
    this.q=null;this.auto=true;this.frame=0;this.dyn=1;this.speed=0;this.flash=0;this.focus=new T.Vector3();
    this.exp=[0,1].map(()=>new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter}));
    this.mats();this.lights=[new T.Vector3(),new T.Vector3()];this.lightDir=new T.Vector3(0,0,1);
  }
  mats(){
    const V=v=>({value:v});
    this.vol=quad(`uniform sampler2D tD,uLight,uNoise;uniform mat4 iVP,VP;uniform vec3 cam,l0,l1,ld;uniform float uTime,near,far,headOn;uniform vec2 px;
      float dep(vec2 u){return texture2D(tD,u).x;}
      vec3 wp(vec2 u,float d){vec4 p=iVP*vec4(u*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}
      float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      float cone(vec3 p,vec3 l){vec3 v=p-l;float d=length(v);float c=dot(v/d,ld);return smoothstep(.93,.995,c)/(1.+d*d*.012)*smoothstep(.2,1.5,d);}
      void main(){float d=dep(vUv);vec3 P=wp(vUv,d);vec3 v=P-cam;float L=length(v);vec3 dir=v/L;float M=min(L,190.);
        float j=ign(gl_FragCoord.xy);vec3 s=vec3(0.);float pt=0.;
        for(int i=0;i<STEPS;i++){float a=(float(i)+j)/float(STEPS);float t=M*a*a;float dt=t-pt;pt=t;vec3 p=cam+dir*t;if(p.y<-.5)break;
          vec2 uv=p.xz/${(HALF*2).toFixed(1)}+.5;vec3 c=textureLod(uLight,uv,1.+p.y*.16).rgb;
          float n=texture2D(uNoise,p.xz*.006+vec2(uTime*.004,p.y*.02)).b;
          s+=c*exp(-max(p.y,0.)*.095)*dt*(.35+1.1*n)*exp(-t*.006);
          s+=vec3(.75,.85,1.)*headOn*(cone(p,l0)+cone(p,l1))*dt*.12*(.5+n);}
        float ao=1.;
        #if AO
        if(d<1.&&L<90.){vec3 dx=dFdx(P),dy=dFdy(P);vec3 N=normalize(cross(dx,dy));if(dot(N,dir)>0.)N=-N;float o=0.;float r0=j*6.283;
          for(int i=0;i<8;i++){float a=r0+float(i)*2.4,q=(float(i)+.5)/8.;vec3 k=vec3(cos(a)*sqrt(1.-q*q),q,sin(a)*sqrt(1.-q*q));vec3 t=normalize(abs(N.y)<.9?cross(N,vec3(0,1,0)):cross(N,vec3(1,0,0))),b=cross(N,t);
            vec3 sp=P+N*.04+(t*k.x+b*k.z+N*k.y)*mix(.15,1.1,fract(q*3.7));vec4 c=VP*vec4(sp,1.);vec2 u=c.xy/c.w*.5+.5;float zd=dep(u);vec3 Q=wp(u,zd);
            float ds=length(sp-cam)-length(Q-cam);o+=step(.04,ds)*smoothstep(1.6,.4,ds);}
          ao=1.-o/8.*.85*smoothstep(90.,40.,L);}
        #endif
        gl_FragColor=vec4(s*.0044,ao);}`,{tD:V(null),uLight:U.uLight,uNoise:U.uNoise,uTime:U.uTime,iVP:V(new T.Matrix4()),VP:V(new T.Matrix4()),cam:V(new T.Vector3()),l0:V(new T.Vector3()),l1:V(new T.Vector3()),ld:V(new T.Vector3()),near:V(.1),far:V(1),headOn:V(1),px:V(new T.Vector2())},{STEPS:14,AO:1});
    this.pre=quad(`uniform sampler2D t,v;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i==0||i==3?-1.:1.,i<2?-1.:1.)*px;vec3 a=min(texture2D(t,vUv+o).rgb,vec3(30.));c+=a/(1.+max(a.r,max(a.g,a.b))*.25);}c*=.25;float l=max(c.r,max(c.g,c.b));c*=smoothstep(.55,1.9,l);gl_FragColor=vec4(c,1.);}`,{t:V(null),v:V(null),px:V(new T.Vector2())});
    this.down=quad(`uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture2D(t,vUv).rgb*4.;c+=texture2D(t,vUv+px).rgb+texture2D(t,vUv-px).rgb+texture2D(t,vUv+vec2(px.x,-px.y)).rgb+texture2D(t,vUv+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(c/8.,1.);}`,{t:V(null),px:V(new T.Vector2())});
    this.up=quad(`uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);c+=(texture2D(t,vUv+px*vec2(-1,-1)).rgb+texture2D(t,vUv+px*vec2(1,-1)).rgb+texture2D(t,vUv+px*vec2(-1,1)).rgb+texture2D(t,vUv+px).rgb);c+=2.*(texture2D(t,vUv+px*vec2(0,-1)).rgb+texture2D(t,vUv+px*vec2(0,1)).rgb+texture2D(t,vUv+px*vec2(1,0)).rgb+texture2D(t,vUv+px*vec2(-1,0)).rgb);c+=4.*texture2D(t,vUv).rgb;gl_FragColor=vec4(texture2D(b,vUv).rgb+c/16.*k,1.);}`,{t:V(null),b:V(null),px:V(new T.Vector2()),k:V(.9)});
    this.lum=quad(`uniform sampler2D t,p;uniform float k;void main(){float l=0.;for(int i=0;i<16;i++){vec2 u=(vec2(float(i%4),float(i/4))+.5)/4.;u=mix(vec2(.5),u,.8);l+=log(.004+dot(texture2D(t,u).rgb,vec3(.3,.6,.1)));}l=exp(l/16.);float o=texture2D(p,vec2(.5)).r;gl_FragColor=vec4(o<=0.?l:mix(o,l,k));}`,{t:V(null),p:V(null),k:V(.03)});
    this.fin=quad(`uniform sampler2D t,v,b,e;uniform vec2 res;uniform float uTime,speed,flash,blurOn,fade;
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      void main(){vec2 c=vUv-.5;float r2=dot(c,c);vec2 px=1./res;vec3 col;
        float amt=blurOn*speed*smoothstep(.035,.32,r2)*.05;
        if(amt>.0004){vec3 s=vec3(0.);float j=h(gl_FragCoord.xy+fract(uTime)*61.);for(int i=0;i<8;i++)s+=min(texture2D(t,vUv-c*amt*(float(i)+j)*.5).rgb,vec3(12.));col=s/8.;}
        else{vec2 a=c*r2*.006;col=vec3(texture2D(t,vUv+a).r,texture2D(t,vUv).g,texture2D(t,vUv-a).b);}
        vec4 vo=vec4(0.);vec2 q=px*1.6;vo+=texture2D(v,vUv+q*vec2(-1,-.5));vo+=texture2D(v,vUv+q*vec2(.5,-1));vo+=texture2D(v,vUv+q*vec2(1,.5));vo+=texture2D(v,vUv+q*vec2(-.5,1));vo*=.25;
        col=col*mix(1.,vo.a,.85)+vo.rgb;col+=texture2D(b,vUv).rgb*.16;
        float ex=clamp(.15/max(texture2D(e,vec2(.5)).r,.012),.95,1.9);col*=ex*(1.+flash);
        col=aces(col*.95);
        float l=dot(col,vec3(.2126,.7152,.0722));
        col=mix(col,col*vec3(.82,.94,1.2),(1.-smoothstep(0.,.35,l))*.55);      // cool shadows
        col=mix(col,col*vec3(1.07,1.,.9),smoothstep(.35,.95,l)*.6);            // warm highlights
        col=mix(vec3(l),col,1.06);
        col*=1.-smoothstep(.16,.7,r2)*.4;col=pow(col,vec3(1./2.2));col=mix(col,col*col*(3.-2.*col),.52);
        col+=(h(gl_FragCoord.xy+uTime*37.)-.5)*.012;gl_FragColor=vec4(col*fade,dot(col,vec3(.299,.587,.114)));}`,{t:V(null),v:V(null),b:V(null),e:V(null),res:V(new T.Vector2()),uTime:U.uTime,speed:V(0),flash:V(0),blurOn:V(1),fade:V(1)});
  }
  makeFx(){ // smooths every edge, then restores crispness
    this.fx=quad(`uniform sampler2D t;uniform vec2 px;uniform float sharp;
      void main(){vec2 u=vUv;vec4 m=texture2D(t,u);float nw=texture2D(t,u+vec2(-1,-1)*px).a,ne=texture2D(t,u+vec2(1,-1)*px).a,sw=texture2D(t,u+vec2(-1,1)*px).a,se=texture2D(t,u+px).a;
        float lo=min(m.a,min(min(nw,ne),min(sw,se))),hi=max(m.a,max(max(nw,ne),max(sw,se)));vec2 d=vec2(-((nw+ne)-(sw+se)),(nw+sw)-(ne+se));float rd=max((nw+ne+sw+se)*.03125,.0078),k=1./(min(abs(d.x),abs(d.y))+rd);d=clamp(d*k,-8.,8.)*px;
        vec4 A=.5*(texture2D(t,u+d*(1./3.-.5))+texture2D(t,u+d*(2./3.-.5))),B=A*.5+.25*(texture2D(t,u-d*.5)+texture2D(t,u+d*.5));vec4 c=(B.a<lo||B.a>hi)?A:B;
        vec3 n=(texture2D(t,u+vec2(px.x,0.)).rgb+texture2D(t,u-vec2(px.x,0.)).rgb+texture2D(t,u+vec2(0.,px.y)).rgb+texture2D(t,u-vec2(0.,px.y)).rgb)*.25;float e=smoothstep(.25,.04,hi-lo);gl_FragColor=vec4(clamp(c.rgb+(c.rgb-n)*sharp*e,0.,1.),1.);}`,{t:{value:null},px:{value:new T.Vector2()},sharp:{value:.35}})}
  setQuality(name){
    if(!this.fx)this.makeFx();
    const q=this.q=QUALITY[name];this.qname=name;
    this.vol.defines.STEPS=q.steps;this.vol.defines.AO=q.ao;this.vol.needsUpdate=true;
    if(this.key.shadow.mapSize.x!==q.shadow){this.key.shadow.mapSize.set(q.shadow,q.shadow);this.key.shadow.map?.dispose();this.key.shadow.map=null}
    if(q.cube){if(!this.cubeRT||this.cubeRT.width!==q.cube){this.cubeRT?.dispose();this.cubeRT=new T.WebGLCubeRenderTarget(q.cube,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});this.cubeCam=new T.CubeCamera(.4,900,this.cubeRT);this.cubeCam.coordinateSystem=T.WebGLCoordinateSystem;this.cubeCam.updateCoordinateSystem();this.scene.add(this.cubeCam);U.uCube.value=this.cubeRT.texture;this.cubeFace=0;this.cubeFull=true}U.uCubeOn.value=1}
    else{U.uCubeOn.value=0;U.uCube.value=this.dummyCube}
    this.head.castShadow=!!q.headSh;this.lod=q.lod;this.mirrorOK=false;this.fin.uniforms.blurOn.value=q.blur;this.dyn=1;this.resize()}
  resize(){
    const w=innerWidth,h=innerHeight,dpr=Math.min(devicePixelRatio||1,2);
    let s=this.q.scale*this.dyn*dpr;s*=Math.min(1,Math.sqrt(this.q.cap/(w*h*s*s)));s=Math.max(s,Math.min(1,dpr)*.85);const W=Math.max(64,Math.round(w*s)),H=Math.max(64,Math.round(h*s));this.gl.setPixelRatio(1);this.gl.setSize(W,H,false);this.mirrorOK=false;const mk=(w,h,o={})=>new T.WebGLRenderTarget(Math.max(1,w|0),Math.max(1,h|0),{type:T.HalfFloatType,depthBuffer:false,...o});
    for(const t of[this.main,this.ldr,this.half,this.refl,...(this.mip||[]),...(this.mup||[])])t?.dispose();
    this.main=mk(W,H,{depthBuffer:true,samples:this.q.msaa});this.main.depthTexture=new T.DepthTexture(W,H,T.UnsignedIntType);
    this.ldr=mk(W,H,{type:T.UnsignedByteType,minFilter:T.LinearFilter});this.half=mk(W/2,H/2);this.refl=mk(W*this.q.refl,H*this.q.refl,{depthBuffer:true,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
    this.mip=[];this.mup=[];for(let i=0,a=W/2,b=H/2;i<6;i++,a/=2,b/=2){this.mip.push(mk(a,b));this.mup.push(mk(a,b))}
    U.uRefl.value=this.refl.texture;this.cam.aspect=w/h;this.cam.updateProjectionMatrix();this.fin.uniforms.res.value.set(W,H);this.W=W;this.H=H}
  pass(mat,target){this.fs.material=mat;this.gl.setRenderTarget(target);this.gl.render(this.fsScene,this.fsCam)}
  adapt(dt){ // when frames drop, effects go first; the picture itself stays sharp
    if(!this.auto||dt>.3)return;if(this.qname==='low'&&!this.upped&&this.avg<.0174&&this.adT>7){this.upped=1;this.adT=0;this.setQuality('medium');return}this.avg=damp(this.avg??.016,dt,1.2,dt);this.adT=(this.adT||0)+dt;if(this.adT<3)return;
    if(this.avg>.0225){this.adT=0;const n={ultra:'high',high:'medium',medium:'low'}[this.qname];if(n)this.setQuality(n);else if(this.dyn>.87){this.dyn=.86;this.resize()}this.avg=.017}}
  render(dt){
    const g=this.gl,s=this.scene,c=this.cam,q=this.q;this.frame++;g.info.reset();c.updateMatrixWorld();
    U.uReflOn.value=0;U.uRefl.value=this.black;g.shadowMap.needsUpdate=false;
    // live reflections for the cars, one cube face per frame
    if(q.cube&&(this.cubeFull||this.frame%q.cubeEvery===0)){
      this.cubeCam.position.copy(this.focus);this.cubeCam.updateMatrixWorld(true);const hide=this.cubeHide?.visible;if(this.cubeHide)this.cubeHide.visible=false;const cubeOn=U.uCubeOn.value;U.uCubeOn.value=0;U.uCube.value=this.dummyCube;
      for(let k=0;k<(this.cubeFull?6:1);k++){g.setRenderTarget(this.cubeRT,this.cubeFace);g.render(s,this.cubeCam.children[this.cubeFace]);this.cubeFace=(this.cubeFace+1)%6}
      if(this.cubeHide)this.cubeHide.visible=hide;this.cubeFull=false;U.uCube.value=this.cubeRT.texture;U.uCubeOn.value=cubeOn}
    // planar reflection about y=0
    if(!q.half||!this.mirrorOK||this.frame%2){this.mirrorOK=true;const m=this.mirror,e=new T.Vector3().setFromMatrixPosition(c.matrixWorld),R=new T.Matrix4().extractRotation(c.matrixWorld),look=new T.Vector3(0,0,-1).applyMatrix4(R).add(e),up=new T.Vector3(0,1,0).applyMatrix4(R);
    m.position.set(e.x,-e.y,e.z);m.up.set(up.x,-up.y,up.z);m.lookAt(look.x,-look.y,look.z);m.near=c.near;m.far=q.mfar;m.fov=Math.min(100,c.fov);m.aspect=c.aspect;m.updateProjectionMatrix();m.updateMatrixWorld();m.layers.set(0);if(q.layers)m.layers.enable(LAYER_DETAIL);
    U.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse);
    const gv=this.ground?.visible;if(this.ground)this.ground.visible=false;g.setRenderTarget(this.refl);g.render(s,m);if(this.ground)this.ground.visible=gv}
    const e=new T.Vector3().setFromMatrixPosition(c.matrixWorld);g.shadowMap.needsUpdate=!q.half||this.frame%2===0||this.frame<3;
    U.uReflOn.value=1;U.uRefl.value=this.refl.texture;g.setRenderTarget(this.main);g.render(s,c);
    // volumetrics + AO
    const v=this.vol.uniforms;v.tD.value=this.main.depthTexture;v.VP.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);v.iVP.value.copy(v.VP.value).invert();v.cam.value.copy(e);v.l0.value.copy(this.lights[0]);v.l1.value.copy(this.lights[1]);v.ld.value.copy(this.lightDir);v.headOn.value=this.head.intensity>1?1:0;this.pass(this.vol,this.half);
    // bloom
    this.pre.uniforms.t.value=this.main.texture;this.pre.uniforms.px.value.set(1/this.W,1/this.H);this.pass(this.pre,this.mip[0]);
    for(let i=1;i<6;i++){const p=this.mip[i-1];this.down.uniforms.t.value=p.texture;this.down.uniforms.px.value.set(1/p.width,1/p.height);this.pass(this.down,this.mip[i])}
    let src=this.mip[5];for(let i=4;i>=0;i--){this.up.uniforms.t.value=src.texture;this.up.uniforms.b.value=this.mip[i].texture;this.up.uniforms.px.value.set(1/src.width,1/src.height);this.pass(this.up,this.mup[i]);src=this.mup[i]}
    // eye adaptation, measured on the tiny copy of the image
    this.down.uniforms.t.value=this.main.texture;this.down.uniforms.px.value.set(.02,.02);this.pass(this.down,this.mup[5]);
    this.lum.uniforms.t.value=this.mup[5].texture;this.lum.uniforms.p.value=this.exp[0].texture;this.lum.uniforms.k.value=this.frame<4?1:1-Math.exp(-dt*1.4);this.pass(this.lum,this.exp[1]);this.exp.reverse();
    const f=this.fin.uniforms;f.t.value=this.main.texture;f.v.value=this.half.texture;f.b.value=src.texture;f.e.value=this.exp[0].texture;f.speed.value=this.speed;f.flash.value=this.flash;this.pass(this.fin,this.ldr);this.fx.uniforms.t.value=this.ldr.texture;this.fx.uniforms.px.value.set(1/this.W,1/this.H);this.pass(this.fx,null);
  }
}
