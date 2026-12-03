/* Geometría vectorial exacta; ninguna imagen generada ni gráfica ajena al ejercicio. */
(function(root){
'use strict';
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mul=(a,k)=>[a[0]*k,a[1]*k],norm=a=>Math.hypot(...a),dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function intersection(a,b,c,d){let u=sub(b,a),v=sub(d,c),w=sub(c,a),t=(w[0]*v[1]-w[1]*v[0])/(u[0]*v[1]-u[1]*v[0]);return add(a,mul(u,t));}
function drawing(id,n=0,value){
 const parts=[],facts=[];let caption='La figura inicial contiene únicamente los datos del enunciado.',explore=null;
 const P=(x,y,cx=110,cy=330,s=36)=>[cx+x*s,cy-y*s];
 const pt=(p,name,dx=0,dy=-14)=>{parts.push(`<circle cx="${p[0]}" cy="${p[1]}" r="4" class="point"/>`);if(name)txt(add(p,[dx,dy]),name,'point-label');};
 const txt=(p,t,c='label')=>parts.push(`<text x="${p[0]}" y="${p[1]}" class="${c}" text-anchor="middle">${esc(t)}</text>`);
 const line=(a,b,c='edge')=>parts.push(`<path d="M${a} L${b}" class="${c}"/>`);
 const poly=(ps,c='shape')=>parts.push(`<polygon points="${ps.map(p=>p.join(',')).join(' ')}" class="${c}"/>`);
 const circle=(o,r,c='edge')=>parts.push(`<circle cx="${o[0]}" cy="${o[1]}" r="${r}" class="${c}"/>`);
 const labels=ps=>Object.entries(ps).forEach(([name,p])=>pt(p,name));
 const mid=(a,b)=>mul(add(a,b),.5);
 const seglabel=(a,b,t,offset=[0,-10])=>txt(add(mid(a,b),offset),t,'length');
 const angle=(a,o,b,label,r=31,c='angle')=>{let t1=Math.atan2(a[1]-o[1],a[0]-o[0]),t2=Math.atan2(b[1]-o[1],b[0]-o[0]),d=((t2-t1+3*Math.PI)%(2*Math.PI))-Math.PI;let q1=add(o,[r*Math.cos(t1),r*Math.sin(t1)]),q2=add(o,[r*Math.cos(t1+d),r*Math.sin(t1+d)]);parts.push(`<path d="M${o} L${q1} A${r},${r} 0 0 ${d>0?1:0} ${q2} Z" class="${c}"/>`);if(label){let t=t1+d/2;txt(add(o,[(r+17)*Math.cos(t),(r+17)*Math.sin(t)]),label,'angle-label');}};
 const right=(a,o,b,size=14)=>{let u=mul(sub(a,o),size/norm(sub(a,o))),v=mul(sub(b,o),size/norm(sub(b,o)));parts.push(`<path d="M${add(o,u)} L${add(add(o,u),v)} L${add(o,v)}" class="right-mark"/>`);};
 const arc=(o,r,d1,d2,label,c='arc')=>{let a=add(o,[r*Math.cos(rad(d1)),-r*Math.sin(rad(d1))]),b=add(o,[r*Math.cos(rad(d2)),-r*Math.sin(rad(d2))]);let span=((d2-d1)%360+360)%360;parts.push(`<path d="M${a} A${r},${r} 0 ${span>180?1:0} 0 ${b}" class="${c}"/>`);if(label){let t=rad(d1+span/2);txt(add(o,[(r+24)*Math.cos(t),-(r+24)*Math.sin(t)]),label,'arc-label');}};
 const at=(o,r,t)=>add(o,[r*Math.cos(rad(t)),-r*Math.sin(rad(t))]);
 function header(t){txt([320,31],t,'figure-title');}
 if(id===1){
  const para=n===2,A=[125,305],B=[485,305],C=para?[535,115]:[365,185],D=para?[175,115]:[245,185];poly([A,B,C,D]);header(para?'Un paralelogramo cualquiera':'Un trapecio que sirve como contraejemplo');
  if(n===1||n===4){angle(B,A,D,'45°');angle(D,C,B,'135°');facts.push('45° ≠ 135°');}
  if(n===2||n===3){line(A,C,'construction');poly([A,B,C],'fill-primary');poly([A,C,D],'fill-secondary');}
  if(n===2){seglabel(A,B,'AB = CD');seglabel(A,D,'AD = BC',[-50,0]);facts.push('Dos pares de lados paralelos');}
  if(n===3){txt([350,265],'Área = 6');txt([255,205],'Área = 2');facts.push('Áreas distintas ⇒ no congruentes');}
  labels({A,B,C,D});if(n===4)facts.push('No es paralelogramo: no es romboide');
 } else if(id===2){
  const A=[130,305],B=[455,305],C=[520,115],D=[195,115],M=mid(A,C);poly([A,B,C,D]);header('Propiedades de todo paralelogramo');
  if(n===1){line(A,C,'construction');poly([A,B,C],'fill-primary');poly([A,C,D],'fill-secondary');seglabel(A,B,'AB = CD');seglabel(A,D,'AD = BC',[-48,0]);}
  if(n===2||n===4){angle(B,A,D,'θ');angle(D,C,B,'θ');angle(C,B,A,'180° − θ',40);facts.push('θ + (180° − θ) = 180°');}
  if(n===3){line(A,C,'construction');line(B,D,'construction');poly([A,B,M],'fill-primary');poly([C,D,M],'fill-secondary');pt(M,'M',0,23);[mid(A,M),mid(C,M)].forEach(p=>line(add(p,[-6,-7]),add(p,[6,7]),'tick'));[mid(B,M),mid(D,M)].forEach(p=>{line(add(p,[-8,-5]),add(p,[4,7]),'tick');line(add(p,[-3,-7]),add(p,[9,5]),'tick');});facts.push('AM = MC','BM = MD');}
  labels({A,B,C,D});
 } else if(id===3){
  const a=6,b=value==null?2.5:+value,A=P(0,0),B=P(a,0),C=P(a,a),D=P(0,a),E=P(a,b),F=P(a+b,0),G=P(a+b,b),H=intersection(A,E,C,F);poly([A,B,C,D]);poly([B,F,G,E]);line(A,add(A,mul(sub(E,A),1.55)),'given-line');line(C,F,'given-line');header('Dos cuadrados; H pertenece a CF');
  if(n>=1){poly([A,B,E],'fill-primary');poly([B,C,F],'fill-secondary');seglabel(A,B,'a');facts.push('AB = BC = a; BE = BF = b');seglabel(E,G,'b');}
  if(n>=2){angle(B,A,E,'θ',38);angle(B,C,F,'θ',42);}
  if(n>=3){angle(C,E,H,'',25);facts.push('∠CEH = 90° − θ');}
  if(n>=4){right(C,H,E,15);facts.push('∠CHE = 90°');}
  labels({A,B,C,D,F,G});pt(E,'E',-17,2);pt(H,'H',20,15);explore={min:1,max:4.8,step:.1,value:b,label:'Lado del cuadrado pequeño b (a = 6)',unit:'u'};
 } else if(id===4){
  const c=17/32,s=Math.sqrt(1-c*c),A=[110,330],D=[380,330],B=[110+270*c,330-270*s],C=add(B,[270,0]),F=[312.5,330],E=intersection(A,C,B,F);poly([A,B,C,D]);line(A,C,'given-line');line(B,F,'given-line');header('AF es paralelo a BC');
  if(n>=1){line(A,F,'highlight');line(B,C,'highlight');}
  if(n>=2){poly([A,E,F],'fill-primary');poly([C,E,B],'fill-secondary');angle(A,E,F,'',22);angle(C,E,B,'',22);}
  seglabel(B,C,'48 u');seglabel(B,E,'24 u',[-32,-5]);seglabel(E,F,'18 u',[30,7]);if(n>=3)facts.push('AF / 48 = 18 / 24');
  if(n>=4){seglabel(A,F,'36 u',[0,27]);facts.push('AF = 36 u');}
  if(n>=5)seglabel(F,D,'12 u',[0,27]);labels({A,B,C,D,E,F});
 } else if(id===5){
  const A=[190,310],B=[350,310],X=[190,120],Y=[300,120],Z=[485,120],V=[value==null?300:+value,120];line([70,120],[570,120]);line([70,310],[570,310]);txt([60,126],'k');txt([60,316],'m');header('La distancia entre k y m es constante');
  if(value!=null){poly([A,B,V],'fill-primary');line(V,[V[0],310],'construction');right(V,[V[0],310],add([V[0],310],[20,0]));pt(V,'V');seglabel(V,[V[0],310],'h',[20,0]);facts.push('Base y altura constantes');}
  else {[[X,'fill-primary'],[Y,'fill-secondary'],[Z,'fill-tertiary']].forEach(([v,c],i)=>{poly([A,B,v],n>=3?c:'outline');if(n>=2){line(v,[v[0],310],'construction');right(v,[v[0],310],add([v[0],310],[18,0]));}});labels({X,Y,Z});}
  if(n>=1){line(A,B,'highlight');seglabel(A,B,'b',[0,29]);}if(n>=2)txt([535,215],'h');if(n>=3)facts.push('Cada área = b·h / 2');labels({A,B});explore={min:90,max:530,step:1,value:value==null?300:+value,label:'Deslizar el vértice por la paralela k',unit:''};
 } else if(id===6){
  const a=value==null?(n>=5?6:8):+value,b=Math.sqrt(100-a*a),c=16-a,sc=14,o=[320,220],L=[320-a*sc,220],R=[320+c*sc,220],U=[320,220-b*sc],W=[320,220+b*sc];
  const LL=[320-2*a*sc,220],RR=[320+2*c*sc,220],UL=[320-a*sc,220-b*sc],DL=[320-a*sc,220+b*sc],UR=[320+c*sc,220-b*sc],DR=[320+c*sc,220+b*sc];
  poly([LL,UL,o,DL],'rhombus-left');poly([o,UR,RR,DR],'rhombus-right');line(UL,UR);line(DL,DR);header(value==null&&n<5?'Lectura simétrica: dos rombos congruentes':'Contraejemplo sin exigir congruencia');seglabel(UL,UR,'16',[0,-20]);seglabel(LL,UL,'10',[-20,-7]);
  if(n>=1){line(UL,L,'construction');line(UR,R,'construction');line(L,o,'construction');seglabel(UL,[320,UL[1]],a.toFixed(1),[0,24]);seglabel([320,UL[1]],UR,c.toFixed(1),[0,24]);}
  if(n>=2){line(UL,L,'highlight');line(L,o,'highlight');right(UL,L,o);seglabel(UL,L,b.toFixed(2),[-23,0]);}
  if(n>=3){line(UL,DL,'construction');line(LL,o,'construction');facts.push(`Diagonales izquierdas: ${(2*a).toFixed(1)} y ${(2*b).toFixed(2)}`);}
  if(n>=4){facts.push(`Área total = ${(32*b).toFixed(2)} u²`);}
  if(n>=5&&value==null)caption='Contraejemplo: 256 u² con los datos escritos. El resultado 192 u² requiere la hipótesis adicional de congruencia y simetría.';
  explore={min:6,max:9.5,step:.1,value:a,label:'Semidiagonal horizontal izquierda (lado izquierdo = 10)',unit:'u'};
 } else if(id===7){
  const A=[185,100],B=[455,100],C=[185,370],D=[455,370],P=mid(A,B),Q=mid(B,D);poly([A,B,D,C]);line(C,P,'given-line');line(C,Q,'given-line');header('Letras conservadas tal como aparecen en la guía');
  if(n>=1){seglabel(A,P,'10 pies');seglabel(P,B,'10 pies');seglabel(B,Q,'10 pies',[46,0]);seglabel(Q,D,'10 pies',[46,0]);}
  if(n>=2){poly([A,P,C],'fill-secondary');poly([C,D,Q],'fill-secondary');poly([P,B,Q,C],'fill-primary');}
  if(n>=3)facts.push('Área del cuadrado = 400 pies²');if(n>=4){txt([230,190],'100');txt([370,330],'100');facts.push('Cada triángulo exterior: 100 pies²');}if(n>=5){line(P,C,'highlight');facts.push('PBQC: 200 pies²');}
  labels({A,B,C,D,P,Q});
 } else if(id===8){
  const k=value==null?2.5:+value,base=70,h=base*Math.sqrt(3)/2,A=[90,320],B=[160,320],C=[125,320-h],base2=70*k,D=[245,320],E=[245+base2,320],F=[245+base2/2,320-base2*Math.sqrt(3)/2];poly([A,B,C],'fill-secondary');poly([D,E,F],n>=2?'fill-primary':'shape');header('Triángulos equiláteros semejantes');seglabel(A,B,n>=1?'40/3 cm':'P = 40 cm',[0,28]);if(n>=2){seglabel(D,E,`${k} × (40/3) cm`,[0,28]);facts.push(`Factor de longitudes: ${k}`);}if(n>=3)facts.push(`Perímetro grande = ${(40*k).toFixed(2)} cm`);if(n>=4)facts.push(`Factor de áreas: ${(k*k).toFixed(2)}`);explore={min:1.2,max:3.4,step:.1,value:k,label:'Factor de escala',unit:'veces'};
 } else if(id===9){
  const s=value==null?10:+value,A=[180,105],B=[450,105],C=[450,375],D=[180,375],V=mid(A,B);poly([A,B,C,D],'fill-primary');poly([D,C,V],'white-triangle');header('La parte coloreada es exterior al triángulo');seglabel(D,C,`${s} u`,[0,27]);if(n>=1){line(V,mid(D,C),'construction');right(V,mid(D,C),C);seglabel(V,mid(D,C),`${s} u`,[32,0]);}if(n>=2)facts.push(`Cuadrado: ${s*s} u²`);if(n>=3)facts.push(`Triángulo blanco: ${s*s/2} u²`);if(n>=4)facts.push(`Sombreada: ${s*s/2} u²`);explore={min:4,max:14,step:1,value:s,label:'Lado del cuadrado',unit:'u'};
 } else if(id===10){
  const a=value==null?6:+value,b=Math.sqrt(100-a*a),sc=29,A=[150,335],B=[150+b*sc,335],C=[150+b*sc,335-a*sc],D=[150,335-a*sc];poly([A,B,C,D]);line(A,C,'given-line');seglabel(D,A,`${a} u`,[-32,0]);seglabel(A,C,'10 u',[0,-12]);seglabel(A,B,n>=3?`${b.toFixed(2)} u`:'b',[0,27]);header('La diagonal es la hipotenusa');if(n>=1){poly([A,B,C],'fill-primary');right(A,B,C);}if(n>=2)facts.push(`b² = 100 − ${(a*a).toFixed(2)}`);if(n>=4)facts.push(`Área = ${(a*b).toFixed(2)} u²`);explore={min:3,max:9,step:.5,value:a,label:'Lado conocido (diagonal fija 10)',unit:'u'};
 } else if(id===11){
  const B=value==null?7:+value,b=10-B,sc=48,h=Math.sqrt(3)*sc,A=[320-B*sc/2,285],D=[320+B*sc/2,285],C=[320+b*sc/2,285-h],T=[320-b*sc/2,285-h];if(n===1){const a=[90,310],d=[90+B*40,310],c=[90+B*40-80,230],t=[90+B*40-80-b*40,230],m=mid(d,c),rot=p=>sub(mul(m,2),p);poly([a,d,c,t],'fill-primary');poly([rot(a),rot(d),rot(c),rot(t)],'fill-secondary');seglabel(a,rot(t),'B + b',[0,29]);line(t,[t[0],310],'construction');seglabel(t,[t[0],310],'h',[-25,0]);header('Dos copias forman un paralelogramo');facts.push('2A = (B + b)h');}else{poly([A,D,C,T],'fill-primary');header('Altura fija y suma de bases fija');seglabel(A,D,n>=3?`B = ${B.toFixed(1)} cm`:'B',[0,29]);seglabel(T,C,n>=3?`b = ${b.toFixed(1)} cm`:'b',[0,-17]);line(T,[T[0],285],'construction');right(T,[T[0],285],D);seglabel(T,[T[0],285],'√3 cm',[-45,4]);}if(n>=2)facts.push('Área = 5√3 cm²');if(n>=3)facts.push(`B + b = ${(B+b).toFixed(0)} cm`);explore={min:5.5,max:9,step:.1,value:B,label:'Base mayor B; la menor es 10 − B',unit:'cm'};
 } else if(id===12){
  // P is inside the circle; both secants have signed products -24.
  const sc=23,p=[315,180],u=[Math.cos(rad(34)),Math.sin(rad(34))],v=[Math.cos(rad(-23)),Math.sin(rad(-23))],A=add(p,mul(u,-3*sc)),B=add(p,mul(u,8*sc)),C=add(p,mul(v,-6*sc)),D=add(p,mul(v,4*sc));
  const vv=[1,0],rhs1=2.5*sc,rhs2=-1*sc,det=u[0]*v[1]-u[1]*v[0],shift=[(rhs1*v[1]-u[1]*rhs2)/det,(u[0]*rhs2-rhs1*v[0])/det],O=add(p,shift),radius=Math.sqrt(dot(shift,shift)+24*sc*sc);circle(O,radius);line(A,B,'given-line');line(C,D,'given-line');header('Cada producto usa las dos partes de una misma cuerda');if(n>=1){line(A,p,'highlight');line(p,B,'highlight');}if(n>=2){line(A,C,'construction');line(D,B,'construction');poly([A,p,C],'fill-primary');poly([D,p,B],'fill-secondary');}if(n>=3)facts.push('AP · PB = CP · PD');seglabel(A,p,'3',[-10,-7]);seglabel(p,B,n>=4?'8':'x',[5,18]);seglabel(C,p,'6',[-5,-15]);seglabel(p,D,'4',[0,-13]);if(n>=4)facts.push('3 × 8 = 6 × 4 = 24');labels({A,B,C,D});pt(p,'P',0,27);pt(O,'O',15,8);
 } else if(id===13){
  const R=value==null?1:+value,r=74*R,O1=[320-r,250],O2=[320+r,250],P=[320,250],T=[320+r/2,250-r*Math.sqrt(3)/2],tip=add(O1,mul(sub(T,O1),2.12));circle(O1,r);circle(O2,r);line([105,250],[505,250],'given-line');line(O1,tip,'given-line');header('Radios iguales; centros separados por 2R');pt(P,'P',0,25);pt(T,'T',10,-14);pt(O1,'O₁',0,23);pt(O2,'O₂',0,23);angle(O2,O1,T,n>=4?'30°':'x',44);if(n>=1){seglabel(O1,P,`R`,[0,32]);seglabel(P,O2,`R`,[0,32]);facts.push('O₁O₂ = 2R');}if(n>=2){line(O2,T,'construction');right(O1,T,O2);seglabel(O2,T,'R',[21,-3]);poly([O1,T,O2],'fill-primary');}if(n>=3)facts.push('sin x = R / (2R) = 1/2');if(n>=5)facts.push('Tangente = √3 R');explore={min:.6,max:1.5,step:.1,value:R,label:'Radio R, en múltiplos de un radio de referencia R₀',unit:'R₀'};if(value!=null){caption=`R = ${R.toFixed(1)} R₀. Los dos círculos cambian de tamaño; el ángulo conserva 30°.`;}
 } else if(id===14){
  const O=[315,235],r=125,C=at(O,r,180),B=at(O,r,220),A=at(O,r,320),T=at(O,r,40),tangent=[Math.sin(rad(40)),Math.cos(rad(40))];circle(O,r);line(C,O,'given-line');line(T,O,'given-line');line(C,B,'given-line');line(B,add(B,mul(sub(A,B),1.2)),'given-line');line(T,A,'given-line');line(add(T,mul(tangent,-100)),add(T,mul(tangent,200)),'given-line');header('T nombra al punto de tangencia');angle(B,C,O,'70°',26);angle(C,O,T,'140°',34);angle(A,T,add(T,tangent),n>=5?'β = 40°':'β',29);if(n>=1){line(O,B,'construction');poly([O,C,B],'fill-secondary');arc(O,r+5,180,220,'40°');}if(n>=2){angle(O,B,A,'40°',31);facts.push('BA ∥ CO');}if(n>=3){line(O,A,'construction');arc(O,r+5,220,320,'100°');}if(n>=4)arc(O,r+6,320,400,'80°','arc-secondary');if(n>=6){line(B,T,'construction');right(B,A,T);facts.push('β = 90° − 50° = 40°');}labels({A,B,C,T});pt(O,'O',0,24);txt(add(T,[45,-48]),'L');
 } else if(id===15){
  const O=[320,245],r=125,A=at(O,r,320),B=at(O,r,200),C=at(O,r,100),D=at(O,r,350);circle(O,r);line(B,A,'given-line');line(B,C,'given-line');line(B,D,'given-line');line(C,D,'given-line');line(O,A,'given-line');header('α intercepta el arco BC que no contiene D');angle(B,A,O,'30°',32);angle(A,B,C,'70°',29);angle(C,D,B,n>=4?'α = 50°':'α',36);if(n>=1){line(O,B,'construction');poly([A,O,B],'fill-secondary');arc(O,r+5,200,320,'120°');}if(n>=2)arc(O,r+6,320,460,'140°','arc-secondary');if(n>=3)arc(O,r+7,100,200,'100°','arc-tertiary');if(n>=5){line(A,C,'construction');angle(B,C,A,'60°',26);facts.push('50° + 70° + 60° = 180°');}labels({A,B,C,D});pt(O,'O',0,-15);
 } else if(id===16){
  const O=[225,235],r=100,A=at(O,r,210),C=at(O,r,30),B=at(O,r,140),D=at(O,r,180),E=at(O,r,-10),Q=intersection(B,C,A,E);circle(O,r);line(B,add(B,mul(sub(Q,B),1.1)),'given-line');line(A,add(A,mul(sub(Q,A),1.1)),'given-line');line(A,C,'given-line');line(O,B,'given-line');line(D,C,'given-line');line(D,E,'given-line');header('Q es el vértice exterior de las dos secantes');angle(O,B,C,'35°',34);angle(C,D,E,'20°',35);angle(C,Q,E,n>=5?'x = 15°':'x',45);if(n>=1){line(O,C,'construction');poly([B,O,C],'fill-secondary');arc(O,r+4,30,140,'110°');}if(n>=2)arc(O,r+6,140,210,'70°','arc-secondary');if(n>=3)arc(O,r+8,350,390,'40°','arc-tertiary');if(n>=4){poly([Q,A,C],'fill-primary');facts.push('x = (arco BA − arco EC) / 2');}if(n>=5)facts.push('x = (70° − 40°) / 2 = 15°');labels({A,B,C,D,E});pt(O,'O',18,13);pt(Q,'Q',0,24);
 }
 return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 430" role="img" aria-labelledby="figure-title"><title id="figure-title">${esc('Ejercicio '+id+'. '+(n===0?'Datos originales':'Construcción hasta el paso '+n))}</title><desc>${esc(facts.join('. ')||caption)}</desc><rect width="640" height="430" class="canvas-bg"/>${parts.join('')}</svg>`,facts,caption,explore};
}
root.Geometry={drawing,intersection};
})(typeof window!=='undefined'?window:globalThis);
