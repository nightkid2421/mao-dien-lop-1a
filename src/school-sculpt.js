import * as T from 'three';
import {skinColors} from './avatar-config.js';

// The same control points feed the editable models and the skinned GLBs.
// In bind space +Z faces the viewer and the ground is at Y = 0.
const {sin,cos,PI,pow,abs,exp} = Math;
const V = T.Vector3;
const palette = new Map();
function pigment(hex) {
  if (!palette.has(hex)) palette.set(hex, new T.Color(hex));
  return palette.get(hex);
}

class Surface {
  positions = [];
  colors = [];
  indices = [];

  // Closed cross sections, open ends. A pole is a ring of zero radius.
  rings(count, sides, sample, color) {
    const base = this.positions.length / 3;
    for (let j=0; j<count; j++) {
      for (let i=0; i<sides; i++) {
        const point = sample(j, i*2*PI/sides);
        this.positions.push(...point);
        const c = typeof color === 'function' ? color(...point) : pigment(color);
        this.colors.push(c.r,c.g,c.b);
        if (!j) continue;
        const a=base+(j-1)*sides+i, b=base+(j-1)*sides+(i+1)%sides;
        this.indices.push(a,b,a+sides,b,b+sides,a+sides);
      }
    }
  }

  form(color, rows, sides=16, pleats=0) {
    this.rings(rows.length,sides,(j,a)=>{
      const [y,w,d,x=0,z=0] = rows[j];
      const fold = pleats * cos(a*14)*(1-j/rows.length);
      return [x+sin(a)*(w+fold),y,z+cos(a)*(d+fold)];
    },color);
  }

  oval(color,x,y,z,w,h,d,tilt=0,n=12,m=8,yaw=0) {
    this.rings(m+1,n,(j,a)=>{
      const b=PI*(j/m-.5);
      const u=w*sin(a)*cos(b), v=h*sin(b), t=d*cos(a)*cos(b);
      const r=u*cos(tilt)-v*sin(tilt);
      return [x+r*cos(yaw)+t*sin(yaw),y+u*sin(tilt)+v*cos(tilt),z+t*cos(yaw)-r*sin(yaw)];
    },color);
  }

  // Oval section following a spline with a continuous local frame.
  lock(color,points,widths,depth=1,steps=8,sides=8) {
    const path=new T.CatmullRomCurve3(points.map(p=>new V(...p)));
    let across;
    const frames = Array.from({length:steps+1},(_,j)=>{
      const t=j/steps, tangent=path.getTangent(t);
      if (!across) across=new V().crossVectors(tangent,abs(tangent.z)>.94 ? new V(0,1,0):new V(0,0,1));
      across=across.clone().addScaledVector(tangent,-across.dot(tangent)).normalize();
      const b=new V().crossVectors(across,tangent);
      const u=t*(widths.length-1), k=Math.min(Math.floor(u),widths.length-2);
      const radius=T.MathUtils.lerp(widths[k],widths[k+1],u-k);
      return {center:path.getPoint(t),a:across.clone().multiplyScalar(radius),b:b.multiplyScalar(radius*depth)};
    });
    this.rings(steps+1,sides,(j,t)=>{
      const {center,a,b}=frames[j];
      return center.clone().addScaledVector(a,sin(t)).addScaledVector(b,cos(t)).toArray();
    },color);
  }

  geometry() {
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(this.positions,3));
    g.setAttribute('color',new T.Float32BufferAttribute(this.colors,3));
    g.setIndex(this.indices);
    g.computeVertexNormals();
    return g;
  }
}

const ink='#241728', ivory='#fff9ee', navy='#23375c', gold='#ffbb42';
const scarlet='#e32842', pink='#f14d75', teal='#137d86';
const hairDark='#251726', hairWarm='#402632', hairLight='#56333b';

