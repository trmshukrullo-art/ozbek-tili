/* KATTA GURUH — Tabiat: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   HAR O‘YINDA YANGI RESURSLAR: zaxirada 24 ta so‘z (saytdagi 12 ta + GPT chizgan 12 ta). O‘yin boshlanganda
   pool.mix bo‘yicha 8 tasi tasodifiy tanlanadi (3 osmon, 4 yer, 1 aralash) — keyingi o‘yinda boshqalari tushadi.
   1) O‘rganamiz — sovg‘a qutisidan 8 ta tasodifiy rasm chiqadi, nomi aytiladi.
   2) Topshiriq — Osmonmi, yermi?: rasm osmonga yoki yerga qo‘yiladi (bosish yoki sudrash). "Quyosh — osmonda!"
   3) O‘ynaymiz — Sehrli bog‘: bog‘dagi narsalar uxlab yotibdi (kulrang 💤); so‘z aytiladi, bola shu narsani bog‘dan topib bosadi —
      u uyg‘onadi (o‘sadi, chiqadi, yomg‘ir yog‘diradi), bog‘ rangga kiradi. 2 bog‘ (kunduzi, kechqurun), har birida 5 topshiriq.
   Yozuvlar bor (user so‘radi); noText:true qo‘yilsa yozuvsiz rejim (faqat rasm va 🔊) — game.js da tayyor.
   Rasmlar: saytdagi images/tabiat + _oyin-src/tabiat/img-yangi (GPT, gpt-image-2.5 ElevenLabs orqali).
   Ovozlar: ElevenLabs Dilzoda (eleven_v4), kirillcha bitta yozuv bo‘lingan: _oyin-src/tabiat/audio. */
window.GAME={
  title:'Tabiat',
  grade:0, subject:'tabiiy-fan', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{emoji:'☀️'}, {emoji:'🌈'}, {emoji:'⭐'}, {emoji:'🌷'}, {emoji:'🍃'}, {emoji:'☁️'}],
  pool:{mix:{osmon:3, yer:4, '*':1}, need:{pl:6}},  /* pl — Sehrli bog‘dagi so‘zlardan kamida 6 tasi o‘rganilsin */
  toys:{
    'quyosh':{name:'Quyosh', g:'osmon', img:'img/quyosh.webp', audio:'audio/quyosh.mp3'},
    'oy':{name:'Oy', g:'osmon', img:'img/oy.webp', audio:'audio/oy.mp3'},
    'yulduz':{name:'Yulduz', g:'osmon', img:'img/yulduz.webp', audio:'audio/yulduz.mp3'},
    'bulut':{name:'Bulut', g:'osmon', img:'img/bulut.webp', audio:'audio/bulut.mp3'},
    'yomgir':{name:'Yomg‘ir', g:'osmon', img:'img/yomgir.webp', audio:'audio/yomgir.mp3'},
    'qor':{name:'Qor', g:'osmon', img:'img/qor.webp', audio:'audio/qor.mp3'},
    'kamalak':{name:'Kamalak', g:'osmon', img:'img/kamalak.webp', audio:'audio/kamalak.mp3'},
    'chaqmoq':{name:'Chaqmoq', g:'osmon', img:'img/chaqmoq.webp', audio:'audio/chaqmoq.mp3'},
    'osmon':{name:'Osmon', img:'img/osmon.webp', audio:'audio/osmon.mp3'},
    'shamol':{name:'Shamol', img:'img/shamol.webp', audio:'audio/shamol.mp3'},
    'daraxt':{name:'Daraxt', g:'yer', img:'img/daraxt.webp', audio:'audio/daraxt.mp3'},
    'gul':{name:'Gul', g:'yer', img:'img/gul.webp', audio:'audio/gul.mp3'},
    'daryo':{name:'Daryo', g:'yer', img:'img/daryo.webp', audio:'audio/daryo.mp3'},
    'tog':{name:'Tog‘', g:'yer', img:'img/tog.webp', audio:'audio/tog.mp3'},
    'dengiz':{name:'Dengiz', g:'yer', img:'img/dengiz.webp', audio:'audio/dengiz.mp3'},
    'kol':{name:'Ko‘l', g:'yer', img:'img/kol.webp', audio:'audio/kol.mp3'},
    'ormon':{name:'O‘rmon', g:'yer', img:'img/ormon.webp', audio:'audio/ormon.mp3'},
    'sharshara':{name:'Sharshara', g:'yer', img:'img/sharshara.webp', audio:'audio/sharshara.mp3'},
    'barg':{name:'Barg', g:'yer', img:'img/barg.webp', audio:'audio/barg.mp3'},
    'tosh':{name:'Tosh', g:'yer', img:'img/tosh.webp', audio:'audio/tosh.mp3'},
    'maysa':{name:'Maysa', g:'yer', img:'img/maysa.webp', audio:'audio/maysa.mp3'},
    'qum':{name:'Qum', g:'yer', img:'img/qum.webp', audio:'audio/qum.mp3'},
    'muz':{name:'Muz', g:'yer', img:'img/muz.webp', audio:'audio/muz.mp3'},
    'gor':{name:'G‘or', g:'yer', img:'img/gor.webp', audio:'audio/gor.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift', order:'pool'},
    {type:'task', mode:'ajrat', title:'Topshiriq', icon:'☁️', n:6,
     bins:{
       osmon:{name:'Osmon', icon:'☁️', audio:'audio/osmonda.mp3'},
       yer:{name:'Yer', icon:'🌱', audio:'audio/yerda.mp3'}
     }},
    {type:'play', mode:'bog', title:'O‘ynaymiz', icon:'🌷',
     places:{
       quyosh:[1000, 85, 170], bulut:[380, 95, 230], kamalak:[660, 140, 320],
       tog:[170, 215, 340], ormon:[960, 250, 280], daraxt:[470, 270, 200],
       daryo:[680, 420, 280], kol:[220, 440, 290], gul:[1010, 470, 130],
       tosh:[860, 500, 140], maysa:[440, 480, 170]
     },
     scenes:[{sky:'kun', n:5, decoy:2, caption:'Ajoyib bog‘!'}, {sky:'kech', n:5, decoy:2, caption:'Juda chiroyli!'}]}
  ]
};
