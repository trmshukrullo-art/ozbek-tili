/* TAYYORLOV GURUHI — Sabzavotlar: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   HAR O‘YINDA YANGI RESURSLAR: 15 ta sabzavotdan 6 tasi tasodifiy o‘rganiladi (Loviya rasmi saytda no‘xatga o‘xshagani uchun olinmadi).
   Fonlar — Kognitiv testlar fonlari: ferma (o‘rganish, o‘yin), kungaboqar dalasi (topshiriq).
   1) O‘rganamiz — sovg‘a qutisidan sabzavot chiqadi, nomi aytiladi.
   2) Topshiriq — Meva yoki sabzavot? (ikki): rasm chiqadi, bola uni "Meva" yoki "Sabzavot" savatiga soladi (8 ta).
   3) O‘ynaymiz — Polizdan hosil (poliz): 6 ta egatda yer ostida o‘sadigan sabzavotlarning uchi chiqib turibdi;
      "Sabzini sug‘urib ol!" — bola to‘g‘ri egatni bosadi, sabzavot sug‘urilib savatga tushadi (4 ta).
   Rasmlar: saytdagi images/sabzavotlar va images/mevalar + GPT (tuproq uyumi).
   Ovozlar: ElevenLabs Mirjalol (eleven_v4), lotin matn: _oyin-src/sabzavotlar/audio (manba — take/). */
window.GAME={
  title:'Sabzavotlar',
  grade:0, subject:'biologiya', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/sabzi.webp'}, {img:'img/pomidor.webp'}, {img:'img/karam.webp'}, {img:'img/bodring.webp'}, {img:'img/qovoq.webp'}, {img:'img/piyoz.webp'}],
  bg:'img/bg-ferma.webp',
  pool:{mix:{sabzavot:6}, need:{yer:4}},
  toys:{
    'kartoshka':{name:'Kartoshka', g:'sabzavot', img:'img/kartoshka.webp', audio:'audio/kartoshka.mp3', yer:1, ol:'audio/ol_kartoshka.mp3', olT:'Kartoshkani kovlab ol!'},
    'sabzi':{name:'Sabzi', g:'sabzavot', img:'img/sabzi.webp', audio:'audio/sabzi.mp3', yer:1, ol:'audio/ol_sabzi.mp3', olT:'Sabzini sug‘urib ol!'},
    'piyoz':{name:'Piyoz', g:'sabzavot', img:'img/piyoz.webp', audio:'audio/piyoz.mp3', yer:1, ol:'audio/ol_piyoz.mp3', olT:'Piyozni sug‘urib ol!'},
    'sarimsoq':{name:'Sarimsoq', g:'sabzavot', img:'img/sarimsoq.webp', audio:'audio/sarimsoq.mp3', yer:1, ol:'audio/ol_sarimsoq.mp3', olT:'Sarimsoqni sug‘urib ol!'},
    'karam':{name:'Karam', g:'sabzavot', img:'img/karam.webp', audio:'audio/karam.mp3'},
    'bodring':{name:'Bodring', g:'sabzavot', img:'img/bodring.webp', audio:'audio/bodring.mp3'},
    'pomidor':{name:'Pomidor', g:'sabzavot', img:'img/pomidor.webp', audio:'audio/pomidor.mp3'},
    'qalampir':{name:'Qalampir', g:'sabzavot', img:'img/qalampir.webp', audio:'audio/qalampir.mp3'},
    'baqlajon':{name:'Baqlajon', g:'sabzavot', img:'img/baqlajon.webp', audio:'audio/baqlajon.mp3'},
    'qovoq':{name:'Qovoq', g:'sabzavot', img:'img/qovoq.webp', audio:'audio/qovoq.mp3'},
    'lavlagi':{name:'Lavlagi', g:'sabzavot', img:'img/lavlagi.webp', audio:'audio/lavlagi.mp3', yer:1, ol:'audio/ol_lavlagi.mp3', olT:'Lavlagini sug‘urib ol!'},
    'turp':{name:'Turp', g:'sabzavot', img:'img/turp.webp', audio:'audio/turp.mp3', yer:1, ol:'audio/ol_turp.mp3', olT:'Turpni sug‘urib ol!'},
    'noxat':{name:'No‘xat', g:'sabzavot', img:'img/noxat.webp', audio:'audio/noxat.mp3'},
    'sholgom':{name:'Sholg‘om', g:'sabzavot', img:'img/sholgom.webp', audio:'audio/sholgom.mp3', yer:1, ol:'audio/ol_sholgom.mp3', olT:'Sholg‘omni sug‘urib ol!'},
    'rediska':{name:'Rediska', g:'sabzavot', img:'img/rediska.webp', audio:'audio/rediska.mp3', yer:1, ol:'audio/ol_rediska.mp3', olT:'Rediskani sug‘urib ol!'},
    'olma':{name:'Olma', g:'meva', img:'img/olma.webp', audio:'audio/olma.mp3'},
    'nok':{name:'Nok', g:'meva', img:'img/nok.webp', audio:'audio/nok.mp3'},
    'banan':{name:'Banan', g:'meva', img:'img/banan.webp', audio:'audio/banan.mp3'},
    'uzum':{name:'Uzum', g:'meva', img:'img/uzum.webp', audio:'audio/uzum.mp3'},
    'anor':{name:'Anor', g:'meva', img:'img/anor.webp', audio:'audio/anor.mp3'},
    'shaftoli':{name:'Shaftoli', g:'meva', img:'img/shaftoli.webp', audio:'audio/shaftoli.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift', order:'pool', bg:'img/bg-ferma.webp'},
    {type:'task', mode:'ikki', title:'Topshiriq', icon:'🧺', n:8, bg:'img/bg-dala.webp',
     bins:{meva:{name:'Meva', img:'img/b-meva.webp', audio:'audio/bu_meva.mp3', fit:1}, sabzavot:{name:'Sabzavot', img:'img/b-sabzavot.webp', audio:'audio/bu_sabzavot.mp3', fit:1}},
     q:'{n} — meva yoki sabzavot?', qAudio:'audio/q_meva.mp3'},
    {type:'play', mode:'poliz', title:'O‘ynaymiz', icon:'🥕', ask:4, bg:'img/bg-ferma.webp',
     img:{tuproq:'img/tuproq.webp', savat:'img/savat.webp'},
     text:{start:'Polizdan hosil yig‘amiz!', fin:'Barakalla! Hosil mo‘l bo‘ldi!'},
     audio:{start:'audio/p_start.mp3', fin:'audio/p_fin.mp3'}}
  ]
};
