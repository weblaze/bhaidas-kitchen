import{n as e}from"./live-DJ9P26EZ.js";import{_ as t,c as n,et as r,ft as i,g as a,m as o,pt as s,u as c,yt as l}from"./preload-helper-D6SnX5rT.js";import{n as u,r as d,t as f}from"./bits-BpQggzL2.js";import{a as p}from"./content-Asn1gfvH.js";var m=e=>`vec3(${[1,3,5].map(t=>(parseInt(e.slice(t,t+2),16)/255).toFixed(4)).join(`,`)})`,h=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),g=[[`#ffffff`,0,`#ecc6e2`,`#fcf6c8`,`#7a63b4`],[`#d8784a`,.72,`#d98f7c`,`#f3d79a`,`#94405c`],[`#e59bb8`,.66,`#c9a6dc`,`#ffd9c8`,`#5c5fa8`],[`#6f7fc4`,.84,`#4d5aa8`,`#8fd0cc`,`#232a66`]].map(([e,t,n,r,i])=>({uT:[...h(e),t],uMd:h(n),uFr:h(r),uSd:h(i)})),_={table:{fine:4,pull:.02,reach:3.7,lens:44,eye:1.55,tilt:-.04,crease:.8,ref:4,tag:.2,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;vec3 MINE(Px g){return normalize(vec3(g.V.z,0.,-g.V.x)*.6+vec3(0.,.55,0.)-g.V*.5);}
vec3 look(Px g){const vec3 K=${m(`#060507`)};vec3 c=g.c;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25,sky=abs(g.glow*255.-80.)<.5;if(!g.sky&&!ink&&!sky){float d=dot(g.N,MINE(g));float s=who?step(d,-.42):step(g.lit,.5);if(abs(g.glow*255.-81.)<.5&&dot(g.N,uSunW)<=.02)s=step(g.N.y,-.5);c=mix(c,K,s);}
  float l=ol(uv0,3.5*wob(g.W),.85,.75,4.,.35);vec4 k=sk(uv0);c=mix(c,K,k.r);c=mix(c,vec3(1.),k.g);return mix(c,K,l);}`},office:{fine:4,pull:.024,reach:3.9,lens:44,eye:1.62,tilt:-.07,crease:.7,ref:5,tag:.2,reachPx:[8,4,2,1],heads:{guest:{Head:.86,LeftHand:1.22,RightHand:1.22,LeftFoot:1.2,RightFoot:1.2},chef:{Head:.88,LeftHand:1.2,RightHand:1.2}},look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
vec3 look(Px g){const vec3 K=${m(`#0a080c`)};vec3 c=g.c;
  float l=olS(uv0,3.5,1.,1.,5.,.10);vec4 k=sk(uv0);return mix(c,K,max(l,k.r));}`},pastry:{fine:2,pull:.02,reach:3.9,lens:46,eye:1.6,tilt:-.05,crease:.72,ref:4,tag:.2,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;vec3 MINE(Px g){return normalize(vec3(g.V.z,0.,-g.V.x)*.6+vec3(0.,.55,0.)-g.V*.5);}
vec3 look(Px g){const vec3 K=${m(`#140a0c`)};vec3 c=g.c;bool ink=g.unl>.97,shell=abs(g.glow*255.-80.)<.5,who=g.unl>.15&&g.unl<.25;if(g.sky)return c;
  if(shell){if(g.N.y>.9&&g.lit<.5)c=K;}
  else if(!ink){float n=vn(g.W.xy*5.+g.W.z*4.)-.5,d=dot(g.N,MINE(g))+n*.07,cst=step(g.lit,.5)*step(.45,dot(g.N,uSunW))*(who||abs(g.glow*255.-90.)<.5?0.:1.); // a shape is plain, or dotted from edge to edge, and its far side is black
    if(g.c.g<g.c.r*.5&&g.c.b*255.>112.5){vec2 q=fract(gl_FragCoord.xy/(5.2*uPx))-.5;c=mix(c,K,1.-smoothstep(.34,.40,max(abs(q.x),abs(q.y))*.45+length(q)*.72));}
    c=mix(c,K,max(step(d,who?-.26:-.32),cst));}
  else if(min(min(distance(c,K),distance(c,${m(`#ea4570`)})),distance(c,${m(`#ffd95a`)}))>.12){float L=Lu(c);vec2 q=fract(gl_FragCoord.xy/(4.4*uPx))-.5;float r=length(q);c=L<.16?K:L<.62?mix(${m(`#ea4570`)},K,step(r,.46*smoothstep(.46,.16,L))*step(L,.42)):${m(`#ffd95a`)};} // pictures are printed in the same three inks
  float l=ol(uv0,2.1*wob(g.W),.9,.75,4.,.35);vec4 k=sk(uv0);return mix(c,K,max(l,k.r));}`},cave:{pull:.02,reach:3.9,lens:46,eye:1.62,tilt:-.04,crease:.55,ref:5,tag:.2,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
float pts(vec3 W,float n){float a=(W.x+W.z)*n,f=fract(a),h=h1(vec2(floor(a),3.));return (1.-abs(f-.5)*2.)*(.35+.65*h);}
vec3 look(Px g){const vec3 K=${m(`#0d0a11`)};vec3 c=g.c;float pt=g.glow*255.;bool ink=g.unl>.97,shell=abs(pt-80.)<.5,who=g.unl>.15&&g.unl<.25;if(g.sky)return c;
  if(!ink&&!shell){if(abs(pt-82.)<.5&&g.W.y>3.62-.85*pts(g.W,2.1)-.28*pts(g.W+7.,5.3))c=K;else if(!who&&g.N.y<-.72&&g.W.y<3.6)c=K;
    if(abs(pt-83.)<.5){float s=vn(vec2(g.W.x*.55+g.W.z*.25,g.W.z*.18))+(h1(floor(gl_FragCoord.xy/(1.6*uPx)))-.5)*.22;c=mix(c,${m(`#b48b96`)},smoothstep(.56,.80,s)*.8);}
    if(abs(pt-84.)>.5&&(who?drop(uv0,normalize(vec2(-.55,.83)),.016,.03,.13):drop(uv0,normalize(vec2(-.55,.83)),.030,.03+.008*g.z,.24))>.5)c=K;}
  float l=ol(uv0,2.9,1.,1.,5.,.12);vec4 k=sk(uv0);return mix(c,K,max(l,k.r));}`},staff:{lid:2.45,shadow:4096,pull:.02,reach:4.1,lens:46,eye:1.95,tilt:-.17,crease:.62,ref:4,tag:.2,reachPx:[8,4,2,1],heads:{guest:{Head:1.02,LeftFoot:1.45,RightFoot:1.45,LeftHand:1.12,RightHand:1.12},chef:{LeftFoot:1.3,RightFoot:1.3,LeftHand:1.15,RightHand:1.15}},look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
vec3 look(Px g){const vec3 K=${m(`#0b0a0d`)};vec3 c=g.c;float pt=g.glow*255.;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25,shell=abs(pt-80.)<.5;if(g.sky)return c;
  vec2 p=flatten(g.W,g.N);float sat=max(g.c.r,max(g.c.g,g.c.b))-min(g.c.r,min(g.c.g,g.c.b));
  if(shell){float a=vn(p*vec2(.42,.55)+g.N.xz*7.),b=vn(p*vec2(.9,.7)+g.N.xz*3.+20.);if(g.N.y<.5&&g.N.y>-.5){c*=abs(g.N.x)>.5?vec3(.955,.95,.965):vec3(1.);c*=step(.56,a)*step(g.W.y,2.7)>.5?.955:1.;c*=step(.72,b)>.5?1.035:1.;}else if(g.N.y>.5)c*=step(.60,a)>.5?.965:1.;}
  if(!ink&&g.N.y>.55&&g.lit<.5&&!(who&&g.W.y>.4))c=K;
  vec4 e=textureLod(tL,uv0,0.);float dd=length(e.xy)/uPx,h=h1(vec2(g.id*91.,3.)),lt=dot(g.N,normalize(vec3(-.35,.7,.5)));
  float hl=(e.z>0.&&!ink&&!shell&&sat>.16&&lt>.30&&h<(who?.0:.55))?(1.-smoothstep(.45,1.05,abs(dd-3.2)))*step(.44,vn(p*5.+h*30.)):0.;c=mix(c,vec3(1.,.995,.97),hl*step(g.z,6.));
  float l=ol(uv0,1.5*(.8+.45*vn(g.W.xy*4.+g.W.z*3.)),.88,.74,4.,.30);vec4 k=sk(uv0);c=mix(c,vec3(1.),k.g);return mix(c,K,max(l,k.r));}`},garden:{lid:2.45,shadow:4096,pull:.02,reach:3.8,lens:48,eye:1.75,tilt:-.17,side:.4,crease:.62,ref:5,tag:.2,rate:15,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;vec3 MINE(Px g){return normalize(vec3(g.V.z,0.,-g.V.x)*.6+vec3(0.,.55,0.)-g.V*.5);}
vec3 look(Px g){const vec3 K=${m(`#0d0b0e`)};vec3 c=g.c;float pt=g.glow*255.;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25,leaf=abs(pt-200.)<.5;vec2 p=flatten(g.W,g.N),w=max(fwidth(p),vec2(1e-5));
  if(g.sky||abs(pt-80.)<.5){float a=vn(g.V.xy*vec2(3.,7.)+g.V.z*3.);c=${m(`#f3dccb`)};if(a>.58)c=${m(`#fbeee2`)};if(a<.34)c=${m(`#e8cbb9`)};}
  else if(abs(pt-42.)<.5)c=mix(mix(g.c,${m(`#4a1a16`)},.4),K,g.occ<.4?.6:.2);
  else if(leaf){if(g.occ<.13)c=mix(K,c,.14);else if(g.occ<.30||dot(g.N,uSun)>.2&&g.lit<.5)c*=vec3(.72,.62,.70);}
  else if(!ink){float d=dot(g.N,MINE(g)),nl=dot(g.N,uSun);bool up=g.N.y>.55;
    if(abs(pt-31.)<.5){vec2 q=p/.2,id=floor(q)+floor(g.N.xz*5.+.5)*17.;float t=h1(id),b=vn(p*.62+3.)+.5*vn(p*1.7);c*=t>.93?1.13:t>.72?1.05:t>.30?1.:t>.08?.94:.80;if(t>.965)c=${m(`#d6dfae`)};
      c=b>.98?c*vec3(.86,.90,.84):b<.46?mix(c,${m(`#dfe6bf`)},.30):c;if(g.occ<.62)c*=vec3(.84,.86,.84);
      if(!up){float s=vn(vec2(p.x*2.6,3.)),l=vn(vec2(p.x*7.,1.));if(s>.70&&g.W.y<.95&&g.W.y>.92-l*.75)c=mix(c,${m(`#8a5a34`)},.55);if(vn(vec2(p.x*1.3,9.))>.74&&g.W.y>1.2+l*1.4)c=mix(c,${m(`#7f8f55`)},.6);}
      vec2 f=abs(fract(q+.5)-.5)*.2/w;float cell=.2/max(w.x,w.y),ln=min(f.x,f.y);c=mix(c,K,(1.-smoothstep(.12*uPx,.12*uPx+1.,ln))*step(.20,vn(p*5.))*smoothstep(3.5,11.,cell)*.72);}
    else if(abs(pt-33.)<.5){float n=vn(p*2.2)+.55*vn(p*5.1)+.3*vn(p*11.);c=n>1.12?${m(`#a5817b`)}:n>.86?g.c:n>.62?g.c*.84:g.c*.66;}
    if(!who){if(up&&g.lit<.5)c=abs(pt-31.)<.5||abs(pt-33.)<.5?mix(K,c,.10):mix(K,c,.30);else if(nl>.05&&g.lit<.5)c*=vec3(.66,.63,.72);else if(d<-.05)c*=vec3(.74,.71,.80);if(g.occ<.24)c=mix(K,c,.12);}
    else{c=d<-.46?mix(K,c,.12):d<-.08?c*vec3(.70,.67,.78):c;}}
  if(g.unl>.8&&g.unl<.9)c=g.c;
  float l=ol(uv0,who?2.1:1.35*(.8+.4*vn(p*4.)),.9,leaf?.62:.72,5.,.28);vec4 k=sk(uv0);c=mix(c,vec3(1.),k.g);return mix(c,K,max(l,k.r));}`},dock:{high:{yaw:-.56,pitch:-.66,d:27},lid:5.4,shadow:4096,pull:.05,reach:4,lens:16,eye:1,tilt:-.66,crease:.7,ref:27,tag:.2,small:2.2,reachPx:[4,2,1],look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
float hat(vec2 p,float a,float gap){vec2 d=vec2(cos(a),sin(a));float v=dot(p,vec2(-d.y,d.x))+.012*(vn(p*7.)-.5),u=dot(p,d),k=v/gap,w=max(fwidth(k),1e-4),l=abs(fract(k)-.5),id=floor(k);float on=step(.26,vn(vec2(u*5.5+id*7.3,id*3.1)));return (1.-smoothstep(.07,.07+w,.5-l))*on;}
vec3 look(Px g){const vec3 K=${m(`#241a18`)};vec3 c=g.c;float pt=g.glow*255.;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25,pic=g.unl>.8&&g.unl<.9,gr=abs(pt-100.)<.5;if(g.sky)return ${m(`#8d877b`)};vec2 p=flatten(g.W,g.N);
  float d=dot(g.N,uSunW),dirt=fbm(p*1.7+g.N.xz*5.),big=fbm(p*.42+3.);bool sh=g.lit<.5||d<.02;
  if(gr){bool ln_=c.r>c.b*1.8;vec3 a=ln_?c:${m(`#8d8679`)};float m=big+.35*(dirt-.5);c=m>.585?a*1.13:m>.47?a*1.02:m>.36?a*.92:a*.80;if(ln_)c*=vn(p*9.)>.66?.72:1.;c=mix(c,c*.62,smoothstep(.60,.70,fbm(p*.9+11.))*.62);c*=.72+.30*smoothstep(.25,.95,g.occ);}
  else if(!ink&&!pic){c=mix(vec3(Lu(c)),c,.94);c*=g.N.y>.6?1.08:d>.1?1.:.84;if(!who){c=mix(c,c*.66+vec3(.02,.02,.0),smoothstep(.56,.72,dirt)*.75);c*=.93+.14*vn(p*3.1);}c*=.62+.42*smoothstep(.12,.75,g.occ);if(abs(pt-101.)<.5)c*=.9+.25*step(.6,vn(p*60.));}
  float h=0.;if(sh&&!ink){c*=vec3(.66,.63,.66);h=hat(p,gr?.62:g.N.y>.6?-.5:1.15,gr?.052:.040);}else if(!ink&&!gr&&g.occ<.42)h=hat(p,1.15,.045)*.8;
  float l=max(ol(uv0,1.55*wob(p.xyx*3.),.95,.72,7.,.18),ol(uv0+vec2(1.6,1.2)*uPx*(vn(p*2.3)-.3)/uRes,.75,.9,.5,7.,.2)*.62*step(.45,vn(p*1.9+5.)));vec4 k=sk(uv0);c=mix(c,K,max(max(l,k.r*.92),h*.50));c=mix(c,vec3(.95,.92,.84),k.g*.8);
  vec2 q=gl_FragCoord.xy/uPx;c*=1.+(h1(floor(q/1.1))-.5)*.075+(vn(q*.45)-.5)*.05;vec2 e=uv0-.5;c*=1.-.30*smoothstep(.12,.55,dot(e,e)*1.3);return c*vec3(1.13,1.10,1.04);}`},freeze:{lid:7,shadow:4096,pull:.02,reach:4,lens:50,eye:1.75,tilt:.02,crease:.66,ref:5,tag:.2,rate:16,drift:[{kind:`puff`,n:64,col:[`#fbf8ee`],size:[.01,.034],rise:-.3,wind:[.22,0,.06],life:11,spread:5.5,y:5.2,un:.2}],look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