function face(parts, skin, feminine, adult) {
  const {Face:f, Eyes:e}=parts;
  const complexion=pigment(skin), blush=pigment('#ed6061');
  const cheeks=(x,y,z)=>{
    const rose=exp(-(((abs(x)-.21)/.08)**2+((y-1.529)/.053)**2));
    const shade=.84+.16*Math.min(1,(y-1.28)*6);
    return complexion.clone().lerp(blush, z>.15 ? rose*.55 : 0).multiplyScalar(shade);
  };
  f.form(cheeks,[
    [1.296,0,0,0,.036],[1.31,.109,.115,0,.052],[1.35,.196,.202,0,.045],
    [1.405,.276,.257,0,.032],[1.47,.332,.289,0,.015],[1.535,.35,.31,0,.002],
    [1.6,.356,.31],[1.665,.353,.31],[1.75,.355,.322],[1.84,.329,.297],
    [1.93,.265,.235],[2,.15,.148],[2.038,0,0]
  ],40);
  const iris=adult ? .84:1;
  for (const s of [-1,1]) {
    f.oval(skin,s*.348,1.55,0,.066,.086,.055,0,14);
    f.oval('#ce775e',s*.365,1.55,.044,.035,.048,.013);
    f.oval(skin,s*.358,1.535,.054,.022,.023,.008);
    if(adult && feminine) f.oval(ivory,s*.36,1.485,.04,.019,.021,.019);
    const x=s*.141, y=1.599, angle=s*.37;
    e.oval(ink,x,y+.008,.281,.092,.093*iris,.039,0,20,12,angle);
    e.oval(ivory,x,y,.285,.091,.09*iris,.041,0,20,12,angle);
    e.oval('#311a26',x,y,.309,.068,.082*iris,.032,0,20,12,angle);
    e.oval('#99512b',x,y-.006,.316,.056,.067*iris,.03,0,18,10,angle);
    e.oval('#20141d',x,y+.009,.326,.046,.059*iris,.026,0,18,10,angle);
    e.oval('#ffb353',x+s*.003,y-.055*iris,.34,.021,.008,.006,0,10,6,angle);
    e.oval('#ffffff',x-.018,y+.033,.353+s*.007,.019,.02,.01,0,12,7);
    e.oval(ivory,x+.022,y-.023,.35-s*.007,.008,.009,.005,0,8,5);
    if(feminine) e.lock(ink,[[s*.18,y+.058,.298],[s*.222,y+.042,.265],[s*.253,y+.065,.241]],[.013,.01,.001],.85,6);
    f.lock(hairWarm,[[s*.069,1.724,.314],[s*.12,1.748,.304],[s*.175,1.75,.284],[s*.219,1.726,.253]],
      [.006,feminine?.012:.018,.012,.002],.77,10);
    for(const [dx,dy] of [[0,0],[.028,.009],[-.02,.011]]) {
      const px=.207+dx;
      f.oval('#b1674c',s*px,1.496+dy,.305*Math.sqrt(1-(px/.345)**2)+.009,.005,.004,.004,0,7,4);
    }
  }
  f.oval(skin,0,1.521,.308,.038,.032,.031,0,16,10);
  f.oval('#f5b898',-.008,1.531,.337,.011,.005,.003,0,8,4);
  f.lock('#852e3d',[[-.083,1.464,.292],[-.047,1.446,.3],[0,1.44,.301],[.047,1.446,.3],[.083,1.464,.292]],
    [.002,.012,.019,.012,.002],.49,12);
  f.lock('#f67a74',[[-.037,1.435,.31],[0,1.432,.31],[.037,1.435,.31]],[.001,.008,.001],.56,8);
  f.lock(ivory,[[-.055,1.452,.305],[0,1.451,.312],[.055,1.452,.305]],[.001,.006,.001],.66,8);
}

