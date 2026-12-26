/* JHS LS1 Filipino stimuli v4.2.2. Original classroom facsimiles, never live messages.
   Draw in the common 320-unit coordinate space used by SVG and the study PDF. */
globalThis.ls1FilipinoFigures = (() => {
  const figures=new Map();
  const navy='#153456', teal='#076963', rust='#9C3827', gold='#FFCF60', white='#FFFFFF',
        sky='#E5F2FC', mint='#DDF4EC', cream='#FFF2CE', ink='#172E42', skin='#CA8154';
  const add=(n,height,description,draw)=>figures.set('LS1F-JHS-'+String(n).padStart(3,'0'),{width:320,height,description,draw});
  const line=(g,points,stroke=navy,weight=2)=>g.path(points,{stroke,weight});
  const shape=(g,points,fill)=>g.path(points,{fill,closed:true});
  const dot=(g,x,y,r,color)=>shape(g,Array.from({length:24},(_,i)=>[x+r*Math.cos(i*Math.PI/12),y+r*Math.sin(i*Math.PI/12)]),color);
  function person(g,x,y,c=teal){
    g.box(x-12,y+13,24,27,c);
    dot(g,x,y,13,ink);dot(g,x,y+4,11,skin);
    g.box(x-10,y-6,20,4,ink);
    dot(g,x+5,y+3,1.6,ink);
    line(g,[[x+3,y+10],[x+8,y+9]],ink,1);
  }
  function book(g,x,y){
    shape(g,[[x-20,y-6],[x,y],[x+20,y-6],[x+20,y+11],[x,y+16],[x-20,y+11]],gold);
    line(g,[[x,y],[x,y+15]],rust);
  }
  // Approximate Arial advances also leave room for the PDF's Helvetica.
  function wrap(value,size,bold){
    const span=s=>[...s].reduce((sum,c)=>sum+(' ilI.,:;!\'|'.includes(c)?.29:'ftjr()/-'.includes(c)?.37:'MWmw%@'.includes(c)?.91:/[A-Z]/.test(c)?.7:bold?.6:.55),0)*size;
    const rows=[''];
    for(const word of value.split(' ')){
      const next=(rows.at(-1)+' '+word).trim();
      if(span(next)>280)rows.push(word);
      else rows[rows.length-1]=next;
    }
    return rows;
  }
  function banner(g,title,c){
    g.box(0,0,320,36,c);
    g.label(title,14,24,16,true,white);
    g.box(282,9,22,3,gold);g.box(282,16,22,3,gold);g.box(282,23,15,3,gold);
  }
  // Each row is a paragraph, a labeled strip (#), a headline (*) or small print (~).
  function sheet(n,title,rows,color=navy,art,alt=''){
    let y=42+(art?82:0);
    const blocks=rows.map(row=>{
      const head=row.startsWith('#'),big=row.startsWith('*'),small=row.startsWith('~');
      const size=head?14:big?21:small?13:16, bold=head||big;
      const lines=wrap(head||big||small?row.slice(1):row,size,bold);
      const top=y;
      y+=lines.length*(size+5)+10;
      return {head,big,lines,top,size,bold};
    });
    add(n,y+4,[title,alt,...rows.map(s=>s.replace(/^[#*~]/,''))].filter(Boolean).join('. '),g=>{
      g.box(0,0,320,y+4,white);
      banner(g,title,color);
      if(art){g.box(0,36,320,82,sky);art(g)}
      for(const {head,big,lines,top,size,bold} of blocks){
        if(head)g.box(5,top,310,lines.length*(size+5)+7,color===rust?cream:mint);
        lines.forEach((s,i)=>g.label(s,15,top+size+2+i*(size+5),size,bold,bold?color:ink));
      }
      g.box(0,y,320,4,color);
    });
  }
  function stage(g){
    g.box(0,36,320,82,navy);
    for(const x of [0,300])g.box(x,36,20,82,rust);
    g.box(20,111,280,7,skin);
  }

  // Mock letterheads and scenes use fictional organizations and characters.
  function logo(g,x,y,type){
    dot(g,x,y,25,navy);
    if(type==='school')book(g,x,y-4);
    else if(type==='shop'){
      g.box(x-14,y-6,28,21,white);g.box(x-7,y+2,10,13,teal);
      for(let i=0;i<5;i++)g.box(x-17+i*7,y-13,7,12,i%2?rust:gold);
    }else{
      shape(g,[[x-19,y-5],[x,y-18],[x+19,y-5]],gold);
      for(const dx of [-12,-2,8])g.box(x+dx,y-2,5,14,white);
      g.box(x-17,y+13,34,3,gold);
    }
  }
  function letter(n,type,name,detail,rows,alt){
    sheet(n,'Liham  /  Halimbawa',rows,navy,g=>{
      logo(g,36,type==='shop'?70:77,type);
      if(type==='shop')g.label('Tinda ni Lila',4,109,11,true,navy);
      g.label(name,71,72,16,true,navy);g.label(detail,71,94,14,false,ink);
      g.box(8,114,304,2,teal);
    },alt+'. '+name+'. '+detail);
  }
  function video(g){
    g.box(0,36,320,82,ink);g.box(8,41,304,65,sky);
    person(g,160,66);g.box(117,88,86,18,skin);
    shape(g,[[13,109],[13,117],[21,113]],white);g.box(28,112,272,2,white);g.box(28,112,90,2,gold);
  }
  function tree(g,x,y){
    g.box(x-6,y-50,12,50,skin);
    for(const dx of [-12,12,0])dot(g,x+dx,y-48-(dx?0:16),16,teal);
  }
  function house(g,x,y){
    g.box(x-22,y-30,44,30,cream);g.box(x-5,y-20,12,20,navy);
    shape(g,[[x-28,y-30],[x,y-52],[x+28,y-30]],rust);
  }
  function flower(g,x,y,r){
    for(let k=0;k<6;k++)dot(g,x+Math.cos(k*Math.PI/3)*r,y+Math.sin(k*Math.PI/3)*r,r*.63,rust);
    dot(g,x,y,r*.63,gold);
  }
  sheet(6,'Dula  /  Sipi',['(Papasok si Ana na may dalang basang payong.)']);
  sheet(7,'Dula  /  Pagtutulungan',['#Barangay A at Barangay B','Alas-tres ng hapon. Sa magkabilang panig ng entablado, inaalalayan ng mga kapitbahay ang mga lilikas.'],teal,g=>{
    stage(g);g.box(158,36,4,82,rust);
    for(const x of [24,166]){
      house(g,x+31,109);person(g,x+79,70,rust);person(g,x+112,70,teal);
      line(g,[[x+77,91],[x+97,98],[x+115,87]],skin,6);
      g.label(x===24?'A':'B',x+23,54,15,true,white);
    }
  },'Sa dalawang bahagi ng entablado, may mga taong nag-aalalayan sa paglikas mula sa mga bahay.');
  sheet(10,'Balitang lokal',['Bumukas noong Lunes ang bagong health station sa Barangay Maliwanag, ayon sa municipal health office.']);
  sheet(11,'Balitang lokal  /  Halimbawa',['*Libreng konsultasyon','Nagbigay ng libreng konsultasyon ang mga doktor sa bulwagan ng barangay noong Sabado.','Tumulong ang mga boluntaryo sa pagpapalista ng mga residente.','Naghanda rin sila ng mga upuan para sa mga naghihintay.']);
  sheet(14,'Editoryal  /  Sipi',['Dapat dagdagan ang pedestrian lane upang maging ligtas ang pagtawid.']);
  sheet(17,'Anunsiyo sa munisipyo',['*Bakante ang posisyon ng assistant','Maaaring magsumite ng mga kwalipikasyon ang mga aplikante.'],teal,g=>{
    logo(g,160,77,'town');
  },'Sagisag ng munisipyo');
  sheet(18,'Abstrak  /  Sipi',['Nilalayon ng pag-aaral na tukuyin ang sanhi ng pagliban sa ALS sessions.']);
  sheet(26,'Burador ng talambuhay',['#Sabi ng tagapagsalaysay','"Laging mahina ang mga nakatatanda. Hindi sila kailanman makapagpapasya para sa sarili."'],navy,g=>{
    for(const x of [80,143,206]){
      person(g,x,76,teal);dot(g,x,70,12,'#B1BAC5');g.box(x-10,76,21,8,skin);
      line(g,[[x-9,77],[x+10,77]],ink);line(g,[[x+2,86],[x+5,84],[x+8,86]],ink);
      line(g,[[x+7,97],[x+17,93],[x+22,95],[x+22,115]],skin,4);
    }
  },'Tatlong nakatatanda ang iginuhit na magkakaparehong nakasandal sa tungkod.');
  add(27,230,'Pabalat ng Ang Buhay ni Rosa. Maliit ang mukha ni Rosa sa gitna at bahagyang natatakpan ng malalaking bulaklak.',g=>{
    g.box(0,0,320,230,cream);g.box(0,0,320,48,navy);g.label('Ang Buhay ni Rosa',43,33,25,true,white);
    person(g,160,133,teal);
    for(const [x,y,r] of [[53,104,35],[265,104,35],[93,175,36],[223,175,36],[154,182,30],[201,91,26],[115,93,28]])flower(g,x,y,r);
  });
  letter(28,'town','Tanggapan ng Barangay','12 Kalye Ilang, Brgy. Masaya',['Mahal na Ginoo,','Tinanggap namin ang inyong liham.'],'Logo ng gusaling pampamahalaan');
  letter(29,'shop','Sentrong Pangkalusugan','Barangay Masaya',['Mahal na Residente,','Narito ang iskedyul ng aming tanggapan.'],'Logo ng Tinda ni Lila na may pulang tolda');
  function record(n,title,key,unit,rows){
    add(n,80+36*rows.length,[title,key,unit,...rows.map(r=>r.join(' '))].join('. '),g=>{
      banner(g,title,navy);
      [[key,unit],...rows].forEach(([a,b],i)=>{
        const y=39+i*36;
        g.box(0,y,320,35,i?(i%2?sky:white):teal);
        g.label(a,10,y+23,a.length>18?14:16,!i,i?ink:white);g.label(String(b),187,y+23,16,!i,i?ink:white);
        g.box(171,y,2,35,white);
      });
    });
  }
  record(30,'Oryentasyon sa ALS','Buwan','Dumalo',[['Enero',35],['Pebrero',48],['Marso',52]]);
  add(31,176,'Burador ng poster ng klase. Ibong Adarna. Bakante ang kahon para sa pangunahing larawan.',g=>{
    g.box(0,0,320,176,navy);g.box(10,10,300,156,cream);
    g.label('IBONG ADARNA',55,47,26,true,navy);
    g.box(26,62,268,87,white);g.label('[ Larawan para sa poster ]',39,110,15,false,teal);
  });
  add(32,258,'Pabalat ng Florante at Laura. Sa madilim na gubat, nakatali sa puno ang isang binata. May isa pang manlalakbay na papalapit. May kastilyo sa di-kalayuan.',g=>{
    g.box(0,0,320,258,navy);g.box(10,10,300,238,teal);g.box(15,15,290,228,navy);
    g.label('Florante at Laura',46,54,27,true,gold);
    dot(g,228,113,35,cream);
    for(let i=0;i<3;i++){
      const x=196+i*26,y=i===1?102:121;
      g.box(x,y,22,176-y,'#537389');shape(g,[[x-4,y],[x+11,y-21],[x+26,y]],rust);g.box(x+8,y+5,5,10,gold);
    }
    shape(g,[[16,171],[110,143],[230,176],[304,154],[304,241],[16,241]],teal);
    for(const x of [46,270,155])tree(g,x,183);
    g.box(82,72,25,150,skin);line(g,[[91,120],[61,97],[45,96]],skin,9);
    for(const x of [42,70,102,126])dot(g,x,86,22,'#11504E');
    for(const x of [107,198]){
      line(g,[[x-6,200],[x-12,225]],ink,8);line(g,[[x+6,200],[x+15,225]],ink,8);
      shape(g,[[x,167],[x+37,212],[x-14,204]],x===107?rust:navy);
      person(g,x,161,x===107?rust:navy);
    }
    for(let i=0;i<3;i++)line(g,[[82,180+5*i],[121,186+5*i]],gold,3);
  });
  sheet(33,'Kuwentong-bayan  /  Halimbawa',['Nang tanungin kung sino ang nakapulot ng salapi, nanginig ang mga labi ni Lino. Hindi siya makapagsalita. Dahan-dahan niyang inilabas ang supot at iniabot sa may-ari.','#Gawain','Ipakilala si Lino sa isang piksiyonal na talambuhay.']);
  sheet(34,'Tala ng manunulat',['#Mula sa kuwentong-bayan','Naglingkod siya sa kanilang nayon.','#Idinagdag ko sa talambuhay','Naglakbay siya sa isang malayong pulo.']);
  sheet(35,'Liham ng mag-aaral sa ALS',['#Para sa punong barangay','Paksa: Paghingi ng pahintulot para sa gawain ng ALS','____________________________']);
  sheet(36,'Panukalang pananaliksik',['#Paksa','Mga dahilan ng maagang pag-alis ng mga mag-aaral sa sesyon ng ALS','#Tanong sa pananaliksik','____________________________']);
  sheet(38,'Iskrip  /  Burador',['"Bakit ngayon ka lang?"','"Hinintay ko ang kapatid ko."','"Akala ko hindi ka na darating."']);

  sheet(41,'Tula  /  Halimbawa',['#Isinulat sa panahon ng pakikibaka','Ang tinig ko sa lansangan,','kasabay ng tinig ng bayan.','Magkahawak ang ating kamay','sa paghahanap ng kalayaan.']);
  sheet(44,'Sipi sa kuwento',['Patay na ang mga ilaw. Iniligpit ng mga kapitbahay ang huling upuan sa natapos na pista.','Isang buwan bago nito, nagpulong sila sa ilalim ng mangga. "Ako na sa pagkain," alok ni Lita. "Kami sa entablado," sagot ng iba.']);
  sheet(46,'Tagpo sa dula',['#Bulong ng tauhan','"Bukas, magdedesisyon na ang kapitan."'],navy,g=>{
    g.box(0,36,320,82,'#91A6BE');person(g,58,77,rust);
    for(const x of [157,201,244])house(g,x,115);
    for(const x of [127,156,193,228,261])dot(g,x,57,18,navy);
    for(let i=0;i<9;i++)line(g,[[121+19*i,76],[112+19*i,91]],sky,3);
  },'Sa likuran ng tauhan, papalapit ang bagyo sa mga bahay.');
  sheet(47,'Dulang pangkasaysayan',['[Nagtipon ang mga mamamayan.]','Pinuno: "Ipinagbabawal kong gamitin ninyo rito ang sarili ninyong wika!"']);
  sheet(48,'Pag-aaral sa bahay at sa CLC',['Sa bahay, pinipili ko ang oras ng pag-aaral. Nagbabasa ako ng modyul at nagpapadala ng mensahe sa guro.','Sa CLC, may takdang oras kami. Personal kong nakakausap ang guro at nagagamit ko ang mga aklat sa silid.']);
  sheet(50,'Halimbawa ng post',['*Sarado ang lahat ng paaralan bukas!','Ibahagi sa mga kaklase!','#Marami nang nagbahagi'],rust,g=>{
    house(g,160,103);g.box(119,81,82,23,navy);g.label('SARADO',127,98,15,true,white);
  },'Gusaling may karatulang SARADO');
  sheet(51,'Tala ng tagapagbalita',['#Punong barangay','"Tatlumpung punla ang naitanim ngayong araw."']);
  sheet(52,'Kabataan ng barangay',['*Sama-sama sa paglilinis!','____________________________','____________________________'],teal,g=>{
    g.box(0,106,320,12,teal);
    for(const x of [80,237]){
      person(g,x,69,rust);line(g,[[x+5,70],[x+38,104]],skin,5);
      shape(g,[[x+36,98],[x+29,114],[x+56,114]],gold);
    }
    g.box(143,68,37,42,navy);g.box(138,62,47,6,teal);
  },'Mga kabataang nagwawalis sa paligid ng basurahan. Bakante ang mensahe.');
  sheet(55,'Editoryal  /  Burador',['*Sulok para sa pagbasa','Nakatutulong sa pagkatuto ang libreng reading corner.','#Batayan','__________________________']);
  sheet(56,'Burador ng abiso',['#Mula sa paaralan','Paksa: Bagong iskedyul ng pagpapatala','____________________________','____________________________']);
  sheet(57,'Paanyaya ng samahan',['#Para sa panauhing nars','Paksa: Pagsasalita sa seminar sa kalusugan','____________________________']);
  record(58,'Sarbey  /  Trabaho sa umaga','Pangkat','Bilang',[['Mga respondente',80],['May trabaho sa umaga',56]]);
  const copied='Nagbubukas ang silid tuwing Sabado. Dito nagbabasa ang mga bata.';
  sheet(59,'Dalawang sipi',['#Website  /  Akda ni R. Luna',copied,'#Ulat ng mag-aaral',copied]);
  sheet(65,'Vlog  /  Mga nobela ni Rizal',['"Sa mga nobela ni Rizal, may mga taong inaabuso ang kanilang kapangyarihan. Sa ating komunidad, kailangan natin ng tapat na pamamahala."'],navy,video,'Tagapagsalita sa vlog');

  sheet(66,'Talambuhay  /  Burador',['#Maynila, taong 1800','Naglakad si Tomas mula sa kanilang bahay patungo sa pamilihan.'],navy,g=>{
    house(g,70,113);house(g,241,113);
    person(g,159,62);g.box(144,72,31,34,navy);g.label('2026',145,92,12,true,white);
    g.box(145,46,28,10,rust);g.box(145,54,42,4,rust);
    for(const x of [143,166])g.box(x,105,17,8,white);
  },'Si Tomas ay nakasuot ng baseball cap, sapatos na pang-isports at kamisetang may tatak na 2026.');
  function pair(n,title,captions,desc,draw){
    add(n,203,[title,...captions,desc].join('. '),g=>{
      banner(g,title,navy);
      captions.forEach((c,i)=>{
        const x=4+158*i;
        g.box(x,42,154,156,sky);g.box(x,42,154,29,teal);
        g.label(c,x+9,62,14,true,white);draw(g,x+77,i);
      });
    });
  }
  pair(67,'Mga pinuno  /  Dalawang guhit',['1   Lalaki lamang','2   Ayon sa husay'],'Sa unang guhit, puro lalaki ang lider. Sa ikalawa, babae at lalaki ang namumuno ayon sa kakayahan.',(g,x,i)=>{
    for(const k of [-1,1]){
      const a=x+k*32;
      if(i&&k===1)g.box(a-14,107,28,32,ink);
      person(g,a,114,k===1?rust:teal);
      g.box(a-27,142,54,34,navy);g.label('Lider',a-17,164,14,true,white);
      g.label(i&&k===1?'Babae':'Lalaki',a-20,191,13,false,ink);
    }
  });
  sheet(68,'Liham para sa proyekto',['#Mga magkasama sa paglulunsad','Barangay at paaralan','#Itaas ng liham','____________________________']);
  function graph(n,title,axis,values,labels,lo,hi,step){
    const y=v=>218-140*(v-lo)/(hi-lo);
    add(n,256,title+'. '+axis+'. Patayong iskala mula '+lo+' hanggang '+hi+', bawat guhit ay '+step+'. '+labels.map((s,i)=>s+' '+values[i]).join('. '),g=>{
      banner(g,title,navy);g.label(axis,12,59,15,true,ink);
      for(let v=lo;v<=hi;v+=step){
        g.label(String(v),9,y(v)+5,14,false,ink);g.box(39,y(v),270,1,v===lo?ink:'#BDCBD7');
      }
      values.forEach((v,i)=>{
        const x=108+i*132;
        g.box(x-31,y(v),62,218-y(v),teal);g.label(String(v),x-13,y(v)-7,16,true,ink);
        g.label(labels[i],x-48,241,15,false,ink);
      });
    });
  }
  graph(69,'Sesyon sa pagbasa','Bilang ng dumalo',[20,40],['Unang buwan','Ikalawang buwan'],0,40,10);
  // The nonzero baseline is the evidence under review.
  graph(70,'Dalawang halaga','Halaga',[98,100],['Unang tala','Ikalawang tala'],95,100,1);
  add(71,252,'Burador ng infograpiko. Ibong Adarna, paghahanap sa ibon. Florante at Laura, pagsubok sa gubat. Mga nobela ni Rizal, mga suliranin sa lipunan.',g=>{
    banner(g,'Tatlong babasahin',navy);
    ['Ibong Adarna','Florante at Laura','Mga nobela ni Rizal'].forEach((s,i)=>{
      const y=42+70*i;g.box(0,y,320,66,i%2?cream:sky);
      g.label(s,79,y+26,17,true,navy);g.label(['Paghahanap sa ibon','Pagsubok sa gubat','Mga suliranin sa lipunan'][i],79,y+49,16,false,ink);
      if(!i){dot(g,32,38+y,16,teal);dot(g,43,y+23,10,rust);dot(g,47,y+21,2,white);shape(g,[[52,y+21],[65,y+26],[51,y+28]],gold);shape(g,[[39,y+38],[8,y+54],[16,y+31]],navy)}
      else if(i===1){g.box(33,y+26,6,31,skin);dot(g,36,y+21,17,teal)}
      else{book(g,34,y+20);book(g,34,y+39)}
    });
  });
  pair(72,'Noli  /  Burador ng ilustrasyon',['Mahihirap','Mayayaman'],'Sa guhit, lahat ng mahihirap ay nakapahinga at tinawag na tamad. Lahat ng mayayaman ay gumagawa at tinawag na masipag.',(g,x,i)=>{
    for(const dx of [-30,30]){
      person(g,x+dx,109,dx<0?teal:rust);
      if(i)book(g,x+dx,133);else g.label('Z z',x+dx+8,92,14,true,navy);
    }
    g.box(x-67,149,134,7,skin);g.label(i?'Lahat masipag':'Lahat tamad',x-54,182,15,true,ink);
  });
  sheet(73,'Mga burador ng talambuhay',['#Una','Matulungin, masinop, mapagbigay.','#Ikalawa','Binilang ni Lira ang mga lapis. "Sa iyo na ang isa," sabi niya sa katabing walang panulat.']);
  letter(74,'school','Paaralan ng Malaya','Tanggapan ng Paaralan',['Mahal na Ginoo,','Para sa sarili ko lamang ang kahilingang ito. Maaari ko po bang hiramin ang inyong mesa para sa aming salu-salo?'],'Logo ng paaralan na may aklat');
  sheet(75,'Aplikasyon  /  Burador',['#Bakante: Kawani sa opisina','12 Hunyo','Nag-aaplay po ako bilang kahera. Marunong akong mag-ayos ng mga tala at gumamit ng spreadsheet.','Petsa ng liham: 21 Hunyo']);
  add(76,136,'Balangkas ng pag-aaral. Kahon ng Oras ng trabaho, palasong pakanan, kahon ng Pagdalo sa mga sesyon ng ALS.',g=>{
    banner(g,'Balangkas ng pag-aaral',navy);
    g.box(3,46,129,82,sky);g.box(186,46,131,82,mint);
    g.label('Oras ng',36,82,16,true,navy);g.label('trabaho',36,103,16,true,navy);
    g.label('Pagdalo sa',208,72,16,true,navy);g.label('mga sesyon',204,93,16,true,navy);g.label('ng ALS',221,114,16,true,navy);
    line(g,[[138,87],[177,87]],teal,4);shape(g,[[165,76],[182,87],[165,98]],teal);
  });
  sheet(77,'Tala para sa dula',['#Kasuotan','Tradisyonal na kasuotan ng pangkat-etniko.','#Plano ng pangkat','Gawing katatawanan ang pangkat-etniko sa eksena.']);
  sheet(80,'Vlog  /  Burador',['#Kuhang kasama sa vlog','Larawan ng batang residente.','#Tala ng pangkat','Hindi kami nagpaalam sa magulang o tagapag-alaga.'],navy,g=>{
    house(g,74,111);tree(g,248,117);person(g,152,78,rust);
    g.box(136,64,32,27,navy);g.label('...',145,81,16,true,white);
  },'Larawan ng bata sa labas ng bahay. Nakakubli ang mukha sa halimbawang ito.');

  sheet(81,'Dalawang tula',['#Una','Sa pagdating ni Tatay,','Nagliwanag ang bahay.','#Ikalawa','Bumukas ang pinto.','Tatay!','Niyakap kita nang mahigpit.','Ayaw na kitang bitawan.']);
  sheet(82,'Tula  /  Halimbawa',['Sa ibang bansa ka nagtatrabaho,','Nanay.','Tuwing tatawag ka,','inilalapit ko sa tainga ang telepono','na para bang mayayakap kita.']);
  sheet(84,'Dalawang salaysay',['#Una','Nang malaglag ang mga aklat ko, hiyang-hiya ako. Mabuti na lang at tinulungan ako ng isang ate.','#Ikalawa','Nakita kong nahulog ang mga aklat ng bata. Naalala ko ang kapatid ko kaya tinulungan ko siyang magpulot.']);
  sheet(85,'Dula ni Mila  /  Unang tagpo',['[Tumataas ang baha sa kalsada.]','Lina: "Kailangan kong umalis."','Ben: "Bakit?"','[Tumalikod si Lina at lumabas.]'],navy,g=>{
    stage(g);person(g,107,67);person(g,195,67,rust);
    for(let j=0;j<3;j++)line(g,Array.from({length:15},(_,i)=>[22+i*19.6,93+j*8+i%2*4]),'#72CDEB',5);
  },'Dalawang tauhan sa entabladong may tanawin ng baha.');
  sheet(86,'Dula  /  Sipi',['[Inilapag ni Nilo ang sirang parol.]','Nilo: "Ako ang nakasira nito. Aayusin ko at ako na rin ang magbabalik."','[Tinupad ni Nilo ang sinabi niya.]']);
  const report='Noong Sabado, naglinis ang mga residente sa plaza. Pinulot nila ang basura at inayos ang mga halaman. Sama-sama nilang nilinis ang paligid.';
  sheet(88,'Dalawang ulat',['#Ulat 1','*Paglilinis sa plaza','#Mga ginawa','Pinulot ng mga residente ang basura at inayos ang mga halaman.','#Buod','Sama-samang naglinis ang mga residente sa plaza noong Sabado.','#Ulat 2',report]);
  sheet(89,'Balita  /  Unang pangungusap',['Isang makulay at masayang okasyon ang ganap na bumago sa kapalaran ng lahat.',
    '#Tala ng reporter · kathang-isip','Araw ng pagbubukas — Martes','Pasilidad — evacuation center','Inilaan para sa 80 pamilya']);
  sheet(90,'Tala ng tagapagbalita',['#Pangyayari','Aksidente','#Bilang ng nasugatan','Hindi pa beripikado.']);
  sheet(91,'Kampanya sa pagbabakuna',['#Tanggapan ng kalusugan','Talaan ng bilang ng mga nabakunahan sa bawat araw.','#Pahayag ng isang residente','"Nagpunta ako sa sentro para magpabakuna."']);
  sheet(92,'Artikulo  /  Burador',['*Magtanim tayo!','Mas mahaba ang biyahe ng bus kaysa sa tren. Sa umaga umaalis ang bus at sa hapon naman ang tren.']);
  sheet(94,'Cellphone sa klase',['#Panig A  /  Ipagbawal','Tala ng mga pagkaantala sa klase dahil sa cellphone.','#Panig B  /  Payagan','Tala ng mga pagkakataong ginamit ang cellphone sa aralin.']);
  sheet(95,'Editoryal  /  Halimbawa',['*Dagdagan ang mga upuan sa silid-aklatan','May 30 upuan. May 60 bisita tuwing umaga at 40 tuwing hapon. May 200 aklat at 10 mesa.']);
  letter(96,'town','Tanggapan ng Palakasan','10 Hulyo',['Mahal na Ginoo,','Narito po ang aming ulat.','#Tala ng naghanda ng liham','Tanggapan ng Kultura, 12 Hulyo'],'Sagisag ng tanggapan');
  sheet(98,'Ulat sa proyekto',['#Mga kinapanayam','Tatlong magkakaibigan.','#Pahayag sa ulat','"Lahat ng tao sa barangay ay masaya sa proyekto."']);
  sheet(99,'Abstrak ni Ana',['Sinuri sa pag-aaral ang dahilan ng pagliban sa klase.','Kinapanayam ang mga mag-aaral na may naitalang pagliban.','Madalas nilang banggitin ang pagbabago sa oras ng trabaho.']);
  sheet(100,'Ibong Adarna  /  Buod',['Hinanap ng mga prinsipe ang ibon. Naglakad sila nang malayo, inabot ng gutom at pagod, at nahirapan sa paglalakbay.']);
  pair(101,'Ibong Adarna  /  Mga guhit',['Unang guhit','Ikalawang guhit'],'Magkapatid na nagtutulungan sa pagbuhat. Sa kabila, itinulak ng isa ang mas mahinang kapatid.',(g,x,i)=>{
    person(g,x-36,113,teal);person(g,x+33,i?134:113,rust);
    if(!i){
      g.box(x-23,120,46,39,skin);g.box(x-5,120,10,39,gold);
      line(g,[[x-42,135],[x-21,150]],skin,6);line(g,[[x+38,135],[x+22,150]],skin,6);
    }else{
      line(g,[[x-30,129],[x+22,140]],skin,7);line(g,[[x+41,150],[x+57,134]],skin,6);
      for(const dx of [-9,0,9])line(g,[[x+dx,118],[x+dx+4,106]],rust,3);
    }
  });
  sheet(104,'Mga nobela ni Rizal',['#Pahayag 1','"Isinulat ang mga nobela sa konteksto ng kolonyal na lipunan."','#Pahayag 2','"Lahat ng tao sa kasalukuyan ay eksaktong katulad ng mga tauhan."']);
  sheet(106,'Noli at El Fili  /  Burador',['Nagbalik si Ibarra sa San Diego. Ninais niyang magpatayo ng paaralan. Isinusulong naman ng mga estudyante ang pagtatayo ng akademya ng wikang Kastila.']);
  sheet(107,'Sipi sa sanaysay',['Pinag-aralan ng magsasaka ang panahon at kalagayan ng lupa bago siya pumili ng itatanim.','#Kapsyon','"Walang alam ang mga nasa bukid."'],teal,g=>{
    g.box(0,83,320,35,teal);person(g,165,72,rust);book(g,165,94);
    shape(g,[[126,65],[165,41],[204,65]],gold);
    for(const x of [20,51,82,222,253,284]){
      line(g,[[x,109],[x,78]],gold);
      shape(g,[[x,94],[x-14,77],[x,84],[x+13,72]],mint);
    }
  },'Magsasakang may hawak na talaan sa taniman.');
  letter(108,'school','Paaralan ng Malaya','Logo ng paaralan',['Mahal na Mag-aaral,','Ilagay ang iyong password sa link sa ibaba.','#Buksan: [di-kilalang link]'],'Katugma ng opisyal na sagisag ang logo sa liham.');
  letter(109,'town','Sentro ng Malaya','Liham para sa mga residente',['Alamin kung ang sagisag ay mula sa sektor ng edukasyon o kalusugan.'],'Sagisag ng gusali');
  record(110,'Isang araw sa bahay','Gawain','Oras',[['Pagtatrabaho',8],['Pag-aaral',3],['Pahinga',8],['Iba pa',5]]);
  add(111,184,'Tsart na may pamagat na Opinyon ng lahat ng taga-lalawigan. Pitumpu ang sumagot sa sarbey.',g=>{
    banner(g,'Sarbey',navy);g.box(0,39,320,145,sky);
    g.label('Opinyon ng lahat ng',18,65,19,true,navy);g.label('taga-lalawigan',18,87,19,true,navy);
    for(let i=0;i<70;i++)dot(g,22+12*(i%14),105+15*Math.floor(i/14),5,teal);
    g.label('70',211,143,44,true,navy);g.label('ang sumagot',195,167,15,false,ink);
  });
  sheet(112,'Panukalang disenyo',['"Iisa na lang ang larawan natin. Pare-pareho namang lumang kuwento ang tatlo."'],navy,g=>{
    ['Akda A','Akda B','Akda C'].forEach((s,i)=>{
      const x=24+i*94;g.box(x,41,78,72,navy);book(g,x+39,63);g.label(s,x+13,101,15,true,white);
    });
  },'Tatlong pabalat na pare-pareho ang guhit ng aklat.');
  sheet(113,'Bago ilathala',['#Piksiyonal na talambuhay','Si Lira ang tagapag-ingat ng mga kuwento sa kanilang nayon.'],teal,g=>{
    tree(g,66,117);person(g,155,77,rust);book(g,155,95);house(g,248,113);
  },'Sariling guhit ng mag-aaral kay Lira na may dalang aklat.');
  sheet(115,'Panukalang pananaliksik',['*Paggamit ng tubig','Layunin naming alamin kung gaano karaming tubig ang ginagamit sa bawat tahanan.','Gagamitin ang resulta sa pagbuo ng mungkahi para sa pamayanan.']);
  sheet(116,'Sarbey  /  Burador',['#Paksa: Oras ng pagbabasa','Buong pangalan','___________________________','Anong sakit ang mayroon ka?','___________________________','Kailan ka nagbabasa?','___________________________']);
  sheet(117,'Huling tagpo',['Ate: "Akin ang lupang ito!"','Bunso: "Hindi ako papayag. Pareho tayong tagapagmana."','[Bumaba ang telon.]']);
  sheet(118,'Bidyo ng talumpati',['#Handa nang i-post','Talumpati sa paaralan'],navy,g=>{
    video(g);
    for(const x of [49,89,232,272])person(g,x,64,x%3?rust:teal);
  },'Malinaw ang mukha ng ibang mag-aaral sa likod ng nagsasalita.');
  sheet(119,'Vlog  /  Burador',['"Mga mandaraya silang lahat! Wala akong tiwala sa kahit isa sa kanila. Puro sila kasinungalingan!"','#Mga sanggunian','[Walang nakalista]'],navy,video,'Nagsasalita ang tagapaglahad.');
  sheet(120,'Vlog  /  El Filibusterismo',['#Paksa','Pag-abuso sa kapangyarihan noon at ngayon.','#Pangwakas','__________________________'],navy,video,'Tagapagsalita sa huling bahagi ng bidyo.');
  return figures;
})();

// Retain the illustration (or text-only stimulus) used by pre-update snapshots.
((figures)=>{
  function register(id,height,stimulus,description,draw){
    const old=figures.get(id);
    figures.set(id,{width:320,height,description,previous:{stimulus,figure:old},draw:g=>draw(g,old)});
  }
  register('LS1F-JHS-019',280,"“Sinuri ang sagot ng 60 kalahok gamit ang talatanungang may sampung tanong.”","Burador ng abstrak. Layunin — tukuyin ang nais na araw ng klase. Paraan — gumamit ng talatanungan. Resulta — 42 ang pumili ng Sabado. Kongklusyon — sa 60 sinarbey, mas gusto ng lahat ng mag-aaral sa bayan ang Sabado.",(g)=>{
    g.box(0,0,320,280,"#eff6fa");
    g.box(0,0,320,32,"#153456");
    g.label("Burador ng abstrak",10,22,15,true,"#ffffff");
    g.box(9,42,302,48,"#ffffff");
    g.label("Layunin",18,60,13,true,"#006858");
    g.label("Tukuyin ang nais na araw ng klase.",18,79,13,false,"#153456");
    g.box(9,96,302,48,"#ffffff");
    g.label("Paraan",18,114,13,true,"#006858");
    g.label("Gumamit ng talatanungan.",18,133,13,false,"#153456");
    g.box(9,150,302,48,"#ffffff");
    g.label("Resulta",18,168,13,true,"#006858");
    g.label("42 ang pumili ng Sabado.",18,187,13,false,"#153456");
    g.box(9,204,302,66,"#ffffff");
    g.label("Kongklusyon",18,222,13,true,"#006858");
    g.label("May 60 sinarbey. Mas gusto ng lahat ng",18,241,13,false,"#153456");
    g.label("mag-aaral sa bayan ang Sabado.",18,259,13,false,"#153456");
  });
  register('LS1F-JHS-118',226,"May mag-aaral na magbabahagi ng bidyo ng talumpati kung saan malinaw na nakikita ang ibang mag-aaral sa likuran.","Balangkas ng talumpati tungkol sa Florante at Laura. Paninindigan — sa ating pamayanan, dapat manaig ang malasakit sa kabila ng pagkakaiba ng paniniwala. Pangyayari — sinagip ni Aladin si Florante mula sa mga leon. Magkaiba ang kanilang paniniwala.",(g)=>{
    g.box(0,0,320,226,"#eff6fa");
    g.box(0,0,320,32,"#153456");
    g.label("Talumpati • Florante at Laura",10,22,15,true,"#ffffff");
    g.box(9,42,302,84,"#ffffff");
    g.label("Paninindigan",18,60,13,true,"#006858");
    g.label("Sa ating pamayanan, dapat manaig ang",18,79,13,false,"#153456");
    g.label("malasakit sa kabila ng pagkakaiba ng",18,97,13,false,"#153456");
    g.label("paniniwala.",18,115,13,false,"#153456");
    g.box(9,132,302,84,"#ffffff");
    g.label("Pangyayari sa akda",18,150,13,true,"#006858");
    g.label("Sinagip ni Aladin si Florante mula sa",18,169,13,false,"#153456");
    g.label("mga leon. Magkaiba ang kanilang",18,187,13,false,"#153456");
    g.label("paniniwala.",18,205,13,false,"#153456");
  });
})(globalThis.ls1FilipinoFigures);

// Set D • Original simulated interfaces and records for offline practice.
(function(){
 const ink='#143653',teal='#087263',sky='#eaf4fa',white='#ffffff',mint='#d4f0e6',gold='#ffd36c',rust='#903f28'
 const figures=globalThis.ls1FilipinoFigures
 function add(n,height,title,paint){
  figures.set('LS1F-JHS-'+n,{width:320,height,description:descriptions[n],draw(g){
   const B=(x,y,w,h,c=white)=>g.box(x,y,w,h,c)
   const T=(text,x,y,z=15,b=false,c=ink)=>g.label(text,x,y,z,b,c)
   const F=(points,fill)=>g.path(points,{fill,closed:true})
   B(0,0,320,height,sky);B(0,0,320,34,ink);T(title,12,23,16,true,white)
   paint(B,T,F)
  }})
 }
 const descriptions={
  "139": "Burador ng abstrak\nLayunin — Tukuyin ang karaniwang paraan ng pagpasok sa paaralan.\nParaan — Nagtanong sa 30 mag-aaral.\nResulta — May 18 naglalakad, 8 nagbibisikleta at 4 na sumasakay ng jeep.\nKongklusyon — Mahusay magturo ang mga guro.",
  "146": "Sa burador ng talambuhay ni Mang Isko, makikita siya sa tabi ng kompyuter. Nasa ibaba ang linyang “Matanda na siya, kaya tiyak na hindi siya marunong gumamit nito.”",
  "147": "Sa talambuhay, si Nena ang bihasa sa pagkukumpuni at si Ben ang sanay sa pagtatala. Sa guhit A, katabi ni Ben ang liyabe at katabi ni Nena ang lapis at papel. Sa guhit B, katabi ni Nena ang liyabe at katabi ni Ben ang lapis at papel.",
  "148": "Magkasamang magpapadala ng liham ang Aklatan ng Bayan at Samahan ng mga Guro. Sa unang burador ng ulunan, pangalan at sagisag lamang ng aklatan ang nakalagay.",
  "149": "Bilang ng mga aklat na hiniram. Sa Enero, 36 ang hiniram. Sa Pebrero, 18 ang hiniram. Puna sa burador — “Tamad magbasa ang mga bata sa Pebrero.”",
  "150": "Grap na may dalawang pahalang na parihaba. Pamagat — Gustong oras ng lahat ng taga-bayan. Sa 40 kasapi ng samahan ng mga tindero na sumagot, 25 ang pumili ng umaga at 15 ang pumili ng hapon.",
  "152": "Sa burador para sa Noli Me Tangere, lahat ng nakabarong ay may tatak na “Tapat.” Sa burador para sa El Filibusterismo, lahat ng may tagpi ang damit ay may tatak na “Mapanlinlang.”",
  "156": "Panukalang pag-aaral. Mula sa kahong “Tagal ng biyahe papasok” ay may palasong patungo sa “Dalas ng pagkahuli sa klase.” Wala pang nakalap na datos."
}


 function face(B,F,x,y,hair){
 const dot=(a,b,r,c)=>F(Array.from({length:24},(_,i)=>[a+r*Math.cos(i*Math.PI/12),b+r*Math.sin(i*Math.PI/12)]),c)
 F([[x-26,y+42],[x-23,y+25],[x,y+14],[x+23,y+25],[x+26,y+42]],teal)
 dot(x,y,20,hair);dot(x,y+4,16,'#f4bf88')
 dot(x-6,y+3,1.7,ink);dot(x+6,y+3,1.7,ink);B(x-4,y+11,8,1.5,rust)
 }
 add(139,284,'Burador ng abstrak',(B,T)=>{
 let y=40
 for(const [label,...rows] of [['Layunin','Tukuyin ang karaniwang paraan','ng pagpasok sa paaralan.'],['Paraan','Nagtanong sa 30 mag-aaral.'],['Resulta','18 ang naglalakad, 8 ang nagbibisikleta','at 4 ang sumasakay ng jeep.'],['Kongklusyon','Mahusay magturo ang mga guro.']]){
 B(7,y,306,28+rows.length*18);T(label,15,y+18,14,true,teal)
 rows.forEach((s,i)=>T(s,15,y+37+i*18,14));y+=32+rows.length*18}
 })
 add(146,192,'Talambuhay ni Mang Isko • Burador',(B,T,F)=>{
 B(8,40,304,85);face(B,F,116,72,'#959fa9');B(68,114,188,6,ink)
 B(171,55,81,48,ink);B(176,60,71,38,mint);B(206,103,11,11,ink);B(148,110,38,4,ink)
 for(const x of [103,117]){B(x,69,13,1,ink);B(x,78,13,1,ink);B(x,69,1,10,ink);B(x+12,69,1,10,ink)}
 T('“Matanda na siya, kaya tiyak na',17,150,16,true)
 T('hindi siya marunong gumamit nito.”',17,173,16,true)
 })
 add(147,279,'Dalawang guhit para sa talambuhay',(B,T,F)=>{
 T('Si Nena ang bihasa sa pagkukumpuni.',10,55,15)
 T('Si Ben ang sanay sa pagtatala.',10,74,15)
 for(let i=0;i<2;i++){
 const y=82+i*98;B(7,y,306,93);B(7,y,32,93,ink);T(i?'B':'A',16,y+52,20,true,white)
 for(let j=0;j<2;j++){
 const x=85+132*j;face(B,F,x,y+26,ink);T(j?'Ben':'Nena',x-18,y+86,15,true)
 const X=x+31,Y=y+18
 if(j===i){
 F([[X,Y+39],[X+15,Y+9],[X+15,Y],[X+19,Y-5],[X+21,Y+5],[X+28,Y+5],[X+30,Y-4],[X+34,Y+6],[X+29,Y+14],[X+22,Y+15],[X+7,Y+44]],ink)
 }else{B(X,Y+5,29,37,sky);for(let l=0;l<3;l++)B(X+3,Y+12+l*8,20,2,teal)
 F([[X+11,Y+34],[X+25,Y],[X+32,Y+4],[X+18,Y+34],[X+10,Y+39]],rust)}
 }}
 })
 add(148,180,'Unang burador ng ulunan',(B,T,F)=>{
 B(9,43,302,65);F([[20,57],[41,63],[41,94],[20,88]],teal);F([[44,63],[65,57],[65,88],[44,94]],teal)
 T('Aklatan ng Bayan',78,82,21,true);B(15,101,290,2,teal)
 T('Mga nagpadala ng liham',12,130,14,true,teal)
 T('Aklatan ng Bayan at Samahan ng mga Guro',12,154,14)
 })
 function bars(B,T,names,values,max){
 B(9,43,302,110)
 for(let i=0;i<2;i++){let y=53+i*49;T(names[i],15,y+23,15,true);let w=174*values[i]/max;B(92,y,w,34,teal);T(String(values[i]),99+w,y+23,16,true)}
 B(90,48,2,98,ink);T('0',86,166,13)
 }
 add(149,238,'Bilang ng mga aklat na hiniram',(B,T)=>{bars(B,T,['Enero','Pebrero'],[36,18],36);T('Puna sa burador',12,184,14,true,rust);T('“Tamad magbasa ang mga bata',12,205);T('sa Pebrero.”',12,224)})
 add(150,226,'Gustong oras ng lahat ng taga-bayan',(B,T)=>{
 bars(B,T,['Umaga','Hapon'],[25,15],25)
 T('Mga sumagot',13,189,14,true,teal);T('40 kasapi ng samahan ng mga tindero',13,211,15)
 })
 add(152,212,'Susi sa mga guhit • Burador',(B,T,F)=>{
 T('Noli Me Tangere',17,57,15,true);T('El Filibusterismo',177,57,15,true)
 for(let i=0;i<2;i++){
 const x=80+160*i;B(x-73,67,146,138)
 F([[-19,0],[-9,0],[0,9],[9,0],[19,0],[47,15],[37,41],[25,35],[25,74],[-25,74],[-25,35],[-37,41],[-47,15]].map(([a,b])=>[x+a,b+76]),i?'#97bed3':'#f4d794')
 if(i){B(x+2,119,17,20,rust);for(let l=0;l<4;l++)B(x+4+4*l,121,1,16,white)}
 else{B(x-1,86,2,60,rust);for(let l=0;l<5;l++){B(x-13,94+l*9,7,2,rust);B(x+6,94+l*9,7,2,rust)}}
 T(i?'May tagpi':'Barong',x-34,170,14)
 T(i?'“Mapanlinlang”':'“Tapat”',x-(i?56:29),193,16,true)
 }
 })
 add(156,192,'Panukalang pag-aaral',(B,T,F)=>{
 B(13,44,294,42,mint);T('Tagal ng biyahe papasok',57,70,16,true)
 F([[157,87],[163,87],[163,100],[171,100],[160,112],[149,100],[157,100]],ink)
 B(13,114,294,42,mint);T('Dalas ng pagkahuli sa klase',48,141,16,true)
 T('Wala pang nakalap na datos.',54,179,15)
 })
})();
// Approved mobile and report illustrations. Saved trials retain their original context.
((figures)=>{
  figures.set('LS1F-JHS-068', {
    width:320, height:290, description:"May apat na mungkahing pamuhatan. 1. Barangay Ilang, para sa Paaralang Mabini. 2. Barangay Ilang at Paaralang Mabini. 3. Paaralang Mabini, para sa Barangay Ilang. 4. Paaralang Mabini, sa tulong ng Barangay Ilang.",
    previous:{stimulus:"Magkatuwang ang barangay at paaralan sa paglunsad ng proyekto.",figure:figures.get('LS1F-JHS-068')},
    draw({box,label,path}) {
      box(0.0,0.0,320.0,290.0,'#ffffff');
      box(0.0,0.0,320.0,35.0,'#143653');
      label("Mga mungkahing pamuhatan",12.0,24,17,true,'#ffffff');
      box(4.0,42.0,312.0,56.0,'#edf5fa');
      box(4.0,42.0,34.0,56.0,'#086c69');
      label("1",16.25,76,17,true,'#ffffff');
      label("Barangay Ilang",118.69,64,16,true,'#143653');
      label("Para sa Paaralang Mabini",84.06,85,16,false,'#143653');
      box(4.0,103.0,312.0,56.0,'#edf5fa');
      box(4.0,103.0,34.0,56.0,'#086c69');
      label("2",16.25,137,17,true,'#ffffff');
      label("Barangay Ilang",118.69,125,16,true,'#143653');
      label("at Paaralang Mabini",104.94,146,16,false,'#143653');
      box(4.0,164.0,312.0,56.0,'#edf5fa');
      box(4.0,164.0,34.0,56.0,'#086c69');
      label("3",16.25,198,17,true,'#ffffff');
      label("Paaralang Mabini",110.19,186,16,true,'#143653');
      label("Para sa Barangay Ilang",92.44,207,16,false,'#143653');
      box(4.0,225.0,312.0,56.0,'#edf5fa');
      box(4.0,225.0,34.0,56.0,'#086c69');
      label("4",16.25,259,17,true,'#ffffff');
      label("Paaralang Mabini",110.19,247,16,true,'#143653');
      label("Sa tulong ng Barangay Ilang",75.12,268,16,false,'#143653');
    }
  });
})(globalThis.ls1FilipinoFigures);