float iso(float s,float w){float e=abs(s)/max(fwidth(s),1e-4);return 1.-smoothstep(w-.6,w+.6,e);} // a thin line exactly where one tone meets the next
vec3 look(Px g){const vec3 K=${m(`#20302f`)},LT=${m(`#f5f2e4`)},MD=${m(`#bcd9d6`)},HI=${m(`#d2e8e3`)},SH=${m(`#93b6b7`)},SK=${m(`#a6dad2`)};vec3 c=g.c;float pt=g.glow*255.,ln=0.,W1=.62*uPx;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25;
  if(g.sky)c=mix(${m(`#d6ede2`)},SK,smoothstep(-.02,.34,normalize(g.V).y));
  else if(!ink){float d=dot(g.N,uSunW),far=smoothstep(9.,34.,g.z);
    if(abs(pt-60.)<.5){float n=vn(g.W.xz*.62+3.)+.5*vn(g.W.xz*1.7+g.W.y)-.75,s=d+n*.30;c=s>.90?HI:MD;float q=s-.47;if(q<0.)c=SH;ln=iso(q,W1);if(d>.34&&g.lit<.5)c=SH;}
    else if(abs(pt-64.)<.5){float n=vn(g.W.xz*.30+g.W.y*.22)+.4*vn(g.W.xz*.9)-.7,s=d+n*.26,q=s-.55;c=q>0.?mix(HI,LT,smoothstep(9.,17.,g.z)):mix(SH,${m(`#a9c8c6`)},far);ln=iso(q,W1)*.9;float m=smoothstep(2.6,-1.6,g.W.y+n*3.)*smoothstep(9.,17.,g.z);c=mix(c,${m(`#dcefe6`)},step(.5,m));}
    else if(abs(pt-61.)<.5){c=d>.30&&g.lit>.5?g.c:g.c*vec3(.74,.70,.76);if(g.N.y>.86&&g.W.y>.3)c=HI;}
    else if(who){if(d<-.25)c*=vec3(.80,.82,.88);}
    else if(d<.02||g.lit<.5)c*=vec3(.80,.84,.88);}
  float far=smoothstep(10.,34.,g.z),l=ol(uv0,1.85*wob(g.W*1.7),.95,.80,5.,.30);vec4 k=sk(uv0);c=mix(c,vec3(1.),k.g);c=mix(c,mix(K,${m(`#6d9695`)},far*.8),max(max(l,k.r),ln));
  vec2 q=gl_FragCoord.xy/uPx;return c*(1.+(h1(floor(q/1.2))-.5)*.05+(vn(q*.5)-.5)*.035);}`},cinema:{lid:3.4,span:11,pull:.02,reach:2.7,side:.85,lens:50,eye:1.66,tilt:-.02,crease:.8,ref:4.5,tag:.2,reachPx:[8,4,2,1],look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
vec3 look(Px g){const vec3 K=${m(`#0b080a`)},W1=${m(`#fbf5e4`)},PLM=${m(`#4b1c3d`)};vec3 c=g.c;float pt=g.glow*255.;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25;if(g.sky)return K;
  vec3 V=normalize(g.V),R=normalize(vec3(-V.z,0.,V.x)),N=g.N;vec2 uv=abs(N.y)>.7?g.W.xz:vec2(g.W.x+g.W.z,g.W.y);float nx=dot(N,R),ny=N.y,sd=g.id*37.;vec2 px=gl_FragCoord.xy/uPx;float gr=h1(floor(px/1.5)),d=dot(N,normalize(-V*.45+vec3(0.,.75,0.)-R*.55));
  float q=nx+.05*(vn(vec2(g.W.y*26.,sd))-.5);vec3 L=mix(c,W1,.66),D=mix(K,c,.24);bool sh=g.lit<.5&&dot(N,uSunW)>.05;
  #define P(x) (abs(pt-(x))<.5)
  // the light that is really there, cut into flat tones; here and there the cut runs out in dashes, as a dry brush does
  float dash=(vn(vec2(uv.x*16.,uv.y*210.))-.5)*.17*step(.60,vn(uv*1.7+sd)),gi=g.gi+dash+(vn(uv*2.3+5.)-.5)*.035;
  #define TONE(c) (gi>.74?mix(c,W1*vec3(1.,.95,.80),.20):gi>.37?c:gi>.22?mix(PLM*.55,c,.62):gi>.12?mix(K,mix(PLM,c,.62),.46):mix(K,c,.17))
  if(!ink){
    if(P(70.)||P(81.)){c=q<-.88||q>.76?D:q>.42?c*.58:c;if(q>-.72&&q<-.45&&vn(vec2(g.W.y*11.,sd))>.24)c=L;if(q>-.38&&q<-.32&&vn(vec2(g.W.y*17.,sd+3.))>.38)c=L;if(q>.84&&q<.91)c=mix(D,L,.55);if(ny>.34&&ny<.62&&q<.30)c=q<-.25?L:mix(c,L,.45);if(ny<-.4)c=D;}
    else if(P(71.)){vec3 G=c;if(abs(ny)<.16)c=q<-.86?K:q<-.62?G*.62:q<-.30?W1:q<.02?G:q<.30?K:q<.52?G*.45:q<.80?G:K;else{float t=ny+.10*(vn(uv*9.+sd)-.5);c=t>.86?G:t>.55?W1:t>.30?G:t>.0?G*.5:t>-.45?K:G*.38;}}
    else if(P(72.)){float a=fract(atan(N.z,N.x)*4.2);c=abs(ny)<.5?(a<.34||q>.55?K:q<-.2?c:c*.72):c;}
    else if(P(73.)){c=d<-.12?mix(K,c,.34):d<.30?c*.62:d>.86?mix(c,W1,.22):c;float s=step(.80,vn(vec2(uv.x*3.,uv.y*95.)))*step(.60,vn(uv*2.6+sd));c=mix(c,c*.36,s);c=TONE(c);if(sh)c=mix(K,c,.62);}
    else if(P(74.)){c=mix(K,c,gi>.5?.55:.28);c=mix(c,mix(c,W1,.30),step(.70,vn(vec2(uv.x*22.,uv.y*160.)))*step(.62,vn(uv*4.+sd)));}
    else if(P(79.)){float m=smoothstep(.52,.66,vn(uv*2.7+sd)),s=step(.66,vn(vec2(uv.x*60.,uv.y*230.)))*m;c=gi>.74?c:gi>.50?c*vec3(.86,.83,.86):gi>.30?mix(PLM,c,.42):mix(K,PLM,.62);if(drop(uv0,normalize(vec2(-.9,.30)),.19,.05,.44)>.5)c=mix(PLM,c*.45,.18);c=mix(c,PLM*.9,s*.75);}
    else if(P(76.)){float s=step(.70,vn(vec2((g.W.x+g.W.z)*.9,(g.W.x-g.W.z)*30.)))*step(.60,vn(g.W.xz*.9+3.));c=mix(c,mix(c,W1,.34),s);if(ny>.5)c=gi>.58?mix(c,W1*vec3(1.,.9,.72),.18):gi>.29?c:gi>.17?mix(K,c,.56):mix(K,c,.26);}
    else if(P(77.)){float n=vn(g.W.xy*13.+g.W.z*11.)-.5;c=d>.80+n*.12&&vn(uv*21.+sd)>.30?L:d<-.10+n*.3?D:d<.22+n*.3?c*.60:c;if(sh)c=mix(K,c,.4);}
    else if(P(75.)){c=d>.72?mix(c,W1,.5):d<.05?mix(K,c,.35):c;}
    else if(P(82.)){float w=vn(vec2(uv.x*2.2,uv.y*26.));c=w>.74?L:w<.22?c*.55:c;c=mix(c,c*.42,step(gr,smoothstep(1.9,1.4,g.W.y)*.6));}
    else if(P(80.)){float gw=g.gi+dash*.4+(vn(uv*.75)-.5)*.06;c=gw>.60?mix(c,vec3(.98,.86,.55),.24):gw>.36?c*1.06:gw>.19?c*vec3(.74,.72,.78):c*vec3(.50,.46,.56);}
    else if(who){bool blk=Lu(g.c)<.09;float n=vn(g.W.xy*15.+g.W.z*9.)-.5;if(blk&&!SKIN){float e=d+n*.16;c=e>.40&&e<.60?${m(`#3b2450`)}:e>.60&&e<.80?${m(`#7d4a94`)}:e>.80&&e<.88?${m(`#d7b4e6`)}:c;}else c=d<-.42+n*.2?K:d<-.02+n*.2?c*.60:d>.90+n*.1?mix(c,W1,.35):c;}
    else{c=d<-.25?mix(K,c,.42):d<.10?c*.74:c;c=TONE(c);}
    
  }
  if(g.em>.5&&!ink)c=mix(g.c,vec3(1.,.95,.72),.6);
  if(g.unl>.8&&g.unl<.9){float m=Lu(c)+(gr-.5)*.10;vec3 h=mix(vec3(1.),c/max(Lu(c),.04),.9);c=m<.07?K:clamp(h*(m<.18?.14:m<.36?.30:m<.60?.56:.86),0.,1.);}
  vec4 e=textureLod(tL,uv0,0.);float r=length(e.xy)/uPx;if(!ink&&!who&&(P(73.)||P(74.)||P(79.)||P(70.))&&e.z>.3&&e.w<9.&&r>3.2&&r<4.1&&vn(uv*6.+sd)>.50&&gi>.3)c=!P(79.)?mix(c,W1,.60):c;
  float l=ol(uv0,2.35*wob(g.W),.88,.60,4.5,.40);vec4 k=sk(uv0);c=mix(c,W1,k.g);return mix(c,K,max(l,k.r));}`},dishpit:{lid:6.2,span:12,pull:.02,reach:5.6,side:.55,lens:46,eye:1.75,tilt:-.44,crease:.74,ref:6,tag:.2,small:3,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
vec3 set_(vec2 w,float px){ // gap, chip, tone
  vec2 p=mat2(.94,-.34,.34,.94)*w;p+=.55*(vec2(vn(w*.62),vn(w*.62+9.))-.5)+.022*(vec2(vn(w*7.),vn(w*7.+5.))-.5);p.y+=.006*(vn(vec2(p.x*22.,p.y*3.))-.5)*2.;float R=p.y/.078,r=floor(R),fy=R-r;float off=h1(vec2(r,1.))*3.,X=p.x/.098+off,x=floor(X);float a=x+(h1(vec2(x,r))-.5)*.62,b=x+1.+(h1(vec2(x+1.,r))-.5)*.62;if(X<a){b=a;x-=1.;a=x+(h1(vec2(x,r))-.5)*.62;}else if(X>b){a=b;x+=1.;b=x+1.+(h1(vec2(x+1.,r))-.5)*.62;}
  vec2 d=vec2(min(X-a,b-X)*.098,min(fy,1.-fy)*.078),id=vec2(x,r);float rr=.012+.012*h1(id+4.);vec2 q=max(rr-d,0.);float e=min(min(d.x,d.y),rr-length(q)+0.);e=q.x>0.&&q.y>0.?rr-length(q):min(d.x,d.y);e+=.0030*(vn(w*95.)-.5)*2.;return vec3(e,h1(id+7.),h1(id+2.));}
float rag(Px g,float r){vec3 W=g.W+g.N*.035;vec3 w=vec3(vn(W.xz*11.+W.y*7.),vn(W.xz*11.+20.+W.y*7.),vn(W.xy*11.+40.+W.z*7.))-.5;return smoothstep(.30,.70,lamp(W+w*min(r,.10)*.42));} // the sun's own edge, cut by hand: solid black, no specks
vec3 look(Px g){const vec3 K=${m(`#08080d`)},W1=${m(`#f7f9f8`)};vec3 c=g.c;float pt=g.glow*255.;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25;if(g.sky)return ${m(`#35a4fb`)};
  vec3 N=g.N;float d=dot(N,uSunW),px=g.z/uRes.y*1.0;vec2 S=gl_FragCoord.xy/uPx;float gr=h1(floor(S/1.6));
  #define P(x) (abs(pt-(x))<.5)
  if(!ink){
    if(P(43.)){vec2 w=g.W.xz;float fw=max(length(dFdx(w)),length(dFdy(w)));fw=min(fw,.03);vec3 s=set_(w,fw);float gap=.0068,t=smoothstep(gap-fw*.7,gap+fw*.7,s.x),far=smoothstep(.016,.030,fw);t=mix(t,.74,far);vec3 st=s.z>.93?mix(c,W1,.55):s.z<.07?c*.90:c;st=mix(st,K,step(.995,s.y)*step(.45,vn(w*130.)));c=mix(K,st,t);
      float l=rag(g,.17);if(l<.5)c=K;}
    else if(P(44.)){if(rag(g,.10)<.5)c=K;else if(drop(uv0,vec2(0.,1.),.10,.0,.0)>.5)c=K;}
    else if(P(46.)){vec2 w=abs(N.y)>.6?g.W.xz:vec2(g.W.x+g.W.z,g.W.y);c=abs(N.y)>.6?mix(c,W1,.10):c*.80;vec2 q=w/.036,i=floor(q),f=fract(q)-.5-(vec2(h1(i),h1(i+5.))-.5)*.6;float den=.16+.34*smoothstep(.5,.0,abs(N.y)>.6?.5:g.W.y),rr=(.06+.10*h1(i+9.))*max(1.,px/.0022);if(h1(i+3.)<den&&length(f*vec2(1.,1.+h1(i+1.)))<rr)c=K;if(rag(g,.09)<.5&&d>.05)c=K;}
    else if(P(45.)){vec3 w=g.W;float n=vn(vec2(w.x*46.+w.y*17.,w.z*46.+w.y*39.))*.62+vn(vec2(w.x*23.-w.y*31.,w.z*23.+w.y*11.))*.38,m=vn(vec2(w.x*39.-w.y*27.+5.,w.z*39.+w.y*21.))*.6+vn(vec2(w.x*19.+w.y*9.,w.z*19.-w.y*25.))*.4;float lo=vn(vec2(w.x*2.6+w.y*2.,w.z*2.6))-.5,s=d*.8+N.y*.25+lo*.4-(g.lit<.5?.50:0.);c=m<smoothstep(1.05,.10,s)*1.05?c:mix(c,W1,.86);if(n<smoothstep(.62,-.45,s)*.95)c=K;}
    else if(P(49.)){c=N.y>.7?mix(c,W1,.22):d>.12?c:mix(c*vec3(.72,.82,.92),c*vec3(.55,.62,1.05),clamp(1.-g.W.y*.42,0.,1.));if(d>.05&&g.lit<.5)c=K;}
    else if(P(42.))c=K;
    else if(P(80.)){}
    else if(who){float n=vn(g.W.xy*7.+g.W.z*5.)-.5;if(d+n*.08<-.32)c=mix(K,c,.12);else if(d+n*.08<.02)c*=.76;}
    else{float n=vn(g.W.xy*7.+g.W.z*5.)-.5;c=d+n*.07<-.10?c*.70:c;if(P(48.)?drop(uv0,normalize(vec2(-.6,.8)),.030,.025,.22)>.5:d>.06&&rag(g,.05)<.5)c=K;}
    if(who&&drop(uv0,normalize(vec2(-.6,.8)),.016,.03,.13)>.5)c=K;
  }
  if(g.unl>.8&&g.unl<.9){float m=Lu(c)+(gr-.5)*.10;vec3 h=clamp(mix(vec3(1.),c/max(Lu(c),.04),1.15),0.,2.);c=m<.13?K:clamp(h*(m<.30?.34:m<.58?.62:.95),0.,1.);}
  float l=ol(uv0,2.5*wob(g.W*1.6),.92,.68,6.,.38);vec4 k=sk(uv0);c=mix(c,W1,k.g);return mix(c,K,max(l,k.r));}`},cold:{fine:2,lid:2.44,shadow:4096,pull:.02,reach:3.7,side:.95,lens:42,eye:1.52,tilt:-.02,crease:.8,ref:5,tag:.2,small:3,reachPx:[2,1],look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
const vec2 LX=vec2(-29.55,-26.45);const vec4 LZ=vec4(-4.3,-1.1,2.1,5.);
float cut(float v,float t){float w=max(fwidth(v),.0015);return smoothstep(t-w*.6,t+w*.6,v);} // one tone stops and the next begins: nothing in this room fades
float glass(vec3 W,vec3 rd){vec3 r=vec3(rd.x,-rd.y,rd.z);if(r.y<.02)return 0.;float t=(2.78-W.y)/r.y;vec2 h=W.xz+r.xz*t;float m=9.;for(int i=0;i<2;i++)for(int j=0;j<4;j++){vec2 d=abs(h-vec2(LX[i],LZ[j]))-vec2(.16,.90);m=min(m,max(d.x,d.y));}return m;}
vec3 far_(vec3 rd,float z,vec3 c,bool em){vec3 F=normalize(rd);float a=length(vec2(F.x*.9,F.y*1.25+.02));vec3 h=F.y<-.16?${m(`#3f6189`)}:F.y<-.05?${m(`#55799d`)}:F.y<.07?${m(`#7f9fb4`)}:${m(`#6787a6`)};if(a<.33)h=${m(`#9fb6ac`)};if(a<.21)h=${m(`#c9d0a6`)};if(a<.10)h=${m(`#f1f1bd`)};
  float f=min(floor(max(z-7.,0.)/7.)/5.,.92);return em?mix(c,h+.12,f*.5):mix(c*.62,h,f);} // the cold store beyond, in flat sheets of air