function hairstyle(h, bows, style, ribbon) {
  const short=style==='short'||style==='side-part';
  const bob=style==='bob';
  // Sides drop behind the ears and continue around the nape.
  h.rings(13,32,(j,a)=>{
    const hairline = 1.54 + .272*Math.tanh(2.9*(cos(a)-.33));
    const end = Math.acos((hairline-1.674)/.432);
    const b=(1-j/12)*end;
    const r=sin(b)*(1+.014*cos(13*a));
    return [.394*r*sin(a),1.674+.432*cos(b),.367*r*cos(a)-.032];
  },(x,y,z)=>pigment(hairDark).clone().lerp(pigment(hairWarm),Math.max(0,(y-1.63)*1.7)));
  const direction=style==='side-part'?-1:1;
  for(const s of [-1,1]){
    h.lock(hairWarm,[[.20*s,1.978,.14],[.334*s,1.84,.154],[.352*s,1.68,.1],[.33*s,1.536,.121]],
      [.06,.075,.04,.001],.76,12);
    if(bob) h.oval(hairDark,s*.307,1.6,-.122,.121,.32,.228,-s*.1,16,12);
    if(['pigtails','braids'].includes(style)){
      const braid=style==='braids';
      if (braid){
        for(let j=0;j<5;j++)h.oval(j%2?hairDark:hairWarm,s*(.381+.017*(j%2)),1.54-j*.085,-.09,.076-j*.006,.078,.064,s*(j%2?.52:-.52));
        bows.oval(ribbon,s*.39,1.139,-.08,.052,.026,.046);
      } else {
        h.lock(hairDark,[[s*.31,1.69,-.14],[s*.454,1.645,-.151],[s*.494,1.429,-.13],[s*.405,1.319,-.085]],
          [.044,.113,.092,.002],1.18,14,12);
        h.lock(hairWarm,[[s*.38,1.68,-.055],[s*.494,1.536,-.012],[s*.471,1.391,-.042],[s*.425,1.325,-.072]],[.01,.052,.041,.001],.6,10);
      }
      for(const k of [-1,1]) bows.oval(ribbon,s*(.391+k*.044),1.679+k*.024,-.009,.049,.064,.036,s*k*.53);
      bows.oval(gold,s*.394,1.678,.023,.033,.034,.023);
    }
  }
  if (style==='ponytail'){
    bows.oval(ribbon,0,1.902,-.336,.155,.105,.104);
    h.lock(hairWarm,[[0,1.905,-.36],[.088,1.904,-.525],[.178,1.641,-.592],[.23,1.354,-.488],[.173,1.275,-.449]],
      [.07,.166,.141,.078,.004],.91,18,14);
  }
  if(style==='bun'){
    h.oval(hairWarm,0,1.604,-.382,.207,.177,.157,0,20,14);
    for (let i=0;i<5;i++) h.oval(ivory,.331+.04*sin(i*1.257),1.71+.04*cos(i*1.257),.165,.026,.032,.019,i*1.257);
    h.oval(gold,.331,1.71,.181,.02,.02,.019);
  }
  // Overlapping tapered locks follow the curve of the forehead.
  const part=style==='bun'||style==='side-part'||style==='ponytail';
  const locks=[
    [[-.08,2.015,.007],[-.27,1.982,.152],[-.366,1.804,.154],[-.324,1.662,.168]],
    [[.099,2.038,.016],[.292,1.959,.185],[.365,1.798,.155],[.335,1.641,.15]],
    [[-.159,2.018,.103],[-.025,2.008,.281],[.21,1.91,.296],[.324,1.758,.192]],
    [[.146,2.022,.141],[.083,1.985,.273],[-.082,1.869,.342],[part?-.31:-.173,part?1.78:1.722,part?.181:.29]],
    [[.113,2.036,.131],[.191,1.975,.241],[.27,1.86,.255],[.335,1.719,.174]]
  ];
  if(!part) locks.push([[-.095,2.018,.121],[-.205,1.945,.236],[-.258,1.818,.244],[-.314,1.706,.186]],
    [[.104,2.03,.106],[.166,1.955,.28],[.105,1.86,.354],[.023,1.775,.348]]);
  locks.forEach((pts,i)=>{
    const p=pts.map(([x,y,z])=>[direction*x,y,z]);
    h.lock(i%2?hairWarm:'#34202a',p,[.042,.099,.085,.05,.001],.7,14,10);
    const shine=p.slice(1).map(([x,y,z],j)=>[x,y,z+[.061,.058,.002][j]]);
    h.lock(hairLight,shine,[.002,.012,.001],.5,8,6);
  });
  if(short && !part) h.lock(hairWarm,[[-.16,2.018,.042],[-.116,2.112,.051],[-.056,2.16,.055],[-.006,2.137,.044]],[.059,.041,.016,.001],.67);
}

