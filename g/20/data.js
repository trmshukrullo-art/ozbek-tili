/* TAYYORLOV GURUHI — Uy jihozlari: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   HAR O‘YINDA YANGI RESURSLAR: 15 ta jihozdan 6 tasi tasodifiy o‘rganiladi, keyingi bosqichlar faqat shularni oladi.
   Fon — bo‘sh uy (mehmonxona + oshxona), ChatGPT da chizilgan: _oyin-src/uy/img-gpt/uy-xona.png → img/bg-xona.webp.
   1) O‘rganamiz — sovg‘a qutisidan jihoz chiqadi, nomi aytiladi.
   2) Topshiriq — Fonarik bilan top (fonarik): xona qorong‘i, o‘rganilgan jihozlar o‘z joyida turibdi.
      "Divanni top!" — bola fonarik nurini sudrab xonani yoritadi va jihozni bosadi. Oxirida chiroq tugmasini bosib xonani yoritadi.
   3) O‘ynaymiz — Xonani jihozla (jihozla): bo‘sh xona, "Divanni qo‘y!" — pastdagi 3 ta rasmdan to‘g‘risini
      xonadagi yonib turgan joyga sudraydi (yoki bosadi). Oxirida xona jonlanadi: televizor yonadi, soat yuradi, parda tebranadi...
   toys[id].at:[x,y,w] — jihozning xonadagi joyi (#area koordinatasi: markaz x,y va eni), acc — "Divanni", v — fe’l (qo‘y/os/yoz).
   pool.apart — muzlatgich va sovutgich (konditsioner) bir o‘yinda chiqmaydi (nomlari o‘xshash).
   Ovozlar: ElevenLabs Mirjalol (eleven_v4), lotin matn: _oyin-src/uy/audio (manba — take/uy-v4.mp3). */
window.GAME={
  title:'Uy jihozlari',
  grade:0, subject:'texnologiya', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/divan.webp'}, {img:'img/televizor.webp'}, {img:'img/soat.webp'}, {img:'img/kreslo.webp'}, {img:'img/kir.webp'}, {img:'img/stul.webp'}],
  bg:'img/bg-xona.webp', decor:false,
  pool:{mix:{jihoz:6}, apart:[['muzlatgich','sovutgich']]},
  toys:{
    'stol':{name:'Stol', acc:'Stolni', g:'jihoz', img:'img/stol.webp', audio:'audio/stol.mp3', top:'audio/t_stol.mp3', qoy:'audio/q_stol.mp3', at:[600,690,260]},
    'stul':{name:'Stul', acc:'Stulni', g:'jihoz', img:'img/stul.webp', audio:'audio/stul.mp3', top:'audio/t_stul.mp3', qoy:'audio/q_stul.mp3', at:[380,680,120]},
    'javon':{name:'Javon', acc:'Javonni', g:'jihoz', img:'img/javon.webp', audio:'audio/javon.mp3', top:'audio/t_javon.mp3', qoy:'audio/q_javon.mp3', at:[150,610,190]},
    'divan':{name:'Divan', acc:'Divanni', g:'jihoz', img:'img/divan.webp', audio:'audio/divan.mp3', top:'audio/t_divan.mp3', qoy:'audio/q_divan.mp3', at:[800,480,420]},
    'kreslo':{name:'Kreslo', acc:'Kresloni', g:'jihoz', img:'img/kreslo.webp', audio:'audio/kreslo.mp3', top:'audio/t_kreslo.mp3', qoy:'audio/q_kreslo.mp3', at:[1090,590,220]},
    'gilam':{name:'Gilam', acc:'Gilamni', v:'yoz', g:'jihoz', img:'img/gilam.webp', audio:'audio/gilam.mp3', top:'audio/t_gilam.mp3', qoy:'audio/q_gilam.mp3', at:[690,700,480], z:1},
    'parda':{name:'Parda', acc:'Pardani', v:'os', g:'jihoz', img:'img/parda.webp', audio:'audio/parda.mp3', top:'audio/t_parda.mp3', qoy:'audio/q_parda.mp3', at:[215,235,420], z:2},
    'soat':{name:'Soat', acc:'Soatni', v:'os', g:'jihoz', img:'img/soat.webp', audio:'audio/soat.mp3', top:'audio/t_soat.mp3', qoy:'audio/q_soat.mp3', at:[470,200,120]},
    'televizor':{name:'Televizor', acc:'Televizorni', g:'jihoz', img:'img/televizor.webp', audio:'audio/televizor.mp3', top:'audio/t_televizor.mp3', qoy:'audio/q_televizor.mp3', at:[800,250,250]},
    'muzlatgich':{name:'Muzlatgich', acc:'Muzlatgichni', g:'jihoz', img:'img/muzlatgich.webp', audio:'audio/muzlatgich.mp3', top:'audio/t_muzlatgich.mp3', qoy:'audio/q_muzlatgich.mp3', at:[1300,450,170]},
    'gaz':{name:'Gaz plita', acc:'Gaz plitani', g:'jihoz', img:'img/gaz.webp', audio:'audio/gaz.mp3', top:'audio/t_gaz.mp3', qoy:'audio/q_gaz.mp3', at:[1490,480,190]},
    'kir':{name:'Kir yuvish mashinasi', acc:'Kir yuvish mashinasini', g:'jihoz', img:'img/kir.webp', audio:'audio/kir.mp3', top:'audio/t_kir.mp3', qoy:'audio/q_kir.mp3', at:[1260,700,190]},
    'kitob-javon':{name:'Kitob javoni', acc:'Kitob javonini', g:'jihoz', img:'img/kitob-javon.webp', audio:'audio/kitob-javon.mp3', top:'audio/t_kitob-javon.mp3', qoy:'audio/q_kitob-javon.mp3', at:[470,440,200]},
    'changyutgich':{name:'Changyutgich', acc:'Changyutgichni', g:'jihoz', img:'img/changyutgich.webp', audio:'audio/changyutgich.mp3', top:'audio/t_changyutgich.mp3', qoy:'audio/q_changyutgich.mp3', at:[900,690,145]},
    'sovutgich':{name:'Sovutgich', acc:'Sovutgichni', v:'o‘rnat', g:'jihoz', img:'img/sovutgich.webp', audio:'audio/sovutgich.mp3', top:'audio/t_sovutgich.mp3', qoy:'audio/q_sovutgich.mp3', at:[1510,190,280]}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift', order:'pool', bg:'img/bg-xona.webp'},
    {type:'task', mode:'fonarik', title:'Topshiriq', icon:'🔦', n:5, bg:'img/bg-xona.webp',
     text:{start:'Xona qorong‘i. Fonarik bilan jihozlarni top!', fin:'Barakalla! Endi chiroqni yoqamiz!'},
     audio:{start:'audio/f_start.mp3', fin:'audio/f_fin.mp3'}},
    {type:'play', mode:'jihozla', title:'O‘ynaymiz', icon:'🛋️', n:6, bg:'img/bg-xona.webp',
     text:{start:'Xona bo‘m-bo‘sh. Keling, xonani jihozlaymiz!', fin:'Barakalla! Xona juda chiroyli bo‘ldi!'},
     audio:{start:'audio/j_start.mp3', fin:'audio/j_fin.mp3'}}
  ]
};