vec3 look(Px g){const vec3 K=${m(`#10161f`)},LAMP=${m(`#f3fce6`)};vec3 c=g.c;float pt=g.glow*255.;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25;vec3 rd=normalize(g.V),N=g.N;
  #define P(x) (abs(pt-(x))<.5)
  bool out_=P(55.)||g.sky,cel=who||P(53.)||P(56.),pic=g.unl>.8&&g.unl<.9;float d=dot(N,uSunW);bool sh=g.lit<.5&&d>.05;
  if(g.sky)c=far_(rd,90.,c,false);
  else if(P(55.))c=far_(rd,g.z,mix(c,c*.8,step(N.z,.5)*step(abs(N.y),.5)),ink);
  else if(ink&&Lu(c)>.90&&g.W.y>2.3)c=LAMP;
  else if(who){float t=1.-cut(d,.10);c=mix(c,c*vec3(.58,.62,.76),t)*vec3(.95,.99,1.);}
  else if(!pic&&!ink){vec3 cool=vec3(.78,.90,1.08);float q=g.gi;vec3 a=c*vec3(1.04,1.05,1.),b=c*vec3(.80,.84,.90),e=c*.60*cool,f=c*.42*cool,h=c*.27*cool;c=mix(mix(mix(mix(h,f,cut(q,.20)),e,cut(q,.34)),b,cut(q,.50)),a,cut(q,.70));
    if(P(50.)&&N.y>.5){float m=glass(g.W,rd);c=mix(c,mix(c,LAMP,.30),1.-cut(m,.0));c=mix(c,mix(c,LAMP,.12),(1.-cut(m,.42))*cut(m,.0));} // the lamps, lying on the wet floor
    if(N.y>.5&&g.W.y<.05&&moved(g.W,N)<.5)c*=vec3(.58,.62,.72);}
  else if(pic)c*=.94;
  vec4 l=textureLod(tL,uv0,0.);vec2 su=uv0+l.xy*1.6/uRes;vec4 nb=textureLod(t2,su,0.);bool front=who||(nb.a>.15&&nb.a<.25&&l.z>.9);
  if(!P(55.)&&!g.sky||front){float a=ol(uv0,front?1.02:.86,.95,front?.85:.75,5.,.10);if(!ink||front)c=mix(c,front?K:c*.38,a*(front?.92:.80));}
  vec4 k=sk(uv0);c=mix(c,c*.52,k.b*.8);c=mix(c,LAMP,k.g*.6);return mix(c,mix(K,c,.15),k.r*.9);}`},terrace:{lid:40,span:13,pull:.02,reach:4.3,rate:15,side:.75,lens:52,eye:1.7,tilt:.17,crease:.78,ref:5,tag:.2,small:3,drift:[{kind:`chip`,n:12,col:[`#fff4e0`,`#4a7de0`,`#8fd0c6`],size:[.03,.05],rise:-.05,wind:[.9,0,.25],life:7,spread:6,y:1.8}],look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
