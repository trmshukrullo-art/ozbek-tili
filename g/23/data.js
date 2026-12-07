/* TAYYORLOV GURUHI — Sport: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   HAR O‘YINDA YANGI RESURSLAR: 13 ta sport turidan 6 tasi tasodifiy o‘rganiladi. Rasmlar — saytdagi images/sport, anjomlar va maydonlar
   ChatGPT da chizilgan, raqiblar saytdagi suratlardan kesilgan (sport/img-gpt, raqiblar.py; kort, savat, stol, hovuz, muz — fonlar.py SVG qo‘shadi).
   1) O‘rganamiz — sovg‘a qutisidan sport turi chiqadi, nomi aytiladi.
   2) Topshiriq — Sportchiga anjom ber (oshpaz): "Futbol uchun nima kerak?" — patnisdagi 3 ta anjomdan to‘g‘risini bolaga beradi, anjom nomi aytiladi (nomi: e_*.mp3).
   3) O‘ynaymiz — Sport bayrami (bayram): "Futbolni top!" — rasmni topadi, so‘ng shu sportda raqibga qarshi o‘ynaydi (darvozabon, tennischi, poyga...).
   Ovozlar: ElevenLabs Mirjalol (eleven_v4), lotin matn: _oyin-src/sport/audio (manba — take/sport-v4.mp3). */
