/* TAYYORLOV GURUHI — Uy hayvonlari: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   HAR O‘YINDA YANGI RESURSLAR: 12 ta uy hayvoni va parrandadan 6 tasi tasodifiy o‘rganiladi, keyingi bosqichlar avval shularni oladi.
   Fonlar — Kognitiv testlar fonlari: ferma (o‘rganish, o‘yin), bahorgi bog‘ (topshiriq).
   1) O‘rganamiz — sovg‘a qutisidan hayvon chiqadi, nomi aytiladi.
   2) Topshiriq — Bolasi qani? (mos): tepada katta hayvon ("Sigir. Bolasi qani?"), pastda 3 ta hayvon bolasi;
      bola to‘g‘risini topadi — ona va bolasi yonma-yon turadi, bolaning nomi aytiladi (buzoq, toy, qo‘zi, uloq, bo‘taloq, jo‘ja, kuchukcha, mushukcha).
   3) O‘ynaymiz — Hayvonlarni boqamiz (boqish): 3 ta och hayvon, pastda ovqatlar; bola har biriga o‘z ovqatini
      sudraydi yoki bosadi: "It suyak kemiradi.", "Sigir pichan yeydi." (2 to‘plam × 3 hayvon).
   Rasmlar: saytdagi images/uy-hayvonlari + GPT (ChatGPT brauzerda: hayvon bolalari, pichan, suyak, sut, don).
   Ovozlar: ElevenLabs Mirjalol (eleven_v4), lotin matn: _oyin-src/uy-hayvonlari/audio (manba — take/). */
window.GAME={
  title:'Uy hayvonlari',
  grade:0, subject:'biologiya', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/joja.webp'}, {img:'img/qozi.webp'}, {img:'img/kuchukcha.webp'}, {img:'img/buzoq.webp'}, {img:'img/mushukcha.webp'}, {img:'img/uloq.webp'}],
  bg:'img/bg-ferma.webp',
  pool:{mix:{hayvon:6}, need:{food:6, bola:5}},
  toys:{
    'sigir':{name:'Sigir', g:'hayvon', img:'img/sigir.webp', audio:'audio/sigir.mp3', bola:'buzoq', food:'pichan', line:'audio/l_sigir.mp3', lineT:'Sigir pichan yeydi.'},
    'ot':{name:'Ot', g:'hayvon', img:'img/ot.webp', audio:'audio/ot.mp3', bola:'toy', food:'pichan', line:'audio/l_ot.mp3', lineT:'Ot pichan yeydi.'},
    'qoy':{name:'Qo‘y', g:'hayvon', img:'img/qoy.webp', audio:'audio/qoy.mp3', bola:'qozi', food:'pichan', line:'audio/l_qoy.mp3', lineT:'Qo‘y pichan yeydi.'},
    'echki':{name:'Echki', g:'hayvon', img:'img/echki.webp', audio:'audio/echki.mp3', bola:'uloq', food:'pichan', line:'audio/l_echki.mp3', lineT:'Echki pichan yeydi.'},
    'tuya':{name:'Tuya', g:'hayvon', img:'img/tuya.webp', audio:'audio/tuya.mp3', bola:'botaloq'},
    'tovuq':{name:'Tovuq', g:'hayvon', img:'img/tovuq.webp', audio:'audio/tovuq.mp3', bola:'joja', food:'don', line:'audio/l_tovuq.mp3', lineT:'Tovuq don cho‘qiydi.'},
    'it':{name:'It', g:'hayvon', img:'img/it.webp', audio:'audio/it.mp3', bola:'kuchukcha', food:'suyak', line:'audio/l_it.mp3', lineT:'It suyak kemiradi.'},
    'mushuk':{name:'Mushuk', g:'hayvon', img:'img/mushuk.webp', audio:'audio/mushuk.mp3', bola:'mushukcha', food:'sut', line:'audio/l_mushuk.mp3', lineT:'Mushuk sut ichadi.'},
    'quyon':{name:'Quyon', g:'hayvon', img:'img/quyon.webp', audio:'audio/quyon.mp3', food:'sabzi', line:'audio/l_quyon.mp3', lineT:'Quyon sabzi yeydi.'},
    'xoroz':{name:'Xo‘roz', g:'hayvon', img:'img/xoroz.webp', audio:'audio/xoroz.mp3', food:'don', line:'audio/l_xoroz.mp3', lineT:'Xo‘roz don cho‘qiydi.'},
    'ordak':{name:'O‘rdak', g:'hayvon', img:'img/ordak.webp', audio:'audio/ordak.mp3'},
    'goz':{name:'G‘oz', g:'hayvon', img:'img/goz.webp', audio:'audio/goz.mp3'},

    'buzoq':{name:'Buzoq', g:'bola', img:'img/buzoq.webp', audio:'audio/buzoq.mp3'},
    'toy':{name:'Toy', g:'bola', img:'img/toy.webp', audio:'audio/toy.mp3'},
    'qozi':{name:'Qo‘zi', g:'bola', img:'img/qozi.webp', audio:'audio/qozi.mp3'},
    'uloq':{name:'Uloq', g:'bola', img:'img/uloq.webp', audio:'audio/uloq.mp3'},
    'botaloq':{name:'Bo‘taloq', g:'bola', img:'img/botaloq.webp', audio:'audio/botaloq.mp3'},
    'joja':{name:'Jo‘ja', g:'bola', img:'img/joja.webp', audio:'audio/joja.mp3'},
    'kuchukcha':{name:'Kuchukcha', g:'bola', img:'img/kuchukcha.webp', audio:'audio/kuchukcha.mp3'},
    'mushukcha':{name:'Mushukcha', g:'bola', img:'img/mushukcha.webp', audio:'audio/mushukcha.mp3'},

    'pichan':{name:'Pichan', g:'ovqat', img:'img/pichan.webp', audio:'audio/pichan.mp3'},
    'suyak':{name:'Suyak', g:'ovqat', img:'img/suyak.webp', audio:'audio/suyak.mp3'},
    'sut':{name:'Sut', g:'ovqat', img:'img/sut.webp', audio:'audio/sut.mp3'},
    'don':{name:'Don', g:'ovqat', img:'img/don.webp', audio:'audio/don.mp3'},
    'sabzi':{name:'Sabzi', g:'ovqat', img:'img/sabzi.webp', audio:'audio/sabzi.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift', order:'pool', bg:'img/bg-ferma.webp'},
    {type:'task', mode:'mos', title:'Topshiriq', icon:'🐣', key:'bola', n:5, sayName:true, bg:'img/bg-bahor.webp',
     q:'{n}. Bolasi qani?', qAudio:'audio/q_bola.mp3'},
    {type:'play', mode:'boqish', title:'O‘ynaymiz', icon:'🥕', sets:2, bg:'img/bg-ferma.webp',
     q:'Hayvonlarni boq! Har biriga o‘z ovqatini ber!', qAudio:'audio/b_start.mp3',
     done:'Barakalla! Hamma to‘ydi!', doneAudio:'audio/b_fin.mp3'}
  ]
};