float bank(vec2 p,float S,float H,float sd,out float ed){ // round puffs heaped up to a line that rises and falls
  vec2 q=p*S,b=floor(q);float m=-9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 i=b+vec2(x,y);float h=h1(i+sd),h2=h1(i.yx*1.7+sd+3.);vec2 o=i+.5+(vec2(h,h2)-.5)*.75;float top=H*S*(.35+1.3*vn(vec2(o.x*.23/1.,sd*7.)));if(o.y>top)continue;float R=mix(.50,.92,h2);m=max(m,R-length(q-o));}ed=m/S;return m;}
vec3 air(vec3 rd){vec3 A=${m(`#ff9468`)},B=${m(`#e4604c`)};float e=rd.y/max(length(rd.xz),.05);vec3 c=mix(mix(A,B,smoothstep(.75,-.25,e)),B*.86,smoothstep(.9,1.8,e));vec2 p=vec2(atan(rd.x,rd.z)*1.4,e);const vec3 CR=${m(`#fff6e4`)},MI=${m(`#a9e4d6`)};
  for(int k=0;k<3;k++){float f=float(k),ed,S=mix(9.,6.,f*.5),H=mix(.42,.13,f*.5);vec2 q=p+vec2(f*3.7,.34);float a=0.;float m=bank(q,S,H,f*5.+1.,ed);float m2=bank(q,S*2.3,H*1.05,f*5.+1.,ed);m=max(m/S,m>-.30?m2/(S*2.3):-9.);float w=mix(.0012,.0045,smoothstep(.6,.8,vn(q*3.+9.)));a=smoothstep(-w,w,m);
    float e2;float in2=bank(q+vec2(-.030,.060),S*1.25,H*.86,f*5.+2.,e2);float s=smoothstep(-.02,.10,in2)*smoothstep(.40,.62,vn(q*vec2(3.1,4.2)+f*4.));vec3 cc=mix(CR,MI,s*.75);c=mix(c,k==0?mix(cc,A,.22):cc,a);}
  return c;}
