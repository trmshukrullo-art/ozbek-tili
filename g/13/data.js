/* TAYYORLOV GURUHI — Mevalar: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   HAR O‘YINDA YANGI RESURSLAR: 12 ta mevadan 6 tasi tasodifiy o‘rganiladi, keyingi bosqichlar avval shularni oladi.
   Fonlar — Kognitiv testlar fonlari: bahorgi bog‘ (o‘rganish), kuzgi bog‘ (topshiriq), oshxona (o‘yin).
   1) O‘rganamiz — sovg‘a qutisidan meva chiqadi, nomi aytiladi.
   2) Topshiriq — Butun va bo‘lak (mos): kesilgan meva bo‘lagi ko‘rsatiladi, bola 3 ta butun mevadan egasini topadi (5 raund).
   3) O‘ynaymiz — Sharbat tayyorlaymiz (sharbat): "Olmani sol!" — aytilgan mevalar blenderga solinadi, tugma bosiladi,
      rang aralashadi va sharbat stakanga quyiladi (3 buyurtma: 2, 2, 3 meva).
   Rasmlar: saytdagi images/mevalar + _oyin-src/mevalar/img-yangi (GPT, ChatGPT brauzerda: meva bo‘laklari, blender, stakan).
   Ovozlar: ElevenLabs Mirjalol (eleven_v4), lotin matn, yozuvlar bo‘lingan: _oyin-src/mevalar/audio (manba — take/). */
window.GAME={
  title:'Mevalar',
  grade:0, subject:'biologiya', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/olma.webp'}, {img:'img/banan.webp'}, {img:'img/uzum.webp'}, {img:'img/anor.webp'}, {img:'img/nok.webp'}, {img:'img/gilos.webp'}],
  bg:'img/bg-bog.webp',
  pool:{mix:{meva:6}, need:{half:5}},
  toys:{
    'olma':{name:'Olma', g:'meva', img:'img/olma.webp', audio:'audio/olma.mp3', half:'img/y-olma.webp', c:'#f2b94a', sol:'audio/sol_olma.mp3', solT:'Olmani sol!'},
    'nok':{name:'Nok', g:'meva', img:'img/nok.webp', audio:'audio/nok.mp3', half:'img/y-nok.webp', c:'#d6df5e', sol:'audio/sol_nok.mp3', solT:'Nokni sol!'},
    'anor':{name:'Anor', g:'meva', img:'img/anor.webp', audio:'audio/anor.mp3', c:'#c81d3a', sol:'audio/sol_anor.mp3', solT:'Anorni sol!'},
    'banan':{name:'Banan', g:'meva', img:'img/banan.webp', audio:'audio/banan.mp3', half:'img/y-banan.webp', c:'#f6dc6e', sol:'audio/sol_banan.mp3', solT:'Bananni sol!'},
    'uzum':{name:'Uzum', g:'meva', img:'img/uzum.webp', audio:'audio/uzum.mp3', c:'#7b3fa0', sol:'audio/sol_uzum.mp3', solT:'Uzumni sol!'},
    'shaftoli':{name:'Shaftoli', g:'meva', img:'img/shaftoli.webp', audio:'audio/shaftoli.mp3', half:'img/y-shaftoli.webp', c:'#ff9f5a', sol:'audio/sol_shaftoli.mp3', solT:'Shaftolini sol!'},
    'orik':{name:'O‘rik', g:'meva', img:'img/orik.webp', audio:'audio/orik.mp3', half:'img/y-orik.webp', c:'#ff9a2e', sol:'audio/sol_orik.mp3', solT:'O‘rikni sol!'},
    'gilos':{name:'Gilos', g:'meva', img:'img/gilos.webp', audio:'audio/gilos.mp3', c:'#a3122f', sol:'audio/sol_gilos.mp3', solT:'Gilosni sol!'},
    'behi':{name:'Behi', g:'meva', img:'img/behi.webp', audio:'audio/behi.mp3', half:'img/y-behi.webp', c:'#f2c834', sol:'audio/sol_behi.mp3', solT:'Behini sol!'},
    'anjir':{name:'Anjir', g:'meva', img:'img/anjir.webp', audio:'audio/anjir.mp3', half:'img/y-anjir.webp', c:'#9b3f6b', sol:'audio/sol_anjir.mp3', solT:'Anjirni sol!'},
    'xurmo':{name:'Xurmo', g:'meva', img:'img/xurmo.webp', audio:'audio/xurmo.mp3', half:'img/y-xurmo.webp', c:'#ff7b1c', sol:'audio/sol_xurmo.mp3', solT:'Xurmoni sol!'},
    'tut':{name:'Tut', g:'meva', img:'img/tut.webp', audio:'audio/tut.mp3', c:'#5a1f4e', sol:'audio/sol_tut.mp3', solT:'Tutni sol!'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift', order:'pool', bg:'img/bg-bog.webp'},
    {type:'task', mode:'mos', title:'Topshiriq', icon:'🔪', show:'half', n:5, bg:'img/bg-kuz.webp',
     q:'Bu qaysi mevaning bo‘lagi?', qAudio:'audio/q_bolak.mp3'},
    {type:'play', mode:'sharbat', title:'O‘ynaymiz', icon:'🥤', orders:[2,2,3], bg:'img/bg-oshxona.webp',
     img:{blender:'img/blender.webp', qopqoq:'img/blender-qopqoq.webp', stakan:'img/stakan.webp'},
     text:{start:'Sharbat tayyorlaymiz!', tugma:'Endi tugmani bos!', tayyor:'Mazali sharbat tayyor!'},
     audio:{start:'audio/s_start.mp3', tugma:'audio/s_tugma.mp3', tayyor:'audio/s_tayyor.mp3'}}
  ]
};
