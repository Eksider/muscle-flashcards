/* Bones each muscle attaches to, taken from the O and I columns of the lecture (muscles.js).
   Keys are muscle ids, values are "origin bones > insertion bones"; "+" adds a bone shown for context only.
   C, T, L = vertebrae, R = ribs, K = ribs with their cartilages, MC / MT = metacarpals / metatarsals,
   HD, HM, HP / FD = distal, middle, proximal phalanges of the hand / distal phalanges of the foot. */
const ATT=(()=>{
  const S={4:'manubrium clavicle > temporal',5:'C3-6 > R1',6:'C2-7 > R1',7:'C4-6 > R2',9:'occipital C1-7 T1-12 > clavicle scapula',10:'R1-9 > scapula',11:'C1-4 > scapula',12:'T1-4 > scapula',13:'C6-7 > scapula',14:'R3-5 > scapula',
    16:'scapula > humerus',17:'clavicle scapula > humerus',18:'scapula > humerus',19:'scapula > humerus',20:'scapula > humerus',21:'scapula > humerus',22:'scapula > humerus',23:'T7-12 L1-5 hip sacrum R10-12 scapula > humerus',24:'clavicle manubrium sternum K2-6 > humerus',
    26:'scapula > radius',27:'scapula humerus > ulna',29:'humerus > ulna',30:'humerus > radius',31:'humerus > ulna',32:'humerus > radius',33:'humerus ulna > radius',34:'ulna > radius',
    37:'humerus > MC2',38:'humerus > MC5 hamate pisiform',39:'humerus >',40:'humerus radius > HM2-5',41:'ulna > HD2-5',42:'humerus > MC3',43:'humerus > MC5',44:'humerus > MC2',45:'humerus > HP5',46:'humerus > HD2-5',47:'ulna > HD2',
    53:'hip > K5-7 xiphoid',54:'R5-12 > hip',55:'hip > K8-12',56:'K7-12 hip > hip',58:'sacrum hip > R1-12',59:'sacrum hip L1 T1-12 C4-7 > T1-12 C2-7 R3-12 temporal',60:'L1-3 T10-12 T1-2 C7 > T2-7 C2-4',61:'hip > R12 L1-4',
    65:'hip > femur',66:'T12 L1-5 > femur',67:'hip coccyx sacrum > femur',68:'hip > femur',69:'hip > femur',71:'sacrum > femur',72:'hip > femur',73:'hip > femur',74:'hip > femur',75:'hip > femur',76:'hip > femur',77:'hip > femur',78:'hip > femur',79:'hip > femur',80:'hip > femur',
    82:'hip > tibia',84:'hip > tibia + patella',85:'femur > tibia + patella',86:'femur > tibia + patella',87:'femur > tibia + patella',88:'hip femur > fibula',89:'hip > tibia',90:'hip > tibia',91:'hip > tibia',92:'hip > tibia',
    94:'femur > calcaneus',95:'fibula tibia > calcaneus',97:'tibia > cuneiform MT1',98:'tibia fibula > navicular cuneiform MT2-4',99:'fibula > cuneiform MT1',100:'fibula > MT5',101:'fibula > MT5',102:'tibia fibula > FD2-5',103:'fibula > FD1',104:'tibia > FD2-5',105:'fibula > FD1'};
  const O=['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth'];
  const ONE={manubrium:'c_manubrium_of_sternum',sternum:'c_body_of_sternum',xiphoid:'c_xiphoid_process',temporal:'temporal_bone',occipital:'c_occipital_bone',hip:'hip_bone',sacrum:'c_sacrum',coccyx:'c_coccyx',hamate:'hamate_bone',pisiform:'pisiform_bone',navicular:'navicular_bone',cuneiform:'medial_cuneiform_bone'};
  const NUM={C:n=>n===1?'c_atlas_c1':n===2?'c_axis_c2':'c_vertebra_c'+n,T:n=>'c_vertebra_t'+n,L:n=>'c_vertebra_l'+n,R:n=>O[n]+'_rib',K:n=>n<11?[O[n]+'_rib','costal_cartilage_of_'+O[n]+'_rib']:O[n]+'_rib',MC:n=>O[n]+'_metacarpal_bone',MT:n=>O[n]+'_metatarsal_bone',
    HD:n=>'distal_phalanx_of_'+O[n]+'_finger_of_hand',HM:n=>'middle_phalanx_of_'+O[n]+'_finger_of_hand',HP:n=>'proximal_phalanx_of_'+O[n]+'_finger_of_hand',FD:n=>'distal_phalanx_of_'+O[n]+'_finger_of_foot'};
  const many=t=>(t||'').trim().split(/\s+/).filter(Boolean).flatMap(w=>{const m=w.match(/^([A-Z]+)(\d+)(?:-(\d+))?$/);if(!m)return ONE[w]||w;const r=[];for(let n=+m[2];n<=+(m[3]||m[2]);n++)r.push(NUM[m[1]](n));return r.flat()});
  const T={};for(const id in S){const[main,x]=S[id].split('+'),[o,i]=main.split('>');T[id]={o:many(o),i:many(i),x:many(x)};T[id].all=[...new Set([...T[id].o,...T[id].i,...T[id].x])]}
  /* Muscles that start from or end on a bone */
  const at=bone=>({o:Object.keys(T).filter(id=>T[id].o.includes(bone)).map(Number),i:Object.keys(T).filter(id=>T[id].i.includes(bone)).map(Number)});
  return {of:id=>T[id],at};
})();