vec3 look(Px g){const vec3 K=${m(`#12060a`)},T=vec3(.900,.470,.400);vec3 c=g.c;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25,pic=g.unl>.8&&g.unl<.9;vec3 rd=normalize(g.V),N=g.N;if(g.sky)c=air(rd);
  else if(!ink||Lu(c)>.93){vec2 q=(g.W-uSunW*(g.W.y/uSunW.y)).xz;float n=vn(q*.36+3.+(vn(q*.9)-.5)*.45)-.512,w=clamp(fwidth(n),.0006,.02),pt=smoothstep(-w,w,n),rim=smoothstep(-w,w,n+.016)-pt; // where the cloud lets the sun down, cut clean, with a warm rim
    float nl=dot(N,uSunW),cut=smoothstep(.40,.60,g.lit)*smoothstep(.03,.06,nl),s=who?smoothstep(.40,.60,g.lit)*smoothstep(.10,.14,nl):pt*cut;
    vec3 sh=c*T;float op=smoothstep(.0,.30,max(c.b,c.g)-c.r);sh=mix(sh,mix(${m(`#2a1636`)},${m(`#a45f78`)},smoothstep(.1,.9,Lu(c)))*mix(vec3(1.),c/max(Lu(c),.05),.24),op*.82);sh=mix(sh,${m(`#c9503f`)},.14*(1.-abs(Lu(sh)-.5)));
    float br=vn(floor(vec2(g.W.x+g.W.z,g.W.y*1.4+g.W.z*.5)*1.3+vn(g.W.xz*2.)*.6)*1.7);sh*=mix(.95,1.05,br);sh*=N.y>.6?1.06:nl>-.05?.97:.76;sh*=mix(.66,1.06,smoothstep(.10,.85,g.occ));sh=mix(sh,sh*vec3(.72,.60,.88),smoothstep(1.6,-.2,g.W.y)*.40);
    vec3 li=c*vec3(1.03,1.005,.95);if(pic){sh=c*mix(vec3(1.),T,.30);s=max(s,.35);}
    c=mix(sh,li,s);if(!who&&!pic)c=mix(c,li*vec3(1.,.70,.58),rim*cut*.9);if(!who&&!pic&&g.occ<.17&&g.z<16.)c=mix(sh*.3,K,.7);if(N.y<-.45&&!who&&!pic&&g.z<14.)c=mix(sh*.4,K,.45);
    c=mix(c,air(normalize(vec3(rd.x,.02,rd.z))),smoothstep(12.,34.,g.z)*.62);}
  float brk=step(.36,vn(g.W.xz*3.1+g.W.y*2.7)),l=ol(uv0,1.62*wob(g.W),.95,.88*brk,5.,.24);vec4 k=sk(uv0);if(!(ink&&!pic&&Lu(g.c)<.93&&!g.sky))c=mix(c,g.z>13.?mix(K,c,smoothstep(13.,34.,g.z)*.7):K,l);else c=mix(g.c,K,l*step(.5,textureLod(tL,uv0,0.).z));c=mix(c,K,k.r);c=mix(c,vec3(1.),k.g);return c;}`},spice:{lid:5.9,span:13,shadow:4096,pull:.02,reach:5.4,side:.95,lens:50,eye:1.72,tilt:-.05,crease:.86,ref:9,tag:.2,small:1,drift:[{kind:`speck`,n:60,col:[`#d8325a`,`#eec766`,`#2a2140`],size:[.005,.011],rise:.05,wind:[.12,0,.05],life:9,spread:6,y:1.5}],uniforms:Object.fromEntries(Object.entries(g[0]).map(([e,t])=>[e,{value:[...t]}])),tick(e){let t=g[this.hour||0],n=1-Math.exp(-e*1.6);for(let e in t){let r=this.uniforms[e].value;t[e].forEach((e,t)=>{r[t]+=(e-r[t])*n})}},look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
