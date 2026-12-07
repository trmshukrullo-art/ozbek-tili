/* TAYYORLOV GURUHI — Yovvoyi hayvonlar: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   HAR O‘YINDA YANGI RESURSLAR: 14 ta yovvoyi hayvondan 6 tasi tasodifiy o‘rganiladi, keyingi bosqichlar avval shularni oladi.
   Fonlar — Kognitiv testlar fonlari: o‘rmon (o‘rganish, o‘yin), bahorgi bog‘ (topshiriq), tungi o‘rmon (o‘yinda "tun").
   1) O‘rganamiz — sovg‘a qutisidan hayvon chiqadi, nomi aytiladi.
   2) Topshiriq — Uyiga olib bor (uy): pastda ikki katta manzara — O‘rmon va Issiq o‘lka; tepada hayvon chiqadi ("Sher qayerda yashaydi?"),
      bola uni o‘z uyiga sudraydi yoki uyni bosadi — hayvon sakrab borib ichkariga yugurib kiradi va o‘sha yerda
      qimirlab yashab qoladi: "Sher. Issiq o‘lkalarda yashaydi." Faqat 1-bosqichda o‘rganilgan 6 ta hayvon chiqadi.
      g: ormon — ayiq, bo‘ri, tulki, kiyik; issiq — sher, fil, jirafa, zebra, maymun, begemot, karkidon, timsoh;
      ilon va yo‘lbars (g:'x') ikkala joyda ham yashagani uchun bu bosqichda chiqmaydi.
   3) O‘ynaymiz — Qaysi hayvon yo‘qoldi? (yoqoldi): hayvonlar chetdan yugurib keladi — "Yaxshilab qara, eslab qol!"; tun tushadi —
      "Ko‘zingni yum!"; bittasi qochib ketadi, o‘rnida chang qoladi; tong otadi — "Qaysi hayvon yo‘qoldi?" — bola 3 kartadan topadi,
      qochgan hayvon sakrab qaytib keladi: "Mana, u qaytib keldi!" (3, 4, 5 ta hayvon — xotira mashqi).
   Rasmlar: saytdagi images/yovvoyi-hayvonlar + GPT (ChatGPT brauzerda: o‘rmon va savanna manzarasi).
   Ovozlar: ElevenLabs Mirjalol (eleven_v4), lotin matn: _oyin-src/yovvoyi-hayvonlar/audio (manba — take/). */
window.GAME={
  title:'Yovvoyi hayvonlar',
  grade:0, subject:'biologiya', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/sher.webp'}, {img:'img/fil.webp'}, {img:'img/zebra.webp'}, {img:'img/tulki.webp'}, {img:'img/maymun.webp'}, {img:'img/jirafa.webp'}],
  bg:'img/bg-ormon.webp',
  pool:{mix:{ormon:3, issiq:3}},
  toys:{
    'ayiq':{name:'Ayiq', g:'ormon', img:'img/ayiq.webp', audio:'audio/ayiq.mp3'},
    'bori':{name:'Bo‘ri', g:'ormon', img:'img/bori.webp', audio:'audio/bori.mp3'},
    'tulki':{name:'Tulki', g:'ormon', img:'img/tulki.webp', audio:'audio/tulki.mp3'},
    'kiyik':{name:'Kiyik', g:'ormon', img:'img/kiyik.webp', audio:'audio/kiyik.mp3'},
    'sher':{name:'Sher', g:'issiq', img:'img/sher.webp', audio:'audio/sher.mp3'},
    'fil':{name:'Fil', g:'issiq', img:'img/fil.webp', audio:'audio/fil.mp3'},
    'jirafa':{name:'Jirafa', g:'issiq', img:'img/jirafa.webp', audio:'audio/jirafa.mp3'},
    'zebra':{name:'Zebra', g:'issiq', img:'img/zebra.webp', audio:'audio/zebra.mp3'},
    'maymun':{name:'Maymun', g:'issiq', img:'img/maymun.webp', audio:'audio/maymun.mp3'},
    'begemot':{name:'Begemot', g:'issiq', img:'img/begemot.webp', audio:'audio/begemot.mp3'},
    'karkidon':{name:'Karkidon', g:'issiq', img:'img/karkidon.webp', audio:'audio/karkidon.mp3'},
    'timsoh':{name:'Timsoh', g:'issiq', img:'img/timsoh.webp', audio:'audio/timsoh.mp3'},
    'ilon':{name:'Ilon', g:'x', img:'img/ilon.webp', audio:'audio/ilon.mp3'},
    'yolbars':{name:'Yo‘lbars', g:'x', img:'img/yolbars.webp', audio:'audio/yolbars.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift', order:'pool', bg:'img/bg-ormon.webp'},
    {type:'task', mode:'uy', title:'Topshiriq', icon:'🏡', n:6, bg:'img/bg-bahor.webp',
     bins:{ormon:{name:'O‘rmonda', img:'img/b-ormon.webp', audio:'audio/bu_ormon.mp3'},
           issiq:{name:'Issiq o‘lkalarda', img:'img/b-issiq.webp', audio:'audio/bu_issiq.mp3'}},
     q:'{n} qayerda yashaydi?', qAudio:'audio/q_qayerda.mp3',
     text:{start:'Hayvonlarni o‘z uyiga olib bor!', fin:'Barakalla! Hamma hayvon uyiga yetib keldi!'},
     audio:{start:'audio/u_start.mp3', fin:'audio/u_fin.mp3'}},
    {type:'play', mode:'yoqoldi', title:'O‘ynaymiz', icon:'🌙', counts:[3,4,5], bg:'img/bg-ormon.webp', night:'img/bg-tun.webp',
     text:{qara:'Yaxshilab qara, eslab qol!', yum:'Ko‘zingni yum!', kim:'Qaysi hayvon yo‘qoldi?'},
     audio:{qara:'audio/y_qara.mp3', yum:'audio/y_yum.mp3', kim:'audio/y_kim.mp3', keldi:'audio/y_keldi.mp3'}}
  ]
};