function outfit(p, skin, skirt, adult, female, grade) {
  const shirt=adult ? female?'#d93768':'#8dcadd':'#fffaf1';
  const t=p.Shirt, pants=adult&&female?'#ffefe1':navy;
  const shade=(x,y,z)=>{
    const crease=cos(36*x+8*y)*.04+cos(64*x-6*y)*.02;
    return pigment(shirt).clone().multiplyScalar(.83+crease+.13*sin((y-.8)*6));
  };
  t.form(skin,[[1.18,.096,.09],[1.36,.087,.084],[1.43,.11,.09]]);
  t.form(shade,[
    [.748,0,0],[.758,.171,.139],[.785,.201,.156],[.822,.207,.158],
    [.847,.19,.149],[.871,.204,.158],[.92,adult?.167:.195,.15],
    [1.05,.19,.159],[1.159,.212,.16],[1.207,.214,.147],
    [1.243,.181,.119],[1.277,.11,.094],[1.285,.075,.068]
  ],24);
  if(adult && female) {
    t.form(shirt,[[1.238,.115,.105],[1.315,.101,.095],[1.319,.098,.09]],24);
    t.form(gold,[[1.304,.104,.097],[1.314,.103,.097]]);
    const dress=p.Dress;
    dress.form((x,y)=>pigment('#b32159').clone().lerp(pigment(shirt),Math.min(1,y*1.3)),[
      [.211,.286,.19],[.222,.286,.19],[.35,.267,.183],[.6,.237,.173],[.824,.216,.179],[.919,.171,.154]
    ],32,.006);
    dress.form(gold,[[.228,.29,.199],[.238,.289,.198]],32);
    const flowers=[[-.127,.438,.17,.06],[.032,.553,.18,.083],[.156,.371,.16,.046]];
    for (const [x,y,z,size] of flowers){
      dress.lock(gold,[[-.117,.24,.184],[x*.6-.035,y-.103,.189],[x,y,z]],[.004,.004,.003],1,8,6);
      for(let i=-2;i<=2;i++) {
        const a=.56*i;
        dress.oval(i%2?'#ffc5ce':ivory,x+sin(a)*size*.5,y+cos(a)*size*.5,z+.009,
          size*.21,size*.55,.006,-a,8,5);
      }
      dress.oval(gold,x,y+.013,z+.021,.017,.012,.007);
    }
    for(let i=0;i<5;i++)t.oval(gold,.052+i*.027,1.263-i*.025,.093,.011,.012,.011);
  } else {
    for (const s of [-1,1]) {
      t.oval('#d2dae1',s*.079,1.222,.121,.095,.052,.039,-s*.48);
      t.oval(ivory,s*.076,1.23,.124,.095,.052,.042,-s*.48);
    }
    for(let i=0;i<4;i++) t.oval('#98a8b3',0,.898+i*.066,.158,.011,.011,.007,0,8,5);
    if(adult){
      t.form('#174462',[[.898,.002,.01,0,.168],[.944,.053,.014,0,.166],[1.1,.034,.014,0,.17],[1.218,.025,.012,0,.161]]);
      t.oval('#193354',0,1.216,.172,.043,.039,.026);
      for(let i=0;i<3;i++)t.oval(gold,0,.974+i*.062,.183,.043-i*.005,.006,.003,.41,10,5);
      t.lock(navy,[[-.139,1.14,.124],[-.136,1.06,.137],[-.077,1.06,.153]],[.01,.01,.003]);
    } else {
      const knot=p.Scarf;
      for(const s of [-1,1]) {
        knot.lock(scarlet,[[s*.092,1.267,.089],[s*.056,1.237,.154],[0,1.18,.181]],[.021,.019,.02]);
        knot.lock(scarlet,[[0,1.184,.181],[s*.027,1.129,.195],[s*.056,1.062,.2],[s*.065,1.023,.197]],
          [.018,.032,.027,.001],.47,9);
      }
      knot.oval('#ff3841',0,1.179,.196,.039,.038,.025);
      t.oval(teal,-.116,1.075,.138,.041,.044,.011,0,14,8,-.52);
      for (const s of [-1,1])t.oval(ivory,-.116+s*.012,1.075,.15+s*.006,.011,.019,.004,s*.28,8,5,-.52);
    }
  }
  if(skirt) {
    p.Skirt.form(navy,[[.486,.283,.207],[.501,.282,.205],[.566,.27,.198],[.75,.207,.161],[.786,.185,.145]],56,.012);
    p.Skirt.form('#476292',[[.512,.287,.21],[.523,.284,.209]],56,.012);
  } else if (!(adult && female)) {
    p.Hips.form(pants,[[.62,.157,.105],[.68,.202,.155],[.758,.207,.164],[.79,.188,.15]],24);
  }
  if(!female || !adult) {
    const belt=skirt?p.Skirt:p.Hips;
    belt.form('#182942',[[.74,.216,.174],[.792,.209,.169]],24);
    belt.oval(gold,0,.77,.172,.032,.02,.007);
  }
  for(const s of [-1,1]) {
    const arm=s<0?p.LeftArm:p.RightArm;
    const leg=s<0?p.LeftLeg:p.RightLeg;
    const shoe=s<0?p.LeftShoe:p.RightShoe;
    const x=s*.107;
    arm.form(skin,[[.52,.046,.043,s*.286,.01],[.64,.061,.058,s*.26],[.733,.055,.054,s*.247],
      [.865,.068,.064,s*.226],[1.084,.079,.068,s*.218]]);
    const cuff=adult?.626:1.026, cx=s*(adult?.269:.232);
    arm.form(shirt,[[cuff,.077,.08,cx],[cuff+.02,.082,.084,cx],
      [1.067,.093,.095,s*.231],[1.156,.095,.093,s*.216],
      [1.221,.073,.076,s*.195],[1.246,.041,.04,s*.182],[1.25,0,0,s*.18]]);
    arm.form(female&&adult?gold:navy,[[cuff+.012,.083,.085,cx],[cuff+.029,.085,.088,cx]]);
    arm.oval(skin,s*.291,.51,.021,.061,.081,.055,s*.13);
    arm.oval(skin,s*.259,.507,.066,.026,.05,.024,s*.25);
    for(let j=0;j<4;j++)arm.oval(skin,s*(.258+j*.024),.464+abs(j-1.5)*.008,.025,.017,.041,.03,0,8,6);
    if(s===-1){
      p.Watch.form(ink,[[.571,.059,.058,-.276],[.61,.065,.061,-.271]]);
      p.Watch.oval(gold,-.276,.59,.061,.036,.036,.01);
      p.Watch.oval('#1c3543',-.276,.59,.069,.027,.027,.006);
    }
    if(skirt)leg.form(navy,[[.516,.085,.094,x],[.65,.082,.098,x]],10);
    leg.form(skin,[[.126,.056,.06,x],[.299,.073,.081,x],[.449,.079,.079,x],[.59,.076,.081,x],[.649,.07,.075,x]]);
    if(!skirt) {
      const bottom=adult?.12:.455;
      const cloth=s<0?p.LeftShorts:p.RightShorts;
      cloth.form(pants,[[bottom,.091,.107,x],[bottom+.015,.095,.111,x],[bottom+.04,.089,.11,x],[.607,.104,.137,x],[.744,.099,.132,x]]);
      if(!adult)cloth.form('#3a5378',[[.47,.097,.114,x],[.488,.095,.114,x]]);
    }
    if(!adult){
      leg.form(ivory,[[.115,.066,.063,x],[.21,.076,.077,x],[.32,.08,.088,x],[.331,.075,.08,x]]);
      for (const y of [.277,.299])leg.form('#385483',[[y,.08,.088,x],[y+.01,.08,.088,x]]);
    }
    const upper=adult?'#382536':female?'#f37b91':'#285187';
    shoe.oval(upper,x,.096,.042,.098,.088,.163,0,16,10);
    shoe.oval(adult?ink:'#fffdf5',x,.042,.049,.105,.042,.173,0,16);
    shoe.oval(adult?ink:'#bfccd9',x,.023,.049,.104,.021,.172,0,16);
    if(!adult){
      shoe.oval(ivory,x,.082,.146,.092,.049,.075);
      for (const z of [.062,.1])shoe.lock(ivory,[[x-.051,.157,z],[x,.181-z*.1,z],[x+.051,.157,z]],[.007,.009,.007],1,6,5);
    }
  }
}

