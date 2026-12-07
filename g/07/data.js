/* KATTA GURUH — Muloqot: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   1) O‘rganamiz — sovg‘a qutisidan muloqot so‘zi chiqadi, aytiladi (12 ta, javon 2 qator).
   2) Topshiriq — To‘g‘ri / Noto‘g‘ri: rasm chiqadi, so‘z aytiladi; mos bo‘lsa 👍, bo‘lmasa 👎.
   3) O‘ynaymiz — kun hikoyasi: tongdan kechgacha 6 lavha; vaziyat aytiladi, ikki gap pufagidan mosini bosish. */
window.GAME={
  title:'Muloqot',
  grade:0, subject:'tarbiya', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{emoji:'💬'}, {emoji:'👋'}, {emoji:'🙏'}, {emoji:'😊'}, {emoji:'🌟'}, {emoji:'⭐'}],
  toys:{
    'assalomu-alaykum':{name:'Assalomu alaykum', img:'img/assalomu-alaykum.webp', audio:'audio/assalomu_alaykum.mp3', q:'Odam bilan uchrashganda qanday salomlashasiz?', qa:'audio/Odam_bilan.mp3'},
    'xush-kelibsiz':{name:'Xush kelibsiz', img:'img/xush-kelibsiz.webp', audio:'audio/xush_kelibsiz.mp3', q:'Mehmon kelganda qanday kutib olasiz?', qa:'audio/Mehmon_kelganda.mp3'},
    'xayrli-tong':{name:'Xayrli tong', img:'img/xayrli-tong.webp', audio:'audio/xayrli_tong.mp3', q:'Ertalab uchrashganda nima deysiz?', qa:'audio/Ertalab_uchrashganda.mp3'},
    'rahmat':{name:'Rahmat', img:'img/rahmat.webp', audio:'audio/rahmat.mp3', q:'Kimdir sizga yordam berganda nima deysiz?', qa:'audio/Kimdir_sizga.mp3'},
    'arzimaydi':{name:'Arzimaydi', img:'img/arzimaydi.webp', audio:'audio/arzimaydi.mp3', q:'Sizga rahmat aytishganda nima deysiz?', qa:'audio/Sizga_rahmat_aytishganda.mp3'},
    'iltimos':{name:'Iltimos', img:'img/iltimos.webp', audio:'audio/iltimos.mp3', q:'Biror narsa so‘rayotganda qanday murojaat qilasiz?', qa:'audio/Biror_narsa_sorayotganda.mp3'},
    'kechirasiz':{name:'Kechirasiz', img:'img/kechirasiz.webp', audio:'audio/kechirasiz.mp3', q:'Biror xato qilib qo‘ysangiz nima deysiz?', qa:'audio/Biror_xato_qilib.mp3'},
    'marhamat':{name:'Marhamat', img:'img/marhamat.webp', audio:'audio/marhamat.mp3', q:'Biror narsani uzatayotganda nima deysiz?', qa:'audio/Biror_narsani_uzatayotganda.mp3'},
    'tushundim':{name:'Tushundim', img:'img/tushundim.webp', audio:'audio/tushundim.mp3', q:'O‘qituvchining gapini tushunganingizda nima deysiz?', qa:'audio/Oqituvchining_gapini.mp3'},
    'korishguncha':{name:'Ko‘rishguncha', img:'img/korishguncha.webp', audio:'audio/korishguncha.mp3', q:'Do‘stingiz bilan vaqtincha xayrlashayotganda nima deysiz?', qa:'audio/Dostingiz_bilan.mp3'},
    'salomat-boling':{name:'Salomat bo‘ling', img:'img/salomat-boling.webp', audio:'audio/salomat_boling.mp3', q:'Biron kishiga salomatlik tilash uchun nima deysiz?', qa:'audio/Kasal_odam_bilan.mp3'},
    'xayrli-tun':{name:'Xayrli tun', img:'img/xayrli-tun.webp', audio:'audio/xayrli_tun.mp3', q:'Kechqurun uxlayotganda qanday tilak bildirasiz?', qa:'audio/Kechqurun_uxlayotganda.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift',
     order:['assalomu-alaykum', 'xush-kelibsiz', 'xayrli-tong', 'rahmat', 'arzimaydi', 'iltimos', 'kechirasiz', 'marhamat', 'tushundim', 'korishguncha', 'salomat-boling', 'xayrli-tun']},
    {type:'task', mode:'yn', title:'Topshiriq', icon:'👍', q:'Mos keladimi?', yes:'To‘g‘ri', no:'Noto‘g‘ri',
     rounds:[
       {p:'xayrli-tun', s:'xayrli-tun'},
       {p:'xayrli-tong', s:'xayrli-tun'},
       {p:'rahmat', s:'rahmat'},
       {p:'assalomu-alaykum', s:'korishguncha'},
       {p:'xush-kelibsiz', s:'xush-kelibsiz'},
       {p:'kechirasiz', s:'rahmat'}
     ]},
    {type:'play', mode:'hikoya', title:'O‘ynaymiz', icon:'🌅',
     rounds:[
       {e:'🌅', title:'Tong otdi!', sky:'tong', t:'xayrli-tong', a:'xayrli-tun'},
       {e:'🧑‍🏫', title:'Bog‘chaga keldik', sky:'kun', t:'assalomu-alaykum', a:'korishguncha'},
       {e:'🧸', title:'Do‘sting yordam berdi', sky:'kun', t:'rahmat', a:'kechirasiz'},
       {e:'🚪', title:'Mehmon keldi!', sky:'uy', t:'xush-kelibsiz', a:'xayrli-tun'},
       {e:'👋', title:'Do‘sting uyiga ketyapti', sky:'kun', t:'korishguncha', a:'assalomu-alaykum'},
       {e:'🌙', title:'Uxlash vaqti', sky:'tun', t:'xayrli-tun', a:'xayrli-tong'}
     ]}
  ]
};
