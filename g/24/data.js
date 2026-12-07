/* TAYYORLOV GURUHI — Transport: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   HAR O‘YINDA YANGI RESURSLAR: 16 ta transportdan 6 tasi (3 ta yerda, 3 ta suv/osmondagi) tasodifiy o‘rganiladi.
   Rasmlar — saytdagi images/transport; sahna fonlari — transport/img-gpt/fonlar.py (bor bo‘yalgan fonlar + SVG).
   1) O‘rganamiz — sovg‘a qutisidan transport chiqadi, nomi aytiladi.
   2) Topshiriq — Yer, suv, osmon (yersuv): transportni yo‘lga, dengizga yoki osmonga qo‘yadi, u o‘sha yerda yurib turadi.
   3) O‘ynaymiz — Yordamga shoshil (shoshil): "Uy yonyapti! Kimni chaqiramiz?" — kerakli transportni tanlaydi, u kelib ishni bajaradi.
   Ovozlar: ElevenLabs Mirjalol (eleven_v4), lotin matn: _oyin-src/transport/audio (manba — take/transport-v4.mp3). */
window.GAME={
  title:'Transport',
  grade:0, subject:'kimyo', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/avtobus.webp'}, {img:'img/samolyot.webp'}, {img:'img/kema.webp'}, {img:'img/vertolyot.webp'}, {img:'img/yongin.webp'}, {img:'img/traktor.webp'}],
  bg:'img/bg-shahar.webp', decor:false,
  pool:{mix:{yer:3, boshqa:3}, need:{ish:5}, apart:[['metro','poezd']]},
  toys:{
    'avtobus':{name:'Avtobus', g:'yer', env:'yer', img:'img/avtobus.webp', audio:'audio/avtobus.mp3', ask:'audio/q_avtobus.mp3', ish:1,
      job:{text:'Bolalar bog‘chaga borishi kerak! Kimni chaqiramiz?', audio:'audio/j_avtobus.mp3', t:'ol', bg:'img/bg-shahar.webp', vic:[{img:'img/uka.webp', at:[230,440,190]}, {img:'img/singil.webp', at:[450,440,230]}], stop:[960,400,580], no:['mikroavtobus','avtomobil','metro','poezd','velosiped','mototsikl']}},
    'avtomobil':{name:'Avtomobil', g:'yer', env:'yer', img:'img/avtomobil.webp', audio:'audio/avtomobil.mp3', ask:'audio/q_avtomobil.mp3'},
    'kema':{name:'Kema', g:'boshqa', env:'suv', size:340, img:'img/kema.webp', audio:'audio/kema.mp3', ask:'audio/q_kema.mp3', ish:1,
      job:{text:'Katta yuklarni dengizdan olib o‘tish kerak! Kimni chaqiramiz?', audio:'audio/j_kema.mp3', t:'ol', bg:'img/bg-dengiz.webp', vic:[{img:'img/quti.webp', at:[330,490,130]}, {img:'img/quti.webp', at:[475,495,130]}, {img:'img/quti.webp', at:[620,490,130]}], stop:[1120,520,620], no:['qayiq','samolyot','vertolyot']}},
    'metro':{name:'Metro', g:'yer', env:'yer', lane:'rels', drive:'img/metro-y.webp', size:250, img:'img/metro.webp', audio:'audio/metro.mp3', ask:'audio/q_metro.mp3'},
    'mikroavtobus':{name:'Mikroavtobus', g:'yer', env:'yer', img:'img/mikroavtobus.webp', audio:'audio/mikroavtobus.mp3', ask:'audio/q_mikroavtobus.mp3'},
    'mototsikl':{name:'Mototsikl', g:'yer', env:'yer', size:210, img:'img/mototsikl.webp', audio:'audio/mototsikl.mp3', ask:'audio/q_mototsikl.mp3'},
    'poezd':{name:'Poyezd', g:'yer', env:'yer', lane:'rels', img:'img/poezd.webp', audio:'audio/poezd.mp3', ask:'audio/q_poezd.mp3'},
    'qayiq':{name:'Qayiq', g:'boshqa', env:'suv', img:'img/qayiq.webp', audio:'audio/qayiq.mp3', ask:'audio/q_qayiq.mp3', ish:1,
      job:{text:'Kuchukcha orolda qolib ketdi! Kimni chaqiramiz?', audio:'audio/j_qayiq.mp3', t:'ol', bg:'img/bg-dengiz.webp', vic:[{img:'img/kuchukcha.webp', at:[520,440,190]}], stop:[1080,620,480], no:['kema','vertolyot']}},
    'samolyot':{name:'Samolyot', g:'boshqa', env:'osmon', size:380, img:'img/samolyot.webp', audio:'audio/samolyot.mp3', ask:'audio/q_samolyot.mp3', ish:1,
      job:{text:'Sayohatchilar uzoq yurtga uchmoqchi! Kimni chaqiramiz?', audio:'audio/j_samolyot.mp3', t:'ol', bg:'img/bg-aeroport.webp', vic:[{img:'img/aka.webp', at:[190,500,170]}, {img:'img/opa.webp', at:[360,500,165]}, {img:'img/jomadon.webp', at:[500,570,120]}], stop:[1030,470,700], from:[2250,-200], out:[-500,-150], no:['vertolyot','kema']}},
    'tez':{name:'Tez yordam mashinasi', g:'yer', env:'yer', img:'img/tez.webp', audio:'audio/tez.mp3', ask:'audio/q_tez.mp3', ish:1,
      job:{text:'Bolaning tobi yo‘q! Kimni chaqiramiz?', audio:'audio/j_tez.mp3', t:'ol', bg:'img/bg-shahar.webp', vic:[{img:'img/kasal.webp', at:[360,390,420]}], stop:[960,430,520]}},
    'traktor':{name:'Traktor', g:'yer', env:'yer', size:250, img:'img/traktor.webp', audio:'audio/traktor.mp3', ask:'audio/q_traktor.mp3', ish:1,
      job:{text:'Yer haydash kerak! Kimni chaqiramiz?', audio:'audio/j_traktor.mp3', t:'hayda', bg:'img/bg-dala.webp', stop:[1250,440,420]}},
    'velosiped':{name:'Velosiped', g:'yer', env:'yer', size:220, flip:1, img:'img/velosiped.webp', audio:'audio/velosiped.mp3', ask:'audio/q_velosiped.mp3'},
    'vertolyot':{name:'Vertolyot', g:'boshqa', env:'osmon', img:'img/vertolyot.webp', audio:'audio/vertolyot.mp3', ask:'audio/q_vertolyot.mp3', ish:1,
      job:{text:'Mushukcha tomda qolib ketdi! Kimni chaqiramiz?', audio:'audio/j_vertolyot.mp3', t:'ol', bg:'img/bg-shahar.webp', vic:[{img:'img/mushukcha.webp', at:[150,125,160]}], stop:[580,270,480], from:[2250,60], out:[-450,-80], no:['samolyot','yongin']}},
    'yongin':{name:'Yong‘in o‘chirish mashinasi', g:'yer', env:'yer', img:'img/yongin.webp', audio:'audio/yongin.mp3', ask:'audio/q_yongin.mp3', ish:1,
      job:{text:'Uy yonyapti! Kimni chaqiramiz?', audio:'audio/j_yongin.mp3', t:'suv', bg:'img/bg-shahar.webp', vic:[{img:'img/olov.webp', at:[165,330,130]}, {img:'img/olov.webp', at:[70,140,110]}, {img:'img/olov.webp', at:[225,150,100]}], stop:[820,430,560]}},
    'politsiya':{name:'Yo‘l-patrul xizmati mashinasi', g:'yer', env:'yer', img:'img/politsiya.webp', audio:'audio/politsiya.mp3', ask:'audio/q_politsiya.mp3', ish:1,
      job:{text:'Haydovchi qoidani buzdi! Kimni chaqiramiz?', audio:'audio/j_politsiya.mp3', t:'ushla', bg:'img/bg-shahar.webp', vic:[{img:'img/avtomobil.webp', at:[390,430,360]}], stop:[970,440,480], no:['avtomobil']}},
    'yuk':{name:'Yuk mashinasi', g:'yer', env:'yer', img:'img/yuk.webp', audio:'audio/yuk.mp3', ask:'audio/q_yuk.mp3', ish:1,
      job:{text:'Og‘ir yuklarni tashish kerak! Kimni chaqiramiz?', audio:'audio/j_yuk.mp3', t:'ol', bg:'img/bg-shahar.webp', vic:[{img:'img/quti.webp', at:[230,470,170]}, {img:'img/quti.webp', at:[410,480,170]}, {img:'img/quti.webp', at:[320,320,170]}], stop:[930,400,540], no:['poezd','kema','traktor','samolyot']}}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift', order:'pool', bg:'img/bg-shahar.webp'},
    {type:'task', mode:'yersuv', title:'Topshiriq', icon:'🌊', n:6, bg:'img/bg-dunyo.webp',
     zones:{osmon:{box:[0,350], lanes:[165,305], w:290, sec:11, say:'audio/z_osmon.mp3'}, yer:{box:[360,670], lanes:[515,570,620], w:300, sec:9, say:'audio/z_yer.mp3'},
       suv:{box:[680,945], lanes:[770,860], w:260, sec:15, say:'audio/z_suv.mp3'}}, rels:{y:375, w:310, sec:8},
     text:{start:'Transportlar adashib qoldi. Har birini o‘z joyiga qo‘y!', fin:'Barakalla! Hamma transport o‘z joyida!'},
     audio:{start:'audio/y_start.mp3', fin:'audio/y_fin.mp3'}},
    {type:'play', mode:'shoshil', title:'O‘ynaymiz', icon:'🚒', n:5, bg:'img/bg-shahar.webp', thanks:'audio/rahmat.mp3', nihol:'img/nihol.webp',
     text:{start:'Yordam kerak! Qani, shoshildik!', fin:'Barakalla! Hammaga yordam berdik!'},
     audio:{start:'audio/s_start.mp3', fin:'audio/s_fin.mp3'}}
  ]
};
