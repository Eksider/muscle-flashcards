/* Names of the bones in 3d/bones.glb and their link to the diagrams on kistky.html. */
const BON=(()=>{
  const ORD=['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth'],ROM=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
  const RU=['','Первый','Второй','Третий','Четвёртый','Пятый','Шестой','Седьмой','Восьмой','Девятый','Десятый','Одиннадцатый','Двенадцатый'],RN=['','Первое','Второе','Третье','Четвёртое','Пятое','Шестое','Седьмое','Восьмое','Девятое','Десятое','Одиннадцатое','Двенадцатое'];
  const N={hip_bone:['Os coxae','Тазовая кость'],femur:['Os femoris','Бедренная кость'],patella:['Patella','Надколенник'],tibia:['Os tibia','Большеберцовая кость'],fibula:['Os fibula','Малоберцовая кость'],
    talus:['Os talus','Таранная кость'],calcaneus:['Os calcaneus','Пяточная кость'],navicular_bone:['Os naviculare','Ладьевидная кость'],cuboid_bone:['Os cuboideum','Кубовидная кость'],
    medial_cuneiform_bone:['Os cuneiforme mediale','Медиальная клиновидная кость'],intermediate_cuneiform_bone:['Os cuneiforme intermedium','Промежуточная клиновидная кость'],lateral_cuneiform_bone:['Os cuneiforme laterale','Латеральная клиновидная кость'],sesamoid_bones_of_foot:['Ossa sesamoidea','Сесамовидные кости'],
    scapula:['Os scapula','Лопатка'],clavicle:['Os clavicula','Ключица'],humerus:['Os humerus','Плечевая кость'],radius:['Os radius','Лучевая кость'],ulna:['Os ulna','Локтевая кость'],
    scaphoid_bone:['Os scaphoideum','Ладьевидная кость'],lunate_bone:['Os lunatum','Полулунная кость'],triquetrum_bone:['Os triquetrum','Трёхгранная кость'],pisiform_bone:['Os pisiforme','Гороховидная кость'],trapezium_bone:['Os trapezium','Кость-трапеция'],trapezoid_bone:['Os trapezoideum','Трапециевидная кость'],capitate_bone:['Os capitatum','Головчатая кость'],hamate_bone:['Os hamatum','Крючковидная кость'],
    c_manubrium_of_sternum:['Manubrium sterni','Рукоятка грудины'],c_body_of_sternum:['Corpus sterni','Тело грудины'],c_xiphoid_process:['Processus xiphoideus','Мечевидный отросток'],c_sacrum:['Os sacrum','Крестец'],c_coccyx:['Os coccygis','Копчик'],c_atlas_c1:['Atlas (C1)','Атлант, первый шейный позвонок'],c_axis_c2:['Axis (C2)','Осевой, второй шейный позвонок'],
    parietal_bone:['Os parietale','Теменная кость'],temporal_bone:['Os temporale','Височная кость'],c_occipital_bone:['Os occipitale','Затылочная кость'],c_frontal_bone:['Os frontale','Лобная кость'],c_sphenoid_bone:['Os sphenoidale','Клиновидная кость'],c_ethmoid_bone:['Os ethmoidale','Решётчатая кость'],lacrimal_bone:['Os lacrimale','Слёзная кость'],nasal_bone:['Os nasale','Носовая кость'],zygomatic_bone:['Os zygomaticum','Скуловая кость'],maxilla:['Os maxilla','Верхняя челюсть'],c_mandible:['Os mandibula','Нижняя челюсть'],inferior_nasal_concha_bone:['Concha nasalis inferior','Нижняя носовая раковина'],palatine_bone:['Os palatinum','Нёбная кость'],c_vomer:['Vomer','Сошник'],c_hyoid_bone:['Os hyoideum','Подъязычная кость'],malleus:['Malleus','Молоточек (слуховая косточка)'],incus:['Incus','Наковальня (слуховая косточка)'],stapes:['Stapes','Стремя (слуховая косточка)']};
  const SOUND=/^(Os (sacrum|coccygis|talus|calcaneus|naviculare|cuboideum|cuneiforme .*|radius|ulna|pisiforme|capitatum|hamatum|triquetrum|lunatum|trapezoideum|trapezium|scaphoideum|parietale|temporale|occipitale|frontale|sphenoidale|ethmoidale|lacrimale|nasale|zygomaticum|maxilla|mandibula|metatarsale (I|V)|metacarpi I)|Ossa sesamoidea|Costa I|Manubrium sterni|Corpus sterni|Processus xiphoideus|Phalanx (distalis|proximalis) (I|V)|Phalanx media V)$/;
  function name(n){
    let r=N[n],m;const k=w=>ORD.indexOf(w);
    if(!r){
      if(m=n.match(/^c_vertebra_([ctl])(\d+)$/)){const[a,b]={c:['cervicalis','шейный'],t:['thoracica','грудной'],l:['lumbalis','поясничный']}[m[1]];r=['Vertebra '+a+' '+ROM[m[2]],RU[m[2]]+' '+b+' позвонок']}
      else if(m=n.match(/^costal_cartilage_of_(\w+)_rib$/))r=['Cartilago costalis '+ROM[k(m[1])],'Хрящ '+ROM[k(m[1])]+' ребра'];
      else if(m=n.match(/^(\w+)_rib$/))r=['Costa '+ROM[k(m[1])],RN[k(m[1])]+' ребро'];
      else if(m=n.match(/^(\w+)_metatarsal_bone$/))r=['Os metatarsale '+ROM[k(m[1])],ROM[k(m[1])]+' плюсневая кость'];
      else if(m=n.match(/^(\w+)_metacarpal_bone$/))r=['Os metacarpi '+ROM[k(m[1])],ROM[k(m[1])]+' пястная кость'];
      else if(m=n.match(/^(distal|middle|proximal)_phalanx_of_(\w+)_finger_of_(hand|foot)$/)){const[a,b]={distal:['distalis','Дистальная'],middle:['media','Средняя'],proximal:['proximalis','Проксимальная']}[m[1]];r=['Phalanx '+a+' '+ROM[k(m[2])],b+' фаланга '+ROM[k(m[2])]+' пальца'+(m[3]==='hand'?' кисти':' стопы')]}
      else r=[n,''];
    }
    return {la:r[0],ru:r[1],sound:SOUND.test(r[0])};
  }
  /* Bones shown for each diagram (slide number), and the side it is drawn from. The model keeps the right half at -X. */
  const P=Math.PI,L=-P/2,foot=/of_foot$|metatarsal|cuneiform|cuboid|navicular|talus|calcaneus/,spine=/vertebra|atlas|axis|sacrum|coccyx/;
  const D={2:[spine,L],5:[/rib|sternum|xiphoid|vertebra_t|clavicle|scapula/,0],8:[/hip_bone/,L],9:[/hip_bone|sacrum|coccyx|vertebra_l5/,0],10:[/hip_bone/,L],11:[/hip_bone/,P/2],12:[/^femur/,0],13:[/^femur/,P],
    14:[/^tibia|^fibula/,0],15:[/^tibia|^fibula/,P],16:[foot,0,1.25],17:[foot,0,-1.25],18:[foot,P/2],19:[foot,L],21:[/^scapula/,P],22:[/^scapula/,0],23:[/^clavicle/,0],24:[/^humerus/,0],25:[/^humerus/,P],26:[/^radius|^ulna/,0],27:[/^radius|^ulna/,P],
    28:[/scaphoid|lunate|triquetrum|pisiform|trapezi|trapezoid|capitate|hamate/,0],29:[/of_hand$|metacarpal|^radius|^ulna|scaphoid|lunate|triquetrum|pisiform|trapezi|trapezoid|capitate|hamate/,P],30:[/parietal|temporal|occipital|frontal|sphenoid|ethmoid|lacrimal|maxilla|nasal|zygomatic|mandible|palatine|vomer/,L*.6]};
  const both=new Set([2,5,9,30]);
  /* Lecture name -> bone to highlight; 1 = the bone itself, 0 = a part of it */
  const H=[[/^Vertebrae cervicales/,/c_atlas|c_axis|vertebra_c/,1],[/^Vertebrae thoracicae/,/vertebra_t/,1],[/^Vertebrae lumbales/,/vertebra_l/,1],[/^Vertebrae sacrales|^Os sacrum/,/sacrum/,1],[/^Vertebrae coccygeae|^Os coccygis/,/coccyx/,1],[/^Th1/,/vertebra_t1$/,1],[/^Costa I$/,/^first_rib/,1],
    [/^Manubrium/,/manubrium/,1],[/^Corpus sterni/,/body_of_sternum/,1],[/^Processus xiphoideus/,/xiphoid/,1],[/tibiae et fibulae/,/^tibia|^fibula/,0],[/fibulae|^Malleolus lateralis/,/^fibula/,0],[/tibiae|solei|^Malleolus medialis|^Pes anserinus/,/^tibia/,0],
    [/^Os radius/,/^radius/,1],[/^Os ulna/,/^ulna/,1],[/radii/,/^radius/,0],[/ulnae|^Olecranon|coronoideus|supinatoris/,/^ulna/,0],[/calcanei/,/calcaneus/,0],[/ossis metatarsalis V/,/^fifth_metatarsal/,0],[/ossis metatarsalis I/,/^first_metatarsal/,0],
    [/^Processus (zygomaticus|mastoideus|styloideus)$/,/temporal_bone/,0]];
  function show(d,la){
    const[re,az,el=.08]=D[d]||[/./,0],all=[...Object.keys(N)];
    return {az,el,re,both:both.has(d),find(names){
      const inD=names.filter(n=>re.test(n));let hi=[],whole=false;const h=H.find(x=>x[0].test(la));
      if(h){hi=inD.filter(n=>h[1].test(n));whole=!!h[2]}
      else{const x=la.replace(/ \(.*/,''),f=d>=28?/hand/:/foot/;hi=inD.filter(n=>name(n).la===x&&(!/phalanx/.test(n)||f.test(n)));whole=hi.length>0}
      return {bones:inD,hi:hi.length<inD.length?hi:[],whole:whole&&hi.length>0};
    }};
  }
  /* Regions for the list on the atlas page */
  const REG=[['Череп',/parietal|temporal|occipital|frontal|sphenoid|ethmoid|lacrimal|maxilla|nasal|zygomatic|mandible|palatine|vomer|hyoid|malleus|incus|stapes/],['Хребет',/vertebra|atlas|axis|sacrum|coccyx/],['Грудна клітка',/rib$|sternum|xiphoid/],['Плечовий пояс і рука',/^(clavicle|scapula|humerus|radius|ulna)$/],
    ['Кисть',/of_hand$|metacarpal|scaphoid|lunate|triquetrum|pisiform|trapezi|trapezoid|capitate|hamate/],['Таз і нога',/^(hip_bone|femur|patella|tibia|fibula)$/],['Стопа',/of_foot$|metatarsal|cuneiform|cuboid|navicular|talus|calcaneus/]];
  /* Order inside a region: numbered bones by number, spine from C1 down */
  const key=n=>{const v=n.match(/^c_vertebra_([ctl])(\d+)$/);if(v)return {c:0,t:100,l:200}[v[1]]+ +v[2];if(/atlas/.test(n))return 1;if(/axis/.test(n))return 2;if(/sacrum/.test(n))return 300;if(/coccyx/.test(n))return 301;
    const w=ORD.findIndex((x,i)=>i&&new RegExp('(^|_)'+x+'_').test(n)),t=/cartilage/.test(n)?100:/metacarpal|metatarsal/.test(n)?200:/proximal/.test(n)?300:/middle/.test(n)?400:/distal/.test(n)?500:/sesamoid/.test(n)?600:0;return w>0?t+w:t};
  const list=names=>REG.map(([t,re])=>[t,names.filter(n=>re.test(n)).sort((a,b)=>key(a)-key(b))]);
  return {name,show,list};
})();
