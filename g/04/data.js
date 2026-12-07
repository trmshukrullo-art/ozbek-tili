/* O‘RTA GURUH — Do‘konda: bitta o‘yin, 3 bosqich (4–5 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   1) O‘rganamiz — sovg‘a qutisidan mahsulot chiqadi, nomi aytiladi.  2) Topshiriq — nomni eshitib to‘g‘ri rasmni bosish.  3) O‘ynaymiz — aytilgan mahsulotni savatga solish. */
window.GAME={
  title:'Do‘konda',
  grade:0, subject:'geografiya', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/savat.webp'}, {img:'img/non.webp'}, {img:'img/sut.webp'}, {img:'img/sharbat.webp'}, {img:'img/tuxum.webp'}, {img:'img/saqich.webp'}],
  toys:{
    'savat':{name:'Savat', img:'img/savat.webp', audio:'audio/savat.mp3'},
    'non':{name:'Non', img:'img/non.webp', audio:'audio/non.mp3'},
    'sut':{name:'Sut', img:'img/sut.webp', audio:'audio/sut.mp3'},
    'sharbat':{name:'Sharbat', img:'img/sharbat.webp', audio:'audio/sharbat.mp3'},
    'tuxum':{name:'Tuxum', img:'img/tuxum.webp', audio:'audio/tuxum.mp3'},
    'saqich':{name:'Saqich', img:'img/saqich.webp', audio:'audio/saqich.mp3'},
    'sovun':{name:'Sovun', img:'img/sovun.webp', audio:'audio/sovun.mp3'},
    'sotuvchi':{name:'Sotuvchi', img:'img/sotuvchi2.webp', audio:'audio/sotuvchi.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift',
     order:['savat', 'non', 'sut', 'sharbat', 'tuxum', 'saqich', 'sovun', 'sotuvchi']},
    {type:'task', title:'Topshiriq', icon:'👂',
     rounds:[
       {t:'non', a:['sut']},
       {t:'savat', a:['tuxum']},
       {t:'sharbat', a:['sovun', 'saqich']},
       {t:'sotuvchi', a:['savat', 'non']},
       {t:'tuxum', a:['sut', 'sharbat']},
       {t:'sovun', a:['saqich', 'tuxum']}
     ]},
    {type:'play', mode:'savat', title:'O‘ynaymiz', icon:'🧺', basket:'img/savat.webp',
     rounds:[{shelf:['non','sut','tuxum','sovun'],ask:['non','sut']},{shelf:['sharbat','saqich','sovun','tuxum'],ask:['sharbat','tuxum']},{shelf:['sut','sovun','non','saqich'],ask:['sovun','saqich']}]}
  ]
};
