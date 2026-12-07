/* O‘RTA GURUH — Kiyimlar: bitta o‘yin, 3 bosqich (4–5 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   1) O‘rganamiz — sovg‘a qutisidan kiyim chiqadi, nomi aytiladi.  2) Topshiriq — nomni eshitib to‘g‘ri rasmni bosish.  3) O‘ynaymiz — kiyimni o‘z soyasiga olib borish. */
window.GAME={
  title:'Kiyimlar',
  grade:0, subject:'chet-tili', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/koylak.webp'}, {img:'img/shim.webp'}, {img:'img/palto.webp'}, {img:'img/etik.webp'}, {img:'img/paypoq.webp'}, {img:'img/qolqop.webp'}],
  toys:{
    'koylak':{name:'Ko‘ylak', img:'img/koylak.webp', audio:'audio/koylak.mp3'},
    'shim':{name:'Shim', img:'img/shim.webp', audio:'audio/shim.mp3'},
    'palto':{name:'Palto', img:'img/palto.webp', audio:'audio/palto.mp3'},
    'etik':{name:'Etik', img:'img/etik.webp', audio:'audio/etik.mp3'},
    'paypoq':{name:'Paypoq', img:'img/paypoq.webp', audio:'audio/paypoq.mp3'},
    'qolqop':{name:'Qo‘lqop', img:'img/qolqop.webp', audio:'audio/qolqop.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift',
     order:['koylak', 'shim', 'palto', 'etik', 'paypoq', 'qolqop']},
    {type:'task', title:'Topshiriq', icon:'👂',
     rounds:[
       {t:'koylak', a:['shim']},
       {t:'etik', a:['palto']},
       {t:'paypoq', a:['qolqop', 'etik']},
       {t:'palto', a:['koylak', 'shim']},
       {t:'qolqop', a:['paypoq', 'koylak']},
       {t:'shim', a:['etik', 'palto']}
     ]},
    {type:'play', mode:'soya', title:'O‘ynaymiz', icon:'👕', q:'Kiyimni o‘z soyasiga olib bor!',
     rounds:[{items:['koylak','etik','qolqop']},{items:['shim','palto','paypoq']}]}
  ]
};
