/* TAYYORLOV GURUHI — Musiqa asboblari: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   HAR O‘YINDA YANGI RESURSLAR: 14 ta asbobdan 6 tasi tasodifiy o‘rganiladi; 2–3-bosqichlarda faqat o‘rganilganlar.
   Fonlar va hayvonlar ChatGPT da chizilgan (_oyin-src/musiqa-asboblari/img-gpt/), asbob rasmlari va kuylari — saytdagi images/musiqa, voice/musiqa-asboblari/kuy.
   1) O‘rganamiz — sovg‘a qutisidan asbob chiqadi, nomi aytiladi.
   2) Topshiriq — Uxlagan asboblar (uxla): musiqa xonasining 2 javonida asboblar uxlab yotibdi (kulrang, 💤).
      "Doirani uyg‘ot!" — bola bosadi: asbob rangga kiradi, notalar uchadi, o‘z kuyini chaladi. 2 xatodan keyin to‘g‘risi yonadi.
   3) O‘ynaymiz — Hayvonlar orkestri (orkestr): sahnada hayvonlar turibdi, navbatdagisi "Menga gitara ber!" deydi;
      bola pastdagi 3 ta asbobdan to‘g‘risini hayvonga sudraydi yoki bosadi — hayvon chaladi. Oxirida konsert.
   Ovozlar: ElevenLabs Mirjalol (eleven_v4), lotin matn: _oyin-src/musiqa-asboblari/audio (manba — take/musiqa-v4.mp3). */
window.GAME={
  title:'Musiqa asboblari',
  grade:0, subject:'musiqa', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/doira.webp'}, {img:'img/gitara.webp'}, {img:'img/pianino.webp'}, {img:'img/rubob.webp'}, {img:'img/nogora.webp'}, {img:'img/skripka.webp'}],
  bg:'img/bg-xona.webp', decor:false,
  pool:{mix:{asbob:6}},
  toys:{
    'doira':{name:'Doira', acc:'Doirani', g:'asbob', img:'img/doira.webp', audio:'audio/doira.mp3', uyg:'audio/u_doira.mp3', ber:'audio/b_doira.mp3', kuy:'audio/k_doira.mp3'},
    'nogora':{name:'Nog‘ora', acc:'Nog‘orani', g:'asbob', img:'img/nogora.webp', audio:'audio/nogora.mp3', uyg:'audio/u_nogora.mp3', ber:'audio/b_nogora.mp3', kuy:'audio/k_nogora.mp3'},
    'pianino':{name:'Pianino', acc:'Pianinoni', g:'asbob', img:'img/pianino.webp', audio:'audio/pianino.mp3', uyg:'audio/u_pianino.mp3', ber:'audio/b_pianino.mp3', kuy:'audio/k_pianino.mp3'},
    'gitara':{name:'Gitara', acc:'Gitarani', g:'asbob', img:'img/gitara.webp', audio:'audio/gitara.mp3', uyg:'audio/u_gitara.mp3', ber:'audio/b_gitara.mp3', kuy:'audio/k_gitara.mp3'},
    'rubob':{name:'Rubob', acc:'Rubobni', g:'asbob', img:'img/rubob.webp', audio:'audio/rubob.mp3', uyg:'audio/u_rubob.mp3', ber:'audio/b_rubob.mp3', kuy:'audio/k_rubob.mp3'},
    'dutor':{name:'Dutor', acc:'Dutorni', g:'asbob', img:'img/dutor.webp', audio:'audio/dutor.mp3', uyg:'audio/u_dutor.mp3', ber:'audio/b_dutor.mp3', kuy:'audio/k_dutor.mp3'},
    'chang':{name:'Chang', acc:'Changni', g:'asbob', img:'img/chang.webp', audio:'audio/chang.mp3', uyg:'audio/u_chang.mp3', ber:'audio/b_chang.mp3', kuy:'audio/k_chang.mp3'},
    'nay':{name:'Nay', acc:'Nayni', g:'asbob', img:'img/nay.webp', audio:'audio/nay.mp3', uyg:'audio/u_nay.mp3', ber:'audio/b_nay.mp3', kuy:'audio/k_nay.mp3'},
    'karnay':{name:'Karnay', acc:'Karnayni', g:'asbob', img:'img/karnay.webp', audio:'audio/karnay.mp3', uyg:'audio/u_karnay.mp3', ber:'audio/b_karnay.mp3', kuy:'audio/k_karnay.mp3'},
    'surnay':{name:'Surnay', acc:'Surnayni', g:'asbob', img:'img/surnay.webp', audio:'audio/surnay.mp3', uyg:'audio/u_surnay.mp3', ber:'audio/b_surnay.mp3', kuy:'audio/k_surnay.mp3'},
    'skripka':{name:'Skripka', acc:'Skripkani', g:'asbob', img:'img/skripka.webp', audio:'audio/skripka.mp3', uyg:'audio/u_skripka.mp3', ber:'audio/b_skripka.mp3', kuy:'audio/k_skripka.mp3'},
    'akkordeon':{name:'Akkordeon', acc:'Akkordeonni', g:'asbob', img:'img/akkordeon.webp', audio:'audio/akkordeon.mp3', uyg:'audio/u_akkordeon.mp3', ber:'audio/b_akkordeon.mp3', kuy:'audio/k_akkordeon.mp3'},
    'fleyta':{name:'Fleyta', acc:'Fleytani', g:'asbob', img:'img/fleyta.webp', audio:'audio/fleyta.mp3', uyg:'audio/u_fleyta.mp3', ber:'audio/b_fleyta.mp3', kuy:'audio/k_fleyta.mp3'},
    'saksafon':{name:'Saksafon', acc:'Saksafonni', g:'asbob', img:'img/saksafon.webp', audio:'audio/saksafon.mp3', uyg:'audio/u_saksafon.mp3', ber:'audio/b_saksafon.mp3', kuy:'audio/k_saksafon.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift', order:'pool', bg:'img/bg-xona.webp'},
    {type:'task', mode:'uxla', title:'Topshiriq', icon:'💤', n:5, bg:'img/bg-xona.webp',
     shelves:[[214,280,1420],[420,280,1420]], box:180,
     text:{start:'Asboblar uxlab qolibdi. Keling, ularni uyg‘otamiz!', fin:'Barakalla! Hamma asboblar uyg‘ondi!'},
     audio:{start:'audio/u_start.mp3', fin:'audio/u_fin.mp3'}},
    {type:'play', mode:'orkestr', title:'O‘ynaymiz', icon:'🎻', n:5, bg:'img/bg-konsert.webp',
     animals:['img/h-ayiq.webp','img/h-quyon.webp','img/h-mushuk.webp','img/h-kuchuk.webp','img/h-tulki.webp','img/h-fil.webp'],
     row:[[350,560],[590,560],[830,560],[1070,560],[1310,560]], ah:300, konsert:'audio/konsert.mp3',
     text:{start:'Hayvonlar konsert bermoqchi. Ularga asbob ber!', fin:'Barakalla! Konsert boshlandi!'},
     audio:{start:'audio/h_start.mp3', fin:'audio/h_fin.mp3'}}
  ]
};
