/* O‘RTA GURUH — Mening kunim: bitta o‘yin, 3 bosqich (4–5 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   1) O‘rganamiz — sirli karta ochiladi, nomi aytiladi.  2) Topshiriq — nomni eshitib to‘g‘ri rasmni bosish.  3) O‘ynaymiz — rasmlarni navbat bilan 1-2-3 kataklarga qo‘yish. */
window.GAME={
  title:'Mening kunim',
  grade:0, subject:'matematika', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/uygonaman.webp'}, {img:'img/tishimni-yuvaman.webp'}, {img:'img/kiyinaman.webp'}, {img:'img/nonushta-qilaman.webp'}, {img:'img/bogchaga-boraman.webp'}, {img:'img/oynayman.webp'}],
  toys:{
    'uygonaman':{name:'Uyg‘onaman', img:'img/uygonaman.webp', audio:'audio/uygonaman.mp3'},
    'tish':{name:'Tishimni yuvaman', img:'img/tishimni-yuvaman.webp', audio:'audio/tishimni-yuvaman.mp3'},
    'kiyinaman':{name:'Kiyinaman', img:'img/kiyinaman.webp', audio:'audio/kiyinaman.mp3'},
    'nonushta':{name:'Nonushta qilaman', img:'img/nonushta-qilaman.webp', audio:'audio/nonushta.mp3'},
    'bogcha':{name:'Bog‘chaga boraman', img:'img/bogchaga-boraman.webp', audio:'audio/bogchaga.mp3'},
    'oynayman':{name:'O‘ynayman', img:'img/oynayman.webp', audio:'audio/oynayman.mp3'},
    'tushlik':{name:'Tushlik qilaman', img:'img/tushlik-qilaman.webp', audio:'audio/tushlik.mp3'},
    'uxlayman':{name:'Uxlayman', img:'img/uxlayman.webp', audio:'audio/uxlayman.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🃏', box:'card',
     order:['uygonaman', 'tish', 'kiyinaman', 'nonushta', 'bogcha', 'oynayman', 'tushlik', 'uxlayman']},
    {type:'task', title:'Topshiriq', icon:'👂',
     rounds:[
       {t:'uygonaman', a:['uxlayman']},
       {t:'nonushta', a:['oynayman']},
       {t:'tish', a:['kiyinaman', 'tushlik']},
       {t:'bogcha', a:['uygonaman', 'nonushta']},
       {t:'uxlayman', a:['tish', 'oynayman']},
       {t:'tushlik', a:['bogcha', 'kiyinaman']}
     ]},
    {type:'play', mode:'tartib', title:'O‘ynaymiz', icon:'⏰', q:'Avval nima? Navbat bilan qo‘y!',
     rounds:[{ids:['uygonaman','tish','kiyinaman']},{ids:['nonushta','bogcha','oynayman']},{ids:['bogcha','tushlik','uxlayman']}]}
  ]
};
