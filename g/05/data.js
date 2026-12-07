/* O‘RTA GURUH — Ob-havo: bitta o‘yin, 3 bosqich (4–5 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   1) O‘rganamiz — sirli karta ochiladi, nomi va tabiat ovozi eshittiriladi.  2) Topshiriq — nomni eshitib to‘g‘ri rasmni bosish.  3) O‘ynaymiz — osmondan tushayotgan pufakchalardan aytilganini ushlash. */
window.GAME={
  title:'Ob-havo',
  grade:0, subject:'texnologiya', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/quyosh.webp'}, {img:'img/bulut.webp'}, {img:'img/yomgir.webp'}, {img:'img/qor.webp'}, {img:'img/shamol.webp'}, {img:'img/momaqaldiroq.webp'}],
  toys:{
    'quyosh':{name:'Quyosh', img:'img/quyosh.webp', audio:'audio/quyosh.mp3'},
    'bulut':{name:'Bulut', img:'img/bulut.webp', audio:'audio/bulut.mp3'},
    'yomgir':{name:'Yomg‘ir', img:'img/yomgir.webp', audio:'audio/yomgir.mp3', sound:'audio/yomgir-ovoz.mp3'},
    'qor':{name:'Qor', img:'img/qor.webp', audio:'audio/qor.mp3', sound:'audio/qor-girchillashi.mp3'},
    'shamol':{name:'Shamol', img:'img/shamol.webp', audio:'audio/shamol.mp3', sound:'audio/shamol-ovoz.mp3'},
    'momaqaldiroq':{name:'Momaqaldiroq', img:'img/momaqaldiroq.webp', audio:'audio/momaqaldiroq.mp3', sound:'audio/momaqaldiroq-ovoz.mp3'},
    'kamalak':{name:'Kamalak', img:'img/kamalak.webp', audio:'audio/kamalak.mp3'},
    'tuman':{name:'Tuman', img:'img/tuman.webp', audio:'audio/tuman.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🃏', box:'card',
     order:['quyosh', 'bulut', 'yomgir', 'qor', 'shamol', 'momaqaldiroq', 'kamalak', 'tuman']},
    {type:'task', title:'Topshiriq', icon:'👂',
     rounds:[
       {t:'quyosh', a:['bulut']},
       {t:'qor', a:['yomgir']},
       {t:'kamalak', a:['shamol', 'quyosh']},
       {t:'momaqaldiroq', a:['bulut', 'qor']},
       {t:'tuman', a:['kamalak', 'yomgir']},
       {t:'shamol', a:['momaqaldiroq', 'tuman']}
     ]},
    {type:'play', mode:'tush', title:'O‘ynaymiz', icon:'☔',
     rounds:[{t:'quyosh',q:'Quyoshni ushla!',bad:['bulut','qor'],need:3,speed:.55,every:1300},{t:'yomgir',q:'Yomg‘irni ushla!',bad:['kamalak','shamol'],need:3,speed:.6,every:1250},{t:'qor',q:'Qorni ushla!',bad:['quyosh','momaqaldiroq','tuman'],need:3,speed:.65,every:1150}]}
  ]
};
