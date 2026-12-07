/* O‘RTA GURUH — Bog‘chada: bitta o‘yin, 3 bosqich (4–5 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   1) O‘rganamiz — sirli karta ochiladi, nomi aytiladi.  2) Topshiriq — nomni eshitib to‘g‘ri rasmni bosish.  3) O‘ynaymiz — kartalarni ochib juftini topish. */
window.GAME={
  title:'Bog‘chada',
  grade:0, subject:'oqish', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/oyinchoqlar.webp'}, {img:'img/stol.webp'}, {img:'img/stul.webp'}, {img:'img/televizor.webp'}, {img:'img/oyin-maydonchasi.webp'}, {img:'img/oyinchoqlar-javoni.webp'}],
  toys:{
    'oyinchoqlar':{name:'O‘yinchoqlar', img:'img/oyinchoqlar.webp', audio:'audio/oyinchoqlar.mp3'},
    'stol':{name:'Stol', img:'img/stol.webp', audio:'audio/stol.mp3'},
    'stul':{name:'Stul', img:'img/stul.webp', audio:'audio/stul.mp3'},
    'televizor':{name:'Televizor', img:'img/televizor.webp', audio:'audio/televizor.mp3'},
    'maydoncha':{name:'O‘yin maydonchasi', img:'img/oyin-maydonchasi.webp', audio:'audio/oyin_maydonchasi.mp3'},
    'javon':{name:'O‘yinchoqlar javoni', img:'img/oyinchoqlar-javoni.webp', audio:'audio/oyinchoqlar_javoni.mp3'},
    'yotoqxona':{name:'Yotoqxona', img:'img/yotoqxona.webp', audio:'audio/yotoqxona.mp3'},
    'musiqa':{name:'Musiqa xonasi', img:'img/musiqa-xonasi.webp', audio:'audio/musiqa_xonasi.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🃏', box:'card',
     order:['oyinchoqlar', 'stol', 'stul', 'televizor', 'maydoncha', 'javon', 'yotoqxona', 'musiqa']},
    {type:'task', title:'Topshiriq', icon:'👂',
     rounds:[
       {t:'stol', a:['stul']},
       {t:'televizor', a:['oyinchoqlar']},
       {t:'yotoqxona', a:['musiqa', 'maydoncha']},
       {t:'stul', a:['javon', 'stol']},
       {t:'maydoncha', a:['yotoqxona', 'televizor']},
       {t:'musiqa', a:['oyinchoqlar', 'javon']}
     ]},
    {type:'play', mode:'juft', title:'O‘ynaymiz', icon:'🧩', q:'Bir xil ikkita rasmni top!',
     rounds:[{ids:['stol','stul','televizor']},{ids:['oyinchoqlar','yotoqxona','musiqa','maydoncha']}]}
  ]
};