function backpack(p) {
  const b=p.Bag, trim=p.BagTrim;
  b.form('#ffffff',[[.764,0,0,0,-.213],[.771,.153,.073,0,-.201],[.806,.184,.106,0,-.196],
    [1.117,.178,.109,0,-.192],[1.19,.144,.074,0,-.197],[1.215,0,0,0,-.198]],24);
  b.oval('#e9edff',0,.923,-.28,.143,.112,.069);
  for(const s of [-1,1]) {
    b.lock('#fff',[[s*.101,1.164,-.187],[s*.157,1.251,-.032],[s*.17,1.168,.111],
      [s*.183,.973,.082],[s*.196,.886,-.033],[s*.15,.853,-.193]],[.021,.034,.029,.031,.024],.7,18);
    trim.oval(gold,s*.175,1.023,.113,.028,.017,.012);
    trim.oval(ivory,s*.022,.922,-.348,.023,.032,.008,s*.25);
  }
  trim.lock(ivory,[[-.116,.974,-.303],[0,1.003,-.341],[.116,.974,-.303]],[.005,.006,.005]);
  trim.oval(gold,.099,.963,-.324,.011,.025,.009);
  b.lock('#fff',[[-.056,1.184,-.193],[-.038,1.235,-.192],[.038,1.235,-.192],[.056,1.184,-.193]],[.014,.014]);
}

