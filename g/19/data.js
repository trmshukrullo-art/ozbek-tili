/* TAYYORLOV GURUHI — Mehnat qurollari: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   HAR O‘YINDA YANGI RESURSLAR: 9 ta mehnat qurolidan 6 tasi tasodifiy o‘rganiladi, keyingi bosqichlar avval shularni oladi.
   Fonlar — Kognitiv testlar fonlari: ferma (o‘rganish, o‘yin), kuzgi bog‘ (topshiriq).
   1) O‘rganamiz — sovg‘a qutisidan qurol chiqadi, nomi aytiladi.
   2) Topshiriq — Soyasini top (soya): 3 ta qurolni o‘z soyasiga sudraydi, nomi aytiladi (2 to‘plam).
   3) O‘ynaymiz — Qaysi asbob kerak? (vaziyat + ish): chapda ish rasmi ("Mixni qoqish kerak. Qaysi asbob kerak?"),
      o‘ngda 3 ta qurol; bola to‘g‘risini rasmga sudraydi yoki bosadi. Keyin ishni O‘ZI bajaradi ("Bolg‘a bilan mixni ur!"):
      rasmni bosadi — bolg‘a 3 marta uradi va mix taxtaga botadi; arra/randani oldinga-orqaga sudraydi; bolta o‘tinni yoradi;
      panshaxa pichanni aravaga ortadi; ombur mixni sug‘urib oladi; ketmon chopadi; belkurak chuqur qazadi. So‘ng "Mix qoqildi!" (5 ta ish).
      Mix rasmlari: v-mix-asos (mixsiz), v-mix-bosh/tana, v-ombur-asos, v-ombur-mix — scratchpad/g7/nail_split.py yasaydi.
   alt — bir-biriga o‘xshash ishli qurollar bir savolda chiqmaydi (belkurak/ketmon, bolg‘a/ombur, bolta/tesha).
   Rasmlar: saytdagi images/mehnat-qurollari + GPT (ChatGPT brauzerda: 8 ta ish sahnasi).
   Ovozlar: ElevenLabs Mirjalol (eleven_v4), lotin matn: _oyin-src/mehnat-qurollari/audio (manba — take/). */
