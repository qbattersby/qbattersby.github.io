// The Lake Erie shore, computed for every pixel: sky, clouds, water, bluffs, a lighthouse and beach grass.
// mood 0 is mid-morning, 1 is sunset, 2 is night. Everything between them works too.
export const LAKE = `
precision highp float;
uniform vec2 r;uniform float t,mood,det;
float H(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}
float F(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){s+=a*N(p);p=m*p;a*=.5;}return s;}
float F3(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<3;i++){s+=a*N(p);p=m*p;a*=.5;}return s;}
vec3 pick(vec3 a,vec3 b,vec3 c){return mix(mix(a,b,clamp(mood,0.,1.)),c,clamp(mood-1.,0.,1.));}
float pick1(float a,float b,float c){return mix(mix(a,b,clamp(mood,0.,1.)),c,clamp(mood-1.,0.,1.));}
const float HZ=.40;
vec2 sunP(){return vec2(.62,pick1(.86,.468,.80));}
vec3 sky(vec2 p){float y=max(p.y-HZ,0.);vec2 S=sunP();
 vec3 zen=pick(vec3(.075,.205,.42),vec3(.075,.115,.265),vec3(.008,.018,.045)),mid=pick(vec3(.30,.50,.70),vec3(.50,.32,.36),vec3(.022,.045,.095)),hor=pick(vec3(.72,.80,.84),vec3(1.0,.56,.26),vec3(.06,.105,.17));
 vec3 c=mix(hor,mid,smoothstep(0.,.24,y));c=mix(c,zen,smoothstep(.12,.72,y));
 float d=length((p-S)*vec2(1.,1.25)),wide=exp(-d*2.6),near=exp(-d*9.);
 c+=pick(vec3(.16,.14,.10),vec3(.62,.26,.07),vec3(.03,.045,.07))*wide+pick(vec3(.20,.18,.14),vec3(.75,.42,.14),vec3(.05,.07,.10))*near;return c;}
vec3 clouds(vec2 p,vec3 c){float y=p.y-HZ;if(y<.004)return c;vec2 S=sunP(),q=vec2(p.x*.85/(y+.16),1.05/(y+.16))*.62;q.x+=t*.006;
 float w=F(q*.9+3.1),n=F(q*vec2(1.,1.7)+w*1.1+vec2(t*.004,0.))+.10*(F3(q*vec2(5.5,9.)+w*3.)-.44),cov=pick1(.52,.47,.55),a=smoothstep(cov,cov+.24,n)*smoothstep(.0,.09,y)*(1.-smoothstep(.42,.72,y)*.55);
 vec2 L=normalize(S-p)*.09;float sh=F3((q+vec2(L.x,-L.y)*2.)*vec2(1.,1.7)+w*1.1),lit=clamp((n-sh)*3.2+.45,0.,1.),pr=exp(-length(p-S)*2.4);
 vec3 dark=pick(vec3(.46,.55,.65),vec3(.33,.215,.30),vec3(.016,.028,.055)),hi=pick(vec3(.97,.97,.95),vec3(1.12,.60,.33),vec3(.075,.115,.17));hi+=pick(vec3(0.),vec3(.5,.28,.05),vec3(.10,.13,.17))*pr;
 return mix(c,mix(dark,hi,lit),a*pick1(.82,.86,.7));}
vec3 stars(vec2 p,vec3 c){float k=clamp(mood-1.,0.,1.);if(k<.01||p.y<HZ)return c;vec2 g=p*70.,i=floor(g),f=fract(g)-.5;float h=H(i);vec2 o=vec2(H(i+7.),H(i+19.))-.5;float s=smoothstep(.12,.0,length(f-o*.6))*step(.93,h)*(.35+.65*sin(t*1.3+h*90.)*.5+.3);return c+s*k*smoothstep(HZ,HZ+.35,p.y)*vec3(.75,.85,1.);}
// ragged tree line
float trees(float x,float s,float amp){float a=abs(fract(x*s*3.1+.4*N(vec2(x*s*2.,1.)))-.5)*2.,b=abs(fract(x*s*7.3+.5*N(vec2(x*s*3.,8.)))-.5)*2.;return (F(vec2(x*s,s))*.72+pow(1.-a,1.6)*.20*N(vec2(x*s*3.1,5.))+pow(1.-b,1.4)*.13+N(vec2(x*s*30.,9.))*.06)*amp;}
float cliff(float x){float e=smoothstep(-.06,-.52,x);return .075*e+.028*e*F3(vec2(x*5.,2.))+.035*smoothstep(-.5,-1.3,x)-.014*smoothstep(-.22,-.05,x);}
float tower(vec2 p,out float side){vec2 q=(p-vec2(-.335,HZ+.048))/.205;side=q.x;float w=mix(.082,.052,clamp(q.y/.80,0.,1.)),b=0.;
 b=max(b,step(0.,q.y)*step(q.y,.80)*smoothstep(w+.008,w-.004,abs(q.x)));side/=w;
 b=max(b,step(.80,q.y)*step(q.y,.832)*smoothstep(.088,.080,abs(q.x)));b=max(b,step(.832,q.y)*step(q.y,.945)*smoothstep(.047,.041,abs(q.x)));
 float rf=(1.045-q.y)*.62;b=max(b,step(.945,q.y)*step(q.y,1.045)*smoothstep(rf+.006,rf-.004,abs(q.x)));b=max(b,step(1.04,q.y)*step(q.y,1.10)*smoothstep(.008,.004,abs(q.x)));return b;}
float grass(vec2 p,float s,float h,float blur){float o=0.,x=p.x*s;for(int k=-3;k<=3;k++){float i=floor(x)+float(k),a=H(vec2(i,s)),b=H(vec2(i,s+4.)),ht=h*(.35+.85*a*a+.2*b);if(p.y>ht)continue;float u=clamp(p.y/ht,0.,1.),lean=(b-.30)*2.1+.16*sin(t*.8+i*.21+b*5.),cx=i+a*.9+lean*u*u*1.5,wd=mix(.085,.008,u*u);o=max(o,smoothstep(wd+blur,wd-blur*.4,abs(x-cx))*smoothstep(1.,.88,u));}return o;}
void main(){vec2 uv=gl_FragCoord.xy/r,p=vec2((uv.x-.5)*1.6,uv.y),S=sunP();vec3 c;
 vec3 haze=pick(vec3(.64,.73,.78),vec3(.86,.48,.28),vec3(.045,.08,.13)),key=pick(vec3(1.,.95,.86),vec3(1.25,.66,.32),vec3(.20,.27,.36)),amb=pick(vec3(.40,.48,.56),vec3(.24,.20,.28),vec3(.02,.034,.06));
 if(p.y>HZ){c=stars(p,sky(p));c=clouds(p,c);
  float d=length(p-S);vec3 disc=pick(vec3(1.),vec3(2.0,1.55,.95),vec3(.92,.96,1.));float rad=pick1(.0,.034,.020);c=mix(c,disc,smoothstep(rad+.004,rad-.003,d)*clamp(rad*60.,0.,1.));
  // light from the lamp
  vec2 lp=vec2(-.335,HZ+.048+.205*.885),v=p-lp;float an=atan(v.y,v.x),sw=t*.35,k=pick1(0.,.25,1.);float bm=pow(max(0.,cos((an-.10*sin(sw))*1.)),260.)*smoothstep(0.,.05,v.x)*exp(-abs(v.x)*1.1);c+=k*(bm*.42)*vec3(1.,.86,.58);
 }else{float y=HZ-p.y,z=.055/(y+.0035);vec2 w=vec2(p.x*z*9.,z*22.);float far=exp(-y*16.);
  float n1=N(w*vec2(.55,1.)+vec2(t*.10,t*.55))-.5,n2=N(w*vec2(1.5,2.4)+vec2(-t*.16,t*.8)+7.)-.5,n3=N(w*vec2(4.2,6.)+vec2(t*.2,t*1.15))-.5;float sl=(n1*1.1+n2*.75+n3*.45)*mix(1.,.35,far);
  float ry=HZ+y*.92+.02+abs(sl)*.26*(.25+y*2.);vec3 ref=sky(vec2(p.x+sl*.05,ry));if(det>.5)ref=clouds(vec2(p.x+sl*.05,ry),ref);
  vec3 deep=pick(vec3(.045,.155,.225),vec3(.05,.075,.135),vec3(.006,.015,.032));float fr=mix(.20,.92,pow(1.-clamp(y*2.4,0.,1.),2.2))+sl*.22;c=mix(deep,ref*.94,clamp(fr,0.,1.));
  float gx=(p.x-S.x)/(.028+y*pick1(.62,.40,.34)),path=exp(-gx*gx),sp=smoothstep(.16,.62,sl+.30+.10*path);c+=path*sp*pick(vec3(.34,.33,.30),vec3(1.35,.68,.26),vec3(.26,.32,.38))*mix(1.,.55,smoothstep(0.,.35,y));
  c=mix(c,haze,far*pick1(.55,.42,.5)*smoothstep(.045,0.,y));
  float rx=exp(-pow((p.x+.335+sl*.03)/.018,2.));c+=rx*pick1(0.,.10,.5)*exp(-y*7.)*vec3(1.,.8,.5)*(.5+sl);}
 {float bl=smoothstep(-.02,-.45,p.x)*smoothstep(HZ-.15,HZ-.03,p.y)*step(p.y,HZ);c=mix(c,amb*vec3(.16,.17,.13)+.05*key*N(vec2(p.x*40.,p.y*260.+t)),bl*.55*(.55+.45*N(vec2(p.x*14.,p.y*190.+t*.6))));}
 // far shore on the right
 float fy=HZ+.004+.018*smoothstep(-.1,.9,p.x)*F3(vec2(p.x*4.,5.))+.010*smoothstep(.1,.8,p.x);if(p.x>.0){float a=smoothstep(fy+.0025,fy-.001,p.y)*step(HZ-.002,p.y)*smoothstep(.02,.22,p.x);c=mix(c,mix(amb*.8,haze,.62),a*.85);}
 // bluff with trees
 float top=HZ+cliff(p.x),tr=trees(p.x+4.,7.5,.085)*smoothstep(-.42,-.60,p.x)+.010*smoothstep(-.12,-.3,p.x)*F3(vec2(p.x*60.,1.)),base=HZ-.012-.040*smoothstep(-.1,-.9,p.x);
 if(p.x<.04&&p.y>base-.02){float edge=smoothstep(top+.0025,top-.0015,p.y)*smoothstep(base-.002,base+.003,p.y+.004*N(vec2(p.x*60.,t*.4)));
  float fold=F(vec2(p.x*22.,p.y*7.)),st=N(vec2(p.x*3.,p.y*120.)),face=clamp(.35+.9*(fold-.42)*1.7+.10*st+.35*smoothstep(-1.,-.1,p.x),0.,1.);vec3 clay=mix(vec3(.30,.235,.165),vec3(.60,.50,.37),fold);vec3 rock=clay*(amb*.95+key*face*pick1(.78,.62,.75));
  float veg=smoothstep(.45,.62,F(vec2(p.x*16.,p.y*20.)+4.)+(p.y-top)*7.+.12);rock=mix(rock,vec3(.10,.145,.07)*(amb*1.5+key*(.35+.5*face)),veg);c=mix(c,mix(rock,haze,.10),edge);
  float ty=top+tr,ta=smoothstep(ty+.002,ty-.003,p.y)*smoothstep(top-.012,top-.002,p.y)*smoothstep(-.10,-.2,p.x);float leaf=F(vec2(p.x*46.,p.y*52.)),rim=smoothstep(ty-.028,ty,p.y);vec3 tree=mix(vec3(.030,.055,.032),vec3(.135,.19,.075),leaf)*(amb*1.25+key*(.22+.75*rim*leaf+.25*smoothstep(-.9,-.4,p.x)));c=mix(c,mix(tree,haze,.07),ta);
 }
 {float sd,b=tower(p,sd);float sh=.42+.58*smoothstep(-.95,.75,sd),q=(p.y-HZ-.048)/.205;vec3 wh=vec3(.90,.88,.83)*(amb*1.05+key*sh*.72);float band=step(.80,q);vec3 cap=vec3(.25,.055,.04)*(amb*1.6+key*sh);wh=mix(wh,cap,band);float win=step(abs(sd),.16)*(step(.20,q)*step(q,.25)+step(.50,q)*step(q,.55));wh=mix(wh,vec3(.05,.07,.10),win);
  float lamp=step(.832,q)*step(q,.945);vec3 lm=mix(vec3(.30,.36,.40),vec3(2.2,1.6,.85),pick1(.12,.8,1.));wh=mix(wh,lm,lamp*(1.-step(.0,sin(sd*7.))*.18));c=mix(c,wh,b);
  vec2 lp=vec2(-.335,HZ+.048+.205*.885);float gl=exp(-length(p-lp)*mix(46.,17.,clamp(mood-1.,0.,1.)));c+=gl*pick1(.0,.35,.85)*vec3(1.,.78,.45);
  // keeper's house
  vec2 h=(p-vec2(-.424,HZ+.060))/vec2(.040,.026);float rf=1.-abs(h.x)*.62,bd=step(abs(h.x),.92)*step(-.6,h.y)*step(h.y,.52),ro=step(.50,h.y)*step(h.y,1.22-abs(h.x)*.70);c=mix(c,vec3(.74,.71,.65)*(amb+key*mix(.30,.62,step(.18,h.x))),bd);c=mix(c,vec3(.16,.12,.11)*(amb*1.6+key*mix(.7,1.25,step(.0,h.x))),ro);float wn=bd*step(abs(abs(h.x)-.42),.13)*step(abs(h.y-.02),.20);c=mix(c,mix(vec3(.07,.09,.12),vec3(1.5,1.0,.45),pick1(0.,.75,1.)),wn);}
 // beach: wet sand holds the sky, then dry sand
 float wv=.012*sin(p.x*3.1+t*.35)+.010*N(vec2(p.x*5.,t*.25))+.006*N(vec2(p.x*16.,t*.4)),by=.155-.105*p.x*.62+wv,dy=by-.050+.012*N(vec2(p.x*6.,2.));
 if(p.y<by+.03){float a=smoothstep(by+.002,by-.004,p.y);vec3 sand=mix(vec3(.46,.375,.27),vec3(.74,.63,.47),F(vec2(p.x*9.,p.y*34.))*.7+.18*H(floor(gl_FragCoord.xy*.7)))*(amb*.9+key*pick1(.62,.44,.6));vec3 wet=mix(sand*.36,sky(vec2(p.x,HZ+(by-p.y)*1.6+.03)),pick1(.42,.55,.5));vec3 s=mix(sand,wet,smoothstep(dy-.012,dy+.022,p.y));c=mix(c,s,a);
  float ed=p.y-by,br=F(vec2(p.x*26.,p.y*70.-t*.12)),l1=smoothstep(.013,.0,abs(ed+.001-.006*(br-.5)))*smoothstep(.30,.68,br+.20),cr=by+.030+.012*N(vec2(p.x*4.,t*.22)),l2=smoothstep(.007,0.,abs(p.y-cr-.007*(br-.5)))*smoothstep(.48,.72,br+.22*N(vec2(p.x*6.,t*.15))),l3=smoothstep(.0,-.02,ed)*smoothstep(-.034,-.004,ed)*smoothstep(.56,.72,br)*.5;c=mix(c,pick(vec3(.93,.95,.94),vec3(1.0,.72,.55),vec3(.20,.27,.34)),clamp(l1*.85+l2*.6+l3,0.,.9));}
 // dune grass close to the lens
 float gy=.045+.10*smoothstep(-.25,-.9,p.x)+.022*smoothstep(.45,.85,p.x)+.012*F3(vec2(p.x*7.,8.)),du=smoothstep(gy+.003,gy-.003,p.y);vec3 dune=mix(vec3(.30,.25,.17),vec3(.60,.51,.36),F(vec2(p.x*16.,p.y*30.)))*(amb*.85+key*pick1(.55,.32,.5));c=mix(c,dune,du);
 float am=smoothstep(-.02,-.80,p.x)+.45*smoothstep(.55,.95,p.x),lp2=p.y-gy;vec3 gc=mix(vec3(.17,.17,.075),vec3(.62,.56,.30),smoothstep(0.,.15,lp2+.02));float back=pick1(.62,.55,.6)+.25*smoothstep(-.8,.2,p.x);
 if(am>.03){float g1=grass(vec2(p.x,lp2+.015*am),120.,.085*am,.10),g2=grass(vec2(p.x+.3,lp2+.03*am),74.,.125*am,.09),g3=grass(vec2(p.x+.7,lp2+.06*am),40.,.175*am,.13);c=mix(c,gc*1.05*(amb+key*back),g1*.80);c=mix(c,gc*.80*(amb+key*back),g2*.86);c=mix(c,gc*.50*(amb+key*back*.8),g3*.90);}
 // lens: gentle contrast, vignette, a little grain
 c=max(c,0.);float pk=max(c.r,max(c.g,c.b));c=mix(c,vec3(pk),smoothstep(.9,2.1,pk)*.55);c=1.-exp(-c*1.55);c=pow(c,vec3(1.12))*1.10;c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.34);float vg=1.-dot((uv-.5)*vec2(.9,.8),(uv-.5)*vec2(.9,.8))*.62;c*=vg;c+=(H(gl_FragCoord.xy+fract(t)*61.)-.5)*.014;gl_FragColor=vec4(clamp(c,0.,1.),1.);}
`;
