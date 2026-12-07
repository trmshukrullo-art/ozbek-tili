/* KATTA GURUH — Oila a’zolari: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   1) O‘rganamiz — sovg‘a qutisidan oila a’zosi chiqadi, nomi aytiladi (12 ta, javon 2 qator).
   2) Topshiriq — berkinmachoq: divan, kreslo, stol ortidan 3 kishi mo‘ralaydi; "Buvi qayerda?" — to‘g‘ri joy bosilsa "Ku-ku!".
   3) O‘ynaymiz — oilaviy surat: "Bobo kelsin!" — to‘g‘ri kishi suratdagi joyiga boradi; hamma yig‘ilgach chiroq chaqnaydi.
   Ovozlar: saytdagi voice/oila (boshidagi jimlik kesilgan nusxa: _oyin-src/oila/audio). */
window.GAME={
  title:'Oila a’zolari',
  grade:0, subject:'tasviriy-sanat', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{emoji:'🏠'}, {emoji:'📷'}, {emoji:'⭐'}, {emoji:'🌷'}, {emoji:'🎈'}, {emoji:'☀️'}],
  toys:{
    'ota':{name:'Ota', img:'img/ota.webp', audio:'audio/ota.mp3'},
    'ona':{name:'Ona', img:'img/ona.webp', audio:'audio/ona.mp3'},
    'bobo':{name:'Bobo', img:'img/bobo.webp', audio:'audio/bobo.mp3'},
    'buvi':{name:'Buvi', img:'img/buvi.webp', audio:'audio/buvi.mp3'},
    'aka':{name:'Aka', img:'img/aka.webp', audio:'audio/aka.mp3'},
    'opa':{name:'Opa', img:'img/opa.webp', audio:'audio/opa.mp3'},
    'uka':{name:'Uka', img:'img/uka.webp', audio:'audio/uka.mp3'},
    'singil':{name:'Singil', img:'img/singil.webp', audio:'audio/singil.mp3'},
    'amaki':{name:'Amaki', img:'img/amaki.webp', audio:'audio/amaki.mp3'},
    'amma':{name:'Amma', img:'img/amma.webp', audio:'audio/amma.mp3'},
    'toga':{name:'Tog‘a', img:'img/toga.webp', audio:'audio/toga.mp3'},
    'xola':{name:'Xola', img:'img/xola.webp', audio:'audio/xola.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift',
     order:['ota', 'ona', 'bobo', 'buvi', 'aka', 'opa', 'uka', 'singil', 'amaki', 'amma', 'toga', 'xola']},
    {type:'task', mode:'berkin', title:'Topshiriq', icon:'🙈',
     rounds:[
       {t:'buvi', o:['ota', 'singil']},
       {t:'ota', o:['bobo', 'uka']},
       {t:'singil', o:['ona', 'aka']},
       {t:'bobo', o:['opa', 'uka']},
       {t:'amaki', o:['ona', 'singil']},
       {t:'xola', o:['bobo', 'uka']}
     ]},
    {type:'play', mode:'surat', title:'O‘ynaymiz', icon:'📷', kids:['uka', 'singil'],
     rounds:[
       {t:'bobo', slot:'f2'},
       {t:'buvi', slot:'f3'},
       {t:'ota', slot:'b2'},
       {t:'ona', slot:'b3'},
       {t:'aka', slot:'b1'},
       {t:'opa', slot:'b4'},
       {t:'uka', slot:'f1'},
       {t:'singil', slot:'f4'}
     ]}
  ]
};
