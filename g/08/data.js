/* KATTA GURUH — Harakat: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   1) O‘rganamiz — sovg‘a qutisidan harakat chiqadi, buyruq aytiladi (14 ta, javon 2 qator).
   2) Topshiriq — Ha / Yo‘q: harakat rasmi chiqadi, buyruq aytiladi; mos bo‘lsa 👍 To‘g‘ri, bo‘lmasa 👎 Noto‘g‘ri.
   3) O‘ynaymiz — to‘siqli yo‘l: qahramon yo‘lda yuradi, to‘siq oldida buyruq aytiladi, 3 tugmadan mosini bosish — qahramon to‘siqdan o‘tadi.
   Ovozlar: ElevenLabs ayol (Dilzoda). */
window.GAME={
  title:'Harakat',
  grade:0, subject:'jismoniy-tarbiya', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{emoji:'🏃'}, {emoji:'🤸'}, {emoji:'🚶'}, {emoji:'⚽'}, {emoji:'⭐'}, {emoji:'🎈'}],
  toys:{
    'keling':{name:'Keling', img:'img/keling.webp', audio:'audio/keling.mp3'},
    'keting':{name:'Keting', img:'img/keting.webp', audio:'audio/keting.mp3'},
    'yuring':{name:'Yuring', img:'img/yuring.webp', audio:'audio/yuring.mp3'},
    'yuguring':{name:'Yuguring', img:'img/yuguring.webp', audio:'audio/yuguring.mp3'},
    'sakrang':{name:'Sakrang', img:'img/sakrang.webp', audio:'audio/sakrang.mp3'},
    'otiring':{name:'O‘tiring', img:'img/otiring.webp', audio:'audio/otiring.mp3'},
    'turing':{name:'Turing', img:'img/turing.webp', audio:'audio/turing.mp3'},
    'yoting':{name:'Yoting', img:'img/yoting.webp', audio:'audio/yoting.mp3'},
    'boring':{name:'Boring', img:'img/boring.webp', audio:'audio/boring.mp3'},
    'qayting':{name:'Qayting', img:'img/qayting.webp', audio:'audio/qayting.mp3'},
    'kiring':{name:'Kiring', img:'img/kiring.webp', audio:'audio/kiring.mp3'},
    'chiqing':{name:'Chiqing', img:'img/chiqing.webp', audio:'audio/chiqing.mp3'},
    'kotaring':{name:'Ko‘taring', img:'img/kotaring.webp', audio:'audio/kotaring.mp3'},
    'tushiring':{name:'Tushiring', img:'img/tushiring.webp', audio:'audio/tushiring.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift',
     order:['keling', 'keting', 'yuring', 'yuguring', 'sakrang', 'otiring', 'turing', 'yoting', 'boring', 'qayting', 'kiring', 'chiqing', 'kotaring', 'tushiring']},
    {type:'task', mode:'yn', title:'Topshiriq', icon:'👍', q:'Mos keladimi?', yes:'To‘g‘ri', no:'Noto‘g‘ri',
     rounds:[
       {p:'sakrang', s:'sakrang'},
       {p:'yoting', s:'yuguring'},
       {p:'otiring', s:'otiring'},
       {p:'kotaring', s:'yoting'},
       {p:'yuguring', s:'yuguring'},
       {p:'kiring', s:'otiring'}
     ]},
    {type:'play', mode:'yol', title:'O‘ynaymiz', icon:'🏁', hero:'yuring',
     rounds:[
       {t:'sakrang', o:['yoting', 'otiring'], ob:'puddle'},     /* ko‘lmak — sakrab o‘tadi */
       {t:'kiring', o:['sakrang', 'yoting'], ob:'door'},        /* uy eshigi — ichkariga kiradi */
       {t:'chiqing', o:['otiring', 'kotaring']},                /* o‘sha eshikdan chiqadi */
       {t:'turing', o:['yuguring', 'yoting'], ob:'light'},      /* svetofor qizil — turadi, keyin yashil */
       {t:'yuring', o:['yoting', 'sakrang'], ob:'river'},       /* ko‘prikdan sekin yurib o‘tadi */
       {t:'kotaring', o:['tushiring', 'otiring'], ob:'finish'}  /* marrada to‘pni ko‘taradi */
     ]}
  ]
};