export function sculptCast({style,grade=1,skin='warm',outfit:uniform,hair,teacher=false}) {
  const female=style==='girl';
  const parts={};
  for (const name of ['Face','Eyes','Hair','Bow','LeftShorts','RightShorts','Shirt','Hips','Skirt','Dress','Scarf','LeftArm','RightArm','Watch','LeftLeg','RightLeg','LeftShoe','RightShoe','Bag','BagTrim','Glasses']) {
    parts[name]=new Surface();
  }
  const tone=skinColors[skin];
  face(parts,tone,female,teacher);
  hairstyle(parts.Hair,parts.Bow,hair,grade>=4?'#ff8c39':pink);
  outfit(parts,tone,!teacher&&uniform==='skirt',teacher,female,grade);
  if(!teacher) backpack(parts);
  if(teacher && !female){
    const g=parts.Glasses;
    for(const s of [-1,1]) {
      const rim=Array.from({length:17},(_,i)=>{
        const a=i*PI/8;
        return [s*(.141+.118*sin(a)),1.606+.105*cos(a),.38-.025*sin(a)];
      });
      g.lock(ink,rim,[.01,.01],1,28,6);
      g.lock(ink,[[s*.255,1.63,.356],[s*.342,1.636,.187],[s*.378,1.61,0]],[.012,.009,.008]);
    }
    g.lock(ink,[[-.029,1.625,.407],[0,1.636,.41],[.029,1.625,.407]],[.009,.009]);
  }
  const result={};
  for (const [name,part] of Object.entries(parts)) {
    if(!part.positions.length)continue;
    const geom=part.geometry();
    if (name==='Eyes') geom.translate(0,0,-.284).scale(1,1,.59).translate(0,0,.284);
    if (name==='Glasses') geom.scale(1,1,.91);
    if(['Face','Eyes','Hair','Bow','Glasses'].includes(name)){
      const size=teacher?.79:1.04-(grade-1)*.03;
      geom.translate(0,-1.296,0).scale(size,size,size).translate(0,1.296,0);
    }
    result[name]=geom;
  }
  return result;
}
