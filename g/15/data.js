/* TAYYORLOV GURUHI — Ranglar: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   HAR O‘YINDA YANGI RESURSLAR: 10 ta rangdan 6 tasi tasodifiy o‘rganiladi, keyingi bosqichlar avval shularni oladi.
   Fonlar — Kognitiv testlar fonlari: gulzor (o‘rganish), lavanda dalasi (topshiriq), kungaboqar dalasi (o‘yin).
   1) O‘rganamiz — sovg‘a qutisidan bo‘yoq dog‘i chiqadi, rang nomi aytiladi.
   2) Topshiriq — Rangi bo‘yicha ajrat (ikki): 3 ta rang "uyi", rasm chiqadi ("Olma qaysi rangda?"),
      bola uni o‘z rangi uyiga soladi (2 to‘plam × 6 rasm, har to‘plamda yangi 3 rang).
   3) O‘ynaymiz — Rangini qaytar (boya): 5 ta rasm rangsiz (kulrang), bola pastdagi bo‘yoqlardan to‘g‘ri rangni
      rasmga sudraydi yoki bosadi — rasm rangga to‘ladi.
   Har rasmning g — o‘z rangi (aniq bir rangli narsalar tanlandi: qizil olma, ko‘k kit, qora qarg‘a...).
   free:1 — bo‘yashda chiqmaydi (koptok va shar o‘zi bir rangli bo‘lsa ham kit bilan bir xil rang beradi).
   Rasmlar: GPT (ChatGPT brauzerda: bo‘yoq dog‘lari, koptok, shar, kit, qarg‘a, mushuk, gul, flamingo, sichqon) + boshqa mavzular rasmlari.
   Ovozlar: ElevenLabs Mirjalol (eleven_v4), lotin matn: _oyin-src/ranglar/audio (manba — take/). */
window.GAME={
  title:'Ranglar',
  grade:0, subject:'biologiya', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/qizil.webp'}, {img:'img/sariq.webp'}, {img:'img/kok.webp'}, {img:'img/yashil.webp'}, {img:'img/pushti.webp'}, {img:'img/binafsha.webp'}],
  bg:'img/bg-gulzor.webp',
  pool:{mix:{rang:6}},
  toys:{
    'qizil':{name:'Qizil', g:'rang', img:'img/qizil.webp', audio:'audio/qizil.mp3'},
    'sariq':{name:'Sariq', g:'rang', img:'img/sariq.webp', audio:'audio/sariq.mp3'},
    'yashil':{name:'Yashil', g:'rang', img:'img/yashil.webp', audio:'audio/yashil.mp3'},
    'kok':{name:'Ko‘k', g:'rang', img:'img/kok.webp', audio:'audio/kok.mp3'},
    'oq':{name:'Oq', g:'rang', img:'img/oq.webp', audio:'audio/oq.mp3'},
    'qora':{name:'Qora', g:'rang', img:'img/qora.webp', audio:'audio/qora.mp3'},
    'jigarrang':{name:'Jigarrang', g:'rang', img:'img/jigarrang.webp', audio:'audio/jigarrang.mp3'},
    'pushti':{name:'Pushti', g:'rang', img:'img/pushti.webp', audio:'audio/pushti.mp3'},
    'kulrang':{name:'Kulrang', g:'rang', img:'img/kulrang.webp', audio:'audio/kulrang.mp3'},
    'binafsha':{name:'Binafsharang', g:'rang', img:'img/binafsha.webp', audio:'audio/binafsha.mp3'},

    'olma':{name:'Olma', g:'qizil', img:'img/olma.webp', audio:'audio/olma.mp3'},
    'pomidor':{name:'Pomidor', g:'qizil', img:'img/pomidor.webp', audio:'audio/pomidor.mp3'},
    'gilos':{name:'Gilos', g:'qizil', img:'img/gilos.webp', audio:'audio/gilos.mp3'},
    'banan':{name:'Banan', g:'sariq', img:'img/banan.webp', audio:'audio/banan.mp3'},
    'behi':{name:'Behi', g:'sariq', img:'img/behi.webp', audio:'audio/behi.mp3'},
    'joja':{name:'Jo‘ja', g:'sariq', img:'img/joja.webp', audio:'audio/joja.mp3'},
    'bodring':{name:'Bodring', g:'yashil', img:'img/bodring.webp', audio:'audio/bodring.mp3'},
    'qalampir':{name:'Qalampir', g:'yashil', img:'img/qalampir.webp', audio:'audio/qalampir.mp3'},
    'timsoh':{name:'Timsoh', g:'yashil', img:'img/timsoh.webp', audio:'audio/timsoh.mp3'},
    'kit':{name:'Kit', g:'kok', img:'img/kit.webp', audio:'audio/kit.mp3'},
    'koptok':{name:'Koptok', g:'kok', img:'img/koptok.webp', audio:'audio/koptok.mp3', free:1},
    'shar':{name:'Havo shari', g:'kok', img:'img/shar.webp', audio:'audio/shar.mp3', free:1},
    'qoy':{name:'Qo‘y', g:'oq', img:'img/qoy.webp', audio:'audio/qoy.mp3'},
    'goz':{name:'G‘oz', g:'oq', img:'img/goz.webp', audio:'audio/goz.mp3'},
    'qarga':{name:'Qarg‘a', g:'qora', img:'img/qarga.webp', audio:'audio/qarga.mp3'},
    'mushuk':{name:'Mushuk', g:'qora', img:'img/mushuk.webp', audio:'audio/mushuk.mp3'},
    'ayiq':{name:'Ayiq', g:'jigarrang', img:'img/ayiq.webp', audio:'audio/ayiq.mp3'},
    'kartoshka':{name:'Kartoshka', g:'jigarrang', img:'img/kartoshka.webp', audio:'audio/kartoshka.mp3'},
    'ot':{name:'Ot', g:'jigarrang', img:'img/ot.webp', audio:'audio/ot.mp3'},
    'gul':{name:'Atirgul', g:'pushti', img:'img/gul.webp', audio:'audio/gul.mp3'},
    'flamingo':{name:'Flamingo', g:'pushti', img:'img/flamingo.webp', audio:'audio/flamingo.mp3'},
    'fil':{name:'Fil', g:'kulrang', img:'img/fil.webp', audio:'audio/fil.mp3'},
    'sichqon':{name:'Sichqon', g:'kulrang', img:'img/sichqon.webp', audio:'audio/sichqon.mp3'},
    'uzum':{name:'Uzum', g:'binafsha', img:'img/uzum.webp', audio:'audio/uzum.mp3'},
    'baqlajon':{name:'Baqlajon', g:'binafsha', img:'img/baqlajon.webp', audio:'audio/baqlajon.mp3'},
    'anjir':{name:'Anjir', g:'binafsha', img:'img/anjir.webp', audio:'audio/anjir.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift', order:'pool', bg:'img/bg-gulzor.webp'},
    {type:'task', mode:'ikki', title:'Topshiriq', icon:'🎨', binsFrom:'rang', k:3, n:6, sets:2, bg:'img/bg-lavanda.webp',
     q:'{n} qaysi rangda?', qAudio:'audio/q_rang.mp3'},
    {type:'play', mode:'boya', title:'O‘ynaymiz', icon:'🖌️', n:5, bg:'img/bg-kungaboqar.webp',
     q:'O‘z rangiga bo‘ya!', qAudio:'audio/q_boya.mp3',
     done:'Ajoyib! Hammasi rangli bo‘ldi!', doneAudio:'audio/b_fin.mp3'}
  ]
};