uniform vec4 uT;uniform vec3 uMd,uFr,uSd;
vec3 look(Px g){const vec3 K=${m(`#2a2140`)};vec3 c=g.c;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25,pic=g.unl>.8&&g.unl<.9;float d=dot(g.N,uSunW);
  if(g.sky)return uFr;
  c=mix(c,uT.rgb*(.26+1.0*Lu(c)),uT.a*(who?.55:pic?.3:.9));
  if(!(ink&&Lu(g.c)>.9)){float s=max(1.-step(.5,g.lit),1.-step(.17,d));if(who)s=max(1.-step(.5,g.lit),step(d,-.12));if(g.W.y>5.4)s=0.;if(abs(g.glow*255.-62.)<.5)s=1.-step(.17,d);
    vec3 sh=mix(c*mix(uSd,vec3(1.),.30)*1.12,uSd*(.34+.72*Lu(c)),.34);c=mix(c,sh,s*(pic?.25:1.));}
  float z=g.z,a=smoothstep(4.,12.,z)*.62,b=smoothstep(8.,19.,z);vec3 air=mix(uMd,uFr,smoothstep(9.,19.,z));air=mix(air,uFr,smoothstep(2.5,6.5,g.W.y)*.55);if(!ink||Lu(g.c)<.9)c=mix(c,air*mix(.88,1.,Lu(c)),min(.90,a*.8+b*.5)*(who?.45:pic?.4:1.));
  float l=ol(uv0,1.55,.95,.80,9.,.0);vec4 k=sk(uv0);vec3 ln=mix(K,c*.52,clamp(smoothstep(4.,20.,z)*.85+(who?0.:.12),0.,.82));ln=mix(ln,uSd*.45,uT.a*.5);if(!ink||pic)c=mix(c,ln,l);c=mix(c,ln,k.r*.92);return mix(c,uFr,k.g);}`},street:{lid:40,span:13,shadow:4096,pull:.02,reach:4.3,side:.8,lens:48,eye:1.62,tilt:-.01,crease:.58,ref:8,tag:.2,small:2,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
vec3 look(Px g){const vec3 K=${m(`#0b0908`)};vec3 c=g.c;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25;vec3 rd=normalize(g.V);float d=dot(g.N,uSunW);
  if(g.sky){float e=rd.y;c=mix(${m(`#d9c6bd`)},${m(`#9d8a92`)},smoothstep(.02,.75,e));float n=vn(vec2(atan(rd.x,rd.z)*3.,e*9.))*.7+vn(vec2(atan(rd.x,rd.z)*7.,e*22.))*.3;c=mix(c,${m(`#ece0d8`)},smoothstep(.56,.575,n)*.75);}
  else if(!ink){float s=max(1.-smoothstep(.44,.56,g.lit),1.-smoothstep(.0,.06,d));if(who)s=max(1.-smoothstep(.44,.56,g.lit),1.-step(-.05,d));
    bool gl=distance(g.c,${m(`#1d3238`)})<.03;if(gl){float q=fract((g.W.x*.9+g.W.y*.62)*.55);c=mix(c,c*1.9+.03,step(.62,q)*step(q,.80)+.6*step(.85,q)*step(q,.89));s*=.35;}
    if(!who)c*=mix(.86,1.05,smoothstep(-.45,.60,d));if(g.N.y>.7&&!who)c*=1.03;
    vec3 sh=c*vec3(.545,.52,.655)+vec3(.018,.014,.040);c=mix(c,sh,s);
    if(abs(g.glow*255.-63.)<.5){vec3 r=vec3(rd.x,abs(rd.y),rd.z);r.x+=.018*sin(g.W.z*46.+vn(g.W.xz*5.)*9.);float zf=r.z<0.?40.99:53.6,t=(zf-g.W.z)/(abs(r.z)<.02?-.02:r.z);vec3 H=g.W+r*t;vec4 p=inverse(uInvPV)*vec4(H,1.);vec2 u=p.xy/p.w*.5+.5;vec3 m=mix(${m(`#d9c6bd`)},${m(`#a5929a`)},smoothstep(3.,14.,H.y));if(H.y<9.5&&p.w>0.&&all(greaterThan(u,vec2(0.)))&&all(lessThan(u,vec2(1.))))m=textureLod(t0,u,0.).rgb*vec3(.86,.85,.95);else if(H.y<9.5)m=${m(`#8d7a80`)};
      c=mix(m,m*vec3(.62,.60,.74),.35);float rp=smoothstep(.93,.96,vn(vec2(g.W.x*2.2,g.W.z*26.)));c=mix(c,${m(`#f1e8e0`)},rp*.8);}
    float w=vn(vec2(g.W.x+g.W.z*.7,g.W.y*.6+g.W.z*.5)*.9);if(!who&&!gl)c*=mix(.95,1.05,w);c=mix(c,${m(`#b9a6a6`)},smoothstep(14.,60.,g.z)*.42);}
  float l=ol(uv0,1.75,.92,.85,8.,.35);vec4 k=sk(uv0);c=mix(c,mix(K,c*.45,smoothstep(12.,40.,g.z)*.7),(ink&&g.em<.05)?0.:l);c=mix(c,c*.34,k.r*.9);c=mix(c,vec3(1.),k.g);
  float gr=h1(floor(gl_FragCoord.xy/uPx));return c*(1.+(gr-.5)*.022);}`},line:{lid:1.85,pull:.02,reach:3.3,side:.75,lens:48,eye:1.62,tilt:-.1,crease:.72,ref:5,tag:.2,small:2,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
vec3 look(Px g){const vec3 K=${m(`#0c0b0b`)};vec3 c=g.c;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25;if(g.sky)return c;
  if(!ink&&!who&&g.N.y>.6&&g.W.y<1.75&&g.lit<.5)c=K;if(!ink&&!who&&g.N.y<-.7&&g.W.y<1.7)c=K;
  if(!ink&&g.N.y>-.5&&!(abs(g.glow*255.-80.)<.5&&g.N.y<.5)&&(who?drop(uv0,normalize(vec2(-.5,.85)),.012,.03,.12):drop(uv0,normalize(vec2(-.5,.85)),.020,.03+.008*g.z,.20)*step(g.z,5.5))>.5)c=K;
  float l=ol(uv0,mix(2.9,1.35,smoothstep(3.,8.5,g.z)),mix(1.,.55,smoothstep(3.,7.,g.z)),.92,5.,.10);vec4 k=sk(uv0);c=mix(c,K,max(l,k.r*mix(1.,.6,smoothstep(5.,12.,g.z))));c=mix(c,vec3(1.),k.g);float n=(h1(floor(gl_FragCoord.xy/(1.3*uPx)))-.5);return c*(1.+n*.05);}`},market:{lid:4.8,span:12,pull:.02,reach:3.7,side:.75,lens:46,eye:1.55,tilt:-.05,crease:.6,ref:4,tag:.2,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;vec3 MINE(Px g){return normalize(vec3(g.V.z,0.,-g.V.x)*.6+vec3(0.,.55,0.)-g.V*.5);}
float sq(float r,float n){vec2 p=fract(gl_FragCoord.xy/uPx/n)-.5;return 1.-smoothstep(r-.09,r+.09,length(p));}
vec3 look(Px g){const vec3 K=${m(`#120c10`)},C=${m(`#fff4e2`)},OR=${m(`#ff7a12`)},FR=${m(`#ffc98d`)};vec3 c=g.c;float pt=g.glow*255.;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25,pic=g.unl>.8&&g.unl<.9,shell=abs(pt-80.)<.5;if(g.sky)return ${m(`#ff93b5`)};
  bool rough=abs(pt-72.)<.5||abs(pt-73.)<.5,stone=abs(pt-74.)<.5;
  if(!ink&&!shell&&!pic){float d=dot(g.N,MINE(g)),n=(vn(g.W.xy*13.+g.W.z*9.)-.5);
    if(distance(c,FR)<.08)c=(who&&d<-.34)?K:mix(C,OR,sq(.33+(who?-.06+.10*step(d,.25):0.),4.6));
    else if(g.N.y>.9&&g.W.y<.06){if(g.lit<.5)c=K;}
    else if(Lu(c)>.10){bool pale=Lu(c)>.74;float sh=(!who&&!rough&&g.lit<.5&&dot(g.N,uSunW)>(stone?.42:.1))?1.:0.;float e=d+n*(rough?.42:stone?.10:.16);
      if(e<(who?-.40:-.30)||sh>.5)c=(pale&&!who)?mix(K,C,sq(.17,6.4)*step(-.75,e)):K;else if(e<(who?-.08:.10))c=pale?mix(C,K,sq(.27,4.6)):mix(c,K,sq(.27,4.6)*(rough?0.:1.));
      if(abs(pt-73.)<.5&&g.W.y<.16+.2*vn(g.W.xz*7.))c=K;}}
  float w=rough?3.5*(.45+1.1*vn(g.W.xy*17.+g.W.z*13.)):3.5*wob(g.W);float l=ol(uv0,w,.95,.72,4.,.30);vec4 k=sk(uv0);c=mix(c,K,max(l,k.r));return mix(c,C,k.g);}`},yard:{lid:3.1,span:13,shadow:4096,pull:.02,reach:5.2,lens:44,eye:2.25,tilt:-.34,side:.35,crease:.6,ref:5,tag:.2,small:2,heads:{guest:{Head:1.14,LeftHand:1.4,RightHand:1.4,LeftFoot:1.35,RightFoot:1.35},chef:{Head:1.2,LeftHand:1.45,RightHand:1.45,LeftFoot:1.35,RightFoot:1.35}},look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
vec3 look(Px g){const vec3 K=${m(`#0c0b0e`)},PA=${m(`#fffdf0`)};vec3 c=g.c;float pt=g.glow*255.;bool ink=g.unl>.97,shell=abs(pt-80.)<.5;if(g.sky)return PA;if(abs(pt-86.)<.5)return K;
  if(abs(pt-91.)<.5||abs(pt-93.)<.5){vec2 p=gl_FragCoord.xy/uPx/5.2;p.x+=.5*mod(floor(p.y),2.);c=mix(c,K,(1.-smoothstep(.15,.31,length(fract(p)-.5)))*.88);}
  if(!ink&&g.N.y>.6&&g.W.y<.05&&g.lit<.5)c=K;
  vec2 j=(vec2(vn(g.W.xy*4.+g.W.z*3.),vn(g.W.zy*4.+g.W.x*3.+9.))-.5)*3.4*uPx/uRes;float l=ol(uv0+j,2.15*(.75+.5*vn(g.W.xy*9.+g.W.z*8.)),1.,.85,5.,.30);vec4 k=sk(uv0);c=mix(c,PA,k.g);return mix(c,K,max(l,k.r));}`}},v=class extends e{constructor(e,t,r={}){super(e,t),this.D=n[t],this.sun=[...this.D.sun],this.span=11,this.shadow=3072,this.ss=1.7,this.pen3=1,this.lid=this.D.h-.06,this.spot=[this.D.chef[0],0,this.D.chef[1],this.D.chef[2]],Object.assign(this,r),this.uniforms={...this.uniforms,uSunW:{value:new l(...this.sun).normalize()}},this.look=o+r.look}async load(e,n){c.add(p[this.key].n);let o=a(),m=this.key,h=[this.has?.set!==0&&m,m+`-guest`,m+`-chef`];await super.load(e,n),this.bits=new f(this,this.drift),u[m]&&!globalThis.NOSTIR&&(this.stir=new d(this,u[m]));let g=async(e,n)=>{if(!e)return;let a=n&&n.meshes.find(e=>e.isSkinnedMesh),c=await t(e,a&&a.skeleton.bones.map(e=>e.name.replace(/^mixamorig:?/,``))).catch(()=>[]);for(let e of c){let t=a?new i(e,o):new r(e,o);if(a)t.bind(a.skeleton,a.bindMatrix),a.parent.add(t),t.frustumCulled=!1,t.boundingSphere=new s(new l,1e3);else{let[e,n,r,i]=this.D.rect;t.position.set((e+r)/2,0,(n+i)/2),this.scene.add(t)}t.layers.set(5)}};await Promise.all([g(h[0]),g(h[1],this.me),g(h[2],this.ck)])}frame(e,t,n,r){super.frame(e,t,n,r),this.bits?.step(t,r.still?0:n,e),this.stir?.step(r.still?3:t,r.still?0:n,r),this.tick?.(n)}burst(e,t){this.bits?.burst(e,t)}},y=e=>class extends v{static name=e;constructor(t){super(t,e,_[e])}};new Set(Object.keys(_));export{y as room};