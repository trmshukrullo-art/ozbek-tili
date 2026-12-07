/* KATTA GURUH — Tana a’zolari: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   1) O‘rganamiz — sovg‘a qutisidan a’zo chiqadi, nomi aytiladi (11 ta, javon 2 qator).
   2) Topshiriq — bolakayga ko‘rsat: "Burun qayerda?" — bola katta bolakay rasmidagi burunni bosadi; tish, til, lab uchun og‘iz kattalashadi.
   3) O‘ynaymiz — yuz yasaymiz: bo‘sh yuzga qosh, ko‘z, burun, og‘iz, quloq qo‘yiladi (bolakay, keyin qizaloq); oxirida yuz jonlanadi.
   Ovozlar: ElevenLabs Dilzoda (eleven_v4), kirillcha yozib olingan: _oyin-src/tana/audio. */
window.GAME={
  title:'Tana a’zolari',
  grade:0, subject:'texnologiya', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{emoji:'🖐️'}, {emoji:'👀'}, {emoji:'⭐'}, {emoji:'🦶'}, {emoji:'🎈'}, {emoji:'👂'}],
  toys:{
    'bosh':{name:'Bosh', img:'img/bosh.webp', audio:'audio/bosh.mp3'},
    'koz':{name:'Ko‘z', img:'img/koz.webp', audio:'audio/koz.mp3'},
    'qosh':{name:'Qosh', img:'img/qosh.webp', audio:'audio/qosh.mp3'},
    'quloq':{name:'Quloq', img:'img/quloq.webp', audio:'audio/quloq.mp3'},
    'burun':{name:'Burun', img:'img/burun.webp', audio:'audio/burun.mp3'},
    'ogiz':{name:'Og‘iz', img:'img/ogiz.webp', audio:'audio/ogiz.mp3'},
    'tish':{name:'Tish', img:'img/tish.webp', audio:'audio/tish.mp3'},
    'til':{name:'Til', img:'img/til.webp', audio:'audio/til.mp3'},
    'qol':{name:'Qo‘l', img:'img/qol.webp', audio:'audio/qol.mp3'},
    'oyoq':{name:'Oyoq', img:'img/oyoq.webp', audio:'audio/oyoq.mp3'},
    'lab':{name:'Lab', img:'img/lab.webp', audio:'audio/lab.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift',
     order:['bosh', 'koz', 'qosh', 'quloq', 'burun', 'ogiz', 'tish', 'til', 'lab', 'qol', 'oyoq']},
    {type:'task', mode:'korsat', title:'Topshiriq', icon:'👆',
     rounds:['bosh', 'qol', 'koz', 'oyoq', 'quloq', 'burun', 'qosh', 'ogiz', 'tish', 'til', 'lab']},
    {type:'play', mode:'yuz', title:'O‘ynaymiz', icon:'🙂',
     faces:[
       {hair:'boy', rounds:[
         {t:'qosh', o:['qol', 'tish']},
         {t:'koz', o:['quloq', 'oyoq']},
         {t:'burun', o:['til', 'qol']},
         {t:'ogiz', o:['koz', 'oyoq']},
         {t:'quloq', o:['burun', 'tish']}]},
       {hair:'girl', rounds:[
         {t:'koz', o:['qosh', 'til']},
         {t:'burun', o:['quloq', 'qol']},
         {t:'quloq', o:['oyoq', 'koz']},
         {t:'ogiz', o:['burun', 'tish']},
         {t:'qosh', o:['til', 'oyoq']}]}
     ]}
  ]
};
