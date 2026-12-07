/* TAYYORLOV GURUHI — Kasblar: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   HAR O‘YINDA YANGI RESURSLAR: 8 ta kasbdan 6 tasi tasodifiy o‘rganiladi, keyingi bosqichlar avval shularni oladi.
   Fonlar — Kognitiv testlar fonlari: shahar (o‘rganish, o‘yin), bahorgi bog‘ (topshiriq).
   1) O‘rganamiz — sovg‘a qutisidan kasb egasi chiqadi, nomi aytiladi.
   2) Topshiriq — Unga nima kerak? (mos): tepada kasb egasi ("Oshpaz. Unga nima kerak?"), pastda 3 ta narsa;
      bola uning ish quroli yoki ish joyidagi narsani topadi (kastryulka, igna, g‘isht, ukol...).
   3) O‘ynaymiz — Kim yordam beradi? (vaziyat): chapda vaziyat rasmi ("Uy yonyapti! Kim yordam beradi?"),
      o‘ngda 3 ta kasb egasi; bola to‘g‘risini rasmga sudraydi yoki bosadi, natija gapi aytiladi (5 ta vaziyat).
   Rasmlar: saytdagi images/kasblar + GPT (ChatGPT brauzerda: 8 ta vaziyat sahnasi).
   Ovozlar: ElevenLabs Mirjalol (eleven_v4), lotin matn: _oyin-src/kasblar/audio (manba — take/). */
window.GAME={
  title:'Kasblar',
  grade:0, subject:'biologiya', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/samolyot.webp'}, {img:'img/kastryulka.webp'}, {img:'img/igna.webp'}, {img:'img/gisht.webp'}, {img:'img/ukol.webp'}, {img:'img/shlang.webp'}],
  bg:'img/bg-shahar.webp',
  pool:{mix:{kasb:6}, need:{who:5}},
  toys:{
    'shifokor':{name:'Shifokor', g:'kasb', img:'img/shifokor.webp', audio:'audio/shifokor.mp3', asbob:'ukol'},
    'oshpaz':{name:'Oshpaz', g:'kasb', img:'img/oshpaz.webp', audio:'audio/oshpaz.mp3', asbob:'kastryulka'},
    'tikuvchi':{name:'Tikuvchi', g:'kasb', img:'img/tikuvchi.webp', audio:'audio/tikuvchi.mp3', asbob:'igna'},
    'quruvchi':{name:'Quruvchi', g:'kasb', img:'img/quruvchi.webp', audio:'audio/quruvchi.mp3', asbob:'gisht'},
    'oqituvchi':{name:'O‘qituvchi', g:'kasb', img:'img/oqituvchi.webp', audio:'audio/oqituvchi.mp3', asbob:'doska'},
    'ot-ochiruvchi':{name:'O‘t o‘chiruvchi', g:'kasb', img:'img/ot-ochiruvchi.webp', audio:'audio/ot-ochiruvchi.mp3', asbob:'shlang'},
    'haydovchi':{name:'Haydovchi', g:'kasb', img:'img/haydovchi.webp', audio:'audio/haydovchi.mp3', asbob:'avtobus'},
    'uchuvchi':{name:'Uchuvchi', g:'kasb', img:'img/uchuvchi.webp', audio:'audio/uchuvchi.mp3', asbob:'samolyot'},

    'ukol':{name:'Ukol', g:'narsa', img:'img/ukol.webp', audio:'audio/ukol.mp3'},
    'kastryulka':{name:'Kastryulka', g:'narsa', img:'img/kastryulka.webp', audio:'audio/kastryulka.mp3'},
    'igna':{name:'Igna', g:'narsa', img:'img/igna.webp', audio:'audio/igna.mp3'},
    'gisht':{name:'G‘isht', g:'narsa', img:'img/gisht.webp', audio:'audio/gisht.mp3'},
    'doska':{name:'Doska', g:'narsa', img:'img/doska.webp', audio:'audio/doska.mp3'},
    'shlang':{name:'Shlang', g:'narsa', img:'img/shlang.webp', audio:'audio/shlang.mp3'},
    'avtobus':{name:'Avtobus', g:'narsa', img:'img/avtobus.webp', audio:'audio/avtobus.mp3'},
    'samolyot':{name:'Samolyot', g:'narsa', img:'img/samolyot.webp', audio:'audio/samolyot.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift', order:'pool', bg:'img/bg-shahar.webp'},
    {type:'task', mode:'mos', title:'Topshiriq', icon:'🧰', key:'asbob', n:5, sayName:true, bg:'img/bg-bahor.webp',
     q:'{n}. Unga nima kerak?', qAudio:'audio/q_kerak.mp3'},
    {type:'play', mode:'vaziyat', title:'O‘ynaymiz', icon:'🆘', n:5, anim:'hop', bg:'img/bg-shahar.webp',
     list:[
      {img:'img/v-yongin.webp', who:'ot-ochiruvchi', text:'Uy yonyapti! Kim yordam beradi?', audio:'audio/v_yongin.mp3', doneT:'Olovni o‘chiradi!', done:'audio/d_yongin.mp3'},
      {img:'img/v-kasal.webp', who:'shifokor', text:'Bola kasal bo‘lib qoldi. Kim yordam beradi?', audio:'audio/v_kasal.mp3', doneT:'Bolani davolaydi!', done:'audio/d_kasal.mp3'},
      {img:'img/v-sinf.webp', who:'oqituvchi', text:'Sinfda dars boshlanadi. Kim dars beradi?', audio:'audio/v_sinf.mp3', doneT:'Dars beradi!', done:'audio/d_sinf.mp3'},
      {img:'img/v-bekat.webp', who:'haydovchi', text:'Bolalar bekatda kutyapti. Kim olib boradi?', audio:'audio/v_bekat.mp3', doneT:'Avtobusni haydaydi!', done:'audio/d_bekat.mp3'},
      {img:'img/v-koylak.webp', who:'tikuvchi', text:'Ko‘ylak yirtilib qoldi. Kim yordam beradi?', audio:'audio/v_koylak.mp3', doneT:'Ko‘ylakni tikadi!', done:'audio/d_koylak.mp3'},
      {img:'img/v-ovqat.webp', who:'oshpaz', text:'Qizcha och qoldi. Kim ovqat pishiradi?', audio:'audio/v_ovqat.mp3', doneT:'Ovqat pishiradi!', done:'audio/d_ovqat.mp3'},
      {img:'img/v-qurilish.webp', who:'quruvchi', text:'Bu yerga yangi uy kerak. Kim uy quradi?', audio:'audio/v_qurilish.mp3', doneT:'Uy quradi!', done:'audio/d_qurilish.mp3'},
      {img:'img/v-aeroport.webp', who:'uchuvchi', text:'Samolyot uchishga tayyor. Kim uni boshqaradi?', audio:'audio/v_aeroport.mp3', doneT:'Samolyotni uchiradi!', done:'audio/d_aeroport.mp3'}
     ]}
  ]
};