window.GAME={
  title:'Sport',
  grade:0, subject:'kimyo', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/futbol-top.webp'}, {img:'img/e-basketbol.webp'}, {img:'img/e-voleybol.webp'}, {img:'img/e-boks.webp'}, {img:'img/e-tennis.webp'}, {img:'img/e-xokkey.webp'}],
  bg:'img/bg-zal.webp', decor:false,
  pool:{mix:{sport:6}, need:{}, apart:[['tennis','badminton']]},
  toys:{
    'futbol':{name:'Futbol', acc:'Futbolni', g:'sport', img:'img/futbol.webp', anjom:'img/futbol-top.webp', audio:'audio/futbol.mp3', want:'audio/n_futbol.mp3', nomi:'audio/e_futbol.mp3', top:'audio/t_futbol.mp3',
      act:{text:'To‘pni darvozaga tep!', audio:'audio/a_futbol.mp3', t:'gol', bg:'img/bg-futbol.webp', img:'img/futbol-top.webp', w:170, from:[960,800], goal:[470,215,1450,560], lift:60, rv:{img:'img/darvozabon.webp', av:'img/av-darvozabon.webp', w:170, y:400, x:[600,1320], save:165}}},
    'basketbol':{name:'Basketbol', acc:'Basketbolni', g:'sport', img:'img/basketbol.webp', anjom:'img/e-basketbol.webp', audio:'audio/basketbol.mp3', want:'audio/n_basketbol.mp3', nomi:'audio/e_basketbol.mp3', top:'audio/t_basketbol.mp3',
      act:{text:'To‘pni savatga tashla!', audio:'audio/a_basketbol.mp3', t:'gol', bg:'img/bg-basket.webp', img:'img/e-basketbol.webp', w:160, from:[420,740], hoop:[1180,420], lift:260, rv:{img:'img/r-bola.webp', av:'img/av-bola.webp', w:215, at:[830,640], jump:230}}},
    'voleybol':{name:'Voleybol', acc:'Voleybolni', g:'sport', img:'img/voleybol.webp', anjom:'img/e-voleybol.webp', audio:'audio/voleybol.mp3', want:'audio/n_voleybol.mp3', nomi:'audio/e_voleybol.mp3', top:'audio/t_voleybol.mp3',
      act:{text:'To‘pni to‘rdan oshir!', audio:'audio/a_voleybol.mp3', t:'ralli', bg:'img/bg-voley.webp', img:'img/e-voleybol.webp', w:125, lift:300, ace:[[1010,700],[1120,760]], me:[230,430,600,620], to:[1080,380,1260,480], bat:{img:'img/bola.webp', w:190, dy:120}, rv:{img:'img/r-voley.webp', av:'img/av-voley.webp', w:360, at:[1330,560], dx:-170, dy:-150}}},
    'tennis':{name:'Tennis', acc:'Tennisni', g:'sport', img:'img/tennis.webp', anjom:'img/e-tennis.webp', audio:'audio/tennis.mp3', want:'audio/n_tennis.mp3', nomi:'audio/e_tennis.mp3', top:'audio/t_tennis.mp3',
      act:{text:'To‘pni raketka bilan ur!', audio:'audio/a_tennis.mp3', t:'ralli', bg:'img/bg-kort.webp', img:'img/tennis-top.webp', w:80, lift:210, ace:[[1040,700],[1130,770],[1010,620]], me:[200,330,600,680], to:[1120,400,1380,600], bat:{img:'img/raketka.webp', w:270, dx:-45, dy:55}, rv:{img:'img/r-tennis.webp', av:'img/av-tennis.webp', w:280, at:[1370,560], dx:-90, dy:-110}}},
    'badminton':{name:'Badminton', acc:'Badmintonni', g:'sport', img:'img/badminton.webp', anjom:'img/e-badminton.webp', audio:'audio/badminton.mp3', want:'audio/n_badminton.mp3', nomi:'audio/e_badminton.mp3', top:'audio/t_badminton.mp3',
      act:{text:'Volanni ur!', audio:'audio/a_badminton.mp3', t:'ralli', bg:'img/bg-kort.webp', img:'img/volan.webp', w:95, lift:290, ms:1850, ace:[[1000,720],[1090,780],[980,640]], me:[200,300,600,660], to:[1060,380,1300,560], bat:{img:'img/raketka-b.webp', w:280, dx:-60, dy:75}, rv:{img:'img/r-badminton.webp', av:'img/av-badminton.webp', w:400, at:[1400,570], dx:-165, dy:-50}}},
    'stol-tennisi':{name:'Stol tennisi', acc:'Stol tennisini', g:'sport', img:'img/stol-tennisi.webp', anjom:'img/e-stol-tennisi.webp', audio:'audio/stol-tennisi.mp3', want:'audio/n_stol-tennisi.mp3', nomi:'audio/e_stol-tennisi.mp3', top:'audio/t_stol-tennisi.mp3',
      act:{text:'To‘pni qaytar!', audio:'audio/a_stol-tennisi.mp3', t:'ralli', bg:'img/bg-stol.webp', img:'img/stol-top.webp', w:58, lift:130, ace:[[1080,540],[1150,610],[1020,580]], me:[190,300,480,600], to:[1230,380,1330,500], bat:{img:'img/raketka-s.webp', w:200, dx:-25, dy:25}, rv:{img:'img/r-stol.webp', av:'img/av-stol.webp', w:290, at:[1500,600], dx:-130, dy:-60}}},
    'boks':{name:'Boks', acc:'Boksni', g:'sport', img:'img/boks.webp', anjom:'img/e-boks.webp', audio:'audio/boks.mp3', want:'audio/n_boks.mp3', nomi:'audio/e_boks.mp3', top:'audio/t_boks.mp3',
      act:{text:'Qopni mushtla!', audio:'audio/a_boks.mp3', t:'nur', win:5, bg:'img/bg-zal.webp', osma:1, obj:{img:'img/qop.webp', at:[560,425,230]}, spots:[[50,40],[50,62],[30,78],[70,78],[50,92]], hit:{img:'img/e-boks.webp', w:230, from:[230,800], dx:40, dy:30}, rv:{img:'img/r-boks.webp', av:'img/av-bola.webp', at:[1400,560,290], bag:[1110,330,170]}}},
    'karate':{name:'Karate', acc:'Karateni', g:'sport', img:'img/karate.webp', anjom:'img/e-karate.webp', audio:'audio/karate.mp3', want:'audio/n_karate.mp3', nomi:'audio/e_karate.mp3', top:'audio/t_karate.mp3',
      act:{text:'Taxtani sindir!', audio:'audio/a_karate.mp3', t:'taxta', win:5, bg:'img/bg-zal.webp', img:'img/taxta.webp', end:'img/taxta-singan.webp', w:230, rv:{img:'img/r-karate.webp', av:'img/av-karate.webp', at:[1400,590,440]}}},
    'kurash':{name:'Kurash', acc:'Kurashni', g:'sport', img:'img/kurash.webp', anjom:'img/e-kurash.webp', audio:'audio/kurash.mp3', want:'audio/n_kurash.mp3', nomi:'audio/e_kurash.mp3', top:'audio/t_kurash.mp3',
      act:{text:'Raqibni yiqit!', audio:'audio/a_kurash.mp3', t:'tort', win:2, bg:'img/bg-zal.webp', img:'img/kurashchilar.webp', at:[800,520,560], rv:{av:'img/av-kurash.webp'}}},
    'qilichbozlik':{name:'Qilichbozlik', acc:'Qilichbozlikni', g:'sport', img:'img/qilichbozlik.webp', anjom:'img/e-qilichbozlik.webp', audio:'audio/qilichbozlik.mp3', want:'audio/n_qilichbozlik.mp3', nomi:'audio/e_qilichbozlik.mp3', top:'audio/t_qilichbozlik.mp3',
      act:{text:'Nishonga qilich tekkiz!', audio:'audio/a_qilichbozlik.mp3', t:'nur', win:5, bg:'img/bg-zal.webp', obj:{img:'img/r-qilich.webp', at:[1200,560,640]}, spots:[[62,14],[66,38],[82,36],[92,18],[65,56]], men:{img:'img/q-men.webp', at:[470,560,610], tip:[300,-130]}, rv:{av:'img/av-qilich.webp'}}},
    'shaxmat':{name:'Shaxmat', acc:'Shaxmatni', g:'sport', img:'img/shaxmat.webp', anjom:'img/e-shaxmat.webp', audio:'audio/shaxmat.mp3', want:'audio/n_shaxmat.mp3', nomi:'audio/e_shaxmat.mp3', top:'audio/t_shaxmat.mp3',
      act:{text:'Otni yurgiz!', audio:'audio/a_shaxmat.mp3', t:'shax', win:4, bg:'img/bg-zal.webp', img:'img/ot.webp', w:88, board:{x:335, y:160, c:6, r:4, s:165}, rv:{av:'img/av-shaxmat.webp'}}},
    'suzish':{name:'Suzish', acc:'Suzishni', g:'sport', img:'img/suzish.webp', anjom:'img/e-suzish.webp', audio:'audio/suzish.mp3', want:'audio/n_suzish.mp3', nomi:'audio/e_suzish.mp3', top:'audio/t_suzish.mp3',
      act:{text:'Suzuvchini marraga yetkaz!', audio:'audio/a_suzish.mp3', t:'suz', bg:'img/bg-hovuz.webp', img:'img/suzuvchi.webp', w:330, x0:230, x1:1370, y:750, rv:{img:'img/r-suzuvchi.webp', av:'img/av-suzuvchi.webp', y:610}}},
    'xokkey':{name:'Xokkey', acc:'Xokkeyni', g:'sport', img:'img/xokkey.webp', anjom:'img/e-xokkey.webp', audio:'audio/xokkey.mp3', want:'audio/n_xokkey.mp3', nomi:'audio/e_xokkey.mp3', top:'audio/t_xokkey.mp3',
      act:{text:'Shaybani darvozaga ur!', audio:'audio/a_xokkey.mp3', t:'gol', bg:'img/bg-muz.webp', img:'img/shayba.webp', w:125, from:[960,800], flat:1, goal:[470,215,1450,560], bat:{img:'img/tayoq.webp', w:290, dx:130, dy:-85}, rv:{img:'img/r-xokkey.webp', av:'img/av-xokkey.webp', w:330, y:430, x:[620,1300], save:185}}}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift', order:'pool', bg:'img/bg-zal.webp'},
    {type:'task', mode:'oshpaz', title:'Topshiriq', icon:'🥊', n:5, bg:'img/bg-zal.webp', q:'{n} uchun nima kerak?', pic:'anjom', show:[1240,320],
     chef:{img:'img/bola.webp', at:[340,520,780], hand:[340,500], thanks:'audio/rahmat.mp3'},
     text:{start:'Sportchilar mashg‘ulotga keldi. Ularga kerakli anjomni ber!', fin:'Barakalla! Hamma sportchilar tayyor!'},
     audio:{start:'audio/a2_start.mp3', fin:'audio/a2_fin.mp3'}},
    {type:'play', mode:'bayram', title:'O‘ynaymiz', icon:'🏆', n:5, me:'img/av-men.webp', bg:'img/bg-zal.webp',
     text:{start:'Sport bayrami boshlandi! Qani, ketdik!', fin:'Barakalla! Sen haqiqiy sportchisan!'},
     audio:{start:'audio/b3_start.mp3', fin:'audio/b3_fin.mp3'}}
  ]
};
