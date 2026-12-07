/* O‘RTA GURUH — O‘yinchoqlar: bitta o‘yin, 3 bosqich (4–5 yosh)
   1) O‘rganamiz — sovg‘a qutisini bosadi, o‘yinchoq chiqib nomi aytiladi va javonga qo‘yiladi (8 ta).
   2) Topshiriq — nomni eshitadi va to‘g‘ri rasmni bosadi (6 savol).
   3) O‘ynaymiz — aytilgan o‘yinchoq bor sharlarni yoradi (3 ta o‘yinchoq).
   toys — o‘yinchoqlar; task.rounds: t — to‘g‘ri, a — boshqa variantlar; play.rounds: t — nishon, bad — boshqalar. */
window.GAME={
  title:'O‘yinchoqlar',
  grade:0, subject:'musiqa', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/koptok.webp'},{img:'img/ayiqcha.webp'},{img:'img/mashina.webp'},{img:'img/qogirchoq.webp'},{img:'img/varrak.webp'},{img:'img/toychoq.webp'}],
  toys:{
    koptok:   {name:'Koptok',      img:'img/koptok.webp',    audio:'audio/koptok.mp3'},
    qogirchoq:{name:'Qo‘g‘irchoq', img:'img/qogirchoq.webp', audio:'audio/qogirchoq.mp3'},
    mashina:  {name:'Mashina',     img:'img/mashina.webp',   audio:'audio/mashina.mp3'},
    ayiqcha:  {name:'Ayiqcha',     img:'img/ayiqcha.webp',   audio:'audio/ayiqcha.mp3'},
    quyoncha: {name:'Quyoncha',    img:'img/quyoncha.webp',  audio:'audio/quyoncha.mp3'},
    varrak:   {name:'Varrak',      img:'img/varrak.webp',    audio:'audio/varrak.mp3'},
    toychoq:  {name:'Toychoq',     img:'img/toychoq.webp',   audio:'audio/toychoq.mp3'},
    kubik:    {name:'Kubik',       img:'img/kubik.webp',     audio:'audio/kubik.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁',
     order:['koptok','qogirchoq','mashina','ayiqcha','quyoncha','varrak','toychoq','kubik']},
    {type:'task', title:'Topshiriq', icon:'👂',
     rounds:[
       {t:'koptok',   a:['mashina']},
       {t:'ayiqcha',  a:['kubik']},
       {t:'qogirchoq',a:['toychoq','varrak']},
       {t:'quyoncha', a:['ayiqcha','koptok']},
       {t:'varrak',   a:['mashina','kubik']},
       {t:'toychoq',  a:['qogirchoq','quyoncha']}
     ]},
    {type:'play', title:'O‘ynaymiz', icon:'🎈',
     rounds:[
       {t:'koptok',  bad:['kubik','mashina'],            need:3, speed:.55, every:1300},
       {t:'ayiqcha', bad:['quyoncha','qogirchoq'],       need:3, speed:.6,  every:1250},
       {t:'mashina', bad:['toychoq','varrak','koptok'],  need:3, speed:.65, every:1150}
     ]}
  ]
};
