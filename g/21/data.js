/* TAYYORLOV GURUHI — Oshxona: bitta o‘yin, 3 bosqich (5–6 yosh). Umumiy mexanika: _shared/bosqichli/game.js
   HAR O‘YINDA YANGI RESURSLAR: 12 ta oshxona buyumidan 6 tasi tasodifiy o‘rganiladi (kamida 5 tasi dasturxonga qo‘yiladigan).
   Fonlar ChatGPT da chizilgan: oshxona (idishsiz) va bo‘sh dasturxon (_oyin-src/oshxona/img-gpt/).
   1) O‘rganamiz — sovg‘a qutisidan idish chiqadi, nomi aytiladi.
   2) Topshiriq — Oshpazga yordam ber (oshpaz): "Menga cho‘mich kerak!" — bola patnisdagi 3 ta idishdan to‘g‘risini
      oshpazga sudraydi yoki bosadi; oshpaz quvonadi va "Rahmat!" deydi. Oshpaz rasmi — saytdagi images/oshxona/oshpaz.png.
   3) O‘ynaymiz — Dasturxon tuzaymiz (jihozla): oq dasturxonda doim yong‘oq, asal, gilos, olma, shirinlik turadi (lv.decor).
      "Piyolani qo‘y!" — tepadagi 3 ta rasmdan to‘g‘risini yonib turgan joyga qo‘yadi; idish qo‘yilishi bilan taom chiqadi
      (lv.fillNow: laganga osh, likopchaga non, piyolaga choy, kosaga sho‘rva, bug‘). Oxirida bo‘sh joylarga uzum, anor, somsa,
      qovun chiqadi (lv.feast off), so‘ng final (lv.finale): bola taom/idishlarni bosadi — nomi aytiladi, choynak piyolaga choy quyadi; ✔ bilan tugaydi.
   Ovozlar: ElevenLabs Mirjalol (eleven_v4), lotin matn: _oyin-src/oshxona/audio (manba — take/oshxona-v4.mp3). */
