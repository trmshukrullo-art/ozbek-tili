/* KATTA GURUH — Fasllar: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   HAR O‘YINDA YANGI RESURSLAR: 4 fasl + zaxirada 24 ta fasl belgisi (har faslga 6 ta, GPT chizgan, ChatGPT brauzerda).
   Fonlar — Kognitiv testlar fonlari (bahor bog‘i, kungaboqar, kuz, qish), bgMap orqali fasl bilan almashadi.
   1) O‘rganamiz — sovg‘a qutisidan 4 fasl va 8 ta tasodifiy belgi (har faslga 2 ta) chiqadi, nomi aytiladi.
   2) Topshiriq — Savatga ter (ter): fon — bitta fasl manzarasi; har xil fasl belgilari osmondan tushadi,
      bola faqat shu faslnikini bosib savatga yig‘adi (har faslga 2 ta, begonalari ham o‘rganilganlardan). Xato: "Tarvuz — yozda!".
   3) O‘ynaymiz — Har faslda o‘z ishi (fasl4): bahor — gullarni daraxtga qo‘yadi; yoz — olmalarni terib savatga soladi;
      kuz — daraxtni silkitadi, barglar to‘kiladi; qish — bulutlarni bosib qor yog‘diradi va qor odam yasaydi.
   Rasmlar: saytdagi images/fasllar + _oyin-src/fasllar/img-yangi (GPT, daraxt holatlari — tree-*.png).
   Ovozlar: ElevenLabs Mirjalol (eleven_v4), lotin matn, yozuvlar bo‘lingan: _oyin-src/fasllar/audio (manba — take/). */
