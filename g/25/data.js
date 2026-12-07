/* TAYYORLOV GURUHI — Milliy taomlar: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   HAR O‘YINDA YANGI RESURSLAR: 10 ta taomdan 6 tasi tasodifiy o‘rganiladi. Rasmlar — saytdagi images/milliy-taomlar;
   mehmonlar, sabzavotlar, fonlar boshqa o‘yinlardan, idishlar SVG (milliytaomlar/img-gpt/rasmlar.py).
   1) O‘rganamiz — sovg‘a qutisidan taom chiqadi, nomi aytiladi.
   2) Topshiriq — Choyxona ofitsianti (oshpaz, lv.guests): mehmon "Menga manti bering!" deydi, bola patnisdagi 3 ta taomdan to‘g‘risini beradi.
   3) O‘ynaymiz — Oshpaz bo‘lamiz (pishir): "Palovni top!" — topadi va o‘z retsepti (toys[id].ish) bilan pishiradi: to‘g‘raydi, xamir yoyadi, tugadi...; "Palov tayyor!"; oxirida dasturxon (fin).
   Ovozlar: ElevenLabs Mirjalol (eleven_v4), lotin matn: _oyin-src/milliytaomlar/audio (manba — take/taomlar-v4.mp3). */
window.GAME={
  title:'Milliy taomlar',
  grade:0, subject:'kimyo', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/palov.webp'}, {img:'img/somsa.webp'}, {img:'img/manti.webp'}, {img:'img/lagmon.webp'}, {img:'img/shashlik.webp'}, {img:'img/shorva.webp'}],
  bg:'img/bg-choyxona.webp', decor:false,
  pool:{mix:{taom:6}, need:{}},
  toys:{
    'palov':{name:'Palov', acc:'Palovni', g:'taom', img:'img/palov.webp', audio:'audio/palov.mp3', want:'audio/w_palov.mp3', top:'audio/t_palov.mp3', pot:'qozon', rang:'#f0b93c', tayyor:'audio/r_palov.mp3', ish:[['togra','sabzi'], ['sol','gosht','sabzi','guruch'], ['suv'], ['qop']]},
    'lagmon':{name:'Lag‘mon', acc:'Lag‘monni', g:'taom', img:'img/lagmon.webp', audio:'audio/lagmon.mp3', want:'audio/w_lagmon.mp3', top:'audio/t_lagmon.mp3', pot:'qozon', rang:'#e0662e', tayyor:'audio/r_lagmon.mp3', ish:[['choz'], ['togra','pomidor'], ['sol','ugra','gosht','pomidor'], ['qor']]},
    'manti':{name:'Manti', acc:'Mantini', g:'taom', img:'img/manti.webp', audio:'audio/manti.mp3', want:'audio/w_manti.mp3', top:'audio/t_manti.mp3', pot:'qasqon', tayyor:'audio/r_manti.mp3', ish:[['yoy'], ['tug','manti'], ['ter','manti'], ['qop']]},
    'somsa':{name:'Somsa', acc:'Somsani', g:'taom', img:'img/somsa.webp', audio:'audio/somsa.mp3', want:'audio/w_somsa.mp3', top:'audio/t_somsa.mp3', pot:'tandir', tayyor:'audio/r_somsa.mp3', ish:[['yoy'], ['tug','somsa'], ['ter','somsa']]},
    'shashlik':{name:'Shashlik', acc:'Shashlikni', g:'taom', img:'img/shashlik.webp', audio:'audio/shashlik.mp3', want:'audio/w_shashlik.mp3', top:'audio/t_shashlik.mp3', pot:'mangal', tayyor:'audio/r_shashlik.mp3', ish:[['six'], ['yelpi'], ['agdar']]},
    'mastava':{name:'Mastava', acc:'Mastavani', g:'taom', img:'img/mastava.webp', audio:'audio/mastava.mp3', want:'audio/w_mastava.mp3', top:'audio/t_mastava.mp3', pot:'qozon', rang:'#e8853a', tayyor:'audio/r_mastava.mp3', ish:[['togra','kartoshka'], ['sol','gosht','kartoshka','guruch'], ['suv'], ['qor']]},
    'shorva':{name:'Sho‘rva', acc:'Sho‘rvani', g:'taom', img:'img/shorva.webp', audio:'audio/shorva.mp3', want:'audio/w_shorva.mp3', top:'audio/t_shorva.mp3', pot:'qozon', rang:'#e3b04b', tayyor:'audio/r_shorva.mp3', ish:[['sol','gosht','kartoshka','sabzi'], ['suv'], ['tuz'], ['qor']]},
    'dimlama':{name:'Dimlama', acc:'Dimlamani', g:'taom', img:'img/dimlama.webp', audio:'audio/dimlama.mp3', want:'audio/w_dimlama.mp3', top:'audio/t_dimlama.mp3', pot:'qozon', rang:'#b9a03c', tayyor:'audio/r_dimlama.mp3', ish:[['togra','karam'], ['sol','gosht','kartoshka','karam'], ['tuz'], ['qop']]},
    'norin':{name:'Norin', acc:'Norinni', g:'taom', img:'img/norin.webp', audio:'audio/norin.mp3', want:'audio/w_norin.mp3', top:'audio/t_norin.mp3', pot:'qozon', rang:'#ecd39a', tayyor:'audio/r_norin.mp3', ish:[['yoy'], ['togra','yoyiq'], ['sol','ugra','gosht','piyoz'], ['qor']]},
    'chuchvara':{name:'Chuchvara', acc:'Chuchvarani', g:'taom', img:'img/chuchvara.webp', audio:'audio/chuchvara.mp3', want:'audio/w_chuchvara.mp3', top:'audio/t_chuchvara.mp3', pot:'qozon', rang:'#edc877', tayyor:'audio/r_chuchvara.mp3', ish:[['tug','chuchvara'], ['ter','chuchvara'], ['suz']]}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift', order:'pool', bg:'img/bg-choyxona.webp'},
    {type:'task', mode:'oshpaz', title:'Topshiriq', icon:'🫖', n:5, bg:'img/bg-choyxona.webp', q:'Menga {k} bering!',
     guests:['img/mehmon-bobo.webp','img/mehmon-ona.webp','img/mehmon-ota.webp','img/mehmon-buvi.webp','img/mehmon-aka.webp','img/mehmon-opa.webp'],
     chef:{img:'img/mehmon-bobo.webp', at:[460,253,350], hand:[460,540], held:1.5, bub:[680,220], thanks:'audio/rahmat.mp3'},
     text:{start:'Choyxonaga mehmonlar keldi. Ularga taom olib bor!', fin:'Barakalla! Mehmonlar juda xursand!'},
     audio:{start:'audio/c_start.mp3', fin:'audio/c_fin.mp3'}},
    {type:'play', mode:'pishir', title:'O‘ynaymiz', icon:'👨‍🍳', n:4, bg:'img/bg-hovli.webp', finBg:'img/bg-choyxona.webp', six:'img/sixlar.webp',
     mas:{guruch:{img:'img/m-guruch.webp', audio:'audio/m_guruch.mp3'}, sabzi:{img:'img/m-sabzi.webp', audio:'audio/m_sabzi.mp3'}, gosht:{img:'img/m-gosht.webp', audio:'audio/m_gosht.mp3'}, piyoz:{img:'img/m-piyoz.webp', audio:'audio/m_piyoz.mp3'}, kartoshka:{img:'img/m-kartoshka.webp', audio:'audio/m_kartoshka.mp3'}, pomidor:{img:'img/m-pomidor.webp', audio:'audio/m_pomidor.mp3'}, karam:{img:'img/m-karam.webp', audio:'audio/m_karam.mp3'}, yoyiq:{img:'img/xamir-yoyiq.webp', audio:'audio/m_xamir.mp3'}, xamir:{img:'img/m-xamir.webp', audio:'audio/m_xamir.mp3'}},
     img:{doska:'img/doska.webp', pichoq:'img/pichoq.webp', oqlov:'img/oqlov.webp', yoyiq:'img/xamir-yoyiq.webp', qiyma:'img/qiyma.webp', ugra:'img/ugra.webp', kuza:'img/kuza.webp', tuzdon:'img/tuzdon.webp', chomich:'img/chomich.webp',
       qopqoq:'img/qopqoq.webp', yelpigich:'img/yelpigich.webp', kosa:'img/kosa.webp', manti:'img/xom-manti.webp', somsa:'img/xom-somsa.webp', chuchvara:'img/xom-chuchvara.webp', 'b-gosht':'img/b-gosht.webp', 'b-piyoz':'img/b-piyoz.webp', 'b-pomidor':'img/b-pomidor.webp'},
     say:{sol:{text:'Endi pishiramiz! Masalliqlarni sol!', audio:'audio/p_sol.mp3'}, togra:{text:'Pichoq bilan to‘g‘ra!', audio:'audio/i_togra.mp3'}, suv:{text:'Suv quy!', audio:'audio/i_suv.mp3'}, yoy:{text:'Xamirni yoy!', audio:'audio/i_yoy.mp3'},
       choz:{text:'Xamirni cho‘z!', audio:'audio/i_choz.mp3'}, tug:{text:'Ichiga go‘sht solib, tug!', audio:'audio/i_tug.mp3'}, six:{text:'Go‘shtni sixga ter!', audio:'audio/i_six.mp3'}, agdar:{text:'Shashlikni ag‘dar!', audio:'audio/i_agdar.mp3'},
       tuz:{text:'Tuz sep!', audio:'audio/i_tuz.mp3'}, suz:{text:'Qozondan chuchvarani suzib ol!', audio:'audio/i_suz.mp3'}, 'ter-qasqon':{text:'Qasqonga ter!', audio:'audio/i_qasqon.mp3'}, 'ter-qozon':{text:'Qozonga sol!', audio:'audio/i_qozon.mp3'},
       'ter-tandir':{text:'Tandirga yop!', audio:'audio/p_tandir.mp3'}, qor:{text:'Aralashtir!', audio:'audio/p_qozon.mp3'}, qop:{text:'Qopqog‘ini yop!', audio:'audio/p_qasqon.mp3'}, yelpi:{text:'Olovni yelpi!', audio:'audio/p_mangal.mp3'}},
     pots:{qozon:{img:'img/qozon-ochoq.webp', at:[830,480,520], ogiz:[830,313]}, tandir:{img:'img/tandir.webp', at:[830,420,500], ogiz:[830,416]},
       qasqon:{img:'img/qasqon.webp', at:[830,430,500], ogiz:[830,276]}, mangal:{img:'img/mangal.webp', at:[830,430,560], ogiz:[830,360]}},
     fin:{text:'Dasturxon tayyor! Endi taomlarni bosib ko‘r!', audio:'audio/e_bos.mp3',
       guests:['img/mehmon-bobo.webp','img/mehmon-buvi.webp','img/mehmon-ota.webp','img/mehmon-ona.webp','img/mehmon-opa.webp'], gat:[[440,275,215],[670,275,208],[900,275,215],[1130,275,212],[1360,275,204]],
       at:[[520,520,290],[840,500,300],[1160,520,290],[840,690,300]],
       bezak:[{img:'img/d-asal.webp', at:[335,455,120], say:'audio/e_asal.mp3'}, {img:'img/d-gilos.webp', at:[1345,450,125], say:'audio/e_gilos.mp3'}, {img:'img/d-olma.webp', at:[1480,540,170], say:'audio/e_olma.mp3'}, {img:'img/d-yongoq.webp', at:[240,555,150], say:'audio/e_yongoq.mp3'},
         {img:'img/f-non.webp', at:[580,685,185], say:'audio/e_non.mp3'}, {img:'img/f-non.webp', at:[1090,685,185], say:'audio/e_non.mp3'}, {img:'img/choynak.webp', at:[400,650,185], say:'audio/e_choy.mp3', cls:'choynak'}, {img:'img/piyola.webp', at:[255,700,105], say:'audio/e_choy.mp3', cls:'piyola'},
         {img:'img/f-uzum.webp', at:[1275,660,165], say:'audio/e_uzum.mp3'}, {img:'img/f-anor.webp', at:[1450,690,170], say:'audio/e_anor.mp3'}]},
     text:{start:'Keling, oshpaz bo‘lamiz!', fin:'Barakalla! Sen zo‘r oshpazsan! Yoqimli ishtaha!'},
     audio:{start:'audio/p_start.mp3', fin:'audio/p_fin.mp3'}}
  ]
};