window.GAME={
  title:'Mehnat qurollari',
  grade:0, subject:'biologiya', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/bolga.webp'}, {img:'img/arra.webp'}, {img:'img/belkurak.webp'}, {img:'img/randa.webp'}, {img:'img/ombur.webp'}, {img:'img/panshaxa.webp'}],
  bg:'img/bg-ferma.webp',
  pool:{mix:{qurol:6}, need:{who:5}},
  toys:{
    'bolga':{name:'Bolg‘a', g:'qurol', img:'img/bolga.webp', audio:'audio/bolga.mp3', alt:['ombur']},
    'arra':{name:'Arra', g:'qurol', img:'img/arra.webp', audio:'audio/arra.mp3'},
    'bolta':{name:'Bolta', g:'qurol', img:'img/bolta.webp', audio:'audio/bolta.mp3', alt:['tesha']},
    'panshaxa':{name:'Panshaxa', g:'qurol', img:'img/panshaxa.webp', audio:'audio/panshaxa.mp3'},
    'randa':{name:'Randa', g:'qurol', img:'img/randa.webp', audio:'audio/randa.mp3'},
    'ombur':{name:'Ombur', g:'qurol', img:'img/ombur.webp', audio:'audio/ombur.mp3', alt:['bolga']},
    'ketmon':{name:'Ketmon', g:'qurol', img:'img/ketmon.webp', audio:'audio/ketmon.mp3', alt:['belkurak']},
    'belkurak':{name:'Belkurak', g:'qurol', img:'img/belkurak.webp', audio:'audio/belkurak.mp3', alt:['ketmon']},
    'tesha':{name:'Tesha', g:'qurol', img:'img/tesha.webp', audio:'audio/tesha.mp3', alt:['bolta']}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift', order:'pool', bg:'img/bg-ferma.webp'},
    {type:'task', mode:'soya', title:'Topshiriq', icon:'🔍', auto:{sets:2, n:3}, g:'qurol', sayName:true, bg:'img/bg-kuz.webp',
     q:'Asbobni o‘z soyasiga olib bor!', qAudio:'audio/q_soya.mp3'},
    {type:'play', mode:'vaziyat', title:'O‘ynaymiz', icon:'🛠️', n:5, anim:'swing', bg:'img/bg-ferma.webp',
     list:[
      {img:'img/v-mix.webp', who:'bolga', text:'Mixni qoqish kerak. Qaysi asbob kerak?', audio:'audio/v_mix.mp3', doneT:'Mix qoqildi!', done:'audio/d_mix.mp3',
       ish:{act:'mix', aT:'Bolg‘a bilan mixni ur!', aA:'audio/a_bolga.mp3', base:'img/v-mix-asos.webp', spr:['img/v-mix-bosh.webp','img/v-mix-tana.webp']}},
      {img:'img/v-arra.webp', who:'arra', text:'Yog‘ochni ikkiga kesish kerak. Qaysi asbob kerak?', audio:'audio/v_arra.mp3', doneT:'Yog‘och kesildi!', done:'audio/d_arra.mp3',
       ish:{act:'arra', aT:'Arrani oldinga-orqaga yurgiz!', aA:'audio/a_arra.mp3'}},
      {img:'img/v-bolta.webp', who:'bolta', text:'O‘tin yorish kerak. Qaysi asbob kerak?', audio:'audio/v_bolta.mp3', doneT:'O‘tin yorildi!', done:'audio/d_bolta.mp3',
       ish:{act:'bolta', aT:'Bolta bilan o‘tinni ur!', aA:'audio/a_bolta.mp3'}},
      {img:'img/v-pichan.webp', who:'panshaxa', text:'Pichanni yig‘ish kerak. Qaysi asbob kerak?', audio:'audio/v_pichan.mp3', doneT:'Pichan yig‘ildi!', done:'audio/d_pichan.mp3',
       ish:{act:'pichan', aT:'Pichanni aravaga ort!', aA:'audio/a_panshaxa.mp3'}},
      {img:'img/v-randa.webp', who:'randa', text:'Taxtani silliqlash kerak. Qaysi asbob kerak?', audio:'audio/v_randa.mp3', doneT:'Taxta silliq bo‘ldi!', done:'audio/d_randa.mp3',
       ish:{act:'randa', aT:'Randani taxta ustida yurgiz!', aA:'audio/a_randa.mp3'}},
      {img:'img/v-ombur.webp', who:'ombur', text:'Qiyshiq mixni sug‘urib olish kerak. Qaysi asbob kerak?', audio:'audio/v_ombur.mp3', doneT:'Mix sug‘urildi!', done:'audio/d_ombur.mp3',
       ish:{act:'ombur', aT:'Ombur bilan mixni tortib ol!', aA:'audio/a_ombur.mp3', base:'img/v-ombur-asos.webp', spr:['img/v-ombur-mix.webp']}},
      {img:'img/v-ketmon.webp', who:'ketmon', text:'Begona o‘tlarni chopish kerak. Qaysi asbob kerak?', audio:'audio/v_ketmon.mp3', doneT:'Yer chopildi!', done:'audio/d_ketmon.mp3',
       ish:{act:'ketmon', aT:'Ketmon bilan begona o‘tlarni chop!', aA:'audio/a_ketmon.mp3'}},
      {img:'img/v-belkurak.webp', who:'belkurak', text:'Ko‘chat uchun chuqur qazish kerak. Qaysi asbob kerak?', audio:'audio/v_belkurak.mp3', doneT:'Chuqur qazildi!', done:'audio/d_belkurak.mp3',
       ish:{act:'belkurak', aT:'Belkurak bilan yerni qaz!', aA:'audio/a_belkurak.mp3'}}
     ]}
  ]
};