window.GAME={
  title:'Fasllar',
  grade:0, subject:'fizika', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{emoji:'🌷'}, {emoji:'☀️'}, {emoji:'🍂'}, {emoji:'❄️'}, {emoji:'⭐'}, {emoji:'🍃'}],
  bg:'img/bg-bahor.webp',
  bgMap:{bahor:'img/bg-bahor.webp', yoz:'img/bg-yoz.webp', kuz:'img/bg-kuz.webp', qish:'img/bg-qish.webp'},
  pool:{head:['bahor','yoz','kuz','qish'], mix:{bahor:2, yoz:2, kuz:2, qish:2}},
  toys:{
    'bahor':{name:'Bahor', g:'fasl', img:'img/bahor.webp', audio:'audio/bahor.mp3'},
    'yoz':{name:'Yoz', g:'fasl', img:'img/yoz.webp', audio:'audio/yoz.mp3'},
    'kuz':{name:'Kuz', g:'fasl', img:'img/kuz.webp', audio:'audio/kuz.mp3'},
    'qish':{name:'Qish', g:'fasl', img:'img/qish.webp', audio:'audio/qish.mp3'},
    'lola':{name:'Lola', g:'bahor', img:'img/lola.webp', audio:'audio/lola.mp3'},
    'boychechak':{name:'Boychechak', g:'bahor', img:'img/boychechak.webp', audio:'audio/boychechak.mp3'},
    'qaldirgoch':{name:'Qaldirg‘och', g:'bahor', img:'img/qaldirgoch.webp', audio:'audio/qaldirgoch.mp3'},
    'varrak':{name:'Varrak', g:'bahor', img:'img/varrak.webp', audio:'audio/varrak.mp3'},
    'sumalak':{name:'Sumalak', g:'bahor', img:'img/sumalak.webp', audio:'audio/sumalak.mp3'},
    'orik':{name:'O‘rik guli', g:'bahor', img:'img/orik.webp', audio:'audio/orik.mp3'},
    'tarvuz':{name:'Tarvuz', g:'yoz', img:'img/tarvuz.webp', audio:'audio/tarvuz.mp3'},
    'qovun':{name:'Qovun', g:'yoz', img:'img/qovun.webp', audio:'audio/qovun.mp3'},
    'muzqaymoq':{name:'Muzqaymoq', g:'yoz', img:'img/muzqaymoq.webp', audio:'audio/muzqaymoq.mp3'},
    'kungaboqar':{name:'Kungaboqar', g:'yoz', img:'img/kungaboqar.webp', audio:'audio/kungaboqar.mp3'},
    'gilos':{name:'Gilos', g:'yoz', img:'img/gilos.webp', audio:'audio/gilos.mp3'},
    'ari':{name:'Ari', g:'yoz', img:'img/ari.webp', audio:'audio/ari.mp3'},
    'xazon':{name:'Xazon', g:'kuz', img:'img/xazon.webp', audio:'audio/xazon.mp3'},
    'qovoq':{name:'Qovoq', g:'kuz', img:'img/qovoq.webp', audio:'audio/qovoq.mp3'},
    'uzum':{name:'Uzum', g:'kuz', img:'img/uzum.webp', audio:'audio/uzum.mp3'},
    'anor':{name:'Anor', g:'kuz', img:'img/anor.webp', audio:'audio/anor.mp3'},
    'paxta':{name:'Paxta', g:'kuz', img:'img/paxta.webp', audio:'audio/paxta.mp3'},
    'soyabon':{name:'Soyabon', g:'kuz', img:'img/soyabon.webp', audio:'audio/soyabon.mp3'},
    'qorodam':{name:'Qor odam', g:'qish', img:'img/qorodam.webp', audio:'audio/qorodam.mp3'},
    'chana':{name:'Chana', g:'qish', img:'img/chana.webp', audio:'audio/chana.mp3'},
    'qolqop':{name:'Qo‘lqop', g:'qish', img:'img/qolqop.webp', audio:'audio/qolqop.mp3'},
    'archa':{name:'Archa', g:'qish', img:'img/archa.webp', audio:'audio/archa.mp3'},
    'qorparcha':{name:'Qor parchasi', g:'qish', img:'img/qorparcha.webp', audio:'audio/qorparcha.mp3'},
    'changi':{name:'Chang‘i', g:'qish', img:'img/changi.webp', audio:'audio/changi.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift', order:'pool'},
    {type:'task', mode:'ter', title:'Topshiriq', icon:'🧺', per:2, bad:3, basket:'img/savat.webp',
     seasons:{
       bahor:{q:'Bahor belgilarini savatga yig‘!', audio:'audio/t_bahor.mp3'},
       yoz:{q:'Yoz belgilarini savatga yig‘!', audio:'audio/t_yoz.mp3'},
       kuz:{q:'Kuz belgilarini savatga yig‘!', audio:'audio/t_kuz.mp3'},
       qish:{q:'Qish belgilarini savatga yig‘!', audio:'audio/t_qish.mp3'}
     },
     where:{bahor:'audio/bahorda.mp3', yoz:'audio/yozda.mp3', kuz:'audio/kuzda.mp3', qish:'audio/qishda.mp3'}},
    {type:'play', mode:'fasl4', title:'O‘ynaymiz', icon:'🌳', caption:'To‘rt fasl — bir yil!',
     tree:{yalang:'img/tree-yalang.webp', yashil:'img/tree-yashil.webp', bahor:'img/tree-bahor.webp', kuz:'img/tree-kuz.webp', qishki:'img/tree-qishki.webp'},
     img:{gul:'img/gul.webp', olma:'img/olma.webp', savat:'img/savat.webp', barg1:'img/barg1.webp', barg2:'img/barg2.webp', bulut:'img/bulut.webp'},
     birds:'img/qaldirgoch.webp', bugs:'img/ari.webp',
     qorodam:[
       {id:'q1', img:'img/qo-1.webp', x:1330, y:800, w:270},
       {id:'q2', img:'img/qo-2.webp', x:1330, y:615, w:200},
       {id:'q6', img:'img/qo-6.webp', x:1330, y:575, w:480, z:3},
       {id:'q3', img:'img/qo-3.webp', x:1330, y:462, w:165},
       {id:'q4', img:'img/qo-4.webp', x:1322, y:590, w:160},
       {id:'q5', img:'img/qo-5.webp', x:1338, y:362, w:118}
     ],
     text:{bahor:'Bahor keldi! Gullarni daraxtga qo‘y!', yoz:'Yoz keldi! Olmalarni terib, savatga sol!', kuz:'Kuz keldi! Daraxtni silkit, barglar to‘kilsin!',
       qish:'Qish keldi! Bulutni bos, qor yog‘sin!', qorodam:'Endi qor odam yasaymiz!', fin:'Barakalla! Sen to‘rt faslni ham ko‘rding!'},
     audio:{bahor:'audio/f_bahor.mp3', yoz:'audio/f_yoz.mp3', kuz:'audio/f_kuz.mp3', qish:'audio/f_qish.mp3', qorodam:'audio/f_qorodam.mp3', fin:'audio/f_fin.mp3'}}
  ]
};