window.GAME={
  title:'Oshxona',
  grade:0, subject:'kimyo', subjectName:'O‘zbek tili', alphabet:'old',
  floaters:[{img:'img/choynak.webp'}, {img:'img/qozon.webp'}, {img:'img/piyola.webp'}, {img:'img/lagan.webp'}, {img:'img/chomich.webp'}, {img:'img/kosa.webp'}],
  bg:'img/bg-oshxona.webp', decor:false,
  pool:{mix:{idish:6}, need:{at:5}},
  toys:{
    'qozon':{name:'Qozon', g:'idish', img:'img/qozon.webp', audio:'audio/qozon.mp3', want:'audio/w_qozon.mp3'},
    'tova':{name:'Tova', g:'idish', img:'img/tova.webp', audio:'audio/tova.mp3', want:'audio/w_tova.mp3'},
    'choynak':{name:'Choynak', acc:'Choynakni', g:'idish', img:'img/choynak.webp', audio:'audio/choynak.mp3', want:'audio/w_choynak.mp3', qoy:'audio/q_choynak.mp3', at:[470,455,220],
      fx:'<i class="jz-steam" style="left:22%;top:-20%"></i>'},
    'kosa':{name:'Kosa', acc:'Kosani', g:'idish', img:'img/kosa.webp', audio:'audio/kosa.mp3', want:'audio/w_kosa.mp3', qoy:'audio/q_kosa.mp3', at:[1290,470,210],
      fx:'<i class="jz-soup"></i><i class="jz-steam"></i><i class="jz-steam s2"></i>'},
    'likopcha':{name:'Likopcha', acc:'Likopchani', g:'idish', img:'img/likopcha.webp', audio:'audio/likopcha.mp3', want:'audio/w_likopcha.mp3', qoy:'audio/q_likopcha.mp3', at:[1300,635,240]},
    'piyola':{name:'Piyola', acc:'Piyolani', g:'idish', img:'img/piyola.webp', audio:'audio/piyola.mp3', want:'audio/w_piyola.mp3', qoy:'audio/q_piyola.mp3', at:[300,615,160],
      fx:'<i class="jz-tea"></i><i class="jz-steam"></i>'},
    'qoshiq':{name:'Qoshiq', acc:'Qoshiqni', g:'idish', img:'img/qoshiq.webp', audio:'audio/qoshiq.mp3', want:'audio/w_qoshiq.mp3', qoy:'audio/q_qoshiq.mp3', at:[1060,660,170]},
    'sanchqi':{name:'Sanchqi', acc:'Sanchqini', g:'idish', img:'img/sanchqi.webp', audio:'audio/sanchqi.mp3', want:'audio/w_sanchqi.mp3', qoy:'audio/q_sanchqi.mp3', at:[1520,640,150]},
    'pichoq':{name:'Pichoq', acc:'Pichoqni', g:'idish', img:'img/pichoq.webp', audio:'audio/pichoq.mp3', want:'audio/w_pichoq.mp3', qoy:'audio/q_pichoq.mp3', at:[510,640,200]},
    'lagan':{name:'Lagan', acc:'Laganni', g:'idish', img:'img/lagan.webp', audio:'audio/lagan.mp3', want:'audio/w_lagan.mp3', qoy:'audio/q_lagan.mp3', at:[880,520,430]},
    'elak':{name:'Elak', g:'idish', img:'img/elak.webp', audio:'audio/elak.mp3', want:'audio/w_elak.mp3'},
    'chomich':{name:'Cho‘mich', g:'idish', img:'img/chomich.webp', audio:'audio/chomich.mp3', want:'audio/w_chomich.mp3'}
  },
  levels:[
    {type:'learn', title:'O‘rganamiz', icon:'🎁', box:'gift', order:'pool', bg:'img/bg-oshxona.webp'},
    {type:'task', mode:'oshpaz', title:'Topshiriq', icon:'👨‍🍳', n:5, bg:'img/bg-oshxona.webp',
     chef:{img:'img/oshpaz.webp', at:[340,560,720], hand:[468,553], thanks:'audio/rahmat.mp3'},
     text:{start:'Oshpazga yordam beramiz! U nima so‘rasa, olib ber.', fin:'Barakalla! Oshpaz juda xursand!'},
     audio:{start:'audio/o_start.mp3', fin:'audio/o_fin.mp3'}},
    {type:'play', mode:'jihozla', title:'O‘ynaymiz', icon:'🍽️', n:5, bg:'img/bg-dasturxon.webp',
     cardsAt:[[590,215],[830,215],[1070,215]], fillNow:true,
     decor:[{img:'img/d-yongoq.webp', at:[270,470,150], say:'audio/e_yongoq.mp3'}, {img:'img/d-asal.webp', at:[740,425,115], say:'audio/e_asal.mp3'},
       {img:'img/d-gilos.webp', at:[1030,425,115], say:'audio/e_gilos.mp3'}, {img:'img/d-olma.webp', at:[1520,470,190], say:'audio/e_olma.mp3'},
       {img:'img/d-shirinlik.webp', at:[700,650,190], say:'audio/e_shirinlik.mp3'}],
     feast:[{img:'img/f-osh.webp', at:[880,500,330], on:'lagan', z:70, say:'audio/e_osh.mp3'}, {img:'img/f-osh.webp', at:[880,520,300], off:'lagan', say:'audio/e_osh.mp3'},
       {img:'img/f-non.webp', at:[1300,610,180], on:'likopcha', z:80, say:'audio/e_non.mp3'}, {img:'img/f-non.webp', at:[1300,630,190], off:'likopcha', say:'audio/e_non.mp3'},
       {img:'img/f-uzum.webp', at:[1290,470,170], off:'kosa', say:'audio/e_uzum.mp3'}, {img:'img/f-anor.webp', at:[470,460,170], off:'choynak', say:'audio/e_anor.mp3'},
       {img:'img/f-somsa.webp', at:[1520,630,160], off:'sanchqi', say:'audio/e_somsa.mp3'}, {img:'img/f-qovun.webp', at:[510,630,190], off:'pichoq', say:'audio/e_qovun.mp3'}],
     finale:{text:'Dasturxon tayyor! Endi taomlarni bosib ko‘r!', audio:'audio/e_bos.mp3', choy:'audio/e_choy.mp3'},
     text:{start:'Mehmonlar kelyapti! Keling, dasturxon tuzaymiz!', fin:'Barakalla! Dasturxon tayyor. Marhamat, dasturxonga!'},
     audio:{start:'audio/d_start.mp3', fin:'audio/d_fin.mp3'}}
  ]
};
