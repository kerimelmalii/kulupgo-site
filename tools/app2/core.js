
/* ---------- sabitler ---------- */
const MODE='satis', DEMO=MODE!=='satis';
const TODAY=DEMO?'2026-11-26':(()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})();
const CUR_YM=TODAY.slice(0,7);
const MONTHS=(()=>{const [y,m]=CUR_YM.split('-').map(Number),a=[];for(let i=5;i>=0;i--){const d=new Date(Date.UTC(y,m-1-i,1));a.push(d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0'))}return a})();
const MN=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const MNS=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'];
let TEAMS=[
  {id:'a',mtime:'15:00',name:'A Takım',count:16,by:[1994,2006],days:[1,3,5],time:'19:00',dur:90,color:'#22325e'},
  {id:'u19',mtime:'13:00',name:'U19',count:12,by:[2007,2008],days:[2,4,6],time:'17:30',dur:90,color:'#1d6a86'},
  {id:'u18',mtime:'11:00',name:'U18',count:12,by:[2008,2009],days:[1,3,5],time:'16:00',dur:90,color:'#2c7655'},
  {id:'u15',mtime:'10:00',name:'U15',count:11,by:[2011,2012],days:[1,3,5],time:'15:00',dur:70,color:'#6f4791'},
  {id:'okul',mtime:'',name:'Futbol Okulu',count:14,by:[2015,2019],days:[6,0],time:'10:00',dur:0,color:'#8a6408'}
];
let TEAM=Object.fromEntries(TEAMS.map(t=>[t.id,t]));
const CATS={gelir:['Aidat','Sponsorluk','Bağış / destek','Forma & ürün satışı','Transfer geliri','Diğer gelir'],
            gider:['Oyuncu maaşı','Teknik ekip maaşı','Elektrik','Su','Saha bakım','Ekipman','Ulaşım','Lisans & hakem','Transfer & kiralama','Diğer gider']};
const CUR_MN=MN[+CUR_YM.slice(5)-1],PREV_YM=MONTHS[4],PREV_MN=MN[+PREV_YM.slice(5)-1];
const POS=['Kaleci','Defans','Orta Saha','Forvet'];
const FOCUS=['Taktik','Kondisyon','Pas & top tutma','Bitiricilik','Duran top','Maç provası','Teknik'];
const IC={
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
 players:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M7.5 18c1-2.2 2.6-3 4.5-3s3.5.8 4.5 3"/></svg>',
 training:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="17" rx="2"/><path d="M9 2v4M15 2v4M8 13l3 3 5-6"/></svg>',
 matches:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 4.5h-5L8 10z"/><path d="M12 3v4M21 10l-5 0M3 10h5M7 20l2.5-5.5M17 20l-2.5-5.5"/></svg>',
 fixture:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M7.5 14h3M13.5 14h3M7.5 17h3"/></svg>',
 teams:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .8 3.2 2.5 3.6 5.2"/></svg>',
 dev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
 inv:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
 profile:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M7 20.7a6 6 0 0 1 10 0"/></svg>',
 settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
 calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>',
 reports:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 17v-3M12 17v-6M15 17v-2"/></svg>',
 transfers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14M14 4l4 4-4 4"/><path d="M20 16H6M10 12l-4 4 4 4"/></svg>',
 club:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5l8 3v6.2c0 5-3.4 8.6-8 9.8-4.6-1.2-8-4.8-8-9.8V5.5z"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></svg>',
 finance:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>'
};
const CREST='<svg width="30" height="34" viewBox="0 0 30 34" aria-hidden="true"><path d="M15 1l13 4v11c0 8-5.6 13.6-13 17C7.6 29.6 2 24 2 16V5z" fill="#141c33" stroke="#d9a62e" stroke-width="2"/><path d="M8 22l7-13 7 13" fill="none" stroke="#d9a62e" stroke-width="2.4" stroke-linejoin="round"/><path d="M10.6 17.5h8.8" stroke="#d9a62e" stroke-width="2"/></svg>';

/* ---------- yardımcılar ---------- */
const pad=n=>String(n).padStart(2,'0');
const pad4=n=>String(n).padStart(4,'0');
let NUMS=null;
const iso=ms=>{const d=new Date(ms);return d.getUTCFullYear()+'-'+pad(d.getUTCMonth()+1)+'-'+pad(d.getUTCDate())};
const ymd=s=>{const [y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)};
const fmtD=s=>{const [y,m,d]=s.split('-').map(Number);return d+' '+MNS[m-1]+' '+y};
const fmtDs=s=>{const [y,m,d]=s.split('-').map(Number);return d+' '+MNS[m-1]};
const ymLabel=ym=>{const [y,m]=ym.split('-').map(Number);return MN[m-1]+' '+y};
const TL=new Intl.NumberFormat('tr-TR',{maximumFractionDigits:0});
const tl=n=>TL.format(Math.round(n))+' ₺';
const short=v=>v>=1e6?(v/1e6).toLocaleString('tr-TR',{maximumFractionDigits:1})+' Mn':v>=1000?TL.format(v/1000)+' bin':TL.format(v);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const age=b=>{const t=new Date(ymd(TODAY)),d=new Date(ymd(b));let a=t.getUTCFullYear()-d.getUTCFullYear();if(t.getUTCMonth()<d.getUTCMonth()||(t.getUTCMonth()==d.getUTCMonth()&&t.getUTCDate()<d.getUTCDate()))a--;return a};
const uid=p=>p+Math.random().toString(36).slice(2,9);
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* ---------- örnek veri ---------- */
function seedData(){
  const R=rng(20261115), pick=a=>a[Math.floor(R()*a.length)], ri=(a,b)=>a+Math.floor(R()*(b-a+1));
  const FIRST=['Emir','Yusuf','Eymen','Ömer','Mustafa','Ahmet','Kerem','Mehmet','Ali','Berat','Hamza','Efe','Arda','Çınar','Mert','Burak','Can','Enes','Furkan','Kaan','Oğuz','Serkan','Tolga','Umut','Yiğit','Barış','Deniz','Emre','Halil','İbrahim','Onur','Selim','Taha','Batuhan','Alperen','Doruk','Görkem','Kuzey','Miraç','Poyraz','Rüzgar','Aras','Talha','Bora','Egemen'];
  const LAST=['Yılmaz','Kaya','Demir','Şahin','Çelik','Yıldız','Yıldırım','Öztürk','Aydın','Özdemir','Arslan','Doğan','Kılıç','Aslan','Çetin','Kara','Koç','Kurt','Özkan','Şimşek','Polat','Korkmaz','Aksoy','Güneş','Bulut','Tekin','Avcı','Uçar','Karaca','Ekinci','Turan','Bozkurt'];
  const MOM=['Ayşe','Fatma','Hatice','Zeynep','Elif','Emine','Merve','Gülşen','Sevgi','Derya'];
  const DAD=['Hasan','Hüseyin','İsmail','Murat','Osman','Kemal','Serdar','Levent','Cengiz','Sinan'];
  const SCH={u19:['Altınşehir Anadolu Lisesi','Fatih Sultan Mehmet MTAL','Cumhuriyet Anadolu Lisesi'],u18:['Altınşehir Anadolu Lisesi','Fatih Sultan Mehmet MTAL','Cumhuriyet Anadolu Lisesi'],u15:['Mimar Sinan Ortaokulu','Yunus Emre Ortaokulu'],okul:['Gazi İlkokulu','Mimar Sinan İlkokulu','Yunus Emre İlkokulu']};
  const JOB=['Üniversite öğrencisi','Esnaf','Muhasebe','Serbest meslek','Lojistik','Öğretmen'];
  const STR=['Atatürk Cd.','Gül Sk.','Lale Sk.','Cumhuriyet Cd.','Menekşe Sk.','Çınar Sk.'];
  const phone=()=>`05${ri(30,59)} ${ri(100,999)} ${pad(ri(10,99))} ${pad(ri(10,99))}`;
  const used=new Set(); const players=[]; const numMap={};
  for(const t of TEAMS){
    const nums=[...Array(98)].map((_,i)=>i+2).sort(()=>R()-.5);
    for(let i=0;i<t.count;i++){
      let f,l; do{f=pick(FIRST);l=pick(LAST)}while(used.has(f+l)); used.add(f+l);
      const by=ri(t.by[0],t.by[1]);
      const keeper=t.id!=='okul'&&(i===0||i===1);
      const adult=t.id==='a';
      const mom=R()<.5;
      const p={id:'p'+players.length,team:t.id,first:f,last:l,
        pos:keeper?'Kaleci':pick(['Defans','Defans','Orta Saha','Orta Saha','Forvet']),
        birth:`${by}-${pad(ri(1,12))}-${pad(ri(1,28))}`,
        height:t.id==='okul'?ri(112,150):adult?ri(170,193):ri(158,188),
        weight:t.id==='okul'?ri(20,42):adult?ri(64,88):ri(48,78),
        foot:R()<.72?'Sağ':R()<.8?'Sol':'İki ayak',
        phone:t.id==='okul'?'':phone(),
        school:adult?pick(JOB):pick(SCH[t.id]),
        address:`${pick(STR)} No:${ri(1,80)}, Altınşehir`,
        license:t.id==='okul'?'':'L-'+ri(100000,999999),
        licenseExp:t.id==='okul'?'':iso(ymd('2026-11-20')+ri(0,320)*864e5),injuries:[],
        joined:`${adult?ri(2022,2026):ri(2024,2026)}-0${ri(1,8)}-${pad(ri(1,28))}`,
        guardian:adult?{name:(mom?pick(MOM):pick(DAD))+' '+l,rel:pick(['Eşi','Kardeşi','Babası','Annesi']),phone:phone(),phone2:''}
                      :{name:(mom?pick(MOM):pick(DAD))+' '+l,rel:mom?'Anne':'Baba',phone:phone(),phone2:R()<.6?phone():''},
        fee:t.id==='okul'?(R()<.15?1200:1500):t.id==='u15'?1000:0,
        salary:adult&&i<11?ri(5,15)*1000:0,
        photo:null,notes:'',_r:.72+R()*.26,_sk:5.2+R()*3.2};
      if(p.joined>'2026-09-01')p.joined='2026-0'+ri(1,8)+'-'+pad(ri(1,28));
      if(t.id!=='a'&&t.id!=='okul'&&R()<.3)p.joined='2025-0'+ri(1,9)+'-'+pad(ri(1,28));
      numMap[p.id]=keeper&&i===0?1:nums.pop();
      players.push(p);
    }
  }
  players.forEach(p=>p.teamHistory=[{team:p.team,from:p.joined,to:null}]);
  const promote=(from,to,date,n)=>players.filter(p=>p.team===to&&p.joined<date).slice(0,n).forEach(p=>p.teamHistory=[{team:from,from:p.joined,to:date},{team:to,from:date,to:null}]);
  promote('u18','u19','2026-07-01',4); promote('u19','a','2026-06-15',2); promote('u15','u18','2026-07-01',3);
  [...players].sort((a,b)=>a.joined.localeCompare(b.joined)).forEach((p,i)=>p.code=pad4(i+1));
  // veli hesabı: futbol okulundan bir çocuk
  const kid=players.filter(p=>p.team==='u15'&&p.pos!=='Kaleci')[3];
  kid.first='Emir';kid.last='Kaya';kid.guardian={name:'Ayşe Kaya',rel:'Anne',phone:'0532 418 27 63',phone2:'0544 902 15 38'};
  players[3].licenseExp='2026-11-28'; players[9].licenseExp='2026-12-12'; players[20].licenseExp='2026-11-05'; players[33].licenseExp='2026-12-20';
  const INJ=['Ayak bileği burkulması','Arka adale zorlanması','Diz bağı zorlanması','Kasık ağrısı','Omuz çıkığı','Baldır kas yırtığı'];
  const cand=players.filter(p=>p.team!=='okul').sort(()=>R()-.5);
  cand.slice(0,4).forEach(p=>{const from=iso(ymd('2026-10-24')+ri(0,18)*864e5);p.injuries.push({id:uid('i'),desc:pick(INJ),from,exp:iso(ymd(TODAY)+ri(4,25)*864e5),to:null})});
  cand.slice(4,7).forEach(p=>{const from=iso(ymd('2026-09-24')+ri(0,14)*864e5);p.injuries.push({id:uid('i'),desc:pick(INJ),from,exp:null,to:iso(ymd(from)+ri(7,20)*864e5)})});
  const athlete0=players.filter(p=>p.team==='a'&&p.pos==='Orta Saha'&&!p.injuries.some(i=>!i.to)).sort((a,b)=>b._sk-a._sk)[0];
  athlete0.injuries.push({id:uid('i'),desc:'Ayak bileği burkulması',from:'2026-10-05',exp:'2026-10-20',to:'2026-10-19'},{id:uid('i'),desc:'Arka adale zorlanması',from:'2026-03-09',exp:'2026-04-05',to:'2026-04-01'},{id:uid('i'),desc:'Kasık ağrısı',from:'2025-09-15',exp:'2025-09-28',to:'2025-09-26'},{id:uid('i'),desc:'Baldır kas yırtığı',from:'2024-11-04',exp:'2024-12-10',to:'2024-12-06'});
  const injAt=(p,date)=>p.injuries.some(i=>date>=i.from&&(!i.to||date<=i.to));
  const NOTES=['Pres disiplini iyi','Pas isabeti düşük','Bitiricilik çalışmalı','Liderlik gösterdi','Kondisyon eksik','Duran topta etkili','Konsantrasyon kaybı','Çok istekliydi','Savunma geçişleri geç','Sol ayağını kullanmalı'];
  const B=(type,min,desc,eq)=>({type,min,desc,eq});
  const templates=[
   {id:'tp1',name:'Standart taktik idman (90 dk)',focus:'Taktik',uses:14,blocks:[B('Isınma',15,'Koşu + dinamik esneme','Koni'),B('Teknik',20,'Üçgen pas kombinasyonları','Top, koni'),B('Taktik',30,'Savunma bloğu ve geçişler 11e11','Yelek'),B('Oyun',20,'Dar alan maç 7e7','Yelek, taşınabilir kale'),B('Soğuma',5,'Hafif koşu + statik esneme','')]},
   {id:'tp2',name:'Kondisyon ağırlıklı (80 dk)',focus:'Kondisyon',uses:9,blocks:[B('Isınma',10,'Koordinasyon merdiveni','Merdiven'),B('Kondisyon',30,'İnterval koşular 15-15','Koni'),B('Teknik',15,'Top sürme + pas','Top, huni'),B('Oyun',20,'Yüksek tempolu maç','Yelek'),B('Soğuma',5,'Esneme','')]},
   {id:'tp3',name:'Bitiricilik ve duran top (75 dk)',focus:'Bitiricilik',uses:6,blocks:[B('Isınma',15,'Rondo 5e2','Top, yelek'),B('Bitiricilik',30,'Kanat ortası + ceza sahası vuruşları','Top, koni'),B('Duran top',15,'Korner ve serbest vuruş organizasyonu','Top'),B('Oyun',10,'Bitiricilik odaklı mini maç','Taşınabilir kale'),B('Soğuma',5,'Esneme','')]},
   {id:'tp4',name:'Futbol okulu (60 dk)',focus:'Teknik',note:'7-12 yaş grubu için oyun ağırlıklı',uses:11,blocks:[B('Isınma',10,'Oyunlu ısınma (kovalamaca)','Koni'),B('Teknik',25,'Top sürme parkuru','Koni, huni, top'),B('Oyun',20,'Mini maç 4e4','Yelek'),B('Soğuma',5,'Esneme ve sohbet','')]},
   {id:'tp5',name:'Maç öncesi hafif idman (60 dk)',focus:'Taktik',by:'c1',note:'Maçtan bir gün önce, düşük yoğunluk',uses:4,blocks:[B('Isınma',15,'Rondo ve aktivasyon','Top, yelek'),B('Taktik',20,'Maç planı: pres hatları ve geçişler','Yelek, koni'),B('Duran top',15,'Korner ve serbest vuruş prova','Top'),B('Soğuma',10,'Hafif koşu + esneme','')]}];
  const tplFor=(team,focus)=>team==='okul'?templates[3]:focus==='Kondisyon'?templates[1]:(focus==='Bitiricilik'||focus==='Duran top')?templates[2]:templates[0];
  const trainings=[];
  for(let d=ymd('2026-09-21');iso(d)<TODAY;d+=864e5){
    const w=new Date(d).getUTCDay();
    for(const t of TEAMS){ if(!t.days.includes(w))continue;
      const rec={};
      for(const p of players.filter(p=>p.team===t.id)){
        const x=R(); const s=injAt(p,iso(d))?'izinli':x<p._r?'geldi':x<p._r+(1-p._r)*.45?'izinli':'gelmedi';
        const r={s};
        if(s==='geldi'){r.p=Math.max(3,Math.min(10,Math.round(p._sk+(R()-.5)*3)));if(R()<.12)r.n=pick(NOTES)}
        rec[p.id]=r;
      }
      const focus=pick(FOCUS);
      trainings.push({id:uid('t'),team:t.id,date:iso(d),focus,rec,rated:true,plan:{blocks:tplFor(t.id,focus).blocks.map(b=>({...b}))}});
    }
  }
  trainings.push({id:uid('t'),team:'u19',date:TODAY,time:'17:30',place:'Altınşehir Stadı',dur:90,focus:'Taktik',rec:{},rated:false,plan:{blocks:templates[0].blocks.map(b=>({...b}))}});
  for(let i=0;i<7;i++){const d=iso(ymd(TODAY)+i*864e5),w=new Date(ymd(d)).getUTCDay();
    TEAMS.forEach(t=>{if(!t.days.includes(w)||(t.id==='okul'&&d>TODAY)||trainings.some(x=>x.team===t.id&&x.date===d))return;const focus=pick(FOCUS);
      trainings.push({id:uid('t'),team:t.id,date:d,time:t.time,place:t.id==='okul'?'Okul sahası':'Altınşehir Stadı',dur:t.id==='okul'?60:90,focus,rec:{},rated:false,plan:{blocks:tplFor(t.id,focus).blocks.map(b=>({...b}))},created:TODAY})})}
  const OPP=['Kuzeykent Gençlik','Yeşilvadi SK','Çınaraltı Spor','Karaağaç Gücü','Gölkıyı FK','Tepeüstü SK','Akçalı Gençlik','Söğütlü Spor'];
  const matches=[];
  const caps={};TEAMS.forEach(t=>{const c=players.filter(p=>p.team===t.id&&p.pos!=='Kaleci').sort((a,b)=>b._sk-a._sk)[0];if(c)caps[t.id]=c.id});
  const mk=(t,date,opp,venue,status)=>({id:uid('m'),team:t.id,date,time:t.mtime,opp,venue,status,squad:null,events:[],us:0,them:0,apps:{},scout:null,report:null});
  for(let d=ymd('2026-09-26');iso(d)<TODAY;d+=7*864e5){
    for(const t of TEAMS){ if(!t.dur)continue;
      const date=iso(d);
      const tp=players.filter(p=>p.team===t.id&&!injAt(p,date)).map(p=>({p,k:p._sk+R()*2})).sort((a,b)=>b.k-a.k).map(x=>x.p);
      const gk=tp.find(p=>p.pos==='Kaleci'); const out=tp.filter(p=>p!==gk);
      const venue=R()<.5?'İç saha':'Deplasman';
      const m=mk(t,date,pick(OPP),venue,'played');
      const xi=[gk.id,...out.slice(0,10).map(p=>p.id)], bench=out.slice(10,20).map(p=>p.id);
      m.squad={xi,bench,gk:gk.id,cap:xi.includes(caps[t.id])?caps[t.id]:xi[1],kit:venue==='İç saha'?'lacivert':'beyaz',gkKit:pick(['yesil','turuncu']),nums:Object.fromEntries([...xi,...bench].map(id=>[id,numMap[id]]))};
      const D=t.dur, ev=m.events;
      bench.slice(0,3).forEach((id,i)=>ev.push({id:uid('e'),type:'sub',min:ri(Math.round(D*.55),Math.round(D*.85)),p:xi[10-i],p2:id}));
      if(R()<.08)ev.push({id:uid('e'),type:'red',min:ri(40,D-5),p:pick(xi.slice(1,8))});
      const us=ri(0,4),them=ri(0,3);
      for(let g=0;g<us;g++){const mn=ri(3,D);const on=onFieldAt(m,mn).filter(id=>id!==gk.id);const sc=pick(on);const e={id:uid('e'),type:'goal',min:mn,p:sc};if(R()<.7){const o=on.filter(x=>x!==sc);if(o.length)e.p2=pick(o)}ev.push(e)}
      for(let g=0;g<them;g++)ev.push({id:uid('e'),type:'opp',min:ri(3,D)});
      const ny=ri(0,3);for(let k=0;k<ny;k++){const mn=ri(10,D);ev.push({id:uid('e'),type:'yellow',min:mn,p:pick(onFieldAt(m,mn))})}
      finalizeMatch(m);
      matches.push(m);
    }
  }
  [['a',TODAY,'Söğütlü Spor','İç saha','19:30'],['u19','2026-11-28','Kuzeykent Gençlik','Deplasman'],['u18','2026-11-28','Gölkıyı FK','İç saha'],['u15','2026-11-28','Akçalı Gençlik','Deplasman'],['a','2026-11-29','Tepeüstü SK','Deplasman']]
    .forEach(([tid,date,opp,venue,tm])=>{const m=mk(TEAM[tid],date,opp,venue,'planned');if(tm)m.time=tm;matches.push(m)});
  const restStart=ymd('2026-12-05');
  for(let d=restStart;iso(d)<='2027-05-29';d+=7*864e5){const ds=iso(d);if(ds>='2026-12-26'&&ds<='2027-01-30')continue;
    const k=Math.round((d-restStart)/(7*864e5));
    TEAMS.filter(t=>t.dur).forEach((t,ti)=>matches.push(mk(t,t.id==='a'?iso(d+864e5):ds,OPP[(k+ti*3)%OPP.length],k%2?'Deplasman':'İç saha','planned')));
  }
  const archive=[];
  [['2025-26',2025],['2024-25',2024]].forEach(([season,y])=>{
    for(let d=ymd(y+'-09-06');iso(d)<=(y+1)+'-05-30';d+=7*864e5){const ds=iso(d);if(ds>=y+'-12-24'&&ds<=(y+1)+'-01-31')continue;
      TEAMS.filter(t=>t.dur).forEach(t=>archive.push({season,team:t.id,date:t.id==='a'?iso(d+864e5):ds,time:t.mtime,opp:pick(OPP),venue:R()<.5?'İç saha':'Deplasman',us:ri(0,4),them:ri(0,3)}));}
  });
  const rateOf=(a,D,res)=>Math.max(4,Math.min(10,Math.round(6.3+(a.min>=D*.5?.4:-.6)+a.goal*1.1+a.ast*.6-(a.y?.4:0)-(a.r?2:0)+(R()*2.4-1.2)+res)));
  archive.forEach(m=>{const D=TEAM[m.team].dur;
    const el=players.filter(p=>{const h=(p.teamHistory||[]).find(h=>h.from<=m.date&&(!h.to||m.date<h.to));return h&&h.team===m.team&&!injAt(p,m.date)&&R()>.12}).map(p=>({p,k:p._sk+R()*4})).sort((a,b)=>b.k-a.k).map(x=>x.p);
    const apps={},st=el.slice(0,11),sub=el.slice(11,14);
    st.forEach(p=>apps[p.id]={min:D,goal:0,ast:0,y:R()<.12?1:0,r:0});
    sub.forEach((p,i)=>{const mn=ri(Math.round(D*.6),Math.round(D*.85));if(st[10-i])apps[st[10-i].id].min=mn;apps[p.id]={min:D-mn,goal:0,ast:0,y:0,r:0}});
    const ids=Object.keys(apps);for(let g=0;g<m.us&&ids.length;g++){const id=pick(ids);apps[id].goal++;if(ids.length>1&&R()<.6)apps[pick(ids.filter(x=>x!==id))].ast++}
    m.apps=apps;const res=m.us>m.them?.5:m.us<m.them?-.5:0;for(const id in apps)apps[id].rt=rateOf(apps[id],D,res)});
  const lastPl={};matches.filter(m=>m.status==='played'&&m.apps).forEach(m=>{if(!lastPl[m.team]||m.date>lastPl[m.team].date)lastPl[m.team]=m});
  matches.filter(m=>m.status==='played'&&m.apps&&m!==lastPl[m.team]).forEach(m=>{const D=TEAM[m.team].dur,res=m.us>m.them?.5:m.us<m.them?-.5:0;m.ratings={};
    for(const id in m.apps)if(m.apps[id].min)m.ratings[id]={p:rateOf(m.apps[id],D,res)}});
  const sog=matches.find(m=>m.team==='a'&&m.opp==='Söğütlü Spor'&&m.status==='planned');
  if(sog)sog.scout={strengths:'Kanatlardan hızlı hücum ediyorlar, uzun toplarla forvete oynuyorlar.',weak:'Duran toplarda savunmaları zayıf, ikinci toplara geç kalıyorlar.',keys:'Orta sahadaki 10 numara oyunu yönlendiriyor; 9 numara hava toplarında etkili.',plan:'Kanatları kapatıp ikinci topları kazanmak, kornerlerde ön direk organizasyonu.'};
  const RPT=[['İlk yarı oyunu kontrol ettik, ikinci yarıda tempo düştü.','Savunma geçişleri ve önde baskı','Bitiricilik ve son pas kalitesi'],['Disiplinli bir oyun çıkardık, planı iyi uyguladık.','Duran toplar ve kanat organizasyonları','Top kayıplarından sonra savunmaya dönüş'],['Zor bir rakipti; ilk 20 dakikada dağınıktık, sonra toparlandık.','Mücadele ve takım ruhu','Maça başlangıç konsantrasyonu']];
  matches.filter(m=>m.status==='played'&&m.date>='2026-11-07').forEach(m=>{const r=pick(RPT);const ids=Object.keys(m.apps);m.report={text:r[0],good:r[1],improve:r[2],mvp:pick(ids)}});
  // gelişim testleri
  const tests=[];
  const RANGE={a:{yoyo:[1300,2300],sprint:[4.75,4.15],jump:[42,60],agility:[10.4,9.3]},u19:{yoyo:[1100,2100],sprint:[4.9,4.3],jump:[38,56],agility:[10.7,9.6]},u18:{yoyo:[1000,1950],sprint:[5.0,4.4],jump:[36,54],agility:[10.9,9.8]},u15:{yoyo:[600,1400],sprint:[5.4,4.7],jump:[28,44],agility:[11.6,10.3]},okul:{sprint:[6.9,5.5],jump:[18,32]}};
  for(const t of TEAMS){
    const dates=t.id==='okul'?['2026-09-12','2026-11-07']:['2026-08-24','2026-09-28','2026-11-09'];
    const types=t.id==='okul'?['sprint','jump','height','weight']:['yoyo','sprint','jump','agility','height','weight'];
    const tp=players.filter(p=>p.team===t.id), base={};
    tp.forEach(p=>{const q=Math.min(1,Math.max(0,(p._sk-5.2)/3.2*.8+R()*.2));base[p.id]={};for(const k of ['yoyo','sprint','jump','agility']){const r=RANGE[t.id][k];if(r)base[p.id][k]=r[0]+(r[1]-r[0])*q}});
    dates.forEach((date,si)=>{const left=dates.length-1-si,res={};
      tp.forEach(p=>{if(injAt(p,date)||R()<.05)return;const r={};
        for(const k of types){let v;
          if(k==='height')v=p.height-(t.id==='a'?0:left*ri(0,2)*(t.id==='okul'?1.2:.6));
          else if(k==='weight')v=p.weight-(t.id==='a'?(R()-.5)*2*left:left*R()*1.2);
          else{const prog=k==='yoyo'?1+.05*si:k==='jump'?1+.025*si:1-.012*si;v=base[p.id][k]*prog*(1+(R()-.5)*(k==='yoyo'?.08:.03))}
          r[k]=k==='yoyo'?Math.round(v/40)*40:(k==='sprint'||k==='agility')?Math.round(v*100)/100:k==='weight'?Math.round(v*10)/10:Math.round(v)}
        res[p.id]=r});
      tests.push({id:uid('ts'),date,team:t.id,types,res})});
  }
  // gelişim karneleri
  const STRG=['Top kontrolü ve ilk dokunuşu çok iyi','Oyun görüşü gelişmiş, doğru pas tercihleri yapıyor','Hava toplarında etkili','Hızlı ve bire birde cesur','Disiplinli, antrenmanlara her zaman hazır geliyor','Takım arkadaşlarıyla iletişimi güçlü','Savunmada pozisyon alışı iyi','Şut tekniği gelişiyor'];
  const IMP=['Zayıf ayağını daha fazla kullanmalı','Kondisyonunu artırmalı, maç sonlarında düşüş var','Savunmaya dönüşlerde geç kalıyor','Baskı altında pas kararlarını hızlandırmalı','Konsantrasyon kayıpları yaşıyor','Hava topu zamanlamasını geliştirmeli','Bire bir savunmada sabırlı olmalı'];
  const PAR=['Bu dönem gösterdiği gelişimden memnunuz. Düzenli uyku ve beslenmeye dikkat etmesi yeterli.','Antrenman devamlılığı çok iyi, böyle devam etmeli.','Potansiyeli yüksek; özgüveninin artması için desteğiniz çok değerli.','Okul ve antrenman dengesini iyi kuruyor, teşekkür ederiz.'];
  const NOTE=['Bir üst takıma hazırlık için izlenmeli','Liderlik potansiyeli var','Sakatlık sonrası yükleme dikkatli yapılmalı','Bek pozisyonunda denenebilir',''];
  const coachOf=t=>t==='okul'?'Selin Uçar':t==='a'?'Murat Yıldız':'Kenan Aksoy';
  const reports=[], mkRep=(p,period,date,shared)=>{const sc={};['teknik','taktik','fiziksel','mental','takim'].forEach(k=>sc[k]=Math.max(3,Math.min(10,Math.round(p._sk+(R()-.5)*3))));
    reports.push({id:uid('r'),pid:p.id,period,date,coach:coachOf(p.team),scores:sc,strengths:pick(STRG),improve:pick(IMP),note:pick(NOTE),parent:pick(PAR),shared})};
  players.forEach(p=>{if(R()<.85)mkRep(p,'Yaz dönemi 2026','2026-08-31',R()<.8)});
  players.filter(p=>p.team==='a').slice(0,5).forEach(p=>mkRep(p,'Sonbahar dönemi 2026','2026-11-12',false));
  // malzeme
  const items=[],moves=[],assigns=[];
  const IT=[['Maç forması · iç saha (lacivert)','Maç forması',64,20,false],['Maç forması · deplasman (beyaz)','Maç forması',64,20,false],['Kaleci forması','Kaleci',12,4,false],['Kaleci eldiveni','Kaleci',10,4,true],
    ['Eşofman takımı','Antrenman giyim',70,10,true],['Antrenman forması (futbol okulu)','Antrenman giyim',30,8,true],['Antrenman yeleği','Antrenman giyim',40,12,false],
    ['Futbol topu (5 numara)','Top & ekipman',45,15,false],['Futbol topu (4 numara)','Top & ekipman',30,10,false],['Antrenman konisi','Top & ekipman',120,40,false],['Engel / huni seti','Top & ekipman',24,6,false],['Koordinasyon merdiveni','Top & ekipman',6,2,false],
    ['Taşınabilir kale','Tesis',4,2,false],['Kale filesi','Tesis',6,2,false],['Çim çizgi boyası (kova)','Tesis',10,4,false],['Buz spreyi','Sağlık',8,6,false],['İlk yardım çantası','Sağlık',3,2,false],['Elastik bandaj','Sağlık',20,10,false]];
  IT.forEach(([name,cat,q,min,asg],i)=>{const id='it'+i;items.push({id,name,cat,qty:q,min,assignable:asg,note:''});moves.push({id:uid('v'),date:'2026-08-14',item:id,kind:'giris',qty:q,note:'Sezon başı stok'})});
  const give=(it,p,size,date)=>{const i=items.find(x=>x.id===it);i.qty--;assigns.push({id:uid('z'),item:it,pid:p.id,qty:1,size,date,ret:null});moves.push({id:uid('v'),date,item:it,kind:'zimmet',qty:1,pid:p.id,note:size?'Beden '+size:''})};
  players.filter(p=>['a','u19','u18'].includes(p.team)).forEach(p=>give('it4',p,pick(['S','M','M','L','L','XL']),'2026-08-20'));
  players.filter(p=>p.pos==='Kaleci').forEach(p=>give('it3',p,pick(['8','9','10']),'2026-08-20'));
  players.filter(p=>p.team==='okul').forEach(p=>give('it5',p,pick(['7-8 yaş','9-10 yaş','11-12 yaş']),'2026-09-05'));
  const out=(it,qty,date,note)=>{items.find(x=>x.id===it).qty-=qty;moves.push({id:uid('v'),date,item:it,kind:'cikis',qty,note})};
  out('it7',3,'2026-10-12','Kayıp'); out('it9',12,'2026-10-20','Hasarlı / atıldı'); out('it15',4,'2026-11-02','Kullanıldı'); out('it17',8,'2026-11-05','Kullanıldı');
  items.find(x=>x.id==='it8').qty+=10; moves.push({id:uid('v'),date:'2026-10-06',item:'it8',kind:'giris',qty:10,note:'Satın alma'});
  moves.sort((a,b)=>b.date.localeCompare(a.date));
  const staff=[{id:'s1',name:'Murat Yıldız',role:'Teknik Direktör (A Takım)',salary:40000},
               {id:'s2',name:'Kenan Aksoy',role:'Altyapı Antrenörü (U19–U15)',salary:25000},
               {id:'s3',name:'Selin Uçar',role:'Futbol Okulu Antrenörü',salary:20000}];
  const tx=[]; const add=(date,kind,cat,amount,desc,extra={})=>tx.push({id:uid('x'),date,kind,cat,amount,desc,...extra});
  const elec={'06':5200,'07':4800,'08':5100,'09':6900,'10':8400,'11':9800};
  for(const ym of MONTHS){
    const m=ym.slice(5), cur=ym===CUR_YM;
    add(ym+'-03','gelir','Sponsorluk',120000,'Ana sponsor aylık ödemesi');
    add(ym+'-04','gelir','Sponsorluk',40000,'Forma sponsoru');
    for(const p of players.filter(p=>p.fee>0)){
      if(cur&&R()<.38)continue;
      add(ym+'-'+pad(ri(1,cur?13:12)),'gelir','Aidat',p.fee,`${p.first} ${p.last} · ${TEAM[p.team].name} aidatı`,{pid:p.id,period:ym});
    }
    if(!cur){
      for(const p of players.filter(p=>p.salary>0))add(ym+'-05','gider','Oyuncu maaşı',p.salary,`${p.first} ${p.last} maaşı`,{pid:p.id,period:ym});
      for(const s of staff)add(ym+'-05','gider','Teknik ekip maaşı',s.salary,`${s.name} maaşı`,{sid:s.id,period:ym});
    }
    add(ym+'-12','gider','Elektrik',elec[m],'Saha aydınlatma ve tesis elektriği');
    add(ym+'-12','gider','Su',ri(15,23)*100,'Tesis su faturası');
    add(ym+'-08','gider','Saha bakım',7500,'Çim bakım ve çizgi');
    add(ym+'-'+(cur?'10':'20'),'gider','Ulaşım',ri(6,11)*1000,'Deplasman otobüsü');
    if(['09','10','11'].includes(m))add(ym+'-'+(cur?'09':'22'),'gider','Lisans & hakem',m==='09'?18000:4500,m==='09'?'Sezon lisans ücretleri':'Hakem ücretleri');
  }
  add('2026-08-14','gider','Ekipman',42000,'Sezon forması ve antrenman malzemesi');
  add('2026-10-06','gider','Ekipman',9500,'Top ve kale filesi');
  add('2026-09-18','gelir','Bağış / destek',75000,'İlçe belediyesi amatör spor desteği');
  add('2026-08-25','gelir','Forma & ürün satışı',18000,'Taraftar forması satışı');
  add('2026-10-28','gelir','Bağış / destek',25000,'Mahalle esnafı bağışı');
  tx.sort((a,b)=>b.date.localeCompare(a.date));
  const coaches=[{id:'c1',name:'Murat Yıldız',phone:'0532 611 40 12',email:'murat@altinsehirsk.test',teams:['a']},
    {id:'c2',name:'Kenan Aksoy',phone:'0533 702 18 55',email:'kenan@altinsehirsk.test',teams:['u19','u18']},
    {id:'c3',name:'Selin Uçar',phone:'0541 220 97 31',email:'selin@altinsehirsk.test',teams:['u15','okul']}];
  const athlete=players.filter(p=>p.team==='a'&&p.pos==='Orta Saha'&&!p.injuries.some(i=>!i.to)).sort((a,b)=>b._sk-a._sk)[0];
  const archTr=[],archTeamTr=[];
  [['2025-26',2025],['2024-25',2024]].forEach(([season,y])=>{
    for(let d=ymd(y+'-08-18');iso(d)<=(y+1)+'-05-29';d+=864e5){const ds=iso(d);if(ds>=y+'-12-22'&&ds<=(y+1)+'-01-25')continue;const w=new Date(d).getUTCDay();
      TEAMS.filter(t=>t.days.includes(w)).forEach(t=>{const n=t.count||14,a=Math.round(n*(.66+R()*.27));
        archTeamTr.push({season,team:t.id,date:ds,focus:pick(FOCUS),a,n,izin:Math.round((n-a)*(.4+R()*.4)),avg:Math.round((6.3+R()*1.5)*10)/10})});
      const h=(athlete.teamHistory||[]).find(h=>h.from<=ds&&(!h.to||ds<h.to));if(!h)continue;
      const tt=archTeamTr.find(x=>x.date===ds&&x.team===h.team);if(!tt)continue;
      const x=R(),st=injAt(athlete,ds)?'izinli':x<.84?'geldi':x<.93?'izinli':'gelmedi';
      archTr.push({season,team:tt.team,date:ds,focus:tt.focus,pid:athlete.id,s:st,p:st==='geldi'?Math.max(4,Math.min(10,Math.round(athlete._sk+(R()-.5)*3))):null,a:tt.a,n:tt.n,avg:tt.avg});}
  });
  players.forEach(p=>p.teams=[p.team]);
  players.filter(p=>p.team==='u19'&&p.pos!=='Kaleci').sort((a,b)=>b._sk-a._sk).slice(0,2).forEach(p=>p.teams.push('a'));
  players.filter(p=>p.team==='u18'&&p.pos!=='Kaleci').sort((a,b)=>b._sk-a._sk).slice(0,2).forEach(p=>p.teams.push('u19'));
  [['Yiğit','Arslan','2010-04-12','Forvet','Hüseyin Arslan'],['Deniz','Koç','2011-09-03','Defans','Ayşe Koç']].forEach(([f,l,b,pos,g],i)=>players.push({id:'p'+players.length,team:'none',teams:[],teamHistory:[],first:f,last:l,pos,birth:b,height:166+i*4,weight:55+i*3,foot:'Sağ',phone:'',school:'Altınşehir Ortaokulu',address:'Lale Sk. No:'+(12+i)+', Altınşehir',license:'',licenseExp:'',injuries:[],joined:'2026-11-24',guardian:{name:g,rel:i?'Anne':'Baba',phone:'0532 41'+i+' 22 18',phone2:''},fee:0,salary:0,photo:null,notes:'Deneme idmanından sonra kaydı yapıldı.',_r:.85,_sk:6.4,code:pad4(players.length+1)}));
  matches.filter(m=>m.status==='planned'&&m.date>iso(ymd(TODAY)+3*864e5)).forEach(m=>{m.tbd=true;m.time=''});
  const notifs=[];let nseq=0;const N=(team,kind,title,text,date)=>notifs.push({id:'n'+(++nseq),seq:nseq,aud:'team',team,kind,title,text,date,by:(coaches.find(c=>c.teams.includes(team))||{name:'Antrenör'}).name});
  N('a','idman','Yeni idman eklendi','Cuma 27 Kas · 19:00 · Altınşehir Stadı','2026-11-25');
  N('a','mac','Maç günü','Söğütlü Spor maçı bugün 19:30 · İç saha · toplanma 18:15',TODAY);
  N('u19','idman','Yeni idman eklendi','Cumartesi 28 Kas · 17:30 · Altınşehir Stadı','2026-11-25');
  N('u15','idman','Yeni idman eklendi','Cuma 27 Kas · 15:00 · Altınşehir Stadı · Krampon ve su şişesi getirin','2026-11-24');
  const CN=(team,kind,title,text,date)=>coaches.filter(c=>c.teams.includes(team)).forEach(c=>notifs.push({id:'n'+(++nseq),seq:nseq,aud:'coach',coach:c.id,team,kind,title,text,date,by:'Yönetici'}));
  players.filter(p=>p.team==='u19'&&p.teams.includes('a')).forEach(p=>CN('a','team','Kadrona oyuncu eklendi',`${p.first} ${p.last} (U19) A Takım kadrosuna da eklendi`,'2026-11-23'));
  players.filter(p=>p.team==='u18'&&p.teams.includes('u19')).forEach(p=>CN('u19','team','Kadrona oyuncu eklendi',`${p.first} ${p.last} (U18) U19 kadrosuna da eklendi`,'2026-11-24'));
  CN('u15','team','Yeni oyuncu kaydı','İki yeni oyuncu kaydedildi; takıma eklenmeleri bekleniyor','2026-11-25');
  return {v:18,notifs,nseq,nseen:{},archTeamTr,archTr,archive,teams:TEAMS.map(t=>({...t})),coaches,playerPid:athlete.id,nextCode:players.length+1,startBalance:250000,players,trainings,matches,staff,tx,veliPid:kid.id,templates,tests,reports,items,moves,assigns};
}

/* ---------- hesaplar: şifre özeti ve yardımcılar (v23) ---------- */
/* Not: Bu sürümde hesaplar bu tarayıcıda tutulur. Sunucuya (Supabase) geçince giriş ve şifreler sunucuda doğrulanacak. */
const SHA_K=(()=>{const k=[];let n=2;while(k.length<64){let p=true;for(let d=2;d*d<=n;d++)if(n%d===0){p=false;break}if(p)k.push((Math.cbrt(n)%1)*4294967296>>>0);n++}return k})();
const SHA_H=(()=>{const h=[];let n=2;while(h.length<8){let p=true;for(let d=2;d*d<=n;d++)if(n%d===0){p=false;break}if(p)h.push((Math.sqrt(n)%1)*4294967296>>>0);n++}return h})();
function sha256(str){
  const b=new TextEncoder().encode(str),l=b.length,n=((l+9+63)>>6)<<6,m=new Uint8Array(n);m.set(b);m[l]=0x80;
  const dv=new DataView(m.buffer);dv.setUint32(n-4,(l*8)>>>0);dv.setUint32(n-8,Math.floor(l/0x20000000));
  const H=SHA_H.slice(),w=new Uint32Array(64),K=SHA_K,r=(x,s)=>x>>>s|x<<(32-s);
  for(let o=0;o<n;o+=64){
    for(let i=0;i<16;i++)w[i]=dv.getUint32(o+i*4);
    for(let i=16;i<64;i++){const a=w[i-15],c=w[i-2];w[i]=(w[i-16]+(r(a,7)^r(a,18)^(a>>>3))+w[i-7]+(r(c,17)^r(c,19)^(c>>>10)))|0}
    let [A,B,C,D,E,F,G,J]=H;
    for(let i=0;i<64;i++){const t1=(J+(r(E,6)^r(E,11)^r(E,25))+((E&F)^(~E&G))+K[i]+w[i])|0,t2=((r(A,2)^r(A,13)^r(A,22))+((A&B)^(A&C)^(B&C)))|0;J=G;G=F;F=E;E=(D+t1)|0;D=C;C=B;B=A;A=(t1+t2)|0}
    H[0]=H[0]+A|0;H[1]=H[1]+B|0;H[2]=H[2]+C|0;H[3]=H[3]+D|0;H[4]=H[4]+E|0;H[5]=H[5]+F|0;H[6]=H[6]+G|0;H[7]=H[7]+J|0;
  }
  return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('');
}
const ROLE_L={baskan:'Başkan',admin:'Yönetici',coach:'Antrenör',veli:'Veli',player:'Sporcu'};
const normEmail=e=>String(e||'').trim().toLocaleLowerCase('tr').replace(/ı/g,'i');
const emailOk=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normEmail(e));
const pwHash=(email,pw)=>sha256('kulupgo|'+normEmail(email)+'|'+pw);
function genPw(){const a='abcdefghjkmnpqrstuvwxyz23456789',r=new Uint32Array(8);try{crypto.getRandomValues(r)}catch(e){for(let i=0;i<8;i++)r[i]=Math.floor(Math.random()*1e9)}
  let s='';for(let i=0;i<8;i++)s+=a[r[i]%a.length];return s.slice(0,4)+'-'+s.slice(4)}
function mkUser(o,pw){return {id:uid('u'),email:normEmail(o.email),name:o.name,phone:o.phone||'',role:o.role,ref:o.ref||null,active:true,mustChange:o.mustChange!==false,created:TODAY,hash:pwHash(o.email,pw)}}
const KG_MARK='<svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true"><rect width="52" height="52" rx="16" fill="#101d34"/><path d="M18 14v24M34 14L20 26.5 35 38" stroke="#c5f438" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function seedDemo(){
  const s=seedData();s.v=19;s.club={name:'Altınşehir SK',logo:null};
  const kid=s.players.find(p=>p.id===s.veliPid),ath=s.players.find(p=>p.id===s.playerPid),T=o=>mkUser({...o,mustChange:false},'test1234');
  s.users=[T({email:'baskan@altinsehirsk.test',name:'Hakan Öz',role:'baskan',phone:'0532 400 10 20'}),
    {...T({email:'yonetici@altinsehirsk.test',name:'Serkan Demir',role:'admin',phone:'0533 120 45 67'}),perms:{finance:false}},
    ...s.coaches.map(c=>T({email:c.email,name:c.name,role:'coach',ref:c.id,phone:c.phone})),
    T({email:'veli@altinsehirsk.test',name:kid.guardian.name,role:'veli',ref:kid.id,phone:kid.guardian.phone}),
    T({email:'sporcu@altinsehirsk.test',name:ath.first+' '+ath.last,role:'player',ref:ath.id})];
  seedTransfers(s,[kid.id,ath.id]);
  const kid2=s.players.filter(p=>p.team==='okul'&&p.id!==kid.id&&p.id!==ath.id&&p.birth&&!p.left)[0];
  const vu=s.users.find(u=>u.role==='veli');
  if(kid2){kid2.last=kid.last;kid2.guardian={...kid.guardian};vu.refs=[kid.id,kid2.id]}else vu.refs=[kid.id];delete vu.ref;
  const iv=(role,team,days,created)=>({id:uid('iv'),code:genCode(),role,team,created,expires:days?iso(ymd(created)+days*864e5):null,active:true,uses:0});
  s.invites=[];const _S=S;S=s;s.invites.push(iv('player','u15',30,'2026-11-20'),iv('veli','',30,'2026-11-20'),iv('coach','u18',7,'2026-11-24'),iv('admin','',7,'2026-11-24'));S=_S;
  s.users.push({...mkUser({email:'cem@altinsehirsk.test',name:'Cem Arı',role:'coach',phone:'0535 610 22 33',mustChange:false},'test1234'),pending:true,team:'u18',created:'2026-11-25'});
  s.users.push({...mkUser({email:'yigit@ornek.test',name:'Yiğit Şahin',role:'player',phone:'0536 774 18 20',mustChange:false},'test1234'),pending:true,team:'u15',created:'2026-11-26',
    reg:{first:'Yiğit',last:'Şahin',birth:'2012-04-18',pos:'Orta Saha',foot:'Sol',phone:'0536 774 18 20',g_name:'Murat Şahin',g_rel:'Baba',g_phone:'0532 418 77 05'}});
  s.nseq=(s.nseq||0)+1;s.notifs.push({id:uid('n'),seq:s.nseq,date:'2026-11-26',aud:'admin',kind:'team',title:'Onay bekleyen sporcu kaydı',text:'Yiğit Şahin sporcu olarak kaydoldu · U15 · Kulüp sayfasından onayla',by:'KulüpGo'});
  s.nseq=(s.nseq||0)+1;s.notifs.push({id:uid('n'),seq:s.nseq,date:'2026-11-25',aud:'admin',kind:'team',title:'Onay bekleyen başvuru',text:'Cem Arı antrenör olarak katılmak istiyor · Kulüp sayfasından onayla',by:'KulüpGo'});
  return s;
}
function seedEmpty(){
  return {v:19,club:{name:'',logo:null},users:[mkUser({email:'baskan@kulupgo.com',name:'Kulüp Başkanı',role:'baskan'},'KulupGo-2026')],
    notifs:[],nseq:0,nseen:{},archTeamTr:[],archTr:[],archive:[],teams:[],coaches:[],playerPid:null,nextCode:1,startBalance:0,
    players:[],trainings:[],matches:[],staff:[],tx:[],veliPid:null,templates:[],tests:[],reports:[],items:[],moves:[],assigns:[],transfers:[],invites:[],catsCustom:{gelir:[],gider:[]}};
}

function seedTransfers(s,avoid){
  const A=s.players.filter(p=>p.team==='a'&&!avoid.includes(p.id)),byJ=(x,y)=>y.joined.localeCompare(x.joined);
  const [i1,i2,i3]=[...A].sort(byJ),y19=s.players.filter(p=>p.team==='u19'&&!avoid.includes(p.id)).sort(byJ)[0];
  const apps=id=>s.matches.filter(m=>m.apps&&m.apps[id]&&m.apps[id].min).length;
  const lo=A.filter(p=>p!==i1&&p!==i2&&p!==i3).sort((x,y)=>apps(x.id)-apps(y.id)||byJ(y,x))[0];
  [[i1,'2026-07-05'],[i2,'2026-07-21'],[i3,'2026-08-03'],[y19,'2026-08-24']].forEach(([p,d])=>{if(p)p.joined=d});
  const tr=[],tx=[],rec=(o)=>{const t={id:uid('tf'),until:'',note:'',fee:0,pid:null,...o};if(t.pid){const p=s.players.find(q=>q.id===t.pid);t.name=p.first+' '+p.last;t.pos=p.pos}tr.push(t);
    if(t.fee)tx.push({id:uid('x'),date:t.date,kind:t.dir==='in'?'gider':'gelir',cat:t.dir==='in'?'Transfer & kiralama':'Transfer geliri',amount:t.fee,desc:`${t.name} · ${t.club}`});return t};
  rec({pid:i1.id,dir:'in',type:'bonservis',club:'Bursa Yıldızspor',fee:45000,date:i1.joined,team:'a',note:'2 yıllık sözleşme'});
  rec({pid:i2.id,dir:'in',type:'serbest',club:'Gemlik Belediyespor',date:i2.joined,team:'a',note:'Eski kulübüyle sözleşmesi bitmişti'});
  rec({pid:i3.id,dir:'in',type:'kiralik',club:'İnegöl Kafkasspor',fee:5000,date:i3.joined,until:'2026-12-31',team:'a',note:'Devre arasına kadar kiralık'});
  i3.loanIn={club:'İnegöl Kafkasspor',until:'2026-12-31',since:i3.joined};
  if(y19)rec({pid:y19.id,dir:'in',type:'serbest',club:'Osmangazi Gençlik',date:y19.joined,team:'u19',note:'Deneme idmanlarından sonra alındı'});
  rec({dir:'out',type:'bonservis',name:'Burak Tunç',pos:'Forvet',team:'u19',club:'Bursaspor U19',fee:60000,date:'2026-07-15',note:'Yetiştirme bedeli dahil'});
  const qp=s.players.filter(p=>p.team==='u19'&&p!==y19&&!avoid.includes(p.id)&&!(p.teams||[]).some(t=>t!=='u19')).sort((x,y)=>apps(x.id)-apps(y.id))[0];
  if(qp){rec({pid:qp.id,dir:'out',type:'birakti',team:'u19',club:'',date:'2026-11-12',note:'Üniversite sınavına hazırlanmak için bıraktı'});
    (qp.teamHistory||[]).filter(h=>!h.to).forEach(h=>h.to='2026-11-12');qp.left={date:'2026-11-12',club:'',type:'birakti',prevTeam:'u19',fee:qp.fee,salary:qp.salary};(qp.injuries||[]).filter(i=>!i.to).forEach(i=>i.to='2026-11-12');qp.team='none';qp.teams=[];qp.fee=0;qp.salary=0}
  rec({dir:'out',type:'serbest',name:'Okan Yel',pos:'Defans',team:'a',club:'Kestel Çilekspor',date:'2026-07-02',note:'Sözleşmesi uzatılmadı'});
  if(lo){rec({pid:lo.id,dir:'out',type:'kiralik',club:'Mudanya Spor',date:'2026-11-10',until:'2027-06-30',team:'a',note:'Forma şansı bulması için'});
    lo.loan={club:'Mudanya Spor',until:'2027-06-30',since:'2026-11-10',prevTeams:['a']};lo.teams=(lo.teams||[]).filter(t=>t!=='a');if(lo.team==='a')lo.team=lo.teams[0]||'none';
    (lo.teamHistory||[]).filter(h=>h.team==='a'&&!h.to).forEach(h=>h.to='2026-11-10')}
  rec({dir:'out',type:'serbest',name:'Emre Saydam',pos:'Orta Saha',team:'a',club:'Yalova FK',date:'2026-01-20',note:'Devre arasında ayrıldı'});
  rec({dir:'in',type:'kiralik',name:'Kaan Ateş',pos:'Kaleci',team:'a',club:'Karacabey Birlik',date:'2026-02-01',until:'2026-06-30',note:'Sakat kalecinin yerine'});
  rec({dir:'out',type:'donus',name:'Kaan Ateş',pos:'Kaleci',team:'a',club:'Karacabey Birlik',date:'2026-06-30',note:'Kiralık süresi bitti'});
  s.transfers=tr.sort((a,b)=>b.date.localeCompare(a.date));s.tx=[...s.tx,...tx].sort((a,b)=>b.date.localeCompare(a.date));
}

/* ---------- durum ---------- */
const KEY=DEMO?'kulupgo-test-v24':'kulupgo-v19';
let S; try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||S.v!==19||!Array.isArray(S.users))S=DEMO?seedDemo():seedEmpty();
S.transfers=S.transfers||[];S.invites=S.invites||[];S.catsCustom=S.catsCustom||{gelir:[],gider:[]};S.catsHidden=S.catsHidden||{gelir:[],gider:[]};
refreshTeams();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('Kaydedilemedi: tarayıcı depolama alanı dolu olabilir')}}
const UI={gTeam:'a',gTab:'test',gTest:'yoyo',gMode:null,gx:null,iTab:'stock',iCat:'all',iTeam:'all',trMode:null,mMode:null,mx:null,ev:{type:'goal',min:'',p:'',p2:''},role:'admin',coachId:null,fxSeason:'2026-27',fxTab:'fix',chSeason:'2026-27',pfSeason:'2026-27',pdTab:'dev',piSeason:'2026-27',prSeason:'2026-27',ptTab:'up',tplF:'all',calTeam:'all',pf:'all',psort:'pos',ptSeason:'2026-27',lgSeason:'2026-27',plgSeason:'2026-27',pmTab:'up',trTab:'today',mTab:'today',hTeam:'all',view:'home',team:'a',q:'',finYm:CUR_YM,finTab:'tx',mTeam:'all',tr:null,pendDel:null,md:null,tipData:null};
/* ---------- oturum, giriş ekranı, kulüp ve hesap yönetimi (v23) ---------- */
const SKEY=KEY+'-oturum';
const userByEmail=e=>(S.users||[]).find(u=>u.email===normEmail(e));
const curUser=()=>(S.users||[]).find(u=>u.id===UI.uid)||null;
const isOwner=()=>{const u=curUser();return !!u&&u.role==='baskan'};
const whoLabel=()=>{const u=curUser();return u?ROLE_L[u.role]+' · '+u.name:''};
const clubName=()=>(S.club&&S.club.name)||'KulüpGo';
const initials=n=>String(n||'?').trim().split(/\s+/).map(w=>w[0]).slice(0,2).join('').toLocaleUpperCase('tr');
function logoHtml(size){return S.club&&S.club.logo?`<img class="clogo" src="${esc(S.club.logo)}" alt="" style="width:${size}px;height:${size}px">`:CREST}
function setSession(id){try{if(id)localStorage.setItem(SKEY,id);else localStorage.removeItem(SKEY)}catch(e){}}
function getSession(){try{return localStorage.getItem(SKEY)}catch(e){return null}}
function applyUser(u){
  UI.uid=u.id;
  UI.role=u.role==='baskan'||u.role==='admin'?'admin':u.role;
  UI.coachId=u.role==='coach'?u.ref:null;
  if(u.role==='veli'){const rf=veliRefs(u);S.veliPid=rf.includes(S.veliPid)&&byId(S.veliPid)?S.veliPid:(rf.find(id=>byId(id))||null)}
  if(u.role==='player')S.playerPid=u.ref;
  Object.assign(UI,{rp:null,mTeam:'all',trMode:null,tr:null,mMode:null,mx:null,gMode:null,gx:null,menuOpen:false,bellOpen:false,pendDel:null});
  UI.team='all';
  if(TEAMS.length&&!TEAM[UI.gTeam])UI.gTeam=TEAMS[0].id;
}
function renderBrand(){
  const c1=document.getElementById('crest'),c2=document.getElementById('crest2');
  if(c1)c1.innerHTML=logoHtml(36);if(c2)c2.innerHTML=logoHtml(28);
  document.querySelectorAll('[data-club-name]').forEach(el=>el.textContent=clubName());
  const sf=document.getElementById('sideFoot');
  if(sf)sf.innerHTML=DEMO?`<div>Test sürümü: örnek verilerle çalışır, değişiklikler bu tarayıcıda tutulur.</div><button data-act="reset">Örnek verileri sıfırla</button>`:'';
}
function renderWho(){
  const u=curUser(),el=document.getElementById('whoBox');if(!el||!u)return;
  el.innerHTML=`<button class="whochip" data-act="go" data-v="settings" title="Hesabım"><i class="av" style="width:34px;height:34px;background:var(--navy);font-size:13px">${esc(initials(u.name))}</i><span class="whot"><b>${esc(u.name)}</b><small>${ROLE_L[u.role]}</small></span></button><button class="btn sm whoout" data-act="logout">Çıkış</button>`;
}

/* giriş ekranı */
const AUTH={mode:'login',err:'',email:''};
function showAuth(mode){AUTH.mode=mode||'login';document.body.classList.add('locked');closeModal();renderAuth()}
function enterApp(){
  AUTH.err='';document.body.classList.remove('locked');
  const a=document.getElementById('auth');a.hidden=true;a.innerHTML='';
  renderBrand();go(allowedViews().includes(UI.view)?UI.view:'home');
}
function needsSetup(){return isOwner()&&!(S.club&&S.club.name)}
function renderAuth(){
  if(AUTH.mode==='join'||AUTH.mode==='pending'){renderJoin();return}
  const a=document.getElementById('auth');a.hidden=false;
  const head=`<div class="authlogo">${S.club&&S.club.name?logoHtml(52):KG_MARK}<div><b>${esc(clubName())}</b><span class="muted">${S.club&&S.club.name?'KulüpGo ile kulüp takip':'Kulüp takip uygulaması'}</span></div></div>`;
  const err=AUTH.err?`<div class="autherr" role="alert">${esc(AUTH.err)}</div>`:'';
  const pw=(name,label,ac,extra='')=>`<label>${label}<span class="pwrap"><input type="password" name="${name}" autocomplete="${ac}" required ${extra}><button type="button" class="pwshow" data-act="pwShow" aria-label="Şifreyi göster">Göster</button></span></label>`;
  let body='';
  if(AUTH.mode==='login'){
    body=`<div class="authcard">${head}<h1>Giriş yap</h1><div class="muted">Kulübünün sana verdiği e-posta ve şifreyle gir.</div>
      <form id="loginform" novalidate>${err}
        <label>E-posta<input type="email" name="email" autocomplete="username" inputmode="email" required value="${esc(AUTH.email)}" placeholder="ornek@kulup.com"></label>
        ${pw('password','Şifre','current-password')}
        <button class="btn pri" type="submit">Giriş yap</button>
        <button type="button" class="linkbtn" data-act="authMode" data-v="forgot">Şifremi unuttum</button>
      </form></div>
      ${DEMO?`<div class="authcard demo"><b>Test hesapları</b><div class="muted" style="font-size:13px;margin:2px 0 10px">Bu sürüm denemek içindir. Hepsinin şifresi <b>test1234</b>. Birine dokununca o hesapla girersin.</div>
        <div class="list">${(S.users||[]).filter(u=>u.active).map(u=>`<button class="li demoacc" data-act="demoLogin" data-e="${esc(u.email)}"><span class="av" style="width:34px;height:34px;background:var(--navy);font-size:13px">${esc(initials(u.name))}</span><span class="grow"><b>${esc(u.name)}</b><span class="muted" style="display:block;font-size:12.5px">${ROLE_L[u.role]}${u.pending?' (onay bekliyor)':''}${u.role==='admin'&&!permOn(u,'finance')?' (mali işler kapalı)':''}${u.role==='veli'&&veliRefs(u).length>1?' ('+veliRefs(u).length+' çocuk)':''} · ${esc(u.email)}</span></span><span class="chev">›</span></button>`).join('')}</div></div>`:''}`;
  }else if(AUTH.mode==='forgot'){
    body=`<div class="authcard">${head}<h1>Şifreni mi unuttun?</h1>
      <p>Kulübünün başkanı veya bir yöneticisi sana yeni bir geçici şifre verebilir: <b>Kulüp › Hesaplar</b> bölümünde adının yanındaki <b>Şifre sıfırla</b> düğmesiyle.</p>
      <p class="muted" style="font-size:13.5px">Uygulama sunucuya taşındığında bu ekrandan e-postana sıfırlama bağlantısı gönderilecek.</p>
      <button class="btn pri" data-act="authMode" data-v="login" style="width:100%">Girişe dön</button></div>`;
  }else{
    const u=curUser(),setup=needsSetup();
    body=`<div class="authcard">${head}<h1>${setup?'Kulübünü kur':'Yeni şifreni belirle'}</h1>
      <div class="muted">${setup?'Hoş geldin. Önce kendi bilgilerini ve kulübünün adını gir, sonra geçici şifreni kendi şifrenle değiştir.':`Merhaba ${esc(u?u.name:'')}. Geçici şifreyle girdin; devam etmek için kendi şifreni belirle.`}</div>
      <form id="firstform" novalidate>${err}
        ${setup?`<label>Kulübün adı<input type="text" name="club" required maxlength="40" placeholder="Örn. Yeşilvadi Spor"></label>
        <label>Adın soyadın<input type="text" name="name" required maxlength="60" value="${u&&u.name!=='Kulüp Başkanı'?esc(u.name):''}"></label>
        <label>E-posta adresin (girişte bunu kullanacaksın)<input type="email" name="email" required autocomplete="username" value="${esc(u?u.email:'')}"></label>`:''}
        ${pw('p1','Yeni şifre (en az 8 karakter)','new-password','minlength="8"')}
        ${pw('p2','Yeni şifre (tekrar)','new-password','minlength="8"')}
        <button class="btn pri" type="submit">${setup?'Kaydet ve başla':'Şifremi kaydet'}</button>
        <button type="button" class="linkbtn" data-act="logout">Çıkış yap</button>
      </form></div>`;
  }
  a.innerHTML=`<div class="authbox">${body}<div class="authfoot muted">KulüpGo · app.kulupgo.com</div></div>`;
  const f=a.querySelector('input:not([value]),input[value=""]')||a.querySelector('input');if(f&&AUTH.mode!=='forgot')try{f.focus({preventScroll:true})}catch(e){}
}
function loginAs(u){
  if(u.pending){UI.uid=u.id;setSession(u.id);showAuth('pending');return}
  applyUser(u);setSession(u.id);u.lastLogin=TODAY;save();
  if(u.mustChange){AUTH.err='';showAuth('change');return}
  enterApp();toast('Hoş geldin, '+u.name.split(' ')[0]);
}
function logout(){if(AUTH.join)leaveJoin();setSession(null);UI.uid=null;UI.view='home';AUTH.err='';AUTH.email='';showAuth('login')}
const AUTH_FORMS={
  loginform:d=>{
    const u=userByEmail(d.email);AUTH.email=d.email||'';
    if(!d.email||!d.password){AUTH.err='E-posta ve şifreni yaz.';renderAuth();return}
    if(!u||!u.active||u.hash!==pwHash(u.email,d.password)){AUTH.err='E-posta veya şifre hatalı.';renderAuth();const p=document.querySelector('#loginform [name=password]');if(p)p.focus();return}
    loginAs(u);
  },
  firstform:d=>{
    const u=curUser(),setup=needsSetup();if(!u){logout();return}
    const bad=m=>{AUTH.err=m;renderAuth();if(setup){const f=document.getElementById('firstform');if(f){f.club.value=d.club||'';f.name.value=d.name||'';f.email.value=d.email||''}}};
    if(setup){
      if(!(d.club||'').trim())return bad('Kulübün adını yaz.');
      if(!(d.name||'').trim())return bad('Adını soyadını yaz.');
      if(!emailOk(d.email))return bad('Geçerli bir e-posta adresi yaz.');
      const o=userByEmail(d.email);if(o&&o.id!==u.id)return bad('Bu e-posta başka bir hesapta kullanılıyor.');
    }
    if((d.p1||'').length<8)return bad('Şifre en az 8 karakter olmalı.');
    if(d.p1!==d.p2)return bad('İki şifre aynı değil.');
    if(setup){S.club.name=d.club.trim();u.name=d.name.trim();u.email=normEmail(d.email)}
    u.hash=pwHash(u.email,d.p1);u.mustChange=false;save();enterApp();toast(setup?'Kulübün hazır. Logoyu Kulüp sayfasından yükleyebilirsin.':'Şifren kaydedildi');
  }
};

/* kulüp sayfası: bilgiler, logo, yöneticiler ve hesaplar */
const canManage=u=>u.role==='baskan'?false:u.role==='admin'?isOwner():UI.role==='admin';
function accStatus(u){return !u.active?'<span class="pill bad">Pasif</span>':u.mustChange?'<span class="pill warn">İlk giriş bekleniyor</span>':'<span class="pill good">Aktif</span>'}
function accRef(u){
  if(u.role==='coach'){const c=S.coaches.find(x=>x.id===u.ref);return c?c.teams.map(id=>TEAM[id]?TEAM[id].name:'').filter(Boolean).join(', ')||'Takım atanmadı':'—'}
  if(u.role==='veli'){const ks=veliRefs(u).map(byId).filter(Boolean);return ks.length?ks.map(p=>esc(pName(p))).join(', '):'Çocuk eklenmedi'}
  if(u.role==='veli'||u.role==='player'){const p=byId(u.ref);return p?esc(pName(p))+' · ID '+p.code:'Oyuncu kaydı silinmiş'}
  if(u.role==='admin'||u.role==='baskan')return permSummary(u);
  return u.phone?esc(u.phone):'';
}
function accTable(list,refHead){
  if(!list.length)return '<div class="empty" style="padding:18px">Henüz hesap yok.</div>';
  return `<div class="tbl-wrap" style="margin-top:8px"><table><thead><tr><th>Ad soyad</th><th>E-posta</th><th>${refHead}</th><th>Durum</th><th></th></tr></thead><tbody>
  ${list.map(u=>{const me=u.id===UI.uid,m=canManage(u)&&!me;
    return `<tr><td><b>${esc(u.name)}</b>${me?' <span class="pill neu">Sen</span>':''}${u.role==='baskan'?' <span class="pill good">Başkan</span>':''}</td><td>${esc(u.email)}</td><td>${accRef(u)}</td><td>${accStatus(u)}</td>
    <td class="r">${m?`<span class="row" style="gap:6px;justify-content:flex-end;flex-wrap:wrap">${u.role==='admin'?`<button class="btn sm" data-act="permEdit" data-id="${u.id}">Yetkiler</button>`:''}<button class="btn sm" data-act="accReset" data-id="${u.id}">${UI.pendDel==='rs'+u.id?'Sıfırlamayı onayla':'Şifre sıfırla'}</button>${u.role!=='coach'?`<button class="btn sm danger" data-act="accDel" data-id="${u.id}">${UI.pendDel==='ad'+u.id?'Silmeyi onayla':'Kaldır'}</button>`:''}</span>`:''}</td></tr>`}).join('')}
  </tbody></table></div>`;
}
function vClub(){
  const own=isOwner(),us=S.users||[],c=S.club||{};
  const admins=us.filter(u=>(u.role==='baskan'||u.role==='admin')&&!u.pending).sort((a,b)=>(a.role==='baskan'?0:1)-(b.role==='baskan'?0:1));
  const coachUs=us.filter(u=>u.role==='coach'&&!u.pending),fam=us.filter(u=>(u.role==='veli'||u.role==='player')&&!u.pending);
  return `${pendingCard()}<div class="card"><h3>Kulüp bilgileri</h3>
    <div class="clubrow">
      <div class="logobox">${c.logo?`<img src="${esc(c.logo)}" alt="Kulüp logosu">`:`<span>${CREST}<small class="muted">Logo yüklenmedi</small></span>`}</div>
      <div class="grow">
        <form id="clubform" class="form" style="grid-template-columns:minmax(0,1fr) auto;align-items:end"><label>Kulüp adı<input type="text" name="name" required maxlength="40" value="${esc(c.name||'')}"></label><button class="btn pri" type="submit">Kaydet</button></form>
        <div class="row" style="gap:8px;margin-top:14px;flex-wrap:wrap">
          <label class="btn" for="logoIn" tabindex="0">${c.logo?'Logoyu değiştir':'Logo yükle'}</label><input type="file" id="logoIn" class="sr" accept="image/png,image/jpeg,image/webp,image/svg+xml">
          ${c.logo?`<button class="btn danger" data-act="logoDel">${UI.pendDel==='logo'?'Kaldırmayı onayla':'Logoyu kaldır'}</button>`:''}
        </div>
        <div class="muted" style="font-size:12.5px;margin-top:8px">Kare ve şeffaf arka planlı PNG en iyi sonucu verir. Logo sol üstte, telefonda üst çubukta ve giriş ekranında görünür.</div>
      </div></div></div>
  ${invitesCard()}
  <div class="card"><div class="row between" style="flex-wrap:wrap;gap:8px"><h3 style="margin:0">Yöneticiler</h3>${own?'<button class="btn sm pri" data-act="adminNew">+ Yönetici ekle</button>':''}</div>
    <div class="muted" style="font-size:13px;margin-top:4px">Başkan kulübün bütün bölümlerini görür. Yöneticiler yalnızca başkanın açtığı bölümleri görür. ${own?'Her yöneticinin hangi bölümleri göreceğini <b>Yetkiler</b> düğmesiyle sen belirlersin; örneğin mali işleri kapatabilirsin. Yönetici eklemek ve çıkarmak yalnızca senin yetkinde.':'Yöneticilerin yetkilerini ve yönetici ekleyip çıkarmayı yalnızca başkan belirler.'}</div>
    ${accTable(admins,'Görebildikleri')}</div>
  <div class="card"><div class="row between" style="flex-wrap:wrap;gap:8px"><h3 style="margin:0">Antrenör hesapları</h3><button class="btn sm pri" data-act="coachNew">+ Antrenör ekle</button></div>
    <div class="muted" style="font-size:13px;margin-top:4px">Antrenör sadece kendisine atanan takımları görür. Takım atamasını ve antrenörü kaldırmayı Takımlar sayfasından yaparsın.</div>
    ${accTable(coachUs,'Takımları')}</div>
  <div class="card"><div class="row between" style="flex-wrap:wrap;gap:8px"><h3 style="margin:0">Veli ve sporcu hesapları</h3><button class="btn sm pri" data-act="famNew">+ Hesap aç</button></div>
    <div class="muted" style="font-size:13px;margin-top:4px">Veli yalnızca kendi çocuğunun kartını, sporcu yalnızca kendi kartını ve takımının programını görür. İdman puanlarını ve antrenör notlarını göremezler.</div>
    ${accTable(fam,'Oyuncu')}</div>`;
}
function adminForm(){
  return `<form id="adminform" class="form">
    <label>Ad soyad<input type="text" name="name" required maxlength="60"></label>
    <label>Telefon<input type="tel" name="phone"></label>
    <label class="full">E-posta (girişte bunu kullanacak)<input type="email" name="email" required></label>
    <fieldset><legend>Görebileceği bölümler</legend>${PERMS.map(([k,l])=>`<label class="chk"><input type="checkbox" name="p_${k}" checked> ${k==='finance'?'<b>'+l+'</b>':l}</label>`).join('')}</fieldset>
    <div class="full lockbox">İşaretini kaldırdığın bölümler yöneticinin menüsünde hiç görünmez. Mali işleri kapatırsan ana sayfadaki gelir-gider özeti, oyuncu kartlarındaki aidat ve maaş bilgileri de gizlenir. Yetkileri sonra da <b>Yetkiler</b> düğmesiyle değiştirebilirsin.</div>
    <div class="full row between"><span></span><button class="btn pri" type="submit">Yöneticiyi ekle</button></div></form>`;
}
function famForm(){
  const ps=[...S.players].sort(byName);
  if(!ps.length)return '<div class="empty-state"><p>Önce Oyuncular sayfasından oyuncu kaydet; veli ve sporcu hesapları bir oyuncuya bağlanır.</p></div>';
  return `<form id="famform" class="form">
    <label>Hesap türü<select name="role"><option value="veli">Veli</option><option value="player">Sporcu</option></select></label>
    <label>Oyuncu<select name="pid" required>${ps.map(p=>`<option value="${p.id}">${esc(pName(p))} · ${esc(teamsLabel(p))}</option>`).join('')}</select></label>
    <label>Ad soyad<input type="text" name="name" maxlength="60" placeholder="Boş bırakırsan kayıttaki ad kullanılır"></label>
    <label>E-posta (girişte bunu kullanacak)<input type="email" name="email" required></label>
    <div class="full row between"><span></span><button class="btn pri" type="submit">Hesabı aç</button></div></form>`;
}
function pwForm(){
  return `<form id="pwchange" class="form" novalidate>
    <label class="full">Mevcut şifre<input type="password" name="old" autocomplete="current-password" required></label>
    <label>Yeni şifre (en az 8 karakter)<input type="password" name="p1" autocomplete="new-password" required></label>
    <label>Yeni şifre (tekrar)<input type="password" name="p2" autocomplete="new-password" required></label>
    <div class="full row between"><span></span><button class="btn pri" type="submit">Şifreyi değiştir</button></div></form>`;
}
function credModal(title,u,pw){
  const txt=`KulüpGo giriş bilgilerin\nKulüp: ${clubName()}\nE-posta: ${u.email}\nGeçici şifre: ${pw}\nİlk girişte kendi şifreni belirleyeceksin.`;
  openModal(title,`<div class="list"><div class="li"><span class="grow"><span class="muted" style="font-size:12.5px">${ROLE_L[u.role]}</span><div><b>${esc(u.name)}</b></div></span></div>
    <div class="li"><span class="grow"><span class="muted" style="font-size:12.5px">E-posta</span><div><b>${esc(u.email)}</b></div></span></div>
    <div class="li"><span class="grow"><span class="muted" style="font-size:12.5px">Geçici şifre</span><div class="tmppw">${esc(pw)}</div></span></div></div>
    <div class="lockbox">Bu bilgileri ${esc(u.name.split(' ')[0])} ile paylaş; ilk girişte kendi şifresini belirleyecek. Geçici şifre bir daha gösterilmez, unutulursa <b>Şifre sıfırla</b> ile yenisini verirsin. Sunucuya geçince bu bilgiler davet e-postasıyla kendiliğinden gidecek.</div>
    <div class="row"><button class="btn pri" data-act="credCopy" data-t="${esc(txt)}">Bilgileri kopyala</button></div>`);
}
function addAccount(o){
  if(!(o.name||'').trim()){toast('Adı soyadı yaz');return null}
  if(!emailOk(o.email)){toast('Geçerli bir e-posta adresi yaz');return null}
  if(userByEmail(o.email)){toast('Bu e-posta başka bir hesapta kullanılıyor');return null}
  const pw=genPw(),u=mkUser({...o,name:o.name.trim()},pw);S.users.push(u);return {u,pw};
}
function readLogo(file){
  if(!file)return;if(file.size>8e6){toast('Dosya çok büyük (en fazla 8 MB)');return}
  const rd=new FileReader();rd.onerror=()=>toast('Dosya okunamadı');
  rd.onload=()=>{const img=new Image();img.onerror=()=>toast('Bu dosya resim olarak açılamadı');
    img.onload=()=>{const s=256,w=img.naturalWidth||s,h=img.naturalHeight||s,k=Math.min(s/w,s/h),c=document.createElement('canvas');c.width=c.height=s;
      c.getContext('2d').drawImage(img,(s-w*k)/2,(s-h*k)/2,w*k,h*k);
      S.club.logo=c.toDataURL('image/png');save();renderBrand();render();toast('Logo yüklendi')};
    img.src=rd.result};
  rd.readAsDataURL(file);
}

/* yönetici yetkileri: başkan hangi bölümleri göreceğini seçer (v24) */
const PERMS=[
  ['finance','Mali işler','Gelir-Gider sayfası, aidat ve maaşlar, ana sayfadaki gelir-gider özeti'],
  ['players','Oyuncular','Oyuncu listesi, oyuncu kartları ve yeni kayıt'],
  ['teams','Takımlar ve antrenörler','Takım kadroları, antrenör ekleme ve takıma atama'],
  ['transfers','Transferler','Gelen, giden ve kiralık oyuncular (bedeller yalnızca mali işler açıksa görünür)'],
  ['training','İdman','İdman programı, yoklama ve katılım'],
  ['matches','Maçlar','Fikstür, kadrolar ve maç sonuçları'],
  ['dev','Gelişim','Testler, karneler ve gelişim grafikleri'],
  ['inv','Malzeme','Depo, stok hareketleri ve zimmetler'],
  ['reports','Raporlar','Rapor oluşturma ve PDF indirme (mali bölümler yalnızca mali işler açıksa)'],
  ['club','Kulüp sayfası ve hesaplar','Kulüp adı ve logosu; antrenör, veli ve sporcu hesapları']];
const PERM_KEYS=PERMS.map(x=>x[0]);
const permOn=(u,k)=>!u||u.role!=='admin'||!u.perms||u.perms[k]!==false;
const perm=k=>permOn(curUser(),k);
function permSummary(u){
  const off=PERMS.filter(([k])=>!permOn(u,k));
  if(!off.length)return '<span class="pill good">Tüm bölümler</span>';
  if(off.length===PERMS.length)return '<span class="pill bad">Hepsi kapalı</span>';
  return `<span class="row" style="gap:4px;flex-wrap:wrap">${off.map(([k,l])=>`<span class="pill warn">${l} kapalı</span>`).join('')}</span>`;
}
function permForm(u){
  return `<div class="muted" style="font-size:13.5px">${esc(u.name)} hangi bölümleri görsün? Değişiklik hemen kaydedilir. Kapattığın bölüm yöneticinin menüsünden kalkar.</div>
    <div class="list">${PERMS.map(([k,l,d])=>`<label class="setrow"><span class="grow"><b>${l}</b><span class="muted" style="display:block;font-size:13px">${d}</span></span><span class="sw"><input type="checkbox" data-ch="perm" data-u="${u.id}" data-k="${k}" ${permOn(u,k)?'checked':''} aria-label="${l}"><i></i></span></label>`).join('')}</div>
    <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn sm" data-act="permPreset" data-id="${u.id}" data-v="nofin">Mali işler hariç hepsi</button><button class="btn sm" data-act="permPreset" data-id="${u.id}" data-v="all">Hepsini aç</button></div>`;
}
function vHomeAdminLite(){
  const wk=S.trainings.filter(t=>t.date>=TODAY&&t.date<=iso(ymd(TODAY)+6*864e5)).length;
  const up=S.matches.filter(m=>m.status!=='played'&&m.date>=TODAY&&m.date<=iso(ymd(TODAY)+30*864e5)&&TEAM[m.team]).sort((x,y)=>(x.date+(x.time||'')).localeCompare(y.date+(y.time||'')));
  const inj=S.players.filter(p=>activeInj(p)).length;
  return `<div class="grid g4">
    <div class="card kpi"><div class="l">Oyuncu</div><div class="v num">${S.players.length}</div><div class="s">${inj} sakat</div></div>
    <div class="card kpi"><div class="l">Takım</div><div class="v num">${TEAMS.length}</div><div class="s">${S.coaches.length} antrenör</div></div>
    <div class="card kpi"><div class="l">Bu hafta idman</div><div class="v num">${wk}</div><div class="s">Önümüzdeki 7 gün</div></div>
    <div class="card kpi"><div class="l">Yaklaşan maç · 30 gün</div><div class="v num">${up.length}</div><div class="s">${up[0]?esc(up[0].opp)+' · '+fmtDs(up[0].date):'Planlı maç yok'}</div></div></div>
  <div class="grid g2">
    ${perm('matches')?`<div class="card"><div class="row between"><h3 style="margin:0">Yaklaşan maçlar</h3><button class="btn sm" data-act="go" data-v="matches">Tüm maçlar</button></div>${up.slice(0,4).map(m=>upcomingRow(m)).join('')||'<div class="empty">Bekleyen maç yok.</div>'}</div>`:''}
    ${perm('training')?attendanceCard():''}
    ${perm('players')?alertsCard():''}
  </div>
  ${perm('finance')?'':'<div class="lockbox">Gelir-gider, aidat ve maaş bilgileri senin hesabına kapalı. Bu yetkiyi kulübün başkanı açabilir.</div>'}`;
}

let ST={};
function computeStats(){
  const m={}; for(const p of S.players)m[p.id]={tr:0,att:0,izin:0,perf:[],apps:0,min:0,goal:0,ast:0,y:0,r:0,games:[]};
  for(const t of S.trainings)for(const [pid,r] of Object.entries(t.rec)){const s=m[pid];if(!s)continue;s.tr++;
    if(r.s==='geldi'){s.att++;if(r.p)s.perf.push({date:t.date,p:r.p,n:r.n||'',focus:t.focus})}else if(r.s==='izinli')s.izin++}
  for(const g of S.matches){if(g.status!=='played')continue;for(const [pid,a] of Object.entries(g.apps)){const s=m[pid];if(!s)continue;s.apps++;s.min+=a.min;s.goal+=a.goal||0;s.ast+=a.ast||0;s.y+=a.y||0;s.r+=a.r||0;s.games.push({g,a})}}
  for(const k in m){m[k].perf.sort((a,b)=>a.date.localeCompare(b.date));m[k].games.sort((a,b)=>b.g.date.localeCompare(a.g.date))}
  return m;
}
const can={
  enter:()=>UI.role==='coach',
  fin:()=>UI.role==='admin'&&perm('finance'),
  perf:()=>UI.role==='admin'||UI.role==='coach',
  edit:()=>UI.role==='admin',
  staff:()=>UI.role==='admin'||UI.role==='coach'
};
const pName=p=>p.first+' '+p.last;
const activeInj=p=>(p.injuries||[]).find(i=>!i.to);
function licState(p){if(!p.licenseExp)return null;const d=Math.round((ymd(p.licenseExp)-ymd(TODAY))/864e5);
  return d<0?{cls:'bad',t:'Lisans süresi doldu',days:d}:d<=45?{cls:'warn',t:`Lisans ${d} gün sonra bitiyor`,days:d}:null}
const cardsHtml=(y,r)=>(y?`<span class="ycard" title="Sarı kart"></span> ${y}`:'')+(y&&r?' &nbsp;':'')+(r?`<span class="rcard" title="Kırmızı kart"></span> ${r}`:'');
const byName=(a,b)=>pName(a).localeCompare(pName(b),'tr');
const inTeam=(p,t)=>p.team===t||(p.teams||[]).includes(t);
const pTeams=p=>[...new Set([p.team,...(p.teams||[])])].filter(t=>t&&t!=='none'&&TEAM[t]);
const teamsLabel=p=>pTeams(p).map(t=>TEAM[t].name).join(' · ')||(p.left?'Ayrıldı':p.loan?'Kiralıkta':'Takımsız');
const teamPlayers=id=>S.players.filter(p=>inTeam(p,id)).sort(byName);
const byId=id=>S.players.find(p=>p.id===id);
const aidatPaid=(pid,ym)=>S.tx.some(t=>t.cat==='Aidat'&&t.pid===pid&&t.period===ym);
const salPaid=(key,val,ym)=>S.tx.some(t=>t[key]===val&&t.period===ym&&t.kind==='gider');
const sumM=(ym,kind)=>S.tx.filter(t=>t.kind===kind&&t.date.startsWith(ym)).reduce((a,t)=>a+t.amount,0);
const balance=()=>S.startBalance+S.tx.reduce((a,t)=>a+(t.kind==='gelir'?t.amount:-t.amount),0);
const pct=(a,b)=>b?Math.round(a/b*100):0;
const attClass=v=>v>=85?'good':v>=70?'warn':'bad';
const attColor=v=>`var(--${attClass(v)})`;
function av(p,size=44){
  const fs=Math.round(size*.38);
  return `<span class="av" style="width:${size}px;height:${size}px;background:${TEAM[p.team].color};font-size:${fs}px">${p.photo?`<img src="${p.photo}" alt="">`:esc(p.first[0]+p.last[0])}</span>`;
}

/* ---------- gezinme ---------- */
const VIEWS={reports:'Raporlar',transfers:'Transferler',club:'Kulüp',home:'Ana Sayfa',players:'Oyuncular',teams:'Takımlar',training:'İdman',matches:'Maçlar',fixture:'Fikstür',dev:'Gelişim',finance:'Gelir-Gider',inv:'Malzeme',profile:'Profil',calendar:'Takvim',settings:'Ayarlar'};
const HASH={reports:'raporlar',transfers:'transferler',club:'kulup',home:'ana-sayfa',players:'oyuncular',teams:'takimlar',training:'idman',matches:'maclar',fixture:'fikstur',dev:'gelisim',finance:'gelir-gider',inv:'malzeme',profile:'profil',calendar:'takvim',settings:'ayarlar'};
function allowedViews(){return UI.role==='admin'?['home','players','training','matches','dev','finance','inv']:UI.role==='coach'?['home','players','training','matches','dev']:['home','dev']}
function go(v){if(!allowedViews().includes(v))v='home';if(v!==UI.view)UI.teamOpen=null;UI.view=v;try{history.replaceState(null,'','#'+HASH[v])}catch(e){}render();window.scrollTo(0,0)}

function render(){
  NUMS=null;
  ST=computeStats();
  DISC=discipline();
  const av_=allowedViews();
  const navHtml=av_.map(v=>`<button class="${UI.view===v?'on':''}" data-act="go" data-v="${v}">${IC[v==='home'?'home':v]}<span>${viewLabel(v)}</span></button>`).join('');
  document.getElementById('nav').innerHTML=navHtml;
  document.getElementById('bnav').innerHTML=av_.length>1?bnavHtml(av_):'';
  renderMenuSheet(av_);
  document.getElementById('bnav').style.display=av_.length>1&&!UI.trMode&&!UI.mMode&&!UI.gMode?'':'none';
  document.getElementById('title').innerHTML=`<h2>${UI.view==='home'&&UI.role==='veli'?'Veli Paneli':UI.view==='home'&&UI.role==='player'?'Sporcu Paneli':viewLabel(UI.view)}</h2>`;
  renderWho();
  const el=document.getElementById('view');
  renderBellSafe();
  el.innerHTML=UI.role==='veli'&&UI.view!=='settings'&&!byId(S.veliPid)?vNoKid():({home:UI.role==='admin'?vHomeAdmin:UI.role==='coach'?vHomeCoach:UI.role==='player'?vHomePlayer:vHomeVeli,teams:vTeams,fixture:vFixture,players:vPlayers,training:vTraining,matches:vMatches,finance:vFinance,dev:vDev,inv:vInv,profile:vProfilePlayer,calendar:vCalendar,settings:vSettings,club:vClub,transfers:vTransfers,reports:vReports})[UI.view]();
  if(UI.role==='veli'&&UI.view!=='settings'&&byId(S.veliPid))el.innerHTML=kidBar()+el.innerHTML;
  bindCharts();
}

/* ---------- grafikler ---------- */
function niceMax(v){const e=Math.pow(10,Math.floor(Math.log10(v)));const f=v/e;return (f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*e}
function barPath(x,y,w,h,r){if(h<=0)return '';r=Math.min(r,h,w/2);return `M${x},${y+h}V${y+r}Q${x},${y} ${x+r},${y}H${x+w-r}Q${x+w},${y} ${x+w},${y+r}V${y+h}Z`}
function incomeChart(){
  const data=MONTHS.map(ym=>({ym,g:sumM(ym,'gelir'),c:sumM(ym,'gider')}));
  const W=640,H=250,L=56,Rr=8,T=12,B=28,iw=W-L-Rr,ih=H-T-B;
  const max=niceMax(Math.max(...data.map(d=>Math.max(d.g,d.c)))*1.05);
  const y=v=>T+ih-v/max*ih, gw=iw/data.length, bw=Math.min(30,(gw-20)/2);
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Son 6 ay gelir ve gider">`;
  for(let i=0;i<=4;i++){const v=max/4*i,yy=y(v);s+=`<line x1="${L}" x2="${W-Rr}" y1="${yy}" y2="${yy}" stroke="var(--line)" ${i?'stroke-dasharray="2 4"':''}/><text x="${L-8}" y="${yy+4}" text-anchor="end">${short(v)}</text>`}
  data.forEach((d,i)=>{const cx=L+gw*i+gw/2;const x1=cx-bw-1,x2=cx+1;
    s+=`<path d="${barPath(x1,y(d.g),bw,T+ih-y(d.g),4)}" fill="var(--s1)"/><path d="${barPath(x2,y(d.c),bw,T+ih-y(d.c),4)}" fill="var(--s2)"/>`;
    const [yy,mm]=d.ym.split('-').map(Number);
    s+=`<text x="${cx}" y="${H-8}" text-anchor="middle" ${d.ym===CUR_YM?'style="fill:var(--ink);font-weight:700"':''}>${MNS[mm-1]}${d.ym===CUR_YM?' *':''}</text>`;
    s+=`<rect class="hit" data-i="${i}" x="${L+gw*i}" y="${T}" width="${gw}" height="${ih}" fill="transparent"/>`;
  });
  s+='</svg>';
  UI.tipData=data;
  const rows=data.map(d=>`<tr><td>${ymLabel(d.ym)}</td><td class="r">${tl(d.g)}</td><td class="r">${tl(d.c)}</td><td class="r ${d.g-d.c>=0?'pos':'neg'}">${tl(d.g-d.c)}</td></tr>`).join('');
  return `<div class="legend"><span><i style="background:var(--s1)"></i>Gelir</span><span><i style="background:var(--s2)"></i>Gider</span></div>
  <div class="chart" id="incChart">${s}<div class="tip" id="tip"></div></div>
  <div class="muted" style="font-size:12px">* ${CUR_MN} ayı devam ediyor (${+TODAY.slice(8)} ${CUR_MN} itibarıyla).</div>
  <details><summary>Tablo olarak göster</summary><div class="tbl-wrap"><table><thead><tr><th>Ay</th><th class="r">Gelir</th><th class="r">Gider</th><th class="r">Net</th></tr></thead><tbody>${rows}</tbody></table></div></details>`;
}
function bindCharts(){
  const c=document.getElementById('incChart'); if(!c)return;
  const tip=document.getElementById('tip'), svg=c.querySelector('svg');
  const show=e=>{const h=e.target.closest('.hit');if(!h){tip.style.display='none';return}
    const d=UI.tipData[+h.dataset.i];const n=d.g-d.c;
    tip.innerHTML=`<b>${ymLabel(d.ym)}</b><div class="tr"><span>Gelir</span><span>${tl(d.g)}</span></div><div class="tr"><span>Gider</span><span>${tl(d.c)}</span></div><div class="tr" style="border-top:1px solid var(--line);margin-top:4px;padding-top:4px"><span>Net</span><b class="${n>=0?'pos':'neg'}" style="font-size:14px">${tl(n)}</b></div>`;
    tip.style.display='block';
    const cr=c.getBoundingClientRect(), hr=h.getBoundingClientRect();
    let left=hr.left-cr.left+hr.width/2-tip.offsetWidth/2; left=Math.max(0,Math.min(left,cr.width-tip.offsetWidth));
    tip.style.left=left+'px'; tip.style.top='0px';
    svg.querySelectorAll('.hit').forEach(r=>r.setAttribute('fill','transparent')); h.setAttribute('fill','rgba(127,127,127,.08)');
  };
  svg.addEventListener('mousemove',show); svg.addEventListener('click',show);
  svg.addEventListener('mouseleave',()=>{tip.style.display='none';svg.querySelectorAll('.hit').forEach(r=>r.setAttribute('fill','transparent'))});
}
function sparkline(perf){
  const pts=perf.slice(-12); if(pts.length<2)return '<div class="muted">Henüz yeterli değerlendirme yok.</div>';
  const W=320,H=84,L=22,Rr=10,T=8,B=18,iw=W-L-Rr,ih=H-T-B;
  const x=i=>L+i/(pts.length-1)*iw, y=v=>T+ih-(v-1)/9*ih;
  const line=pts.map((p,i)=>`${i?'L':'M'}${x(i).toFixed(1)},${y(p.p).toFixed(1)}`).join('');
  const area=line+`L${x(pts.length-1)},${T+ih}L${x(0)},${T+ih}Z`;
  const last=pts[pts.length-1];
  return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Son ${pts.length} idman performans puanı">
   ${[1,5,10].map(v=>`<line x1="${L}" x2="${W-Rr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" ${v!==1?'stroke-dasharray="2 4"':''}/><text x="${L-6}" y="${y(v)+4}" text-anchor="end">${v}</text>`).join('')}
   <path d="${area}" fill="var(--s1)" opacity=".12"/><path d="${line}" fill="none" stroke="var(--s1)" stroke-width="2" stroke-linejoin="round"/>
   <circle cx="${x(pts.length-1)}" cy="${y(last.p)}" r="4.5" fill="var(--s1)" stroke="var(--surface)" stroke-width="2"/>
   <text x="${L}" y="${H-3}">${fmtDs(pts[0].date)}</text><text x="${W-Rr}" y="${H-3}" text-anchor="end">${fmtDs(last.date)} · ${last.p}/10</text>
  </svg></div>`;
}

/* ---------- ana sayfalar ---------- */
function teamAttendance(teamId,days=28){
  const from=iso(ymd(TODAY)-days*864e5); let a=0,t=0;
  for(const tr of S.trainings)if(tr.team===teamId&&tr.date>=from)for(const r of Object.values(tr.rec)){t++;if(r.s==='geldi')a++}
  return pct(a,t);
}
function alertsCard(){
  const inj=S.players.filter(p=>activeInj(p));
  const lic=S.players.map(p=>({p,l:licState(p)})).filter(x=>x.l).sort((a,b)=>a.l.days-b.l.days).slice(0,6);
  const row=(p,sub,pill)=>`<div class="li" data-act="openPlayer" data-id="${p.id}" style="cursor:pointer">${av(p,32)}<span class="grow"><b>${esc(pName(p))}</b><div class="muted" style="font-size:12.5px">${sub}</div></span>${pill}</div>`;
  return `<div class="card"><h3>Sakatlık, ceza ve lisans uyarıları</h3><div class="list">
   ${S.players.filter(p=>p.team!=='okul'&&isSusp(p)).map(p=>row(p,`${teamsLabel(p)} · ${DISC.why[p.id]||'kart'} cezası`,'<span class="pill bad">Cezalı</span>')).join('')}
   ${S.players.filter(p=>p.team!=='okul'&&!isSusp(p)&&DISC.yc[p.id]===YC_LIMIT-1).map(p=>row(p,`${teamsLabel(p)} · bir sarı kart daha görürse cezalı`,'<span class="pill warn">3 sarı</span>')).join('')}
   ${inj.map(p=>{const i=activeInj(p);return row(p,`${teamsLabel(p)} · ${esc(i.desc)}`,`<span class="pill bad">Dönüş ${i.exp?fmtDs(i.exp):'?'}</span>`)}).join('')}
   ${lic.map(({p,l})=>row(p,`${teamsLabel(p)} · lisans bitiş ${fmtD(p.licenseExp)}`,`<span class="pill ${l.cls}">${l.days<0?'Süresi doldu':l.days+' gün'}</span>`)).join('')}
   ${!inj.length&&!lic.length?'<div class="empty">Uyarı yok.</div>':''}</div></div>`;
}
function attendanceCard(){
  return `<div class="card"><h3>İdman katılımı · son 4 hafta</h3>${TEAMS.map(t=>{const v=teamAttendance(t.id);return `
   <div class="li"><span class="grow"><b>${t.name}</b><div class="meter" style="margin-top:6px"><i style="width:${v}%;background:${attColor(v)}"></i></div></span><span class="num" style="font-weight:700;width:44px;text-align:right">%${v}</span></div>`}).join('')}</div>`;
}
function vHomeAdmin(){
  if(!perm('finance'))return vHomeAdminLite();
  const g=sumM(CUR_YM,'gelir'),c=sumM(CUR_YM,'gider'),pg=sumM(PREV_YM,'gelir');
  const pendA=S.players.filter(p=>p.fee>0&&!aidatPaid(p.id,CUR_YM));
  const pendS=S.players.filter(p=>p.salary>0&&!salPaid('pid',p.id,CUR_YM)).reduce((a,p)=>a+p.salary,0)+S.staff.filter(s=>!salPaid('sid',s.id,CUR_YM)).reduce((a,s)=>a+s.salary,0);
  const cats={};S.tx.filter(t=>t.kind==='gider'&&t.date.startsWith(PREV_YM)).forEach(t=>cats[t.cat]=(cats[t.cat]||0)+t.amount);
  const cl=Object.entries(cats).sort((a,b)=>b[1]-a[1]); const cmax=cl[0]?cl[0][1]:1;
  return `
  <div class="grid g4">
    <div class="card kpi"><div class="l">${CUR_MN} geliri</div><div class="v num">${tl(g)}</div><div class="s">${PREV_MN}: ${tl(pg)}</div></div>
    <div class="card kpi"><div class="l">${CUR_MN} gideri</div><div class="v num">${tl(c)}</div><div class="s">Ödenmemiş maaş: ${tl(pendS)}</div></div>
    <div class="card kpi"><div class="l">${CUR_MN} net</div><div class="v num ${g-c>=0?'pos':'neg'}">${tl(g-c)}</div><div class="s">Maaşlar ödenince: ${tl(g-c-pendS)}</div></div>
    <div class="card kpi"><div class="l">Kasa bakiyesi</div><div class="v num">${tl(balance())}</div><div class="s">${S.players.length} oyuncu · ${TEAMS.length} takım</div></div>
  </div>
  <div class="grid g2">
    <div class="card"><div class="row between"><h3 style="margin:0">Gelir ve gider · son 6 ay</h3><button class="btn sm" data-act="go" data-v="finance">Tüm hareketler</button></div><div style="margin-top:12px">${incomeChart()}</div></div>
    <div class="card"><div class="row between" style="margin-bottom:10px"><h3 style="margin:0">Bekleyen aidatlar · ${CUR_MN}</h3><span class="pill warn">${pendA.length} kişi · ${tl(pendA.reduce((a,p)=>a+p.fee,0))}</span></div>
      <div class="list">${pendA.slice(0,5).map(p=>`<div class="li">${av(p,32)}<span class="grow"><b>${esc(pName(p))}</b><div class="muted" style="font-size:12.5px">${teamsLabel(p)} · Veli: ${esc(p.guardian.name)} · ${esc(p.guardian.phone)}</div></span><span class="num">${tl(p.fee)}</span><button class="btn sm" data-act="payFee" data-id="${p.id}" data-ym="${CUR_YM}">Tahsil et</button></div>`).join('')||'<div class="empty">Bu ay bekleyen aidat yok.</div>'}</div>
      ${pendA.length>5?`<button class="btn sm" style="margin-top:8px" data-act="finTab" data-t="fee">Tümünü gör (${pendA.length})</button>`:''}
    </div>
  </div>
  <div class="grid g3">
    <div class="card"><h3>Gider dağılımı · ${PREV_MN}</h3>${cl.map(([k,v])=>`<div class="hbar"><span>${k}</span><span class="t"><i style="width:${v/cmax*100}%"></i></span><span class="num">${tl(v)}</span></div>`).join('')}</div>
    ${attendanceCard()}
    ${alertsCard()}
  </div>`;
}
function vHomeCoach(){
  const from=iso(ymd(TODAY)-30*864e5);
  const top=S.players.filter(p=>p.team!=='okul').map(p=>{const pp=ST[p.id].perf.filter(x=>x.date>=from);return {p,avg:pp.length?pp.reduce((a,x)=>a+x.p,0)/pp.length:0,n:pp.length}}).filter(x=>x.n>=4).sort((a,b)=>b.avg-a.avg).slice(0,6);
  const low=S.players.map(p=>({p,v:pct(ST[p.id].att,ST[p.id].tr)})).filter(x=>x.v<70).sort((a,b)=>a.v-b.v).slice(0,6);
  const last=[...S.trainings].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,6);
  return `
  <div class="card row between"><div><h3 style="margin:0">Bugün: ${fmtD(TODAY)}</h3><div class="muted">${todayTeams().map(t=>t.name+' '+t.time).join(' · ')||'Programda idman yok'}</div></div><button class="btn gold big" data-act="go" data-v="training">${IC.training}İdmanlara git</button></div>
  <div class="card"><div class="row between"><h3 style="margin:0">Yaklaşan maçlar</h3><button class="btn sm" data-act="go" data-v="matches">Tüm maçlar</button></div>
    ${S.matches.filter(m=>m.status!=='played').sort((x,y)=>(x.date+(x.time||'')).localeCompare(y.date+(y.time||''))).slice(0,4).map(upcomingRow).join('')||'<div class="empty">Bekleyen maç yok.</div>'}</div>
  <div class="grid g2e">
    ${attendanceCard()}
    ${alertsCard()}
    <div class="card"><h3>En yüksek idman performansı · son 30 gün</h3><div class="list">${top.map(x=>`<div class="li" data-act="openPlayer" data-id="${x.p.id}" style="cursor:pointer">${av(x.p,32)}<span class="grow"><b>${esc(pName(x.p))}</b><div class="muted" style="font-size:12.5px">${TEAM[x.p.team].name} · ${x.p.pos}</div></span><span class="num" style="font-weight:700">${x.avg.toFixed(1)}</span></div>`).join('')}</div></div>
    <div class="card"><h3>Katılımı düşük oyuncular</h3><div class="list">${low.map(x=>`<div class="li" data-act="openPlayer" data-id="${x.p.id}" style="cursor:pointer">${av(x.p,32)}<span class="grow"><b>${esc(pName(x.p))}</b><div class="muted" style="font-size:12.5px">${TEAM[x.p.team].name} · Veli: ${esc(x.p.guardian.phone)}</div></span><span class="pill bad">%${x.v}</span></div>`).join('')||'<div class="empty">Herkes %70 üzerinde.</div>'}</div></div>
  </div>`;
}
function vHomeVeli(){
  const p=byId(S.veliPid); if(!p)return '<div class="empty">Kayıtlı çocuk bulunamadı.</div>';
  const paid=aidatPaid(p.id,CUR_YM);
  return `<div class="card row between"><div><div class="muted">Hoş geldiniz</div><h3 style="margin:0">${esc((curUser()||{}).name||p.guardian.name)}</h3></div>
    <span class="pill ${paid?'good':'warn'}">${CUR_MN} aidatı: ${paid?'Ödendi':'Bekliyor · '+tl(p.fee)}</span></div>
    ${playerDetail(p)}
    <div class="lockbox">Veli hesabı yalnızca kendi çocuğunun kartını görür. İdman performans puanları ve antrenör notları sadece antrenör ve yöneticilere açıktır.</div>`;
}

/* ---------- oyuncular ---------- */
function vPlayers(){
  const mt=myTeams(), unas=UI.role==='admin'?S.players.filter(p=>!pTeams(p).length&&!p.left&&!p.loan):[]; if(UI.team!=='all'&&!mt.includes(UI.team)&&!((UI.team==='none'||UI.team==='left'||UI.team==='quit')&&UI.role==='admin'))UI.team='all';
  const q=UI.q.toLocaleLowerCase('tr');
  const base=S.players.filter(p=>UI.team==='left'?!!p.left&&p.left.type!=='birakti':UI.team==='quit'?!!p.left&&p.left.type==='birakti':p.left?false:UI.team==='all'?(UI.role==='admin'||pTeams(p).some(t=>mt.includes(t))):UI.team==='none'?!pTeams(p).length&&!p.loan:inTeam(p,UI.team));
  const flts=playerFilters(), cur=flts.find(f=>f.k===UI.pf)||flts[0]; if(cur.k!==UI.pf)UI.pf='all';
  const srt=PSORTS.find(x=>x.k===UI.psort)||PSORTS[0];
  const list=base.filter(p=>cur.f(p)&&(!q||pName(p).toLocaleLowerCase('tr').includes(q)||p.code.includes(q))).sort((a,b)=>srt.f(a,b)||byName(a,b));
  const active=UI.pf!=='all'||q;
  return `
  <div class="tabs"><button class="${UI.team==='all'?'on':''}" data-act="team" data-t="all">Tümü<span class="c">${UI.role==='admin'?S.players.filter(p=>!p.left).length:S.players.filter(p=>pTeams(p).some(t=>mt.includes(t))).length}</span></button>${myTeamObjs().map(t=>`<button class="${UI.team===t.id?'on':''}" data-act="team" data-t="${t.id}">${t.name}<span class="c">${S.players.filter(p=>inTeam(p,t.id)).length}</span></button>`).join('')}${UI.role==='admin'?`<button class="${UI.team==='none'?'on':''}" data-act="team" data-t="none">Takımsız<span class="c">${unas.length}</span></button>`:''}${UI.role==='admin'&&S.players.some(p=>p.left&&p.left.type!=='birakti')?`<button class="${UI.team==='left'?'on':''}" data-act="team" data-t="left">Ayrılanlar<span class="c">${S.players.filter(p=>p.left&&p.left.type!=='birakti').length}</span></button>`:''}${UI.role==='admin'&&S.players.some(p=>p.left&&p.left.type==='birakti')?`<button class="${UI.team==='quit'?'on':''}" data-act="team" data-t="quit">Futbolu bırakanlar<span class="c">${S.players.filter(p=>p.left&&p.left.type==='birakti').length}</span></button>`:''}</div>
  ${UI.team==='left'?'<div class="lockbox">Başka kulübe giden veya kiralık süresi biten oyuncuların kayıtları istatistikleriyle birlikte burada saklanır. Ayrıntılar Transferler sayfasında.</div>':''}${UI.team==='quit'?'<div class="lockbox">Futbolu bırakan oyuncuların kartları istatistikleri, idman ve maç geçmişiyle birlikte burada saklanır. Geri dönerse Transferler sayfasından yeniden kaydedebilirsin.</div>':''}${UI.team==='none'?'<div class="lockbox">Kaydı yapılmış ama henüz bir takıma eklenmemiş oyuncular. Takımlar bölümünden "Oyuncu ekle" ile takıma ekleyebilirsin.</div>':''}
  <div class="row between pfbar">
    <div class="row pfctl">
      <input type="text" class="search" id="q" placeholder="İsim veya ID ara (örn. 0012)" value="${esc(UI.q)}" data-ch="q" aria-label="Oyuncu ara">
      <label class="pfsel ${UI.pf!=='all'?'on':''}"><span>Filtre</span><select data-ch="pf" aria-label="Filtre">${flts.map(f=>{const n=base.filter(f.f).length;return `${f.grp?`<optgroup label="${f.grp}">`:''}<option value="${f.k}" ${f.k===UI.pf?'selected':''} ${!n&&f.k!=='all'&&f.k!==UI.pf?'disabled':''}>${f.l}${f.k==='all'?'':` (${n})`}</option>${f.end?'</optgroup>':''}`}).join('')}</select></label>
      <label class="pfsel"><span>Sırala</span><select data-ch="psort" aria-label="Sıralama">${PSORTS.map(x=>`<option value="${x.k}" ${x.k===srt.k?'selected':''}>${x.l}</option>`).join('')}</select></label>
    </div>
    ${can.edit()?`<button class="btn pri" data-act="newPlayer">+ Oyuncu ekle</button>`:''}
  </div>
  ${active?`<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:-6px"><span class="muted" style="font-size:13px"><b style="color:var(--ink)">${list.length}</b> / ${base.length} oyuncu gösteriliyor</span>${UI.pf!=='all'?`<span class="pill neu">${cur.l}</span>`:''}${q?`<span class="pill neu">“${esc(UI.q)}”</span>`:''}<button class="btn sm" data-act="pfClear">Filtreyi temizle</button></div>`:''}
  <div class="pgrid">${list.map(pcard).join('')||`<div class="empty">${active?'Bu filtreye uyan oyuncu yok.':UI.team==='none'?'Takımsız oyuncu yok.':UI.team==='all'?'Henüz oyuncu yok.':UI.team==='left'?'Ayrılan oyuncu yok.':UI.team==='quit'?'Futbolu bırakan oyuncu yok.':'Bu takımda oyuncu yok.'}</div>`}</div>`;
}
function pcard(p){
  const s=ST[p.id], v=pct(s.att,s.tr), isOkul=p.team==='okul';
  let chips='';
  if(can.fin()&&p.fee>0)chips+=aidatPaid(p.id,CUR_YM)?'<span class="pill good">Aidat ödendi</span>':'<span class="pill warn">Aidat bekliyor</span>';
  if(can.fin()&&p.salary>0)chips+=`<span class="pill neu">${tl(p.salary)}/ay</span>`;
  chips+=loanPill(p);
  if(activeInj(p)&&!p.left)chips+='<span class="pill bad">Sakat</span>';
  {const ot=pTeams(p).filter(t=>t!==UI.team&&TEAM[t]);if(UI.view==='players'&&UI.team==='all')chips+=`<span class="pill neu">${ot.length?ot.map(t=>TEAM[t].name).join(', '):'Takımsız'}</span>`;else if(ot.length&&UI.view==='players')chips+=`<span class="pill neu">Ayrıca ${ot.map(t=>TEAM[t].name).join(', ')}</span>`}
  if(p.team!=='okul'&&UI.role!=='veli'){if(isSusp(p))chips+='<span class="pill bad">Cezalı</span>';else if(DISC.yc[p.id]===YC_LIMIT-1)chips+='<span class="pill warn">3 sarı</span>'}
  const ls=licState(p); if(ls&&UI.role!=='veli')chips+=`<span class="pill ${ls.cls}">${ls.days<0?'Lisans bitti':ls.days===0?'Lisans bugün bitiyor':'Lisans '+ls.days+' gün'}</span>`;
  if(v<70&&!p.left)chips+='<span class="pill bad">Düşük katılım</span>';
  return `<button class="pcard" data-act="openPlayer" data-id="${p.id}">
   <div class="pc-head">${av(p,48)}<div><div class="pc-name">${esc(pName(p))}</div><div class="pc-meta">${p.pos} · ${age(p.birth)} yaş</div></div><span class="idb">${p.code}</span></div>
   <div class="pc-foot">${chips}</div>
   <div class="pc-stats"><div><b>${s.att}/${s.tr}</b><span>İdman</span></div><div><b>${isOkul?'—':s.apps}</b><span>Maç</span></div><div><b>${isOkul?'—':s.min+"'"}</b><span>Dakika</span></div></div>
   <div class="meter" style="border:0;border-radius:0;height:4px"><i style="width:${v}%;background:${attColor(v)};border-radius:0"></i></div>
  </button>`;
}
function playerDetail(p,season){
  const s=ST[p.id], v=pct(s.att,s.tr), adult=p.team==='a', isOkul=p.team==='okul';
  const past=!!season&&season!==SEASON_CUR, pz=past?pastSeasonStats(p,season):null;
  const avgP=s.perf.length?(s.perf.reduce((a,x)=>a+x.p,0)/s.perf.length).toFixed(1):'—';
  const notes=s.perf.filter(x=>x.n).slice(-5).reverse();
  let fin='';
  if(can.fin()){
    if(p.fee>0){const hist=MONTHS.slice(-4).map(ym=>`<span class="pill ${aidatPaid(p.id,ym)?'good':'warn'}">${MNS[+ym.slice(5)-1]}: ${aidatPaid(p.id,ym)?'Ödendi':'Bekliyor'}</span>`).join(' ');
      fin=`<div class="card"><div class="row between"><h3 style="margin:0">Aidat</h3><b class="num">${tl(p.fee)} / ay</b></div><div class="row" style="margin-top:10px;gap:6px">${hist}</div>${!aidatPaid(p.id,CUR_YM)?`<button class="btn gold sm" style="margin-top:12px" data-act="payFee" data-id="${p.id}" data-ym="${CUR_YM}">${CUR_MN} aidatını tahsil et</button>`:''}</div>`}
    else if(p.salary>0){const paid=salPaid('pid',p.id,CUR_YM);
      fin=`<div class="card"><div class="row between"><h3 style="margin:0">Maaş</h3><b class="num">${tl(p.salary)} / ay</b></div><div class="row" style="margin-top:10px">${CUR_MN}: <span class="pill ${paid?'good':'warn'}">${paid?'Ödendi':'Ödenmedi'}</span> · Yıllık toplam: <b class="num">${tl(p.salary*12)}</b></div>${!paid?`<button class="btn sm" style="margin-top:12px" data-act="paySal" data-id="${p.id}">${CUR_MN} maaşını öde</button>`:''}</div>`}
  } else if((UI.role==='veli'||UI.role==='player')&&p.fee>0){
    fin=`<div class="card"><div class="row between"><h3 style="margin:0">Aidat</h3><b class="num">${tl(p.fee)} / ay</b></div><div class="row" style="margin-top:10px;gap:6px">${MONTHS.slice(-4).map(ym=>`<span class="pill ${aidatPaid(p.id,ym)?'good':'warn'}">${MNS[+ym.slice(5)-1]}: ${aidatPaid(p.id,ym)?'Ödendi':'Bekliyor'}</span>`).join(' ')}</div></div>`;
  }
  const perf=can.perf()?`<div class="card"><div class="row between"><h3 style="margin:0">İdman performansı</h3><span class="pill lock">Sadece antrenör & yönetici</span></div>
     <div class="row" style="margin:10px 0 4px;gap:20px"><div><span class="muted">Ortalama</span> <b class="num" style="font-size:20px;font-family:var(--display)">${avgP}</b><span class="muted">/10</span></div><div><span class="muted">Değerlendirme</span> <b class="num">${s.perf.length}</b></div></div>
     ${sparkline(s.perf)}
     ${notes.length?`<div class="list" style="margin-top:8px">${notes.map(n=>`<div class="li"><span class="grow">${esc(n.n)}<div class="muted" style="font-size:12.5px">${fmtD(n.date)} · ${n.focus}</div></span><span class="num">${n.p}/10</span></div>`).join('')}</div>`:''}</div>`:'';
  const gList=past?pz.games:s.games.slice(0,5);
  const games=(isOkul&&!past)?'':`<div class="card"><h3>${past?season+(UI.role==='veli'?' sezonu maçları':' sezonu maçlarım'):season?'Son maçlar · '+SEASON_CUR:'Son maçlar'}</h3>${gList.length?`<div class="list">${gList.map(({g,a})=>`<div class="li"><span class="grow"><b>${esc(g.opp)}</b> <span class="muted">· ${g.venue}${g.squad?.nums?.[p.id]?` · forma #${g.squad.nums[p.id]}`:''}</span><div class="muted" style="font-size:12.5px">${fmtD(g.date)}</div></span><span class="score" style="font-size:17px">${g.us}-${g.them}</span><span class="num" style="min-width:96px;text-align:right">${a.min}'${a.goal?` · ${a.goal} gol`:''}${a.ast?` · ${a.ast} ast`:''}${a.y||a.r?' · '+cardsHtml(a.y,a.r):''}</span></div>`).join('')}</div>`:`<div class="muted">${past?(UI.role==='veli'?'Bu sezon maça çıkmadı.':'Bu sezon maça çıkmadın.'):'Henüz maça çıkmadı.'}</div>`}</div>`;
  const HERO=`<div class="card hero">${av(p,84)}<div><h1>${esc(pName(p))}</h1><div class="muted">${teamsLabel(p)} · ${p.pos} · ${age(p.birth)} yaş · ${p.foot} ayak</div>
     <div class="row" style="gap:6px;margin-top:8px">${p.license?`<span class="pill ${licState(p)?.cls||'neu'}">Lisans ${esc(p.license)}${p.licenseExp?' · bitiş '+fmtD(p.licenseExp):''}</span>`:''}${loanPill(p)}${activeInj(p)?'<span class="pill bad">Sakat</span>':''}<span class="pill neu">Kayıt: ${fmtD(p.joined)}</span></div></div><span class="jn"><small>KULÜP ID</small>${p.code}</span></div>`;
  const GENEL=`${past?`<div class="stats">
    ${(()=>{const r=myTrRows(p,season),g=r.filter(x=>x.s==='geldi').length;return r.length?`<div><b>${g}/${r.length}</b><span>İdmana katıldı (%${pct(g,r.length)})</span></div>`:'<div><b>—</b><span>İdman kaydı yok</span></div>'})()}
    <div><b>${pz.apps}</b><span>Maça çıktı${pz.tid?' · '+TEAM[pz.tid].name:''}</span></div>
    <div><b>${TL.format(pz.min)}'</b><span>Süre aldı</span></div>
    <div><b>${pz.goal}</b><span>Gol</span></div>
    <div><b>${pz.ast}</b><span>Asist</span></div>
    <div><b style="font-size:20px;line-height:1.4">${cardsHtml(pz.y,pz.r)||'0'}</b><span>Kart</span></div>
  </div>`:`<div class="stats">
    <div><b>${s.att}/${s.tr}</b><span>İdmana katıldı (%${v})</span></div>
    <div><b>${s.izin}</b><span>İzinli</span></div>
    ${isOkul?'':`<div><b>${s.apps}</b><span>Maça çıktı</span></div>
    <div><b>${s.min}'</b><span>Süre aldı</span></div>
    <div><b>${s.goal}</b><span>Gol</span></div>
    <div><b>${s.ast}</b><span>Asist</span></div>
    <div><b style="font-size:20px;line-height:1.4">${cardsHtml(s.y,s.r)||'0'}</b><span>Kart · sayaç ${DISC.yc[p.id]||0}/${YC_LIMIT}${isSusp(p)?' · <b class="neg">cezalı</b>':''}</span></div>`}
  </div>`}
  <div class="grid g2e">
    <div class="card"><h3>Oyuncu bilgileri</h3><dl class="dl">
      <dt>Doğum tarihi</dt><dd>${fmtD(p.birth)}</dd><dt>Boy / kilo</dt><dd>${p.height} cm · ${p.weight} kg</dd>
      ${p.license?`<dt>Lisans bitiş</dt><dd>${p.licenseExp?fmtD(p.licenseExp):'—'}</dd>`:''}
      <dt>${adult?'Meslek':'Okul'}</dt><dd>${esc(p.school)||'—'}</dd>
      ${can.staff()||UI.role==='veli'||UI.role==='player'?`<dt>Telefon</dt><dd>${esc(p.phone)||'—'}</dd><dt>Adres</dt><dd>${esc(p.address)}</dd>`:''}
      ${p.notes?`<dt>Not</dt><dd>${esc(p.notes)}</dd>`:''}
    </dl></div>
    <div class="card"><h3>${adult?'Acil durum kişisi':'Veli bilgileri'}</h3><dl class="dl">
      <dt>Ad soyad</dt><dd>${esc(p.guardian.name)}</dd><dt>Yakınlık</dt><dd>${esc(p.guardian.rel)}</dd>
      <dt>Telefon</dt><dd>${esc(p.guardian.phone)}</dd>${p.guardian.phone2?`<dt>2. telefon</dt><dd>${esc(p.guardian.phone2)}</dd>`:''}
    </dl></div>
  </div>
`;
  const finL=p.fee>0?'Aidat':p.salary>0?'Maaş':'Aidat';
  return pTabs(HERO,[['genel','Genel',GENEL+trfHistCard(p)],['maclar','Maçlar',games],['gelisim','Gelişim',devCard(p)],['performans','Performans',perf],
    ['saglik','Sakatlık',injCard(p),!!activeInj(p)],['mali',finL,fin],['malzeme','Malzeme',zimmetCard(p)]]);
}
function pTabs(hero,tabs){
  tabs=tabs.filter(t=>t[2]&&String(t[2]).trim());
  const k=tabs.some(t=>t[0]===UI.ptab)?UI.ptab:tabs[0][0];
  return `<div class="pdetail"><div class="ptop">${hero}<div class="tabs ptabs" role="tablist" aria-label="Oyuncu kartı bölümleri">${tabs.map(([id,l,,dot])=>`<button type="button" role="tab" id="pt-${id}" class="${id===k?'on':''}" aria-selected="${id===k}" tabindex="${id===k?0:-1}" data-act="ptab" data-k="${id}">${l}${dot?'<span class="pdot" aria-label="aktif sakatlık"></span>':''}</button>`).join('')}</div></div>
    <div class="ppanels">${tabs.map(([id,,html])=>`<div class="ppanel" data-k="${id}" role="tabpanel" aria-labelledby="pt-${id}" ${id===k?'':'hidden'}>${html}</div>`).join('')}</div></div>`;
}
function injCard(p){
  const inj=activeInj(p), past=(p.injuries||[]).filter(i=>i.to).sort((a,b)=>b.from.localeCompare(a.from));
  return `<div class="card"><div class="row between"><h3 style="margin:0">Sakatlık durumu</h3>${can.enter()?`<button class="btn sm" data-act="newInj" data-id="${p.id}">+ Sakatlık ekle</button>`:''}</div>
   ${inj?`<div class="injbox"><span class="pill bad">Sakat</span> <b>${esc(inj.desc)}</b><div class="muted" style="font-size:13px;margin-top:4px">${fmtD(inj.from)} tarihinden beri · Tahmini dönüş: ${inj.exp?fmtD(inj.exp):'belirsiz'}</div>${can.enter()?`<button class="btn sm" style="margin-top:10px" data-act="healInj" data-pid="${p.id}" data-id="${inj.id}">İyileşti olarak işaretle</button>`:''}</div>`
        :'<div class="row" style="margin-top:10px"><span class="pill good">Sağlıklı</span><span class="muted">Aktif sakatlık yok</span></div>'}
   ${past.length?`<div class="muted" style="font-size:12px;font-weight:700;margin-top:12px">GEÇMİŞ</div><div class="list">${past.map(i=>`<div class="li"><span class="grow">${esc(i.desc)}<div class="muted" style="font-size:12.5px">${fmtD(i.from)} – ${fmtD(i.to)}</div></span><span class="num muted">${Math.round((ymd(i.to)-ymd(i.from))/864e5)} gün</span></div>`).join('')}</div>`:''}</div>`;
}
function injForm(p){return `<form id="injform" class="form" data-id="${p.id}">
  <label class="full">Sakatlık<input type="text" name="desc" required placeholder="Örn. Arka adale zorlanması"></label>
  <label>Başlangıç<input type="date" name="from" value="${TODAY}" required></label>
  <label>Tahmini dönüş<input type="date" name="exp"></label>
  <div class="full row between"><span class="muted">Sakat oyuncular yoklamada otomatik "izinli" işaretlenir.</span><button class="btn pri" type="submit">Kaydet</button></div></form>`}
function openPlayer(id){
  const p=byId(id); if(!p)return;
  openModal(`${esc(pName(p))} · ${teamsLabel(p)}`, playerDetail(p), can.edit()?`<button class="btn" data-act="editPlayer" data-id="${p.id}">Düzenle</button>`:'');
  const mb=document.getElementById('modalBox');mb.classList.add('fixed');const pd=mb.querySelector('.pdetail');if(pd)pd.classList.add('inmodal');
}
function playerForm(p){
  const isNew=!p; p=p||{team:'none',teams:[],first:'',last:'',pos:'Orta Saha',birth:'2012-01-01',height:'',weight:'',foot:'Sağ',phone:'',school:'',address:'',license:'',licenseExp:'',injuries:[],joined:TODAY,guardian:{name:'',rel:'Anne',phone:'',phone2:''},fee:UI.team==='okul'?1500:0,salary:0,photo:null,notes:''};
  UI.photoDraft=p.photo;
  const o=(arr,v)=>arr.map(x=>`<option ${x===v?'selected':''}>${x}</option>`).join('');
  return `<form id="pform" class="form" data-id="${isNew?'':p.id}">
   <div class="full row">${'<span id="phPrev">'+av({...p,first:p.first||'?',last:p.last||'?',photo:UI.photoDraft},72)+'</span>'}<label style="flex:1">Fotoğraf<input type="file" accept="image/*" id="phIn"></label></div>
   <label>Ad<input type="text" name="first" required value="${esc(p.first)}"></label>
   <label>Soyad<input type="text" name="last" required value="${esc(p.last)}"></label>
   <label>Takım${isNew?'<input type="text" value="Kayıttan sonra Takımlar bölümünden eklenir" disabled>':`<input type="text" value="${esc(teamsLabel(p))}" disabled title="Takımlar bölümünden değiştirilir">`}</label>
   <label>Kulüp ID<input type="text" value="${isNew?pad4(S.nextCode)+' (kayıtta otomatik verilir)':p.code}" disabled></label>
   <label>Mevki<select name="pos">${o(POS,p.pos)}</select></label>
   <label>Kullandığı ayak<select name="foot">${o(['Sağ','Sol','İki ayak'],p.foot)}</select></label>
   <label>Doğum tarihi<input type="date" name="birth" value="${p.birth}"></label>
   <label>Kayıt tarihi<input type="date" name="joined" value="${p.joined}"></label>
   <label>Boy (cm)<input type="number" name="height" value="${esc(p.height)}"></label>
   <label>Kilo (kg)<input type="number" name="weight" value="${esc(p.weight)}"></label>
   <label>Telefon<input type="tel" name="phone" value="${esc(p.phone)}"></label>
   <label>Lisans no<input type="text" name="license" value="${esc(p.license)}"></label>
   <label>Lisans bitiş tarihi<input type="date" name="licenseExp" value="${p.licenseExp||''}"></label>
   <label>Okul / meslek<input type="text" name="school" value="${esc(p.school)}"></label>
   <label class="full">Adres<input type="text" name="address" value="${esc(p.address)}"></label>
   <fieldset><legend>Veli / acil durum kişisi</legend>
     <label>Ad soyad<input type="text" name="g_name" value="${esc(p.guardian.name)}"></label>
     <label>Yakınlık<input type="text" name="g_rel" value="${esc(p.guardian.rel)}"></label>
     <label>Telefon<input type="tel" name="g_phone" value="${esc(p.guardian.phone)}"></label>
     <label>2. telefon<input type="tel" name="g_phone2" value="${esc(p.guardian.phone2)}"></label>
   </fieldset>
   ${can.fin()?`<fieldset><legend>Finans</legend>
     <label>Aylık aidat (₺) · alınan<input type="number" name="fee" min="0" step="50" value="${p.fee}"></label>
     <label>Aylık maaş (₺) · ödenen<input type="number" name="salary" min="0" step="500" value="${p.salary}"></label>
   </fieldset>`:''}
   <label class="full">Not<textarea name="notes">${esc(p.notes)}</textarea></label>
   <div class="full row between">${isNew?'<span></span>':`<button type="button" class="btn danger" data-act="delPlayer" data-id="${p.id}">${UI.pendDel===p.id?'Silmeyi onayla':'Oyuncuyu sil'}</button>`}<button class="btn pri" type="submit">${isNew?'Oyuncuyu kaydet':'Değişiklikleri kaydet'}</button></div>
  </form>`;
}

/* ---------- idman ---------- */
const DOW=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
const DOWS=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];
const CHK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const XX='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>';
const MARK=[{s:'geldi',l:'Geldi',i:CHK},{s:'gelmedi',l:'Gelmedi',i:XX},{s:'izinli',l:'İzinli',i:'İ'}];
function todayTeams(){return TEAMS.filter(t=>S.trainings.some(x=>x.team===t.id&&x.date===TODAY)).sort((a,b)=>trTime(a.id,TODAY).localeCompare(trTime(b.id,TODAY)))}
const trTime=(tid,d)=>{const x=S.trainings.find(t=>t.team===tid&&t.date===d);return (x&&x.time)||(TEAM[tid]&&TEAM[tid].time)||''};
const findTr=(team,date)=>S.trainings.find(t=>t.team===team&&t.date===date);
function trSum(t){const r=Object.values(t.rec),a=r.filter(x=>x.s==='geldi'),sc=a.filter(x=>x.p);
  return {n:r.length,a:a.length,g:r.filter(x=>x.s==='gelmedi').length,i:r.filter(x=>x.s==='izinli').length,avg:sc.length?sc.reduce((s,x)=>s+ +x.p,0)/sc.length:null,scored:sc.length}}
function startTr(team,date,mode){
  const ex=findTr(team,date);
  UI.tr=ex?JSON.parse(JSON.stringify(ex)):{id:null,team,date,focus:'Taktik',rec:{},rated:false};
  if(mode==='att'&&!hasAtt(ex))teamPlayers(team).forEach(p=>{if(activeInj(p))UI.tr.rec[p.id]={s:'izinli'}});
  UI.trMode=mode;closeModal();UI.view='training';render();window.scrollTo(0,0);
}
function storeTr(tr){
  const c=JSON.parse(JSON.stringify(tr));
  if(c.id)S.trainings=S.trainings.map(t=>t.id===c.id?c:t);else{c.id=uid('t');S.trainings.push(c)}
  save();
}
function vTraining(){return UI.trMode==='att'?vAttSheet():UI.trMode==='rate'?vRateSheet():UI.trMode==='plan'?vPlanSheet():vTrOverview()}
function trStatusPill(t){const s=trSum(t);return t.rated?'<span class="pill good">Tamamlandı</span>':`<span class="pill warn">Puanlama bekliyor${s.scored?` · ${s.scored}/${s.a}`:''}</span>`}

function vTrOverview(){
  const f28=iso(ymd(TODAY)-28*864e5), f30=iso(ymd(TODAY)-30*864e5);
  let a=0,n=0; S.trainings.filter(t=>hasAtt(t)&&t.date>=f28).forEach(t=>{const s=trSum(t);a+=s.a;n+=s.n});
  const sc=[]; S.trainings.filter(t=>t.date>=f30).forEach(t=>Object.values(t.rec).forEach(r=>{if(r.p)sc.push(+r.p)}));
  const pend=S.trainings.filter(t=>hasAtt(t)&&!t.rated).sort((x,y)=>y.date.localeCompare(x.date));
  const w=new Date(ymd(TODAY)).getUTCDay();
  const today=todayTeams().map(t=>{
    const tr=findTr(t.id,TODAY), s=hasAtt(tr)&&trSum(tr), cnt=S.players.filter(p=>inTeam(p,t.id)).length, inj=S.players.filter(p=>inTeam(p,t.id)&&activeInj(p)).length;
    const planBtn=`<button class="btn sm" data-act="planStart" data-t="${t.id}" data-d="${TODAY}">${tr&&tr.plan&&tr.plan.blocks.length?'Planı düzenle':'Plan hazırla'}</button>`;
    const act=!hasAtt(tr)?planBtn+`<button class="btn gold big" data-act="trStart" data-t="${t.id}" data-d="${TODAY}">${IC.training}Yoklama al</button>`
      :!tr.rated?`${trStatusPill(tr)}<button class="btn sm" data-act="trStart" data-t="${t.id}" data-d="${TODAY}">Yoklamayı düzenle</button><button class="btn pri big" data-act="rateStart" data-id="${tr.id}">Puanla</button>`
      :`${trStatusPill(tr)}<button class="btn sm" data-act="trStart" data-t="${t.id}" data-d="${TODAY}">Yoklama</button><button class="btn sm" data-act="rateStart" data-id="${tr.id}">Puanlar</button>`;
    return `<div class="today"><div class="tinfo"><span class="ttime">${t.time}</span><div><b style="font-size:16px">${t.name}</b><div class="muted" style="font-size:13px">${s?`<span class="pos">${s.a} geldi</span> · <span class="neg">${s.g} gelmedi</span> · ${s.i} izinli`:`${cnt} oyuncu${inj?` · ${inj} sakat`:''} · yoklama alınmadı`}${tr&&planSum(tr.plan)?`<br>Plan: ${planSum(tr.plan)}`:''}</div></div></div><div class="tact">${act}</div></div>`;
  }).join('');
  const hist=[...S.trainings].filter(hasAtt).sort((x,y)=>y.date.localeCompare(x.date)||x.team.localeCompare(y.team)).slice(0,12);
  const order=[1,2,3,4,5,6,0];
  return `
  <div class="grid g4">
    <div class="card kpi"><div class="l">${CUR_MN} ayında yapılan idman</div><div class="v num">${S.trainings.filter(t=>hasAtt(t)&&t.date.startsWith(CUR_YM)).length}</div><div class="s">${TEAMS.length} takım toplamı</div></div>
    <div class="card kpi"><div class="l">Katılım · son 4 hafta</div><div class="v num" style="color:${attColor(pct(a,n))}">%${pct(a,n)}</div><div class="s">${a} / ${n} oyuncu-idman</div></div>
    <div class="card kpi"><div class="l">Ort. performans · 30 gün</div><div class="v num">${sc.length?(sc.reduce((x,y)=>x+y,0)/sc.length).toFixed(1):'—'}<span style="font-size:18px" class="muted">/10</span></div><div class="s">${sc.length} değerlendirme</div></div>
    <div class="card kpi"><div class="l">Puanlama bekleyen</div><div class="v num ${pend.length?'':'pos'}">${pend.length}</div><div class="s">${pend.length?'idman puanlanmadı':'Hepsi tamam'}</div></div>
  </div>
  <div class="card">
    <div class="row between"><h3 style="margin:0">Bugünün idmanları</h3><span class="muted">${fmtD(TODAY)} · ${DOW[w]}</span></div>
    ${today||'<div class="empty">Bugün programda idman yok.</div>'}
    <details style="margin-top:10px"><summary>Programda olmayan bir idman için yoklama al</summary>
      <div class="row" style="margin-top:10px"><select id="xTeam" aria-label="Takım">${TEAMS.map(t=>`<option value="${t.id}">${t.name}</option>`).join('')}</select><input type="date" id="xDate" value="${TODAY}" max="${TODAY}" aria-label="Tarih"><button class="btn" data-act="trStartX">Yoklama al</button></div>
    </details>
  </div>
  ${pend.filter(t=>t.date!==TODAY).length?`<div class="card"><h3>Puanlaması bekleyen idmanlar</h3><div class="list">${pend.filter(t=>t.date!==TODAY).map(t=>{const s=trSum(t);return `<div class="li"><span class="grow"><b>${TEAM[t.team].name}</b> · ${t.focus}<div class="muted" style="font-size:12.5px">${fmtD(t.date)} · ${s.a} oyuncu geldi</div></span><button class="btn pri sm" data-act="rateStart" data-id="${t.id}">Puanla</button></div>`}).join('')}</div></div>`:''}
  <div class="grid g2e">
    ${attendanceCard()}
    <div class="card"><h3>Haftalık program</h3><div class="list">${TEAMS.map(t=>`<div class="li"><b class="grow">${t.name}</b><span class="muted">${order.filter(d=>t.days.includes(d)).map(d=>DOWS[d]).join(', ')}</span><span class="num" style="font-weight:700;width:52px;text-align:right">${t.time}</span></div>`).join('')}</div></div>
  </div>
  ${topicCard()}
  <div class="card"><h3>Son idmanlar</h3><div class="tbl-wrap"><table><thead><tr><th>Tarih</th><th>Takım</th><th>Odak</th><th class="r">Katılım</th><th class="r">Ort. puan</th><th>Durum</th><th></th></tr></thead><tbody>
  ${hist.map(t=>{const s=trSum(t);return `<tr><td style="white-space:nowrap">${fmtD(t.date)}</td><td><b>${TEAM[t.team].name}</b></td><td>${t.focus}</td><td class="r"><span class="pill ${attClass(pct(s.a,s.n))}">${s.a}/${s.n}</span></td><td class="r">${s.avg?s.avg.toFixed(1):'—'}</td><td>${trStatusPill(t)}</td><td class="r" style="white-space:nowrap"><button class="btn sm" data-act="trStart" data-t="${t.team}" data-d="${t.date}">Yoklama</button> <button class="btn sm" data-act="rateStart" data-id="${t.id}">Puan</button> <button class="btn sm" data-act="planStart" data-t="${t.team}" data-d="${t.date}">Plan</button></td></tr>`}).join('')}
  </tbody></table></div></div>`;
}

function vAttSheet(){
  const tr=UI.tr, ps=teamPlayers(tr.team);
  const c={geldi:0,gelmedi:0,izinli:0}; ps.forEach(p=>{const r=tr.rec[p.id];if(r&&r.s)c[r.s]++});
  const un=ps.length-c.geldi-c.gelmedi-c.izinli;
  return `
  <div class="card">
    <div class="row between"><button class="btn sm" data-act="trBack">← Vazgeç</button><span class="pill warn">${tr.id?'Yoklama düzenleniyor':'Yoklama'}</span></div>
    <h2 style="margin-top:12px">${TEAM[tr.team].name} · ${fmtD(tr.date)}</h2>
    <div class="row" style="margin-top:10px"><label class="row muted" style="gap:8px;font-size:13px;font-weight:600">İdman odağı <select data-ch="trFocus">${FOCUS.map(f=>`<option ${f===tr.focus?'selected':''}>${f}</option>`).join('')}</select></label></div>
    ${tr.plan&&tr.plan.blocks.length?`<div class="nchips">${tr.plan.blocks.map(b=>`<span class="nchip">${b.type} · ${b.min} dk</span>`).join('')}</div>`:''}
    <div class="marklegend">${MARK.map(m=>`<span><i class="mk ${m.s} on" aria-hidden="true">${m.i}</i>${m.l}</span>`).join('')}</div>
  </div>
  <div class="card" style="padding:4px 16px">
    ${ps.map(p=>{const r=tr.rec[p.id]||{},inj=activeInj(p);return `<div class="arow">${av(p,40)}<div class="grow"><b>${esc(pName(p))}</b><div class="muted" style="font-size:12.5px">ID ${p.code} · ${p.pos}${inj?' · <span class="neg" style="font-weight:600">Sakat</span>':''}</div></div>
      <div class="marks" role="group" aria-label="${esc(pName(p))}">${MARK.map(m=>`<button class="mk ${m.s} ${r.s===m.s?'on':''}" data-act="trSet" data-id="${p.id}" data-s="${m.s}" title="${m.l}" aria-label="${m.l}" aria-pressed="${r.s===m.s}">${m.i}</button>`).join('')}</div></div>`}).join('')}
  </div>
  <div class="actionbar">
    <span class="num"><b class="pos">${c.geldi}</b> geldi · <b class="neg">${c.gelmedi}</b> gelmedi · <b style="color:var(--warn)">${c.izinli}</b> izinli${un?` · <span class="muted">${un} kaldı</span>`:''}</span>
    <div class="row" style="gap:8px">${un?'<button class="btn sm" data-act="trAll">Kalanlar geldi</button>':''}<button class="btn gold" data-act="trClose">Yoklamayı kapat</button></div>
  </div>`;
}

function vRateSheet(){
  const tr=UI.tr, ps=teamPlayers(tr.team).filter(p=>tr.rec[p.id]?.s==='geldi');
  const done=ps.filter(p=>tr.rec[p.id].p).length;
  return `
  <div class="card">
    <div class="row between"><button class="btn sm" data-act="trBack">← Geri</button><span class="pill lock">Sadece antrenör & yönetici görür</span></div>
    <h2 style="margin-top:12px">Puanlama · ${TEAM[tr.team].name} · ${fmtD(tr.date)}</h2>
    <div class="muted" style="margin-top:4px">${tr.focus} idmanı · yoklamada gelen ${ps.length} oyuncu</div>
  </div>
  <div class="card" style="padding:4px 16px">
    ${ps.map(p=>{const r=tr.rec[p.id];return `<div class="rrow">${av(p,40)}<div style="min-width:0"><b>${esc(pName(p))}</b><div class="muted" style="font-size:12.5px">ID ${p.code} · ${p.pos}</div></div>
      <select data-ch="trPerf" data-id="${p.id}" aria-label="${esc(pName(p))} puan"><option value="">Puan</option>${[10,9,8,7,6,5,4,3,2,1].map(n=>`<option value="${n}" ${r.p==n?'selected':''}>${n} / 10</option>`).join('')}</select>
      <input type="text" placeholder="Not (isteğe bağlı)" value="${esc(r.n||'')}" data-ch="trNote" data-id="${p.id}" aria-label="${esc(pName(p))} not"></div>`}).join('')||'<div class="empty">Bu idmana gelen oyuncu yok.</div>'}
  </div>
  <div class="actionbar"><span class="num" id="rateCount"><b>${done}</b> / ${ps.length} puanlandı</span><button class="btn gold" data-act="rateSave">Puanlamayı kaydet</button></div>`;
}

/* ---------- maçlar ---------- */
const KITS={lacivert:{n:'Lacivert',c:'#1f2d5a'},altin:{n:'Altın sarı',c:'#d9a62e'},beyaz:{n:'Beyaz',c:'#f4f4f2'},kirmizi:{n:'Kırmızı',c:'#c62828'},mavi:{n:'Mavi',c:'#1e6fd9'},
  yesil:{n:'Yeşil',c:'#2e8b3d'},turuncu:{n:'Turuncu',c:'#ef6c00'},siyah:{n:'Siyah',c:'#16181d'},gri:{n:'Gri',c:'#8a8f98'},mor:{n:'Mor',c:'#6a3d9a'}};
function jersey(k,size=34){const c=(KITS[k]||KITS.gri).c;return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true"><path d="M11 3.5L4 7.5l3 6 3-1.5V29h12V12l3 1.5 3-6-7-4c-1 1.8-2.8 2.8-5 2.8s-4-1-5-2.8z" fill="${c}" stroke="var(--muted)" stroke-width="1.1" stroke-linejoin="round"/></svg>`}
const EVT=[{t:'goal',l:'Gol'},{t:'opp',l:'Rakip gol'},{t:'sub',l:'Oyuncu değişikliği'},{t:'yellow',l:'Sarı kart'},{t:'red',l:'Kırmızı kart'}];
const STATUS={planned:['warn','Esame bekleniyor'],squad:['good','Esame hazır'],played:['neu','Oynandı']};
const isCoach=()=>UI.role==='coach';
const nmShort=id=>{const p=byId(id);return p?esc(p.first[0]+'. '+p.last):'?'};
const nmFull=id=>{const p=byId(id);if(!p)return '?';const n=NUMS&&NUMS[id];return `${n?'#'+n+' ':''}${esc(pName(p))}`};
function lastNum(pid){const m=S.matches.filter(x=>x.squad&&x.squad.nums&&x.squad.nums[pid]).sort((a,b)=>b.date.localeCompare(a.date))[0];return m?m.squad.nums[pid]:''}
function onFieldAt(m,min){const s=new Set(m.squad.xi);[...m.events].sort((a,b)=>a.min-b.min).forEach(e=>{if(e.min>min)return;if(e.type==='sub'){s.delete(e.p);s.add(e.p2)}else if(e.type==='red')s.delete(e.p)});return [...s]}
function computeApps(m){
  const D=TEAM[m.team].dur, st={}, en={}, apps={}, ap=id=>apps[id]||(apps[id]={min:0,goal:0,ast:0,y:0,r:0});
  m.squad.xi.forEach(id=>st[id]=0);
  [...m.events].sort((a,b)=>a.min-b.min).forEach(e=>{const t=Math.min(e.min,D);
    if(e.type==='sub'){if(!(e.p in en))en[e.p]=t;st[e.p2]=t}
    else if(e.type==='red'){if(!(e.p in en))en[e.p]=t;ap(e.p).r++}
    else if(e.type==='yellow')ap(e.p).y++;
    else if(e.type==='goal'){ap(e.p).goal++;if(e.p2)ap(e.p2).ast++}});
  for(const id in st)ap(id).min=Math.max(0,(id in en?en[id]:D)-st[id]);
  for(const id in apps)if(!(id in st))delete apps[id];
  return apps;
}
function finalizeMatch(m){m.apps=computeApps(m);m.us=m.events.filter(e=>e.type==='goal').length;m.them=m.events.filter(e=>e.type==='opp').length}
const score=m=>({us:m.events.filter(e=>e.type==='goal').length,them:m.events.filter(e=>e.type==='opp').length});

function upcomingRow(m){
  const t=TEAM[m.team], [cls,lab]=STATUS[m.status];
  let act='';
  if(m.status==='planned')act=isCoach()?`<button class="btn gold big" data-act="sqStart" data-id="${m.id}">${IC.players}Esame gir</button>`:'<span class="muted" style="font-size:13px">Esameyi antrenör girecek</span>';
  else{
    act=`<button class="btn sm" data-act="mDetail" data-id="${m.id}">Esameyi gör</button>${isCoach()?`<button class="btn sm" data-act="sqStart" data-id="${m.id}">Esameyi düzenle</button>`:''}`;
    if(can.staff())act+=`<button class="btn pri ${m.date<=TODAY?'big':''}" data-act="stStart" data-id="${m.id}">Maç bilgilerini gir</button>`;
  }
  if(can.staff())act=`<button class="btn sm" data-act="scoutEdit" data-id="${m.id}">${m.scout?'Rakip notu ✓':'Rakip notu ekle'}</button>`+act;
  const susN=(DISC.susp[m.id]||new Set()).size;
  const [y,mo,d]=m.date.split('-').map(Number);
  return `<div class="fx"><div class="fx-date"><b>${d} ${MNS[mo-1]}</b><span>${DOWS[new Date(ymd(m.date)).getUTCDay()]} ${m.time||''}</span></div>
    <div class="grow" style="min-width:180px"><b>${t.name}</b> <span class="muted">vs</span> <b>${esc(m.opp)}</b><div class="muted" style="font-size:13px">${m.venue}${m.squad?` · ${jersey(m.squad.kit,16)} ${KITS[m.squad.kit].n} · kaleci ${jersey(m.squad.gkKit,16)} ${KITS[m.squad.gkKit].n}`:''}${m.status==='squad'&&m.events.length?` · ${m.events.length} olay girildi (taslak)`:''}${susN?` · <span class="neg">${susN} cezalı oyuncu</span>`:''}</div></div>
    <span class="pill ${m.date<TODAY&&m.status!=='played'?'bad':cls}">${m.date<TODAY&&m.status==='squad'?'Sonuç girilmedi':lab}</span><div class="tact">${act}</div></div>`;
}
function vMatches(){
  if(UI.mMode==='mrate')return vMatchRateSheet();
  if(UI.mMode==='squad')return vSquadSheet();
  if(UI.mMode==='stats')return vStatsSheet();
  const ft=TEAMS.filter(t=>t.dur), flt=m=>UI.mTeam==='all'||m.team===UI.mTeam;
  const up=S.matches.filter(m=>m.status!=='played'&&flt(m)).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
  const pl=S.matches.filter(m=>m.status==='played'&&flt(m)).sort((a,b)=>b.date.localeCompare(a.date));
  const rec=pl.reduce((a,m)=>{a[m.us>m.them?'w':m.us<m.them?'l':'d']++;return a},{w:0,d:0,l:0});
  return `
  <div class="row between">
    <div class="seg">${[{id:'all',name:'Tümü'},...ft].map(t=>`<button class="${UI.mTeam===t.id?'on geldi':''}" data-act="mTeam" data-t="${t.id}">${t.name}</button>`).join('')}</div>
    ${can.staff()?'<button class="btn pri" data-act="newFx">+ Fikstüre maç ekle</button>':''}
  </div>
  <div class="card"><div class="row between"><h3 style="margin:0">Yaklaşan maçlar</h3><span class="muted" style="font-size:13px">Önce esame, maçtan sonra istatistik</span></div>
    ${up.map(upcomingRow).join('')||'<div class="empty">Fikstürde bekleyen maç yok.</div>'}</div>
  <div class="row" style="gap:8px"><span class="pill good">${rec.w} galibiyet</span><span class="pill neu">${rec.d} beraberlik</span><span class="pill bad">${rec.l} mağlubiyet</span></div>
  <div class="card"><h3>Oynanan maçlar</h3><div class="tbl-wrap"><table><thead><tr><th>Tarih</th><th>Takım</th><th>Rakip</th><th>Saha</th><th class="r">Skor</th><th>Gol</th><th>Kart</th><th></th></tr></thead><tbody>
  ${pl.map(m=>{const res=m.us>m.them?'good':m.us<m.them?'bad':'neu';
    const gl=Object.entries(m.apps).filter(([,a])=>a.goal).map(([id,a])=>nmShort(id)+(a.goal>1?' ('+a.goal+')':'')).join(', ');
    const ys=Object.values(m.apps).reduce((x,a)=>x+(a.y||0),0),rs=Object.values(m.apps).reduce((x,a)=>x+(a.r||0),0);
    return `<tr><td style="white-space:nowrap">${fmtD(m.date)}</td><td><b>${TEAM[m.team].name}</b></td><td>${esc(m.opp)}</td><td>${m.venue}</td><td class="r"><span class="pill ${res}">${m.us} - ${m.them}</span></td><td class="muted" style="font-size:13px">${gl||'—'}</td><td style="white-space:nowrap">${cardsHtml(ys,rs)||'—'}</td><td class="r" style="white-space:nowrap">${m.report?'<span class="pill good">Rapor</span> ':''}<button class="btn sm" data-act="mDetail" data-id="${m.id}">Detay</button></td></tr>`}).join('')||'<tr><td colspan="8" class="empty">Henüz oynanan maç yok</td></tr>'}
  </tbody></table></div></div>`;
}

/* --- esame --- */
function vSquadSheet(){
  const d=UI.mx, m=S.matches.find(x=>x.id===d.mid), t=TEAM[m.team];
  const ps=S.players.filter(p=>inTeam(p,m.team)).sort((a,b)=>POS.indexOf(a.pos)-POS.indexOf(b.pos)||byName(a,b));
  NUMS=d.nums;
  const sus=DISC.susp[m.id]||new Set();
  const role=id=>d.xi.includes(id)?'xi':d.bench.includes(id)?'bench':null;
  const sw=f=>Object.entries(KITS).map(([k,v])=>`<button class="sw ${d[f]===k?'on':''}" data-act="kitSet" data-f="${f}" data-k="${k}" title="${v.n}" aria-label="${v.n}" aria-pressed="${d[f]===k}" style="background:${v.c}"></button>`).join('');
  const chip=id=>`<span class="nchip" data-cid="${id}"><span class="cn">${d.nums[id]?'#'+d.nums[id]+' ':''}</span>${esc(pName(byId(id)))}${d.gk===id?' <span class="b-gk">KL</span>':''}${d.cap===id?' <span class="b-c">C</span>':''}</span>`;
  return `
  <div class="card"><div class="row between"><button class="btn sm" data-act="mBack">← Vazgeç</button><span class="pill lock">Esame · antrenör</span></div>
    <h2 style="margin-top:12px">${t.name} – ${esc(m.opp)}</h2><div class="muted">${fmtD(m.date)} ${m.time||''} · ${m.venue}</div>${m.scout?`<details style="margin-top:8px"><summary>Rakip notlarını göster</summary>${scoutView(m.scout)}</details>`:''}${sus.size?`<div class="lockbox" style="margin-top:10px;border-color:var(--bad);background:var(--bad-soft)">Bu maçta cezalı: ${[...sus].map(id=>esc(pName(byId(id)))).join(', ')}</div>`:''}</div>
  <div class="grid g2e">
    <div class="card"><div class="row between"><h3 style="margin:0">Takım forması</h3>${jersey(d.kit,44)}</div><div class="sws">${sw('kit')}</div><div class="muted" style="font-size:13px;margin-top:8px">Seçili: <b style="color:var(--ink)">${KITS[d.kit].n}</b></div></div>
    <div class="card"><div class="row between"><h3 style="margin:0">Kaleci forması</h3>${jersey(d.gkKit,44)}</div><div class="sws">${sw('gkKit')}</div><div class="muted" style="font-size:13px;margin-top:8px">Seçili: <b style="color:var(--ink)">${KITS[d.gkKit].n}</b>${d.kit===d.gkKit?' · <span class="neg">takım formasıyla aynı olamaz</span>':''}</div></div>
  </div>
  <div class="card">
    <div class="row between"><h3 style="margin:0">İlk 11</h3><span class="pill ${d.xi.length===11?'good':'warn'}">${d.xi.length}/11</span></div>
    <div class="nchips">${d.xi.map(chip).join('')||'<span class="muted">Aşağıdan "İlk 11" ile seç</span>'}</div>
    <div class="muted" style="font-size:12.5px;margin-top:8px">Forma numaraları sadece bu maç için kaydedilir. Oyuncunun son maçtaki numarası otomatik önerilir.</div>
    <div class="row between" style="margin-top:14px"><h3 style="margin:0">Yedekler</h3><span class="pill neu">${d.bench.length}/10</span></div>
    <div class="nchips">${d.bench.map(chip).join('')||'<span class="muted">Aşağıdan "Yedek" ile seç</span>'}</div>
  </div>
  <div class="card" style="padding:4px 16px">
    ${ps.map(p=>{const r=role(p.id),inj=activeInj(p),cz=sus.has(p.id),off=inj||cz;return `<div class="arow sq-row">${av(p,40)}<div class="grow"><b>${esc(pName(p))}</b><div class="muted" style="font-size:12.5px">ID ${p.code} · ${p.pos}${inj?' · <span class="neg" style="font-weight:600">Sakat</span>':''}${cz?` · <span class="neg" style="font-weight:600">Cezalı (${DISC.why[p.id]||'kart'})</span>`:''}${!cz&&DISC.yc[p.id]===YC_LIMIT-1?' · <span style="color:var(--warn);font-weight:600">3 sarı kartı var</span>':''}</div></div>
      <div class="sq">
        ${r?`<input type="number" class="numin ${!d.nums[p.id]?'miss':''}" min="1" max="99" value="${d.nums[p.id]??''}" data-ch="sqNum" data-id="${p.id}" placeholder="No" aria-label="${esc(pName(p))} forma numarası" title="Bu maçtaki forma numarası">`:''}
        <button class="chipb ${r==='xi'?'on xi':''}" data-act="sqSet" data-id="${p.id}" data-r="xi" aria-pressed="${r==='xi'}" ${off?'disabled':''}>İlk 11</button>
        <button class="chipb ${r==='bench'?'on bench':''}" data-act="sqSet" data-id="${p.id}" data-r="bench" aria-pressed="${r==='bench'}" ${off?'disabled':''}>Yedek</button>
        <button class="chipb ${d.gk===p.id?'on gk':''}" data-act="sqGk" data-id="${p.id}" ${r!=='xi'?'disabled':''} title="Kaleci olarak işaretle">Kaleci</button>
        <button class="chipb round ${d.cap===p.id?'on cap':''}" data-act="sqCap" data-id="${p.id}" ${r!=='xi'?'disabled':''} title="Kaptan" aria-label="Kaptan">C</button>
      </div></div>`}).join('')}
  </div>
  <div class="actionbar"><span class="num">İlk 11 <b>${d.xi.length}</b>/11 · Yedek <b>${d.bench.length}</b>/10 · Kaleci ${d.gk?'<b class="pos">✓</b>':'<b class="neg">—</b>'} · Kaptan ${d.cap?'<b class="pos">✓</b>':'<b class="neg">—</b>'}</span><button class="btn gold" data-act="sqSave">Esameyi kaydet ve kapat</button></div>`;
}

/* --- maç bilgileri --- */
function evText(e){
  if(e.type==='goal')return `<span class="evb goal">GOL</span> <b>${nmFull(e.p)}</b>${e.p2?` <span class="muted">· asist ${nmShort(e.p2)}</span>`:''}`;
  if(e.type==='opp')return `<span class="evb opp">RAKİP GOL</span>`;
  if(e.type==='sub')return `<span class="evb sub">DEĞİŞİKLİK</span> <span class="pos">▲ ${nmFull(e.p2)}</span> <span class="neg">▼ ${nmFull(e.p)}</span>`;
  if(e.type==='yellow')return `<span class="ycard"></span> <b>${nmFull(e.p)}</b> <span class="muted">sarı kart</span>`;
  return `<span class="rcard"></span> <b>${nmFull(e.p)}</b> <span class="muted">kırmızı kart</span>`;
}
function statsTable(m,apps){
  const order=[...m.squad.xi,...m.squad.bench].filter(id=>apps[id]);
  const rt=m.ratings&&Object.keys(m.ratings).length;
  return `<div class="tbl-wrap"><table><thead><tr><th>Oyuncu</th><th class="r">Dakika</th><th class="r">Gol</th><th class="r">Asist</th><th>Kart</th>${rt?'<th class="r">Puan</th>':''}</tr></thead><tbody>
   ${order.map(id=>{const a=apps[id];return `<tr><td>${nmFull(id)}${m.squad.gk===id?' <span class="b-gk">KL</span>':''}${m.squad.cap===id?' <span class="b-c">C</span>':''}${m.squad.bench.includes(id)?' <span class="muted" style="font-size:12px">(yedekten)</span>':''}</td><td class="r">${a.min}'</td><td class="r">${a.goal||''}</td><td class="r">${a.ast||''}</td><td>${cardsHtml(a.y,a.r)}</td>${rt?`<td class="r">${m.ratings[id]?rtPill(m.ratings[id].p):'—'}</td>`:''}</tr>`}).join('')}
  </tbody></table></div>`;
}
function vStatsSheet(){
  const m=UI.mx, t=TEAM[m.team], sq=m.squad, D=t.dur, sc=score(m), ev=UI.ev;
  NUMS=sq.nums||null;
  const on=onFieldAt(m,Infinity), used=new Set([...sq.xi,...m.events.filter(e=>e.type==='sub').map(e=>e.p2)]);
  const benchAvail=sq.bench.filter(id=>!used.has(id));
  const opt=(ids,sel,ph)=>`<option value="">${ph}</option>`+ids.map(id=>`<option value="${id}" ${sel===id?'selected':''}>${nmFull(id)}</option>`).join('');
  let fields='';
  if(ev.type==='goal')fields=`<label>Golü atan<select data-ch="ev" data-k="p">${opt(on,ev.p,'Oyuncu seç')}</select></label><label>Asist<select data-ch="ev" data-k="p2">${opt(on,ev.p2,'Asist yok')}</select></label>`;
  else if(ev.type==='sub')fields=`<label>Çıkan<select data-ch="ev" data-k="p">${opt(on,ev.p,'Sahadaki oyuncu')}</select></label><label>Giren<select data-ch="ev" data-k="p2">${opt(benchAvail,ev.p2,benchAvail.length?'Yedek seç':'Yedek kalmadı')}</select></label>`;
  else if(ev.type==='yellow'||ev.type==='red')fields=`<label>Oyuncu<select data-ch="ev" data-k="p">${opt([...on,...benchAvail],ev.p,'Oyuncu seç')}</select></label>`;
  const evs=[...m.events].sort((a,b)=>a.min-b.min);
  const apps=computeApps(m);
  return `
  <div class="card"><div class="row between"><button class="btn sm" data-act="mBack">← Geri</button><span class="pill ${m.status==='played'?'neu':'warn'}">${m.status==='played'?'Oynanmış maç düzenleniyor':'Maç bilgileri'}</span></div>
    <div class="board"><div><span>${t.name}</span>${jersey(sq.kit,30)}</div><b class="num">${sc.us} – ${sc.them}</b><div><span>${esc(m.opp)}</span></div></div>
    <div class="muted" style="text-align:center">${fmtD(m.date)} ${m.time||''} · ${m.venue} · ${D} dk</div></div>
  <div class="card"><h3>Olay ekle</h3>
    <div class="seg evseg" role="group" aria-label="Olay türü">${EVT.map(x=>`<button class="${ev.type===x.t?'on geldi':''}" data-act="evType" data-t="${x.t}">${x.l}</button>`).join('')}</div>
    <div class="form" style="margin-top:12px"><label>Dakika<input type="number" min="1" max="${D+15}" value="${esc(ev.min)}" data-ch="ev" data-k="min" placeholder="Örn. 63"></label>${fields}</div>
    <div class="row" style="margin-top:12px"><button class="btn pri" data-act="evAdd">+ Ekle</button><span class="muted" style="font-size:13px">Sahada: ${on.length} oyuncu · Kalan yedek: ${benchAvail.length}</span></div>
  </div>
  <div class="card"><h3>Maç akışı</h3>
    ${evs.map(e=>`<div class="evrow"><span class="evmin">${e.min}'</span><span class="evtx">${evText(e)}</span><button class="x" style="font-size:20px" data-act="evDel" data-id="${e.id}" aria-label="Olayı sil">×</button></div>`).join('')||'<div class="empty">Henüz olay yok. Gol, değişiklik ve kartları dakikasıyla ekle.</div>'}
  </div>
  <div class="card"><h3>Oyuncu istatistikleri</h3><div class="muted" style="font-size:13px;margin-bottom:6px">Dakikalar değişiklik ve kırmızı kartlardan otomatik hesaplanır.</div>${statsTable(m,apps)}</div>
  <div class="actionbar"><span class="score">${sc.us} – ${sc.them}</span><div class="row" style="gap:8px">${m.status!=='played'?'<button class="btn" data-act="mDraft">Taslak kaydet</button>':''}<button class="btn gold" data-act="mFinish">${m.status==='played'?'Değişiklikleri kaydet':'Maçı bitir ve kaydet'}</button></div></div>`;
}
function matchDetail(m){
  const sq=m.squad, sc=score(m);
  NUMS=sq?sq.nums:null;
  const list=ids=>ids.map(id=>`<div class="li"><span class="grow">${nmFull(id)}${sq.gk===id?' <span class="b-gk">KL</span>':''}${sq.cap===id?' <span class="b-c">C</span>':''}</span><span class="muted" style="font-size:12.5px">${byId(id)?.pos||''}</span></div>`).join('');
  return `
  <div class="card"><div class="board"><div><span>${TEAM[m.team].name}</span></div><b class="num">${m.status==='played'?`${m.us} – ${m.them}`:'–'}</b><div><span>${esc(m.opp)}</span></div></div>
    <div class="muted" style="text-align:center">${fmtD(m.date)} ${m.time||''} · ${m.venue} · <span class="pill ${STATUS[m.status][0]}">${STATUS[m.status][1]}</span></div></div>
  ${sq?`<div class="grid g2e">
    <div class="card"><div class="row between"><h3 style="margin:0">İlk 11</h3><span class="row" style="gap:6px">${jersey(sq.kit,30)}<span class="muted" style="font-size:13px">${KITS[sq.kit].n}</span></span></div>${list(sq.xi)}</div>
    <div class="card"><div class="row between"><h3 style="margin:0">Yedekler</h3><span class="row" style="gap:6px">${jersey(sq.gkKit,30)}<span class="muted" style="font-size:13px">Kaleci: ${KITS[sq.gkKit].n}</span></span></div>${list(sq.bench)||'<div class="muted">Yedek yok</div>'}</div>
  </div>`:'<div class="empty">Esame henüz girilmedi.</div>'}
  ${m.events.length?`<div class="card"><h3>Maç akışı</h3>${[...m.events].sort((a,b)=>a.min-b.min).map(e=>`<div class="evrow"><span class="evmin">${e.min}'</span><span class="evtx">${evText(e)}</span><span></span></div>`).join('')}</div>`:''}
  ${m.status==='played'?`<div class="card"><div class="row between" style="margin-bottom:8px"><h3 style="margin:0">Oyuncu istatistikleri ve puanlar</h3>${can.enter()?`<button class="btn sm ${isRated(m)?'':'pri'}" data-act="mRateStart" data-id="${m.id}">${isRated(m)?'Puanları düzenle':'Oyunculara puan ver'}</button>`:''}</div>${statsTable(m,m.apps)}</div>`:''}
  ${m.status==='played'?`<div class="card"><div class="row between"><h3 style="margin:0">Maç raporu</h3>${can.enter()?`<button class="btn sm ${m.report?'':'pri'}" data-act="reportEdit" data-id="${m.id}">${m.report?'Düzenle':'Rapor yaz'}</button>`:''}</div>${m.report?reportView(m):'<div class="muted" style="margin-top:8px">Henüz rapor yazılmadı.</div>'}</div>`:''}
  ${m.scout?`<div class="card"><div class="row between"><h3 style="margin:0">Rakip notları</h3>${can.enter()?`<button class="btn sm" data-act="scoutEdit" data-id="${m.id}">Düzenle</button>`:''}</div>${scoutView(m.scout)}</div>`:''}`;
}
function fxForm(){
  const ft=TEAMS.filter(t=>t.dur);
  return `<form id="fxform" class="form">
   <label>Takım<select name="team">${ft.map(t=>`<option value="${t.id}" ${UI.mTeam===t.id?'selected':''}>${t.name}</option>`).join('')}</select></label>
   <label>Rakip<input type="text" name="opp" required placeholder="Rakip takım"></label>
   <label>Tarih<input type="date" name="date" value="${iso(ymd(TODAY)+6*864e5)}" required></label>
   <label>Saat<input type="text" name="time" value="15:00" pattern="[0-2][0-9]:[0-5][0-9]" placeholder="15:00"></label>
   <label>Saha<select name="venue"><option>İç saha</option><option>Deplasman</option></select></label>
   <div class="full row between"><span class="muted">Esameyi maçtan önce antrenör girer.</span><button class="btn pri" type="submit">Fikstüre ekle</button></div></form>`;
}

/* ---------- antrenman planı ---------- */
const BLOCK_TYPES=['Isınma','Teknik','Taktik','Kondisyon','Bitiricilik','Duran top','Oyun','Soğuma'];
const hasAtt=t=>!!t&&Object.keys(t.rec||{}).length>0;
const planSum=pl=>pl&&pl.blocks&&pl.blocks.length?`${pl.blocks.reduce((a,b)=>a+(+b.min||0),0)} dk · ${pl.blocks.length} bölüm`:'';
function vPlanSheet(){
  const tr=UI.tr, pl=tr.plan||(tr.plan={blocks:[]}), tot=pl.blocks.reduce((a,b)=>a+(+b.min||0),0);
  return `
  <div class="card"><div class="row between"><button class="btn sm" data-act="trBack">← Geri</button><span class="pill neu">İdman planı</span></div>
    <h2 style="margin-top:12px">${TEAM[tr.team].name} · ${fmtD(tr.date)}</h2>
    <div class="row" style="margin-top:10px"><label class="row muted" style="gap:8px;font-size:13px;font-weight:600">İdman odağı <select data-ch="trFocus">${FOCUS.map(f=>`<option ${f===tr.focus?'selected':''}>${f}</option>`).join('')}</select></label></div>
    <div class="row" style="margin-top:12px"><select id="tplSel" aria-label="Şablon">${S.templates.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select><button class="btn" data-act="tplApply">Şablonu uygula</button></div>
  </div>
  <div class="card" style="padding:6px 16px">
    ${pl.blocks.map((b,i)=>`<div class="prow"><span class="pidx">${i+1}</span>
      <select data-ch="plB" data-i="${i}" data-k="type" aria-label="Bölüm türü">${BLOCK_TYPES.map(t=>`<option ${t===b.type?'selected':''}>${t}</option>`).join('')}</select>
      <input type="text" value="${esc(b.desc)}" placeholder="Ne çalışılacak?" data-ch="plB" data-i="${i}" data-k="desc" aria-label="Açıklama">
      <label class="pmin"><input type="number" min="1" max="120" value="${esc(b.min)}" data-ch="plB" data-i="${i}" data-k="min" aria-label="Süre"> dk</label>
      <input type="text" value="${esc(b.eq)}" placeholder="Malzeme" data-ch="plB" data-i="${i}" data-k="eq" aria-label="Malzeme">
      <button class="x" style="font-size:20px" data-act="plDel" data-i="${i}" aria-label="Bölümü sil">×</button></div>`).join('')||'<div class="empty">Plan boş. Bölüm ekle ya da bir şablon uygula.</div>'}
    <div class="row" style="padding:12px 0"><button class="btn" data-act="plAdd">+ Bölüm ekle</button></div>
  </div>
  <div class="card row"><input type="text" id="tplName" placeholder="Şablon adı (örn. Maç öncesi hafif idman)" style="flex:1;min-width:200px"><button class="btn" data-act="tplSave">Bu planı şablon olarak kaydet</button></div>
  <div class="actionbar"><span>Toplam <b id="planTot">${tot}</b> dk · ${pl.blocks.length} bölüm</span><button class="btn gold" data-act="planSave">Planı kaydet</button></div>`;
}
function topicCard(){
  const ms=S.trainings.filter(t=>hasAtt(t)&&t.date.startsWith(CUR_YM)&&t.plan);
  const BT=BLOCK_TYPES.filter(b=>b!=='Isınma'&&b!=='Soğuma'), m={};
  ms.forEach(t=>t.plan.blocks.forEach(b=>{m[t.team]=m[t.team]||{};m[t.team][b.type]=(m[t.team][b.type]||0)+(+b.min||0)}));
  const max=Math.max(1,...Object.values(m).flatMap(o=>BT.map(b=>o[b]||0)));
  return `<div class="card"><h3>${CUR_MN} ayında çalışılan konular (dakika)</h3><div class="tbl-wrap"><table class="heat"><thead><tr><th>Takım</th>${BT.map(b=>`<th class="r">${b}</th>`).join('')}</tr></thead><tbody>
   ${TEAMS.map(t=>`<tr><td><b>${t.name}</b></td>${BT.map(b=>{const v=(m[t.id]||{})[b]||0;return `<td class="r" style="background:color-mix(in srgb, var(--s1) ${Math.round(v/max*45)}%, transparent)">${v||'<span class="muted">—</span>'}</td>`}).join('')}</tr>`).join('')}
  </tbody></table></div><div class="muted" style="font-size:12.5px;margin-top:6px">Yoklaması alınmış ve planı girilmiş idmanlardan hesaplanır.</div></div>`;
}

/* ---------- kart cezası ---------- */
const YC_LIMIT=4;
let DISC={susp:{},yc:{},why:{},left:{}};
function discipline(){
  const res={susp:{},yc:{},why:{},left:{}};
  for(const t of TEAMS){ if(!t.dur)continue;
    const ms=S.matches.filter(m=>m.team===t.id).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
    const pend={},yc={};
    for(const m of ms){
      const here=new Set(Object.keys(pend).filter(k=>pend[k]>0)); res.susp[m.id]=here; here.forEach(k=>pend[k]--);
      if(m.status!=='played')continue;
      for(const e of [...m.events].sort((a,b)=>a.min-b.min)){
        if(e.type==='red'){pend[e.p]=(pend[e.p]||0)+1;res.why[e.p]='kırmızı kart'}
        else if(e.type==='yellow'){yc[e.p]=(yc[e.p]||0)+1;if(yc[e.p]>=YC_LIMIT){pend[e.p]=(pend[e.p]||0)+1;yc[e.p]=0;res.why[e.p]=YC_LIMIT+'. sarı kart'}}
      }
    }
    Object.assign(res.yc,yc); for(const k in pend)if(pend[k]>0)res.left[k]=pend[k];
  }
  return res;
}
function nextMatch(team){return S.matches.filter(m=>m.team===team&&m.status!=='played').sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')))[0]}
function isSusp(p){const up=nextMatch(p.team);return up?!!(DISC.susp[up.id]&&DISC.susp[up.id].has(p.id)):(DISC.left[p.id]||0)>0}

/* ---------- rakip notu & maç raporu ---------- */
const rq=(t,v)=>v?`<div class="rq"><b>${t}</b><p>${esc(v)}</p></div>`:'';
const scoutView=s=>rq('Güçlü yönleri',s.strengths)+rq('Zayıf yönleri',s.weak)+rq('Dikkat edilecek oyuncular',s.keys)+rq('Oyun planımız',s.plan);
function reportView(m){const r=m.report;NUMS=m.squad?m.squad.nums:null;return rq('Genel değerlendirme',r.text)+rq('İyi giden',r.good)+rq('Geliştirilmesi gereken',r.improve)+(r.mvp?`<div class="rq"><b>Maçın oyuncusu</b><p>${nmFull(r.mvp)}</p></div>`:'')}
function scoutForm(m){
  const s=m.scout||{}, prev=S.matches.filter(x=>x.status==='played'&&x.team===m.team&&x.opp===m.opp&&x.id!==m.id).sort((a,b)=>b.date.localeCompare(a.date));
  const ta=(n,l,ph)=>`<label class="full">${l}<textarea name="${n}" placeholder="${ph}">${esc(s[n]||'')}</textarea></label>`;
  return `${prev.length?`<div class="card"><h3>Bu rakiple geçmiş maçlar</h3>${prev.map(x=>`<div class="li"><span class="grow">${fmtD(x.date)} · ${x.venue}${x.report&&x.report.text?`<div class="muted" style="font-size:12.5px">${esc(x.report.text.slice(0,140))}${x.report.text.length>140?'…':''}</div>`:''}</span><span class="pill ${x.us>x.them?'good':x.us<x.them?'bad':'neu'}">${x.us} - ${x.them}</span></div>`).join('')}</div>`:''}
  <form id="scoutform" class="form" data-id="${m.id}">
    ${ta('strengths','Güçlü yönleri','Örn. kanatlardan hızlı hücum')}${ta('weak','Zayıf yönleri','Örn. duran toplarda savunma')}
    ${ta('keys','Dikkat edilecek oyuncular','Örn. 10 numara oyunu yönlendiriyor')}${ta('plan','Oyun planımız','Örn. kanatları kapatıp ikinci topları kazanmak')}
    <div class="full row between"><span class="muted">Sadece antrenör ve yönetici görür.</span><button class="btn pri" type="submit">Notları kaydet</button></div></form>`;
}
function reportForm(m){
  const r=m.report||{}; NUMS=m.squad?m.squad.nums:null;
  const ids=[...(m.squad?[...m.squad.xi,...m.squad.bench]:[])].filter(id=>m.apps&&m.apps[id]);
  return `<form id="reportform" class="form" data-id="${m.id}">
    <label class="full">Genel değerlendirme<textarea name="text" required>${esc(r.text||'')}</textarea></label>
    <label class="full">İyi giden<textarea name="good">${esc(r.good||'')}</textarea></label>
    <label class="full">Geliştirilmesi gereken<textarea name="improve">${esc(r.improve||'')}</textarea></label>
    <label>Maçın oyuncusu<select name="mvp"><option value="">Seçilmedi</option>${ids.map(id=>`<option value="${id}" ${r.mvp===id?'selected':''}>${nmFull(id)}</option>`).join('')}</select></label>
    <div class="full row between"><span></span><button class="btn pri" type="submit">Raporu kaydet</button></div></form>`;
}

/* ---------- gelişim ---------- */
const TESTS={yoyo:{n:'Yo-Yo IR1',u:'m',hi:true,d:0},sprint:{n:'30 m sürat',u:'sn',hi:false,d:2},jump:{n:'Dikey sıçrama',u:'cm',hi:true,d:0},
  agility:{n:'T-test çeviklik',u:'sn',hi:false,d:2},height:{n:'Boy',u:'cm',hi:null,d:0},weight:{n:'Kilo',u:'kg',hi:null,d:1}};
const CRIT=[['teknik','Teknik'],['taktik','Taktik'],['fiziksel','Fiziksel'],['mental','Mental / karakter'],['takim','Takım oyunu']];
const CUR_PERIOD='Sonbahar dönemi 2026';
const fmtV=(k,v)=>v==null||v===''||isNaN(+v)?'—':(+v).toLocaleString('tr-TR',{minimumFractionDigits:TESTS[k].d,maximumFractionDigits:TESTS[k].d});
const isVal=v=>v!==undefined&&v!==null&&v!=='';
function playerTests(pid){const out={};[...S.tests].sort((a,b)=>a.date.localeCompare(b.date)).forEach(s=>{const r=s.res[pid];if(!r)return;for(const k in r)if(isVal(r[k]))(out[k]=out[k]||[]).push({date:s.date,v:+r[k]})});return out}
function deltaHtml(k,a,b){if(a==null||b==null)return '—';const d=b-a;if(Math.abs(d)<1e-9)return '<span class="muted">0</span>';
  const hi=TESTS[k].hi, good=hi==null?null:(hi?d>0:d<0), s=(d>0?'+':'−')+fmtV(k,Math.abs(d));
  return `<span class="${good==null?'muted':good?'pos':'neg'}" style="font-weight:700">${good==null?'':good?'▲ ':'▼ '}${s}</span>`}
const latestReport=pid=>S.reports.filter(r=>r.pid===pid).sort((a,b)=>b.date.localeCompare(a.date))[0];
const repAvg=r=>CRIT.reduce((a,[k])=>a+(+r.scores[k]||0),0)/CRIT.length;
function lineChart(pts,k,lbl){
  if(!pts.length)return '<div class="muted">Veri yok</div>';
  const W=560,H=210,L=54,Rr=28,T=28,B=28,iw=W-L-Rr,ih=H-T-B, vs=pts.map(p=>p.v);
  let mn=Math.min(...vs),mx=Math.max(...vs); const pd=(mx-mn)*.3||Math.abs(mx)*.05||1; mn-=pd; mx+=pd;
  const x=i=>pts.length===1?L+iw/2:L+i/(pts.length-1)*iw, y=v=>T+ih-(v-mn)/(mx-mn)*ih;
  const line=pts.map((p,i)=>`${i?'L':'M'}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join('');
  const area=pts.length>1?line+`L${x(pts.length-1)},${T+ih}L${x(0)},${T+ih}Z`:'';
  return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${TESTS[k].n} ${lbl||'takım ortalaması'}">
    ${[0,.5,1].map(f=>{const v=mn+(mx-mn)*f;return `<line x1="${L}" x2="${W-Rr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" ${f?'stroke-dasharray="2 4"':''}/><text x="${L-8}" y="${y(v)+4}" text-anchor="end">${(+v).toLocaleString('tr-TR',{maximumFractionDigits:(mx-mn)<.5?2:(mx-mn)<4?1:TESTS[k].d})}</text>`}).join('')}
    ${area?`<path d="${area}" fill="var(--s1)" opacity=".1"/>`:''}<path d="${line}" fill="none" stroke="var(--s1)" stroke-width="2" stroke-linejoin="round"/>
    ${pts.map((p,i)=>`<circle cx="${x(i)}" cy="${y(p.v)}" r="5" fill="var(--s1)" stroke="var(--surface)" stroke-width="2"/><text x="${x(i)}" y="${y(p.v)-11}" text-anchor="middle" style="fill:var(--ink);font-weight:700">${fmtV(k,p.v)}</text><text x="${x(i)}" y="${H-6}" text-anchor="middle">${p.label}</text>`).join('')}
  </svg></div>`;
}
function vDev(){
  if(UI.role==='veli')return vDevVeli();
  if(UI.gMode==='test')return vTestSheet();
  const team=UI.gTeam;
  return `<div class="tabs">${TEAMS.map(t=>`<button class="${team===t.id?'on':''}" data-act="gTeam" data-t="${t.id}">${t.name}</button>`).join('')}</div>
  <div class="seg" style="align-self:flex-start">${[['test','Test sonuçları'],['rep','Gelişim karneleri']].map(([k,n])=>`<button class="${UI.gTab===k?'on geldi':''}" data-act="gTab" data-t="${k}">${n}</button>`).join('')}</div>
  ${UI.gTab==='rep'?repList(team):testView(team)}`;
}
function testView(team){
  const sess=S.tests.filter(s=>s.team===team).sort((a,b)=>a.date.localeCompare(b.date));
  const types=Object.keys(TESTS).filter(k=>sess.some(s=>s.types.includes(k)));
  if(!types.includes(UI.gTest))UI.gTest=types[0]||'yoyo';
  const k=UI.gTest, T=TESTS[k], ss=sess.filter(s=>s.types.includes(k)), ps=teamPlayers(team);
  const avgPts=ss.map(s=>{const v=ps.map(p=>s.res[p.id]&&s.res[p.id][k]).filter(isVal).map(Number);return {label:fmtDs(s.date),v:v.length?v.reduce((a,b)=>a+b,0)/v.length:null}}).filter(p=>p.v!=null);
  const last=ss[ss.length-1], better=(a,b)=>T.hi===false?a-b:b-a;
  const best=last?ps.filter(p=>last.res[p.id]&&isVal(last.res[p.id][k])).map(p=>({p,v:+last.res[p.id][k]})).sort((a,b)=>better(a.v,b.v)).slice(0,5):[];
  const rows=ps.map(p=>{const vals=ss.map(s=>s.res[p.id]&&isVal(s.res[p.id][k])?+s.res[p.id][k]:null);const f=vals.find(v=>v!=null),l=[...vals].reverse().find(v=>v!=null);return {p,vals,f,l}})
    .sort((a,b)=>a.l==null?1:b.l==null?-1:better(a.l,b.l));
  const head=`<div class="row between"><div class="seg">${types.map(t=>`<button class="${t===k?'on geldi':''}" data-act="gTest" data-k="${t}">${TESTS[t].n}</button>`).join('')}</div>${can.enter()?'<button class="btn pri" data-act="testNew">+ Yeni test oturumu</button>':''}</div>`;
  if(!sess.length)return head+'<div class="card empty">Bu takım için henüz test oturumu yok.</div>';
  return `${head}
  <div class="grid g2">
    <div class="card"><h3>${T.n} · takım ortalaması (${T.u})</h3>${lineChart(avgPts,k)}<div class="muted" style="font-size:12.5px">${T.hi===false?'Düşük değer daha iyi.':T.hi?'Yüksek değer daha iyi.':'Büyüme takibi.'}</div></div>
    <div class="card"><h3>${T.hi==null?'Son ölçüm':'En iyi 5'} · ${last?fmtD(last.date):''}</h3><div class="list">${best.map((b,i)=>`<div class="li" data-act="openPlayer" data-id="${b.p.id}" style="cursor:pointer"><span class="rank">${i+1}</span>${av(b.p,30)}<span class="grow"><b>${esc(pName(b.p))}</b></span><b class="num">${fmtV(k,b.v)} ${T.u}</b></div>`).join('')}</div></div>
  </div>
  <div class="card"><h3>Oyuncu sonuçları · ${T.n} (${T.u})</h3><div class="tbl-wrap"><table><thead><tr><th>Oyuncu</th>${ss.map(s=>`<th class="r">${fmtDs(s.date)}</th>`).join('')}<th class="r">Değişim</th></tr></thead><tbody>
    ${rows.map(r=>`<tr><td><b>${esc(pName(r.p))}</b> <span class="muted" style="font-size:12px">${r.p.code}</span></td>${r.vals.map((v,i)=>`<td class="r ${i===r.vals.length-1?'':'muted'}">${fmtV(k,v)}</td>`).join('')}<td class="r">${r.f!=null&&r.l!=null&&r.vals.filter(v=>v!=null).length>1?deltaHtml(k,r.f,r.l):'—'}</td></tr>`).join('')}
  </tbody></table></div></div>
  <div class="card"><h3>Test oturumları</h3><div class="list">${[...sess].reverse().map(s=>`<div class="li"><span class="grow"><b>${fmtD(s.date)}</b><div class="muted" style="font-size:12.5px">${s.types.map(t=>TESTS[t].n).join(', ')} · ${Object.keys(s.res).length} oyuncu</div></span>${can.enter()?`<button class="btn sm" data-act="testEdit" data-id="${s.id}">Düzenle</button>`:''}</div>`).join('')}</div></div>`;
}
function vTestSheet(){
  const g=UI.gx, ps=teamPlayers(g.team);
  const filled=Object.values(g.res).reduce((a,r)=>a+Object.values(r).filter(isVal).length,0);
  return `
  <div class="card"><div class="row between"><button class="btn sm" data-act="gBack">← Vazgeç</button><span class="pill neu">Test oturumu</span></div>
    <h2 style="margin-top:12px">${g.id?'Test oturumunu düzenle':'Yeni test oturumu'}</h2>
    <div class="row" style="margin-top:10px">${g.id?`<b>${TEAM[g.team].name}</b>`:`<select data-ch="gxTeam" aria-label="Takım">${myTeamObjs().map(t=>`<option value="${t.id}" ${t.id===g.team?'selected':''}>${t.name}</option>`).join('')}</select>`}<input type="date" value="${g.date}" max="${TODAY}" data-ch="gxDate" aria-label="Test tarihi"></div>
    <div class="muted" style="font-size:13px;margin:14px 0 8px;font-weight:600">Yapılan testler</div>
    <div class="row" style="gap:6px">${Object.entries(TESTS).map(([k,t])=>`<button class="chipb ${g.types.includes(k)?'on xi':''}" data-act="gxType" data-k="${k}" aria-pressed="${g.types.includes(k)}">${t.n}</button>`).join('')}</div>
  </div>
  <div class="card">${g.types.length?`<div class="tbl-wrap"><table><thead><tr><th>Oyuncu</th>${g.types.map(k=>`<th class="r">${TESTS[k].n}<div style="text-transform:none;font-weight:600">${TESTS[k].u}</div></th>`).join('')}</tr></thead><tbody>
    ${ps.map(p=>`<tr><td><b>${esc(pName(p))}</b><div class="muted" style="font-size:12px">ID ${p.code}${activeInj(p)?' · <span class="neg">Sakat</span>':''}</div></td>${g.types.map(k=>`<td class="r"><input type="number" step="any" class="tin" value="${g.res[p.id]&&isVal(g.res[p.id][k])?g.res[p.id][k]:''}" data-ch="tv" data-pid="${p.id}" data-k="${k}" aria-label="${esc(pName(p))} ${TESTS[k].n}"></td>`).join('')}</tr>`).join('')}
  </tbody></table></div>`:'<div class="empty">Önce yapılan testleri seç.</div>'}</div>
  <div class="actionbar"><span id="tvCount"><b>${filled}</b> sonuç girildi</span><button class="btn gold" data-act="testSave">Test sonuçlarını kaydet</button></div>`;
}
function vDevVeli(){
  const p=byId(UI.role==='player'?S.playerPid:S.veliPid); if(!p)return '<div class="empty">Kayıtlı çocuk bulunamadı.</div>';
  const pt=playerTests(p.id), ks=Object.keys(TESTS).filter(k=>pt[k]);
  const teamAvg=k=>{const ss=S.tests.filter(x=>x.team===p.team&&x.types.includes(k)).sort((a,b)=>b.date.localeCompare(a.date))[0];if(!ss)return null;
    const v=Object.values(ss.res).map(r=>r[k]).filter(isVal).map(Number);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};
  const reps=S.reports.filter(r=>r.pid===p.id&&r.shared).sort((a,b)=>b.date.localeCompare(a.date));
  const hist=p.teamHistory||[];
  const testCard=k=>{const T=TESTS[k],a=pt[k],f=a[0],l=a[a.length-1],avg=teamAvg(k);
    let cmp='';if(avg!=null&&T.hi!=null){const better=T.hi?l.v>=avg:l.v<=avg;cmp=`<span class="pill ${better?'good':'neu'}">${better?'Takım ortalamasının üstünde':'Takım ortalamasının altında'}</span>`}
    return `<div class="card"><div class="row between"><h3 style="margin:0">${T.n}</h3>${cmp}</div>
      <div class="row" style="gap:18px;margin:10px 0 4px;align-items:baseline"><span class="kpi"><span class="v num" style="font-size:30px">${fmtV(k,l.v)}</span> <span class="muted">${T.u}</span></span>
      ${a.length>1?`<span>${deltaHtml(k,f.v,l.v)} <span class="muted" style="font-size:13px">ilk ölçümden bu yana</span></span>`:''}</div>
      <div class="muted" style="font-size:12.5px">Son ölçüm ${fmtD(l.date)}${avg!=null?` · takım ortalaması ${fmtV(k,avg)} ${T.u}`:''}${T.hi===false?' · düşük değer daha iyi':''}</div>
      ${a.length>1?lineChart(a.map(x=>({label:fmtDs(x.date),v:x.v})),k,'gelişimi'):''}</div>`};
  return `
  <div class="card hero">${av(p,64)}<div><h2>${esc(pName(p))}</h2><div class="muted">${teamsLabel(p)} · ${p.pos} · ${age(p.birth)} yaş</div></div><span class="jn"><small>KULÜP ID</small>${p.code}</span></div>
  <h3 style="margin-top:4px">Test sonuçları</h3>
  ${ks.length?`<div class="grid g2e">${ks.map(testCard).join('')}</div>`:'<div class="card empty">Henüz test sonucu yok.</div>'}
  <h3 style="margin-top:4px">Gelişim karnesi</h3>
  ${reps.length?`<div class="card"><div class="row between"><b>${esc(reps[0].period)}</b><span class="muted" style="font-size:13px">${fmtD(reps[0].date)} · ${esc(reps[0].coach||'')} · ortalama ${repAvg(reps[0]).toFixed(1)}/10</span></div>${repCard(reps[0],false)}</div>
    ${reps.length>1?`<div class="card"><h3>Önceki karneler</h3>${reps.slice(1).map(r=>`<details><summary>${esc(r.period)} · ortalama ${repAvg(r).toFixed(1)}/10</summary>${repCard(r,false)}</details>`).join('')}</div>`:''}`
    :'<div class="card empty">Antrenör henüz bir karne paylaşmadı.</div>'}
  <div class="card"><h3>Takım geçmişi</h3><div class="list">${[...hist].reverse().map(h=>`<div class="li"><b class="grow">${TEAM[h.team]?TEAM[h.team].name:esc(h.team)}</b><span class="muted">${fmtD(h.from)} – ${h.to?fmtD(h.to):'devam ediyor'}</span></div>`).join('')}</div></div>
  ${UI.role==='player'?'<div class="lockbox">Bu sayfada sadece senin ölçümlerin ve antrenörünün paylaştığı karneler görünür. Diğer oyuncuların sonuçları gösterilmez; takım ortalaması isimsiz verilir.</div>':''}<div class="lockbox" ${UI.role==='player'?'hidden':''}>Bu sayfada sadece çocuğunuzun ölçümleri ve antrenörün sizinle paylaştığı karneler görünür. Diğer oyuncuların sonuçları gösterilmez; takım ortalaması isimsiz olarak verilir.</div>`;
}
function repList(team){
  const ps=teamPlayers(team), done=ps.filter(p=>S.reports.some(r=>r.pid===p.id&&r.period===CUR_PERIOD)).length;
  return `<div class="row between"><span class="muted">Dönem: <b style="color:var(--ink)">${CUR_PERIOD}</b></span><span class="pill ${done===ps.length?'good':'warn'}">${done}/${ps.length} karne yazıldı</span></div>
  <div class="card"><div class="tbl-wrap"><table><thead><tr><th>Oyuncu</th><th>Son karne</th><th class="r">Ortalama</th><th>Bu dönem</th><th></th></tr></thead><tbody>
  ${ps.map(p=>{const lr=latestReport(p.id),cur=S.reports.find(r=>r.pid===p.id&&r.period===CUR_PERIOD);
    return `<tr><td><b>${esc(pName(p))}</b><div class="muted" style="font-size:12px">ID ${p.code} · ${p.pos}</div></td><td>${lr?esc(lr.period):'—'}</td><td class="r">${lr?repAvg(lr).toFixed(1):'—'}</td>
    <td>${cur?`<span class="pill good">Yazıldı${cur.shared?' · veliyle paylaşıldı':''}</span>`:'<span class="pill warn">Yazılmadı</span>'}</td>
    <td class="r" style="white-space:nowrap">${lr?`<button class="btn sm" data-act="repView" data-id="${lr.id}">Gör</button> `:''}${can.enter()?`<button class="btn sm ${cur?'':'pri'}" data-act="repEdit" data-pid="${p.id}">${cur?'Düzenle':'Karne yaz'}</button>`:''}</td></tr>`}).join('')}
  </tbody></table></div></div>`;
}
function repCard(r,full){
  return `<div>${CRIT.map(([k,n])=>`<div class="hbar rbar"><span>${n}</span><span class="t"><i style="width:${(+r.scores[k]||0)*10}%"></i></span><span class="num">${r.scores[k]||'—'}/10</span></div>`).join('')}
  ${rq('Güçlü yönleri',r.strengths)}${rq('Geliştirmesi gerekenler',r.improve)}${full&&r.note?`<div class="rq lockq"><b>Kulüp içi not · veli görmez</b><p>${esc(r.note)}</p></div>`:''}${rq('Veliye mesaj',r.parent)}</div>`;
}
function repForm(p,r){
  r=r||{period:CUR_PERIOD,date:TODAY,scores:{},strengths:'',improve:'',note:'',parent:'',shared:false};
  return `<form id="repform" class="form" data-pid="${p.id}" data-id="${r.id||''}">
   <label>Dönem<input type="text" name="period" value="${esc(r.period)}" required></label><label>Tarih<input type="date" name="date" value="${r.date}" required></label>
   <fieldset><legend>Değerlendirme (1–10)</legend>${CRIT.map(([k,n])=>`<label>${n}<select name="s_${k}" required><option value="">Seç</option>${[10,9,8,7,6,5,4,3,2,1].map(v=>`<option ${+r.scores[k]===v?'selected':''}>${v}</option>`).join('')}</select></label>`).join('')}</fieldset>
   <label class="full">Güçlü yönleri<textarea name="strengths">${esc(r.strengths)}</textarea></label>
   <label class="full">Geliştirmesi gerekenler<textarea name="improve">${esc(r.improve)}</textarea></label>
   <label class="full">Kulüp içi not (veli görmez)<textarea name="note">${esc(r.note)}</textarea></label>
   <label class="full">Veliye mesaj<textarea name="parent">${esc(r.parent)}</textarea></label>
   <label class="full chk"><input type="checkbox" name="shared" ${r.shared?'checked':''}> Karneyi veliyle paylaş (puanlar, güçlü yönler, gelişim alanları ve veliye mesaj görünür)</label>
   <div class="full row between"><span></span><button class="btn pri" type="submit">Karneyi kaydet</button></div></form>`;
}
function devCard(p){
  const pt=playerTests(p.id), ks=Object.keys(TESTS).filter(k=>pt[k]), isVeli=UI.role==='veli'||UI.role==='player', lr=latestReport(p.id), showRep=lr&&(!isVeli||lr.shared);
  const hist=p.teamHistory||[];
  return `<div class="card"><div class="row between"><h3 style="margin:0">Test sonuçları</h3>${can.staff()?`<button class="btn sm" data-act="devGo" data-t="${p.team}">Gelişim sekmesi</button>`:isVeli?'<button class="btn sm" data-act="go" data-v="dev">Gelişim sekmesi</button>':''}</div>
   ${ks.length?`<div class="tbl-wrap" style="margin-top:8px"><table><thead><tr><th>Test</th><th class="r">İlk</th><th class="r">Son</th><th class="r">Değişim</th><th class="r">Son ölçüm</th></tr></thead><tbody>
   ${ks.map(k=>{const a=pt[k],f=a[0],l=a[a.length-1];return `<tr><td>${TESTS[k].n} <span class="muted">(${TESTS[k].u})</span></td><td class="r muted">${fmtV(k,f.v)}</td><td class="r"><b>${fmtV(k,l.v)}</b></td><td class="r">${a.length>1?deltaHtml(k,f.v,l.v):'—'}</td><td class="r muted">${fmtDs(l.date)}</td></tr>`}).join('')}</tbody></table></div>`:'<div class="muted" style="margin-top:8px">Henüz test sonucu yok.</div>'}</div>
  ${showRep?`<div class="card"><div class="row between"><h3 style="margin:0">Gelişim karnesi · ${esc(lr.period)}</h3>${can.enter()?`<button class="btn sm" data-act="repEdit" data-pid="${p.id}">${lr.period===CUR_PERIOD?'Düzenle':'Bu dönemin karnesini yaz'}</button>`:''}</div>
     <div class="muted" style="font-size:13px;margin-bottom:6px">${fmtD(lr.date)} · ${esc(lr.coach||'')} · ortalama ${repAvg(lr).toFixed(1)}/10${!isVeli?(lr.shared?' · veliyle paylaşıldı':' · veliyle paylaşılmadı'):''}</div>${repCard(lr,!isVeli)}</div>`
    :(can.enter()?`<div class="card row between"><h3 style="margin:0">Gelişim karnesi</h3><button class="btn sm pri" data-act="repEdit" data-pid="${p.id}">Karne yaz</button></div>`:'')}
  <div class="card"><h3>Takım geçmişi</h3><div class="list">${[...hist].reverse().map(h=>`<div class="li"><b class="grow">${TEAM[h.team]?TEAM[h.team].name:esc(h.team)}</b><span class="muted">${fmtD(h.from)} – ${h.to?fmtD(h.to):'devam ediyor'}</span></div>`).join('')||'<div class="muted">Kayıt yok</div>'}</div></div>`;
}

/* ---------- malzeme ---------- */
const INV_CATS=['Maç forması','Antrenman giyim','Top & ekipman','Kaleci','Sağlık','Tesis'];
const MOVE_LBL={giris:['good','Giriş'],cikis:['bad','Çıkış'],zimmet:['warn','Zimmet'],iade:['good','İade']};
const itemById=id=>S.items.find(i=>i.id===id);
const assignedQty=id=>S.assigns.filter(a=>a.item===id&&!a.ret).reduce((s,a)=>s+a.qty,0);
const stockState=i=>i.qty<=0?['bad','Tükendi']:i.qty<=i.min?['warn','Kritik']:['good','Yeterli'];
function logMove(o){S.moves.unshift({id:uid('v'),date:TODAY,...o})}
function vInv(){
  const tab=UI.iTab, crit=S.items.filter(i=>i.qty<=i.min), act=S.assigns.filter(a=>!a.ret);
  const kpi=`<div class="grid g4">
    <div class="card kpi"><div class="l">Malzeme çeşidi</div><div class="v num">${S.items.length}</div><div class="s">${INV_CATS.length} kategori</div></div>
    <div class="card kpi"><div class="l">Depoda</div><div class="v num">${TL.format(S.items.reduce((a,i)=>a+i.qty,0))}</div><div class="s">adet</div></div>
    <div class="card kpi"><div class="l">Oyuncularda (zimmet)</div><div class="v num">${TL.format(act.reduce((a,x)=>a+x.qty,0))}</div><div class="s">${new Set(act.map(a=>a.pid)).size} oyuncuda</div></div>
    <div class="card kpi"><div class="l">Kritik stok</div><div class="v num ${crit.length?'neg':'pos'}">${crit.length}</div><div class="s">${crit.length?crit.slice(0,2).map(i=>esc(i.name.split(' (')[0])).join(', ')+(crit.length>2?'…':''):'Hepsi yeterli'}</div></div></div>`;
  const tabs=`<div class="tabs">${[['stock','Stok'],['asg','Zimmet'],['mov','Hareketler']].map(([k,n])=>`<button class="${tab===k?'on':''}" data-act="iTab" data-t="${k}">${n}</button>`).join('')}</div>`;
  let body='';
  if(tab==='stock'){
    const items=S.items.filter(i=>UI.iCat==='all'||i.cat===UI.iCat).sort((a,b)=>INV_CATS.indexOf(a.cat)-INV_CATS.indexOf(b.cat)||a.name.localeCompare(b.name,'tr'));
    body=`<div class="row between"><select data-ch="iCat" aria-label="Kategori"><option value="all">Tüm kategoriler</option>${INV_CATS.map(c=>`<option ${UI.iCat===c?'selected':''}>${c}</option>`).join('')}</select><button class="btn pri" data-act="itemNew">+ Yeni malzeme</button></div>
    <div class="card"><div class="tbl-wrap"><table><thead><tr><th>Malzeme</th><th>Kategori</th><th class="r">Depoda</th><th class="r">Zimmette</th><th class="r">Kritik seviye</th><th>Durum</th><th></th></tr></thead><tbody>
    ${items.map(i=>{const [c,l]=stockState(i),z=assignedQty(i.id);return `<tr><td><b>${esc(i.name)}</b>${i.note?`<div class="muted" style="font-size:12px">${esc(i.note)}</div>`:''}</td><td>${i.cat}</td><td class="r"><b>${i.qty}</b></td><td class="r">${z||'—'}</td><td class="r muted">${i.min}</td><td><span class="pill ${c}">${l}</span></td>
      <td class="r" style="white-space:nowrap"><button class="btn sm" data-act="invIn" data-id="${i.id}">+ Giriş</button> <button class="btn sm" data-act="invOut" data-id="${i.id}">− Çıkış</button>${i.assignable?` <button class="btn sm" data-act="invAsg" data-id="${i.id}">Zimmetle</button>`:''}</td></tr>`}).join('')}
    </tbody></table></div></div>`;
  } else if(tab==='asg'){
    const list=act.filter(a=>{const p=byId(a.pid);return p&&(UI.iTeam==='all'||inTeam(p,UI.iTeam))}).sort((a,b)=>b.date.localeCompare(a.date));
    body=`<div class="row between"><select data-ch="iTeam" aria-label="Takım"><option value="all">Tüm takımlar</option>${TEAMS.map(t=>`<option value="${t.id}" ${UI.iTeam===t.id?'selected':''}>${t.name}</option>`).join('')}</select><button class="btn pri" data-act="invAsg">+ Zimmet ver</button></div>
    <div class="card"><div class="tbl-wrap"><table><thead><tr><th>Oyuncu</th><th>Malzeme</th><th class="r">Adet</th><th>Beden</th><th>Veriliş</th><th></th></tr></thead><tbody>
    ${list.map(a=>{const p=byId(a.pid),i=itemById(a.item);return `<tr><td><b>${esc(pName(p))}</b><div class="muted" style="font-size:12px">${teamsLabel(p)} · ID ${p.code}</div></td><td>${i?esc(i.name):'?'}</td><td class="r">${a.qty}</td><td>${esc(a.size||'—')}</td><td style="white-space:nowrap">${fmtD(a.date)}</td><td class="r"><button class="btn sm" data-act="invRet" data-id="${a.id}">İade al</button></td></tr>`}).join('')||'<tr><td colspan="6" class="empty">Zimmetli malzeme yok</td></tr>'}
    </tbody></table></div><div class="muted" style="font-size:12.5px;margin-top:6px">${list.length} kayıt</div></div>`;
  } else {
    body=`<div class="card"><div class="tbl-wrap"><table><thead><tr><th>Tarih</th><th>Malzeme</th><th>İşlem</th><th class="r">Adet</th><th>Kişi / not</th></tr></thead><tbody>
    ${S.moves.slice(0,150).map(m=>{const i=itemById(m.item),[c,l]=MOVE_LBL[m.kind],p=m.pid&&byId(m.pid),plus=m.kind==='giris'||m.kind==='iade';
      return `<tr><td style="white-space:nowrap">${fmtD(m.date)}</td><td>${i?esc(i.name):'?'}</td><td><span class="pill ${c}">${l}</span></td><td class="r ${plus?'pos':'neg'}">${plus?'+':'−'}${m.qty}</td><td class="muted" style="font-size:13px">${p?esc(pName(p))+(m.note?' · ':''):''}${esc(m.note||'')}</td></tr>`}).join('')}
    </tbody></table></div>${S.moves.length>150?'<div class="muted">Son 150 hareket gösteriliyor.</div>':''}</div>`;
  }
  return kpi+tabs+body;
}
function itemForm(){return `<form id="itemform" class="form">
  <label class="full">Malzeme adı<input type="text" name="name" required placeholder="Örn. Futbol topu (5 numara)"></label>
  <label>Kategori<select name="cat">${INV_CATS.map(c=>`<option>${c}</option>`).join('')}</select></label>
  <label>Başlangıç stoğu<input type="number" name="qty" min="0" value="0" required></label>
  <label>Kritik seviye<input type="number" name="min" min="0" value="5" required></label>
  <label>Not<input type="text" name="note"></label>
  <label class="full chk"><input type="checkbox" name="assignable"> Oyunculara zimmetlenebilir (eşofman, eldiven gibi)</label>
  <div class="full row between"><span></span><button class="btn pri" type="submit">Malzemeyi ekle</button></div></form>`}
function moveForm(i,kind){return `<form id="moveform" class="form" data-id="${i.id}" data-kind="${kind}">
  <div class="full muted">Depoda şu an: <b style="color:var(--ink)">${i.qty}</b></div>
  <label>Adet<input type="number" name="qty" min="1" ${kind==='cikis'?`max="${i.qty}"`:''} value="1" required></label>
  <label>Tarih<input type="date" name="date" value="${TODAY}" max="${TODAY}" required></label>
  ${kind==='giris'?(can.fin()?'<label>Birim fiyat (₺, isteğe bağlı)<input type="number" name="price" min="0" step="0.01" placeholder="Girilirse gider olarak işlenir"></label>':'')
    :'<label>Neden<select name="reason"><option>Kullanıldı</option><option>Kayıp</option><option>Hasarlı / atıldı</option><option>Başka kuruma verildi</option></select></label>'}
  <label class="${kind==='giris'?'':'full'}">Not<input type="text" name="note"></label>
  <div class="full row between"><span></span><button class="btn pri" type="submit">${kind==='giris'?'Girişi kaydet':'Çıkışı kaydet'}</button></div></form>`}
function assignForm(itemId,pid){
  const items=S.items.filter(i=>i.assignable);
  return `<form id="asgform" class="form">
   ${itemId?`<input type="hidden" name="item" value="${itemId}"><div class="full"><b>${esc(itemById(itemId).name)}</b> <span class="muted">· depoda ${itemById(itemId).qty}</span></div>`
     :`<label class="full">Malzeme<select name="item" required>${items.map(i=>`<option value="${i.id}">${esc(i.name)} (depoda ${i.qty})</option>`).join('')}</select></label>`}
   ${pid?`<input type="hidden" name="pid" value="${pid}"><div class="full">Oyuncu: <b>${esc(pName(byId(pid)))}</b></div>`
     :`<label class="full">Oyuncu<select name="pid" required><option value="">Seç</option>${TEAMS.map(t=>`<optgroup label="${t.name}">${teamPlayers(t.id).map(p=>`<option value="${p.id}">${esc(pName(p))} · ${p.code}</option>`).join('')}</optgroup>`).join('')}</select></label>`}
   <label>Adet<input type="number" name="qty" min="1" value="1" required></label>
   <label>Beden<input type="text" name="size" placeholder="Örn. M, 9, 9-10 yaş"></label>
   <label>Tarih<input type="date" name="date" value="${TODAY}" max="${TODAY}" required></label>
   <label>Not<input type="text" name="note"></label>
   <div class="full row between"><span></span><button class="btn pri" type="submit">Zimmetle</button></div></form>`;
}
function zimmetCard(p){
  if(!can.staff())return '';
  const list=S.assigns.filter(a=>a.pid===p.id&&!a.ret);
  return `<div class="card"><div class="row between"><h3 style="margin:0">Zimmetli malzemeler</h3>${can.fin()?`<button class="btn sm" data-act="invAsgP" data-pid="${p.id}">+ Zimmet ver</button>`:''}</div>
   ${list.length?`<div class="list" style="margin-top:6px">${list.map(a=>{const i=itemById(a.item);return `<div class="li"><span class="grow"><b>${i?esc(i.name):'?'}</b> × ${a.qty}<div class="muted" style="font-size:12.5px">${a.size?'Beden '+esc(a.size)+' · ':''}${fmtD(a.date)}</div></span>${can.fin()?`<button class="btn sm" data-act="invRet" data-id="${a.id}" data-pid="${p.id}">İade al</button>`:''}</div>`}).join('')}</div>`:'<div class="muted" style="margin-top:8px">Zimmetli malzeme yok.</div>'}</div>`;
}

/* ---------- roller ve sadeleştirilmiş ekranlar (v6) ---------- */
function refreshTeams(){TEAMS=S.teams;TEAM=Object.fromEntries(TEAMS.map(t=>[t.id,t]));TEAM.none={id:'none',name:'Takımsız',days:[],time:'',mtime:'',dur:0,color:'#8a8f98',count:0}}
const curCoach=()=>S.coaches.find(c=>c.id===UI.coachId);
function myTeams(){
  if(UI.role==='admin')return TEAMS.map(t=>t.id);
  if(UI.role==='coach'){const c=curCoach();return c?TEAMS.filter(t=>c.teams.includes(t.id)).map(t=>t.id):[]}
  const p=byId(UI.role==='player'?S.playerPid:S.veliPid);return p?[p.team]:[];
}
const myTeamObjs=()=>{const m=myTeams();return TEAMS.filter(t=>m.includes(t.id))};
const coachesOf=tid=>S.coaches.filter(c=>c.teams.includes(tid));
const dowOf=d=>new Date(ymd(d)).getUTCDay();
const dayLabel=d=>{const n=Math.round((ymd(d)-ymd(TODAY))/864e5);return n===0?'Bugün':n===1?'Yarın':DOW[dowOf(d)]+' '+fmtDs(d)};
function nextTrainingDate(tid,from=0){const d0=iso(ymd(TODAY)+from*864e5);const x=S.trainings.filter(t=>t.team===tid&&t.date>=d0).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')))[0];return x?x.date:null}
function upcomingMatch(tid){return S.matches.filter(m=>m.team===tid&&m.status!=='played'&&m.date>=TODAY).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')))[0]}
const todayMatches=()=>S.matches.filter(m=>m.date===TODAY&&!m.tbd&&myTeams().includes(m.team));
const todayTrainTeams=()=>todayTeams().filter(t=>myTeams().includes(t.id));

function allowedViews(){
  if(UI.role==='admin')return ['home','players','teams','training','matches','dev','finance','inv'];
  if(UI.role==='coach')return ['home','players','training','matches','dev'];
  return ['home','dev'];
}

/* --- antrenör: bugünün kartları --- */
function todayMatchCard(m){
  const t=TEAM[m.team], sus=(DISC.susp[m.id]||new Set()).size;
  let act;
  if(m.status==='planned')act=`<button class="btn gold big" data-act="sqStart" data-id="${m.id}">${IC.players}Esame gir</button>`;
  else if(m.status==='squad')act=`<button class="btn sm" data-act="sqStart" data-id="${m.id}">Esameyi düzenle</button><button class="btn pri big" data-act="stStart" data-id="${m.id}">${IC.matches}Maç bilgilerini gir</button>`;
  else act=`<span class="pill good">Maç bitti · ${m.us} - ${m.them}</span><button class="btn sm" data-act="stStart" data-id="${m.id}">Bilgileri düzelt</button><button class="btn sm" data-act="reportEdit" data-id="${m.id}">${m.report?'Maç raporu ✓':'Maç raporu yaz'}</button><button class="btn ${isRated(m)?'sm':'gold big'}" data-act="mRateStart" data-id="${m.id}">${isRated(m)?'Puanlar ✓':'Oyunculara puan ver'}</button>`;
  const state=m.status==='planned'?'Esame henüz girilmedi':m.status==='squad'?(m.events.length?`Maç sürüyor · ${m.events.length} olay girildi`:'Esame hazır · maç başlayınca gol, değişiklik ve kartları buradan gir'):(isRated(m)?'Maç tamamlandı · oyuncu puanları verildi':'Maç tamamlandı · oyuncu puanları bekleniyor');
  return `<div class="card focus">
    <div class="row between"><span class="pill warn">Bugün maç var</span><span class="muted">${m.time||''} · ${m.venue}</span></div>
    <h2 style="margin-top:10px">${t.name} – ${esc(m.opp)}</h2>
    <div class="muted" style="margin-top:4px">${state}${sus?` · <span class="neg">${sus} cezalı oyuncu</span>`:''}</div>
    <div class="tact" style="margin-top:14px">${m.status!=='played'?`<button class="btn sm" data-act="scoutEdit" data-id="${m.id}">${m.scout?'Rakip notu ✓':'Rakip notu ekle'}</button>`:''}${act}</div></div>`;
}
function todayTrainingCard(t){
  const tr=findTr(t.id,TODAY), done=hasAtt(tr), s=done&&trSum(tr);
  const cnt=S.players.filter(p=>inTeam(p,t.id)).length, inj=S.players.filter(p=>inTeam(p,t.id)&&activeInj(p)).length;
  const plan=`<button class="btn sm" data-act="planStart" data-t="${t.id}" data-d="${TODAY}">${tr&&tr.plan&&tr.plan.blocks.length?'İdman planı':'Plan hazırla'}</button>`;
  const act=!done?plan+`<button class="btn gold big" data-act="trStart" data-t="${t.id}" data-d="${TODAY}">${IC.training}Yoklama al</button>`
    :!tr.rated?`<button class="btn sm" data-act="trStart" data-t="${t.id}" data-d="${TODAY}">Yoklamayı düzenle</button><button class="btn pri big" data-act="rateStart" data-id="${tr.id}">Puanla</button>`
    :`<button class="btn sm" data-act="trStart" data-t="${t.id}" data-d="${TODAY}">Yoklama</button><button class="btn sm" data-act="rateStart" data-id="${tr.id}">Puanlar</button>`;
  return `<div class="card focus">
    <div class="row between"><span class="pill ${done?(tr.rated?'good':'warn'):'warn'}">${done?(tr.rated?'İdman tamamlandı':'Puanlama bekliyor'):'Bugün idman var'}</span><span class="muted">${trTime(t.id,TODAY)}${tr&&tr.place?' · '+esc(tr.place):''}</span></div>
    <h2 style="margin-top:10px">${t.name} idmanı</h2>
    <div class="muted" style="margin-top:4px">${s?`<span class="pos">${s.a} geldi</span> · <span class="neg">${s.g} gelmedi</span> · ${s.i} izinli`:`${cnt} oyuncu${inj?` · ${inj} sakat (otomatik izinli)`:''}`}${tr&&planSum(tr.plan)?` · Plan: ${planSum(tr.plan)}`:''}</div>
    <div class="tact" style="margin-top:14px">${act}</div></div>`;
}
function teamSummaryCard(t){
  const ps=S.players.filter(p=>inTeam(p,t.id)), att=teamAttendance(t.id);
  const ttr=findTr(t.id,TODAY), nt=nextTrainingDate(t.id,hasAtt(ttr)?1:0), nm=upcomingMatch(t.id);
  const warn=[...ps.filter(p=>activeInj(p)).map(p=>[p,'Sakat · '+esc(activeInj(p).desc),'Sakat']),
              ...ps.filter(p=>t.dur&&isSusp(p)).map(p=>[p,'Kart cezası · sıradaki maçta oynayamaz','Cezalı'])];
  return `<div class="card"><div class="row between"><h3 style="margin:0">${t.name}</h3><span class="muted">${ps.length} oyuncu</span></div>
    <div class="sumgrid">
      <div><span>Katılım · son 4 hafta</span><b style="color:${attColor(att)}">%${att}</b></div>
      <div><span>Sıradaki idman</span><b>${nt?dayLabel(nt)+' · '+trTime(t.id,nt):'Planlanmadı'}</b></div>
      <div><span>Sıradaki maç</span><b>${nm?(nm.tbd?'Tarih bekleniyor':dayLabel(nm.date))+' · '+esc(nm.opp):(t.dur?'Fikstürde yok':'—')}</b></div>
    </div>
    ${warn.length?`<div class="list" style="margin-top:8px">${warn.map(([p,sub,l])=>`<div class="li" data-act="openPlayer" data-id="${p.id}" style="cursor:pointer">${av(p,30)}<span class="grow"><b>${esc(pName(p))}</b><div class="muted" style="font-size:12.5px">${sub}</div></span><span class="pill bad">${l}</span></div>`).join('')}</div>`:''}
  </div>`;
}
function vHomeCoach(){
  const c=curCoach(); if(!c)return '<div class="empty">Antrenör bulunamadı.</div>';
  const tm=todayMatches(), tt=todayTrainTeams();
  return `<div class="row between"><div><div class="muted">${fmtD(TODAY)} · ${DOW[dowOf(TODAY)]}</div><h2>Merhaba ${esc(c.name.split(' ')[0])} Hoca</h2></div>
      <div class="row" style="gap:6px">${myTeamObjs().map(t=>`<span class="pill neu">${t.name}</span>`).join('')||'<span class="pill warn">Takım atanmadı</span>'}</div></div>
    ${tm.map(todayMatchCard).join('')}${tt.map(todayTrainingCard).join('')}
    ${!tm.length&&!tt.length?'<div class="muted">Bugün takımlarının idmanı veya maçı yok.</div>':''}
    <div class="grid g2e">${myTeamObjs().map(teamSummaryCard).join('')}</div>`;
}

/* --- İdman --- */
function vTraining(){
  if(UI.trMode==='att')return vAttSheet();
  if(UI.trMode==='rate')return vRateSheet();
  if(UI.trMode==='plan')return vPlanSheet();
  if(UI.role!=='coach')return vTrAdmin();
  const tt=todayTrainTeams();
  if(tt.length)return tt.map(todayTrainingCard).join('');
  const nx=myTeamObjs().map(t=>({t,d:nextTrainingDate(t.id,1)})).filter(x=>x.d).sort((a,b)=>(a.d+a.t.time).localeCompare(b.d+b.t.time))[0];
  return `<div class="card empty-state"><h3>Bugün idman yok</h3><p class="muted">${nx?`Sıradaki idman: <b>${nx.t.name}</b> · ${dayLabel(nx.d)} ${nx.t.time}. Yoklama o gün burada açılır.`:'Takımlarına tanımlı idman günü yok.'}</p></div>`;
}
function vTrAdmin(){
  const hist=[...S.trainings].filter(hasAtt).sort((x,y)=>y.date.localeCompare(x.date)||x.team.localeCompare(y.team)).slice(0,15);
  return `<div class="lockbox">İdmanları antrenörler oluşturur; yoklama, puanlama ve planlar da antrenörler tarafından girilir. Yönetici her şeyi görür ama değişiklik yapamaz.</div>
  ${adminWeekTrCard()}
  <div class="grid g2e">${attendanceCard()}
    <div class="card"><h3>Bugünün idmanları</h3><div class="list">${todayTeams().map(t=>{const tr=findTr(t.id,TODAY),s=hasAtt(tr)&&trSum(tr);
      return `<div class="li"><span class="grow"><b>${t.name}</b> <span class="muted">${trTime(t.id,TODAY)}</span><div class="muted" style="font-size:12.5px">${coachesOf(t.id).map(c=>esc(c.name)).join(', ')||'Antrenör atanmadı'}</div></span>${s?`<span class="pill ${tr.rated?'good':'warn'}">${s.a}/${s.n} geldi</span>`:'<span class="pill neu">Yoklama alınmadı</span>'}</div>`}).join('')||'<div class="empty">Bugün programda idman yok.</div>'}</div></div>
  </div>
  ${topicCard()}
  <div class="card"><h3>Son idmanlar</h3><div class="tbl-wrap"><table><thead><tr><th>Tarih</th><th>Takım</th><th>Odak</th><th class="r">Katılım</th><th class="r">Ort. puan</th><th>Durum</th></tr></thead><tbody>
  ${hist.map(t=>{const s=trSum(t);return `<tr><td style="white-space:nowrap">${fmtD(t.date)}</td><td><b>${TEAM[t.team]?TEAM[t.team].name:''}</b></td><td>${t.focus}</td><td class="r"><span class="pill ${attClass(pct(s.a,s.n))}">${s.a}/${s.n}</span></td><td class="r">${s.avg?s.avg.toFixed(1):'—'}</td><td>${trStatusPill(t)}</td></tr>`}).join('')}
  </tbody></table></div></div>`;
}

/* --- Maçlar --- */
function vMatches(){
  if(UI.mMode==='mrate')return vMatchRateSheet();
  if(UI.mMode==='squad')return vSquadSheet();
  if(UI.mMode==='stats')return vStatsSheet();
  if(UI.role!=='coach')return vMatchesAdmin();
  const tm=todayMatches();
  if(tm.length)return tm.map(todayMatchCard).join('');
  const nm=myTeamObjs().map(t=>upcomingMatch(t.id)).filter(Boolean).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')))[0];
  return `<div class="card empty-state"><h3>Bugün maçın yok</h3><p class="muted">${nm?`Sıradaki maç: <b>${TEAM[nm.team].name} – ${esc(nm.opp)}</b> · ${dayLabel(nm.date)} ${nm.time||''}. Esame ve maç bilgileri maç günü burada açılır.`:'Fikstürde bekleyen maçın yok.'}</p></div>`;
}
function vMatchesAdmin(){
  const ft=TEAMS.filter(t=>t.dur), flt=m=>UI.mTeam==='all'||m.team===UI.mTeam;
  const [wa,wb]=weekBounds(UI.awM||0);
  const wk=S.matches.filter(m=>flt(m)&&m.date>=wa&&m.date<=wb).sort((a,b)=>(a.tbd?1:0)-(b.tbd?1:0)||(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
  const up=wk.filter(m=>m.status!=='played'), pl=wk.filter(m=>m.status==='played');
  const row=m=>{const t=TEAM[m.team],[cls,lab]=STATUS[m.status],[,mo,d]=m.date.split('-').map(Number);
    return `<div class="fx"><div class="fx-date">${m.tbd?`<b style="font-size:13px">${d} ${MNS[mo-1]}</b><span>haftası</span>`:`<b>${d} ${MNS[mo-1]}</b><span>${DOWS[dowOf(m.date)]} ${m.time||''}</span>`}</div>
      <div class="grow" style="min-width:180px"><b>${t?t.name:''}</b> <span class="muted">vs</span> <b>${esc(m.opp)}</b><div class="muted" style="font-size:13px">${m.venue} · Antrenör: ${coachesOf(m.team).map(c=>esc(c.name)).join(', ')||'—'}</div></div>
      <span class="pill ${m.tbd?'warn':m.date===TODAY?'warn':cls}">${m.tbd?'Gün/saat bekleniyor':(m.date===TODAY?'Bugün · ':'')+lab}</span>
      <div class="tact">${m.squad?`<button class="btn sm" data-act="mDetail" data-id="${m.id}">Esameyi gör</button>`:''}</div></div>`};
  if(UI.amTab!=='fix')UI.amTab='week';
  const amHead=subTabs('amTab',[['week','Haftanın maçları'],['fix','Fikstür']]);
  if(UI.amTab==='fix')return amHead+adminFixture();
  return amHead+`<div class="lockbox">Esame, maç olayları ve maç raporlarını antrenörler girer. Sezon fikstürünü Fikstür sekmesinden toplu yükleyebilir, maçları ekleyip düzeltebilirsin.</div>
  <div class="row between">
    <div class="seg">${[{id:'all',name:'Tümü'},...ft].map(t=>`<button class="${UI.mTeam===t.id?'on geldi':''}" data-act="mTeam" data-t="${t.id}">${t.name}</button>`).join('')}</div>
  </div>
  <div class="card"><div class="row between" style="flex-wrap:wrap;gap:10px"><h3 style="margin:0">Haftanın maçları</h3>${weekNav('awM',-60,30)}</div>
    <div style="margin-top:8px">${up.map(row).join('')||(pl.length?'':'<div class="empty">Bu hafta maç yok.</div>')}</div>
    ${pl.length?`<div class="muted" style="font-size:12px;font-weight:700;margin:14px 0 6px">OYNANAN</div><div class="tbl-wrap"><table><thead><tr><th>Tarih</th><th>Takım</th><th>Rakip</th><th class="r">Skor</th><th>Gol</th><th></th></tr></thead><tbody>
  ${pl.map(m=>{const res=m.us>m.them?'good':m.us<m.them?'bad':'neu';const gl=Object.entries(m.apps).filter(([,a])=>a.goal).map(([id,a])=>nmShort(id)+(a.goal>1?' ('+a.goal+')':'')).join(', ');
    return `<tr><td style="white-space:nowrap">${fmtD(m.date)}</td><td><b>${TEAM[m.team]?TEAM[m.team].name:''}</b></td><td>${esc(m.opp)}</td><td class="r"><span class="pill ${res}">${m.us} - ${m.them}</span></td><td class="muted" style="font-size:13px">${gl||'—'}</td><td class="r"><button class="btn sm" data-act="mDetail" data-id="${m.id}">Detay</button></td></tr>`}).join('')||'<tr><td colspan="6" class="empty">Henüz oynanan maç yok</td></tr>'}
    </tbody></table></div>`:''}</div>`;
}

/* --- Gelişim --- */
function vDev(){
  if(UI.role==='veli'||UI.role==='player')return vDevVeli();
  if(UI.gMode==='test')return vTestSheet();
  const mt=myTeams(); if(!mt.includes(UI.gTeam))UI.gTeam=mt[0];
  if(!UI.gTeam)return '<div class="empty">Sana atanmış takım yok.</div>';
  return `${UI.role==='admin'?'<div class="lockbox">Test sonuçları ve gelişim karneleri antrenörler tarafından girilir. Bu sayfa sadece görüntüleme içindir.</div>':''}
  <div class="tabs">${myTeamObjs().map(t=>`<button class="${UI.gTeam===t.id?'on':''}" data-act="gTeam" data-t="${t.id}">${t.name}</button>`).join('')}</div>
  <div class="seg" style="align-self:flex-start">${[['test','Test sonuçları'],['rep','Gelişim karneleri']].map(([k,n])=>`<button class="${UI.gTab===k?'on geldi':''}" data-act="gTab" data-t="${k}">${n}</button>`).join('')}</div>
  ${UI.gTab==='rep'?repList(UI.gTeam):testView(UI.gTeam)}`;
}

/* --- Takımlar ve antrenörler (yönetici) --- */
const TEAM_COLORS=['#22325e','#1d6a86','#2c7655','#6f4791','#8a6408','#9b3b2f','#3d4a5c'];
/* ---------- transferler: gelen, giden ve kiralık oyuncular (v27) ---------- */
const TT={in:{bonservis:'Bonservisli transfer',serbest:'Serbest transfer',kiralik:'Kiralık geldi',donus:'Kiralıktan döndü'},
          out:{bonservis:'Bonservisle gitti',serbest:'Serbest ayrıldı',kiralik:'Kiralık gitti',donus:'Kiralık bitti, kulübüne döndü',birakti:'Futbolu bıraktı'}};
const trfCls=t=>t.type==='birakti'?'neu':t.type==='kiralik'||t.type==='donus'?'lock':t.dir==='in'?'good':'bad';
const daysTo=d=>Math.round((ymd(d)-ymd(TODAY))/864e5);
const activeP=()=>S.players.filter(p=>!p.left);
function loanPill(p){
  if(p.left)return p.left.type==='birakti'?'<span class="pill neu">Futbolu bıraktı</span>':`<span class="pill neu">Ayrıldı · ${esc(p.left.club||'')}</span>`;
  if(p.loan)return `<span class="pill lock">Kiralıkta · ${esc(p.loan.club)}</span>`;
  if(p.loanIn)return `<span class="pill lock">Kiralık · ${esc(p.loanIn.club)}</span>`;
  return '';
}
function untilPill(until){
  if(!until)return '<span class="pill neu">Bitiş tarihi yok</span>';
  const n=daysTo(until);
  return n<0?`<span class="pill bad">Süre doldu · ${fmtD(until)}</span>`:n<=30?`<span class="pill warn">${n} gün kaldı · ${fmtD(until)}</span>`:`<span class="pill neu">Bitiş ${fmtD(until)}</span>`;
}
function trfRoute(t){
  if(t.type==='birakti')return `<span class="route"><b>${esc(clubName())}</b>${TEAM[t.team]?' <span class="muted">· '+esc(TEAM[t.team].name)+'</span>':''}<span class="arr">→</span><b>Futbolu bıraktı</b></span>`;
  const us=`<b>${esc(clubName())}</b>${TEAM[t.team]?' <span class="muted">· '+esc(TEAM[t.team].name)+'</span>':''}`, them=`<b>${esc(t.club||'—')}</b>`;
  return `<span class="route">${t.dir==='in'?them:us}<span class="arr" aria-label="kulübünden">→</span>${t.dir==='in'?us:them}</span>`;
}
function trfPlayerCell(t){
  const p=t.pid&&byId(t.pid);
  return p?`<span class="row" style="gap:10px;flex-wrap:nowrap;cursor:pointer" data-act="openPlayer" data-id="${p.id}">${av(p,34)}<span><b>${esc(pName(p))}</b><span class="muted" style="display:block;font-size:12.5px">${esc(p.pos||'')} · ID ${p.code}</span></span></span>`
    :`<span class="row" style="gap:10px;flex-wrap:nowrap"><i class="av" style="width:34px;height:34px;background:var(--surface-2);color:var(--muted);font-size:12px;font-style:normal">${esc(initials(t.name))}</i><span><b>${esc(t.name)}</b><span class="muted" style="display:block;font-size:12.5px">${esc(t.pos||'')}${t.pos?' · ':''}kayıt yok</span></span></span>`;
}
function vTransfers(){
  S.transfers=S.transfers||[];
  const seasons=[...new Set([SEASON_CUR,...S.transfers.map(t=>seasonOf(t.date))])].sort().reverse();
  if(!seasons.includes(UI.trfSeason))UI.trfSeason=SEASON_CUR;
  const tab=['all','in','out','loan'].includes(UI.trfTab)?UI.trfTab:'all';
  const inSeason=S.transfers.filter(t=>seasonOf(t.date)===UI.trfSeason);
  const F={all:()=>true,in:t=>t.dir==='in',out:t=>t.dir==='out',loan:t=>t.type==='kiralik'||t.type==='donus'};
  const list=inSeason.filter(F[tab]).sort((a,b)=>b.date.localeCompare(a.date));
  const ins=inSeason.filter(t=>t.dir==='in'),outs=inSeason.filter(t=>t.dir==='out');
  const feeIn=ins.reduce((a,t)=>a+(t.fee||0),0),feeOut=outs.reduce((a,t)=>a+(t.fee||0),0);
  const loanOut=S.players.filter(p=>p.loan&&!p.left),loanIn=S.players.filter(p=>p.loanIn&&!p.left);
  const fin=can.fin();
  const loanRow=(p,kind)=>{const l=kind==='out'?p.loan:p.loanIn;return `<div class="li">${av(p,34)}<span class="grow" data-act="openPlayer" data-id="${p.id}" style="cursor:pointer"><b>${esc(pName(p))}</b>
    <div class="muted" style="font-size:12.5px">${kind==='out'?'Gittiği kulüp: ':'Geldiği kulüp: '}${esc(l.club)}</div></span>${untilPill(l.until)}
    <button class="btn sm" data-act="trfLoanEnd" data-id="${p.id}" data-k="${kind}">${kind==='out'?'Dönüşünü işle':'Kulübüne gönder'}</button></div>`};
  return `<div class="row between" style="flex-wrap:wrap;gap:10px">
    <label class="row muted" style="gap:8px;font-weight:600">Sezon <select data-ch="trfSeason" aria-label="Sezon">${seasons.map(se=>`<option value="${se}" ${se===UI.trfSeason?'selected':''}>${se}${se===SEASON_CUR?' (bu sezon)':''}</option>`).join('')}</select></label>
    <button class="btn pri" data-act="trfNew">+ Transfer ekle</button></div>
  <div class="grid g4">
    <div class="card kpi"><div class="l">Gelen oyuncu</div><div class="v num">${ins.length}</div><div class="s">${fin&&feeIn?'Ödenen bedel '+tl(feeIn):ins.filter(t=>t.type==='kiralik').length+' kiralık'}</div></div>
    <div class="card kpi"><div class="l">Giden oyuncu</div><div class="v num">${outs.length}</div><div class="s">${fin&&feeOut?'Alınan bedel '+tl(feeOut):outs.filter(t=>t.type==='kiralik').length+' kiralık'}</div></div>
    <div class="card kpi"><div class="l">Kiralık verdiklerimiz</div><div class="v num">${loanOut.length}</div><div class="s">Şu an başka kulüpte</div></div>
    <div class="card kpi"><div class="l">Kiralık aldıklarımız</div><div class="v num">${loanIn.length}</div><div class="s">Şu an kadromuzda</div></div></div>
  ${loanOut.length||loanIn.length?`<div class="grid g2e" style="align-items:start">
    <div class="card"><h3>Kiralık verdiklerimiz</h3><div class="list">${loanOut.map(p=>loanRow(p,'out')).join('')||'<div class="muted" style="font-size:13.5px;padding:6px 0">Şu an kiralıkta oyuncumuz yok.</div>'}</div></div>
    <div class="card"><h3>Kiralık aldıklarımız</h3><div class="list">${loanIn.map(p=>loanRow(p,'in')).join('')||'<div class="muted" style="font-size:13.5px;padding:6px 0">Şu an kiralık aldığımız oyuncu yok.</div>'}</div></div></div>`:''}
  <div class="card">
    <div class="tabs" role="tablist">${[['all','Tümü',inSeason.length],['in','Gelenler',ins.length],['out','Gidenler',outs.length],['loan','Kiralıklar',inSeason.filter(F.loan).length]].map(([k,l,n])=>`<button class="${tab===k?'on':''}" data-act="trfTab" data-v="${k}" role="tab" aria-selected="${tab===k}">${l}<span class="c">${n}</span></button>`).join('')}</div>
    ${list.length?`<div class="tbl-wrap" style="margin-top:12px"><table class="cardx trft"><thead><tr><th>Tarih</th><th>Oyuncu</th><th>Tür</th><th>Nereden → nereye</th>${fin?'<th class="r">Bedel</th>':''}<th>Not</th><th></th></tr></thead><tbody>
      ${list.map(t=>`<tr><td class="num" style="white-space:nowrap">${fmtD(t.date)}</td><td>${trfPlayerCell(t)}</td>
        <td><span class="pill ${trfCls(t)}">${t.dir==='in'?'Gelen':'Giden'} · ${TT[t.dir][t.type]}</span>${t.type==='kiralik'&&t.until?`<div class="muted" style="font-size:12px;margin-top:4px">Bitiş ${fmtD(t.until)}</div>`:''}</td>
        <td>${trfRoute(t)}</td>${fin?`<td class="r num">${t.fee?tl(t.fee):'—'}</td>`:''}<td class="muted" style="font-size:13px;max-width:200px">${esc(t.note||'')}</td>
        <td class="r"><span class="row" style="gap:6px;justify-content:flex-end;flex-wrap:nowrap"><button class="btn sm" data-act="trfEdit" data-id="${t.id}">Düzenle</button><button class="btn sm danger" data-act="trfDel" data-id="${t.id}">${UI.pendDel==='trf'+t.id?'Onayla':'Sil'}</button></span></td></tr>`).join('')}
    </tbody></table></div>`:`<div class="empty" style="padding:26px">${S.transfers.length?'Bu sezonda bu türde transfer kaydı yok.':'Henüz transfer kaydı yok. <b>+ Transfer ekle</b> ile gelen, giden veya kiralık oyuncuyu kaydet.'}</div>`}
  </div>
  <div class="muted" style="font-size:12.5px">Kayıt silmek yalnızca bu listeden kaldırır; oyuncunun takımı veya kiralık durumu değişmez.${fin?' Bedeller gelir-gidere ayrıca işlenir, silinince oradan da düşmez.':''}</div>`;
}
function trfForm(pre={}){
  const fin=can.fin(),act=activeP().filter(p=>!p.loan),loanOut=S.players.filter(p=>p.loan&&!p.left),loanIn=S.players.filter(p=>p.loanIn&&!p.left);
  const dir=pre.dir||'in',type=pre.type||'bonservis';
  const opt=(arr,sel)=>arr.sort(byName).map(p=>`<option value="${p.id}" ${p.id===sel?'selected':''}>${esc(pName(p))} · ${esc(teamsLabel(p))}${p.loan?' · '+esc(p.loan.club):p.loanIn?' · '+esc(p.loanIn.club):''}</option>`).join('');
  const teamOpts=(sel)=>`<option value="none">Takım seçilmedi</option>`+TEAMS.map(t=>`<option value="${t.id}" ${t.id===sel?'selected':''}>${esc(t.name)}</option>`).join('');
  return `<form id="trfform" class="form">
    <fieldset class="full"><legend>Transfer</legend>
      <label>Yön<select name="dir"><option value="in" ${dir==='in'?'selected':''}>Gelen · kulübe katılıyor</option><option value="out" ${dir==='out'?'selected':''}>Giden · kulüpten ayrılıyor</option></select></label>
      <label>Tür<select name="type">${['bonservis','serbest','kiralik','donus','birakti'].map(k=>`<option value="${k}" ${k===type?'selected':''} data-l-in="${TT.in[k]||''}" data-l-out="${TT.out[k]}">${TT[dir][k]||TT.out[k]}</option>`).join('')}</select></label>
      <label>Tarih<input type="date" name="date" value="${pre.date||TODAY}" required></label>
      <label data-w="kiralik">Kiralık bitiş tarihi<input type="date" name="until"></label>
    </fieldset>
    <fieldset class="full" data-w="in-new"><legend>Gelen oyuncu</legend>
      <label>Ad<input type="text" name="first" required maxlength="40"></label><label>Soyad<input type="text" name="last" required maxlength="40"></label>
      <label>Mevki<select name="pos">${POS.map(x=>`<option>${x}</option>`).join('')}</select></label><label>Doğum tarihi<input type="date" name="birth"></label>
      <label>Katılacağı takım<select name="team">${teamOpts(TEAMS[0]&&TEAMS[0].id)}</select></label>
      <label class="chk" style="align-self:end"><input type="checkbox" name="create" checked> Oyuncu kaydını da oluştur</label>
    </fieldset>
    <fieldset class="full" data-w="in-back"><legend>Kiralıktan dönen oyuncu</legend>
      ${loanOut.length?`<label>Oyuncu<select name="pidBack">${opt(loanOut,pre.pid)}</select></label><label>Döneceği takım<select name="teamBack"><option value="">Kiralıktan önceki takımı</option>${TEAMS.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select></label>`:'<div class="full muted">Şu an kiralıkta oyuncumuz yok.</div>'}
    </fieldset>
    <fieldset class="full" data-w="out-pick"><legend>Giden oyuncu</legend>
      ${act.length?`<label class="full">Oyuncu<select name="pidOut">${opt(act.filter(p=>!p.loanIn||pre.pid===p.id),pre.pid)}</select></label>`:'<div class="full muted">Kayıtlı oyuncu yok.</div>'}
      <label class="chk full" data-w="out-perm"><input type="checkbox" name="detach" checked> Oyuncuyu kadrodan çıkar (kaydı “Ayrılanlar” altında saklanır)</label>
      <label class="chk full" data-w="out-loan"><input type="checkbox" name="detachLoan" checked> Kiralık süresince takımlarından çıkar</label>
    </fieldset>
    <fieldset class="full" data-w="out-ret"><legend>Kulübüne dönen kiralık oyuncu</legend>
      ${loanIn.length?`<label class="full">Oyuncu<select name="pidLoanIn">${opt(loanIn,pre.pid)}</select></label>`:'<div class="full muted">Şu an kiralık aldığımız oyuncu yok.</div>'}
    </fieldset>
    <label data-w="club"><span data-lbl-club>${dir==='in'?'Geldiği kulüp':'Gittiği kulüp'}</span><input type="text" name="club" maxlength="60" placeholder="Örn. Yıldızspor" value="${esc(pre.club||'')}"></label>
    ${fin?`<label data-w="fee">${'Bedel (₺, isteğe bağlı)'}<input type="number" name="fee" min="0" step="100" placeholder="Bonservis veya kiralama bedeli"></label>
      <label class="chk" data-w="fee" style="align-self:end"><input type="checkbox" name="tofin" checked> Bedeli gelir-gidere işle</label>`:''}
    <label class="full">Not<input type="text" name="note" maxlength="140" placeholder="Örn. 2 yıllık sözleşme, altyapıdan önerildi"></label>
    <div class="full row between"><span class="muted" style="font-size:13px" data-hint></span><button class="btn pri" type="submit">Transferi kaydet</button></div>
  </form>`;
}
function trfSync(f){
  if(!f)return;const dir=f.dir.value;
  const bo=[...f.type.options].find(o=>o.value==='birakti');bo.hidden=bo.disabled=dir==='in';if(dir==='in'&&f.type.value==='birakti')f.type.value='bonservis';
  const type=f.type.value;
  [...f.type.options].forEach(o=>{if(o.value!=='birakti')o.textContent=o.dataset[dir==='in'?'lIn':'lOut']});
  const on={kiralik:type==='kiralik','in-new':dir==='in'&&type!=='donus','in-back':dir==='in'&&type==='donus','out-pick':dir==='out'&&type!=='donus',
    'out-perm':dir==='out'&&(type==='bonservis'||type==='serbest'||type==='birakti'),club:type!=='birakti','out-loan':dir==='out'&&type==='kiralik','out-ret':dir==='out'&&type==='donus',fee:type!=='donus'&&type!=='birakti'};
  f.querySelectorAll('[data-w]').forEach(el=>{const v=!!on[el.dataset.w];el.hidden=!v;el.querySelectorAll('input,select').forEach(i=>i.disabled=!v);if(el.matches('input,select'))el.disabled=!v});
  const lc=f.querySelector('[data-lbl-club]');if(lc)lc.textContent=dir==='in'?(type==='donus'?'Kiralık olduğu kulüp (boşsa kayıttaki)':'Geldiği kulüp'):(type==='donus'?'Döndüğü kulüp (boşsa kayıttaki)':'Gittiği kulüp');
  f.club.required=type!=='donus'&&type!=='birakti';
  const h=f.querySelector('[data-hint]');if(h)h.textContent=dir==='in'&&type==='kiralik'?'Oyuncu kartında “Kiralık” etiketiyle görünür.':dir==='out'&&type==='kiralik'?'Oyuncu kaydı silinmez; dönüşte takımına geri eklenir.':type==='birakti'?'Oyuncu kadrodan çıkar, kaydı ve istatistikleri Ayrılanlar altında kalır.':'';
}
function trfHistCard(p){
  if(!can.staff())return '';
  const L=(S.transfers||[]).filter(t=>t.pid===p.id).sort((a,b)=>b.date.localeCompare(a.date));
  if(!L.length&&!p.loan&&!p.loanIn&&!p.left)return '';
  return `<div class="card"><h3>Transfer geçmişi</h3>
    ${p.loan?`<div class="row" style="gap:8px;margin-bottom:6px">${loanPill(p)}${untilPill(p.loan.until)}</div>`:p.loanIn?`<div class="row" style="gap:8px;margin-bottom:6px">${loanPill(p)}${untilPill(p.loanIn.until)}</div>`:''}
    <div class="list">${L.map(t=>`<div class="li"><span class="grow"><span class="pill ${trfCls(t)}">${TT[t.dir][t.type]}</span><div style="margin-top:4px">${trfRoute(t)}</div></span><span class="muted num" style="font-size:13px">${fmtD(t.date)}${can.fin()&&t.fee?' · '+tl(t.fee):''}</span></div>`).join('')||'<div class="muted" style="font-size:13.5px">Kayıtlı transfer yok.</div>'}</div></div>`;
}
function newPlayerRec(o){
  const p={id:uid('p'),_r:.85,_sk:6.5,team:'none',teams:[],teamHistory:[],first:o.first,last:o.last,pos:o.pos||'Orta Saha',birth:o.birth||'',height:'',weight:'',foot:'Sağ',phone:'',school:'',address:'',license:'',licenseExp:'',
    injuries:[],joined:o.joined||TODAY,guardian:{name:'',rel:'Anne',phone:'',phone2:''},fee:0,salary:0,photo:null,notes:o.notes||''};
  p.code=pad4(S.nextCode++);S.players.push(p);if(o.team&&TEAM[o.team]&&o.team!=='none')addToTeam(p,o.team);return p;
}
function saveTransfer(d){
  const fin=can.fin(),dir=d.dir,type=d.type;S.transfers=S.transfers||[];
  const T={id:uid('tf'),date:d.date||TODAY,dir,type,club:(d.club||'').trim(),fee:fin&&type!=='donus'?Math.max(0,+d.fee||0):0,until:type==='kiralik'?(d.until||''):'',note:(d.note||'').trim(),pid:null,name:'',pos:'',team:''};
  if(type==='kiralik'&&T.until&&T.until<T.date){toast('Kiralık bitişi transfer tarihinden önce olamaz');return}
  if(dir==='out'){
    const p=byId(type==='donus'?d.pidLoanIn:d.pidOut);if(!p){toast('Oyuncu seç');return}
    if(type==='donus')T.club=T.club||(p.loanIn&&p.loanIn.club)||'';
    if(type==='birakti'){T.club='';T.fee=0}
    else if(!T.club){toast('Gittiği kulübü yaz');return}
    Object.assign(T,{pid:p.id,name:pName(p),pos:p.pos,team:pTeams(p)[0]||(p.left&&p.left.prevTeam)||''});
    if(type==='kiralik'){const keep=pTeams(p);p.loan={club:T.club,until:T.until,since:T.date,prevTeams:keep};if(d.detachLoan)keep.forEach(t=>removeFromTeam(p,t));else p.loan.stay=true}
    else if(type==='donus'||type==='birakti'||d.detach){const keep=pTeams(p);keep.forEach(t=>removeFromTeam(p,t));p.left={date:T.date,club:T.club,type,prevTeam:keep[0]||'',fee:p.fee,salary:p.salary};(p.injuries||[]).filter(i=>!i.to).forEach(i=>i.to=T.date);p.fee=0;p.salary=0;delete p.loanIn;delete p.loan}
  }else if(type==='donus'){
    const p=byId(d.pidBack);if(!p||!p.loan){toast('Kiralıktaki oyuncuyu seç');return}
    T.club=T.club||p.loan.club;const back=d.teamBack&&TEAM[d.teamBack]?[d.teamBack]:(p.loan.prevTeams||[]).filter(t=>TEAM[t]);
    if(!p.loan.stay)back.forEach(t=>addToTeam(p,t));
    Object.assign(T,{pid:p.id,name:pName(p),pos:p.pos,team:back[0]||pTeams(p)[0]||''});delete p.loan;
  }else{
    const first=(d.first||'').trim(),last=(d.last||'').trim();if(!first||!last){toast('Oyuncunun adını ve soyadını yaz');return}
    if(!T.club){toast('Geldiği kulübü yaz');return}
    Object.assign(T,{name:first+' '+last,pos:d.pos,team:d.team&&TEAM[d.team]&&d.team!=='none'?d.team:''});
    if(d.create){const p=newPlayerRec({first,last,pos:d.pos,birth:d.birth,joined:T.date,team:T.team,notes:`${TT.in[type]} · ${T.club}`});T.pid=p.id;
      if(type==='kiralik')p.loanIn={club:T.club,until:T.until,since:T.date};
      if(T.team)notifyCoaches(T.team,'team','Kadrona yeni oyuncu katıldı',`${pName(p)} ${T.club} kulübünden ${TT.in[type].toLocaleLowerCase('tr')} ile ${TEAM[T.team].name} kadrosuna katıldı`)}
  }
  if(fin&&T.fee>0&&d.tofin){const x={id:uid('x'),date:T.date,kind:dir==='in'?'gider':'gelir',cat:dir==='in'?'Transfer & kiralama':'Transfer geliri',amount:T.fee,desc:`${T.name} · ${TT[dir][type]} · ${T.club}`};
    S.tx.unshift(x);S.tx.sort((a,b)=>b.date.localeCompare(a.date));T.txId=x.id}
  S.transfers.unshift(T);UI.trfSeason=seasonOf(T.date);save();closeModal();render();
  toast(`${T.name} · ${TT[dir][type]} kaydedildi`);
}
function trfEditForm(t){
  return `<form id="trfedit" class="form" data-id="${t.id}">
    <div class="full muted" style="font-size:13.5px"><b style="color:var(--ink)">${esc(t.name)}</b> · ${t.dir==='in'?'Gelen':'Giden'} · ${TT[t.dir][t.type]}. Oyuncu ve tür değiştirilemez; yanlışsa kaydı silip yeniden ekle.</div>
    <label>Tarih<input type="date" name="date" value="${t.date}" required></label>
    ${t.type==='birakti'?'':`<label>${t.dir==='in'?'Geldiği kulüp':'Gittiği kulüp'}<input type="text" name="club" value="${esc(t.club||'')}" required maxlength="60"></label>`}
    ${t.type==='kiralik'?`<label>Kiralık bitiş tarihi<input type="date" name="until" value="${t.until||''}"></label>`:''}
    ${can.fin()&&t.type!=='donus'?`<label>Bedel (₺)<input type="number" name="fee" min="0" step="100" value="${t.fee||''}"></label>`:''}
    <label class="full">Not<input type="text" name="note" maxlength="140" value="${esc(t.note||'')}"></label>
    <div class="full row between"><span></span><button class="btn pri" type="submit">Kaydet</button></div></form>`;
}

/* ---------- davet bağlantıları, katılım akışı ve çok çocuklu veli (v28) ---------- */
const INV_ROLE={player:'Sporcu',veli:'Veli',coach:'Antrenör',admin:'Yönetici'};
const APP_URL='https://app.kulupgo.com/katil/';
const normName=s=>String(s||'').toLocaleLowerCase('tr').replace(/ı/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ç/g,'c').replace(/\s+/g,' ').trim();
const phoneKey=s=>String(s||'').replace(/\D/g,'').slice(-10);
function genCode(){const a='ABCDEFGHJKMNPQRSTUVWXYZ23456789',r=new Uint32Array(6);try{crypto.getRandomValues(r)}catch(e){for(let i=0;i<6;i++)r[i]=Math.floor(Math.random()*1e9)}
  let s='';for(let i=0;i<6;i++)s+=a[r[i]%a.length];return (S.invites||[]).some(x=>x.code===s)?genCode():s}
const findInv=c=>(S.invites||[]).find(x=>x.code===String(c||'').toUpperCase());
const invValid=i=>!!i&&i.active&&(!i.expires||i.expires>=TODAY);
const veliRefs=u=>u?(u.refs||(u.ref?[u.ref]:[])):[];
const canInvite=role=>role==='admin'?isOwner():UI.role==='admin';
const canApprove=u=>u.role==='admin'?isOwner():UI.role==='admin';
function invMsg(i){return `${clubName()} · KulüpGo\n${INV_ROLE[i.role]} kaydı için bu bağlantıya tıkla:\n${APP_URL}${i.code}${i.expires?`\nSon geçerlilik: ${fmtD(i.expires)}`:''}`}

/* kulüp sayfasındaki kartlar */
function pendingCard(){
  const pend=(S.users||[]).filter(u=>u.pending&&canApprove(u));
  if(!pend.length)return '';
  return `<div class="card focus"><h3>Onay bekleyen başvurular · ${pend.length}</h3>
    <div class="muted" style="font-size:13px">Bu kişiler davet bağlantısıyla kaydoldu. Onaylamadıkça uygulamaya giremezler; sporcular onaylanınca oyuncu listesine eklenir.</div>
    <div class="list" style="margin-top:6px">${pend.map(u=>`<div class="li"><i class="av" style="width:36px;height:36px;background:var(--navy);font-size:13px;font-style:normal">${esc(initials(u.name))}</i>
      <span class="grow"><b>${esc(u.name)}</b> <span class="pill neu">${ROLE_L[u.role]}</span><div class="muted" style="font-size:12.5px">${esc(u.email)}${u.phone?' · '+esc(u.phone):''}${u.team&&TEAM[u.team]?' · '+esc(TEAM[u.team].name):''} · ${fmtD(u.created)}</div>${u.role==='player'&&u.reg?regInfo(u):''}</span>
      <span class="row" style="gap:6px;flex-wrap:nowrap"><button class="btn sm pri" data-act="reqOk" data-id="${u.id}">Onayla</button><button class="btn sm" data-act="reqNo" data-id="${u.id}">${UI.pendDel==='rq'+u.id?'Reddi onayla':'Reddet'}</button></span></div>`).join('')}</div></div>`;
}
function invRow(i){
  const exp=i.expires?daysTo(i.expires):null,url=APP_URL+i.code;
  return `<div class="invcard"><div class="row between" style="gap:8px"><span class="pill ${i.role==='player'?'good':i.role==='veli'?'lock':'warn'}">${INV_ROLE[i.role]} bağlantısı</span><span class="muted num" style="font-size:12.5px">${i.uses||0} kişi katıldı</span></div>
    <div class="invcode">${i.code}</div>
    <div class="muted" style="font-size:12.5px;word-break:break-all">${esc(url)}</div>
    <div class="muted" style="font-size:12.5px">${i.team&&TEAM[i.team]?'Katılanlar <b>'+esc(TEAM[i.team].name)+'</b> takımına eklenir · ':''}${i.role!=='veli'?'Onayınla katılır · ':''}${exp===null?'Süresiz':exp<0?'<span style="color:var(--bad)">Süresi doldu</span>':'Son gün '+fmtD(i.expires)}</div>
    <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:4px">
      <a class="btn sm pri" href="https://wa.me/?text=${encodeURIComponent(invMsg(i))}" target="_blank" rel="noopener">WhatsApp'ta paylaş</a>
      <button class="btn sm" data-act="invCopy" data-t="${esc(invMsg(i))}">Kopyala</button>
      <button class="btn sm" data-act="invTry" data-c="${i.code}">Burada dene</button>
      <button class="btn sm danger" data-act="invOff" data-id="${i.id}">${UI.pendDel==='inv'+i.id?'Kapatmayı onayla':'Kapat'}</button></div></div>`;
}
function invitesCard(){
  const L=(S.invites||[]).filter(i=>i.active&&(i.role!=='admin'||isOwner())).sort((a,b)=>b.created.localeCompare(a.created));
  return `<div class="card"><div class="row between" style="flex-wrap:wrap;gap:8px"><h3 style="margin:0">Davet bağlantıları</h3><button class="btn sm pri" data-act="invNew">+ Bağlantı oluştur</button></div>
    <div class="muted" style="font-size:13px;margin-top:4px">Bağlantıyı WhatsApp grubuna at. Tıklayan kişi e-posta ve şifresiyle kaydolur, bilgilerini girer. Veliler hemen girer; sporcular, antrenörler ve yöneticiler senin onayından sonra girer.</div>
    ${L.length?`<div class="invgrid">${L.map(invRow).join('')}</div>`:'<div class="empty" style="padding:22px">Henüz davet bağlantısı yok. Sporcular, veliler, antrenörler ve yöneticiler için ayrı bağlantı oluşturabilirsin.</div>'}
    <div class="muted" style="font-size:12px;margin-top:10px">Test sürümünde hesaplar bu tarayıcıda tutulduğu için bağlantı başka telefonda çalışmaz; “Burada dene” ile kayıt ekranlarını görebilirsin. Sunucuya geçince bağlantı herkeste çalışacak.</div></div>`;
}
function invForm(){
  const own=isOwner();
  return `<form id="invform" class="form">
    <label>Kimler için<select name="role"><option value="player">Sporcular</option><option value="veli">Veliler</option><option value="coach">Antrenörler</option>${own?'<option value="admin">Yöneticiler</option>':''}</select></label>
    <label>Takım (isteğe bağlı)<select name="team"><option value="">Takım seçme</option>${TEAMS.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select></label>
    <label>Geçerlilik<select name="days"><option value="7">7 gün</option><option value="30" selected>30 gün</option><option value="90">90 gün</option><option value="0">Süresiz</option></select></label>
    <div class="full lockbox">Sporcu, antrenör ve yönetici kayıtları senin onayını bekler; takım seçersen onayladığın sporcular ve antrenörler o takıma eklenir. Veliler onay beklemeden girer; çocuklarını kendileri bulup doğum tarihiyle doğrular.</div>
    <div class="full row between"><span></span><button class="btn pri" type="submit">Bağlantıyı oluştur</button></div></form>`;
}

/* çocuk bulma: veli kayıtta ve uygulama içinde aynı bileşeni kullanır */
const KF={q:'',pick:null,err:'',tries:0};
function kfReset(){KF.q='';KF.pick=null;KF.err=''}
function kfHave(ctx){return ctx==='join'?AUTH.join.kids:veliRefs(curUser())}
function kidFinder(ctx){
  return `<div class="kf" data-ctx="${ctx}"><label class="kfl">Çocuğunun adı ve soyadı<input type="text" data-ch="kidq" placeholder="En az 3 harf yaz" autocomplete="off" value="${esc(KF.q)}"></label><div id="kidres">${kidResults(ctx)}</div></div>`;
}
function kidResults(ctx){
  const have=kfHave(ctx);
  if(KF.pick){const p=byId(KF.pick);if(!p){KF.pick=null;return ''}
    return `<div class="kfbox"><b>${esc(pName(p))}</b> <span class="muted">· ${esc(teamsLabel(p))}</span>
      <div class="muted" style="font-size:13px;margin:4px 0 8px">Çocuğunun bilgilerini görebilmen için doğum tarihini gir; kulüp kaydıyla karşılaştıracağız.</div>
      ${p.birth?`<div class="row" style="gap:8px;flex-wrap:wrap"><input type="date" id="kidBirth" aria-label="Doğum tarihi" style="flex:1;min-width:160px"><button type="button" class="btn sm pri" data-act="kidVerify" data-ctx="${ctx}">Doğrula ve ekle</button><button type="button" class="btn sm" data-act="kidCancel" data-ctx="${ctx}">Vazgeç</button></div>`
        :`<div class="autherr">Bu oyuncunun doğum tarihi kulüp kaydında yok. Kulübünden seni Kulüp sayfasından eklemesini iste.</div><button type="button" class="btn sm" style="margin-top:8px" data-act="kidCancel" data-ctx="${ctx}">Geri</button>`}
      ${KF.err?`<div class="autherr" style="margin-top:8px">${esc(KF.err)}</div>`:''}</div>`}
  const q=normName(KF.q);
  if(q.length<3)return '<div class="muted" style="font-size:13px">Adını yazmaya başla; kulüpteki eşleşen oyuncular burada çıkar.</div>';
  const res=S.players.filter(p=>!p.left&&!have.includes(p.id)&&normName(p.first+' '+p.last).includes(q)).slice(0,6);
  return res.length?`<div class="list">${res.map(p=>`<button type="button" class="li kfres" data-act="kidPick" data-id="${p.id}" data-ctx="${ctx}"><i class="av" style="width:34px;height:34px;background:var(--navy);font-size:12px;font-style:normal">${esc(initials(pName(p)))}</i><span class="grow"><b>${esc(pName(p))}</b><span class="muted" style="display:block;font-size:12.5px">${esc(teamsLabel(p))}</span></span><span class="chev">›</span></button>`).join('')}</div>`
    :'<div class="muted" style="font-size:13px">Bu isimde oyuncu bulunamadı. Adı kulüp kaydındaki gibi yaz veya kulübüne sor.</div>';
}
function kfRefresh(ctx){if(ctx==='join'&&!KF.pick&&!KF.q){renderJoin();return}const r=document.getElementById('kidres');if(r)r.innerHTML=kidResults(ctx)}
function kidAdd(ctx,id){
  if(ctx==='join'){if(!AUTH.join.kids.includes(id))AUTH.join.kids.push(id);kfReset();renderJoin();return}
  const u=curUser();if(!u)return;u.refs=[...new Set([...veliRefs(u),id])];delete u.ref;S.veliPid=id;kfReset();save();closeModal();render();toast(pName(byId(id))+' eklendi');
}

/* veli paneli: çocuk seçici */
function kidBar(){
  const ks=veliRefs(curUser()).map(byId).filter(Boolean);if(!ks.length)return '';
  return `<div class="kidbar" role="tablist" aria-label="Çocuklarım">${ks.map(p=>{const on=p.id===S.veliPid,pc=Math.round(attOf(p)*100);
    return `<button class="kidchip ${on?'on':''}" role="tab" aria-selected="${on}" data-act="kidSel" data-id="${p.id}">${av(p,34)}<span><b>${esc(p.first)}</b><small>${esc(teamsLabel(p))}${isNaN(pc)?'':' · Katılım %'+pc}</small></span></button>`}).join('')}
    <button class="kidchip add" data-act="kidNew"><span class="tplus" style="font-size:22px">+</span><span><b>Çocuk ekle</b><small>Doğum tarihiyle doğrula</small></span></button></div>`;
}
function vNoKid(){
  return `<div class="card" style="max-width:640px"><h3>Çocuğunu ekle</h3><div class="muted" style="font-size:14px;margin-bottom:12px">Hesabına henüz bir çocuk bağlı değil. Çocuğunu kulüp kaydında bul ve doğum tarihiyle doğrula; idman, maç ve gelişim bilgileri burada görünür. Birden fazla çocuğun varsa hepsini ekleyebilirsin.</div>${kidFinder('app')}</div>`;
}
function kidsCard(){
  const u=curUser(),ks=veliRefs(u).map(byId).filter(Boolean);
  return `<div class="card"><div class="row between" style="flex-wrap:wrap;gap:8px"><h3 style="margin:0">Çocuklarım</h3><button class="btn sm pri" data-act="kidNew">+ Çocuk ekle</button></div>
    <div class="list" style="margin-top:6px">${ks.map(p=>`<div class="li">${av(p,34)}<span class="grow"><b>${esc(pName(p))}</b><div class="muted" style="font-size:12.5px">${esc(teamsLabel(p))} · ID ${p.code}</div></span><button class="btn sm danger" data-act="kidRemove" data-id="${p.id}">${UI.pendDel==='kr'+p.id?'Onayla':'Kaldır'}</button></div>`).join('')||'<div class="muted" style="font-size:13.5px">Henüz çocuk eklenmedi.</div>'}</div></div>`;
}

/* katılım ekranları */
function checkJoinHash(){const m=(location.hash||'').match(/^#katil-([A-Za-z0-9]{4,12})$/);if(!m)return false;startJoin(m[1]);return true}
function startJoin(code){setSession(null);UI.uid=null;closeModal();kfReset();KF.tries=0;AUTH.err='';AUTH.join={code:String(code).toUpperCase(),step:1,kids:[],data:{}};AUTH.mode='join';document.body.classList.add('locked');renderJoin()}
function leaveJoin(){AUTH.join=null;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
function renderJoin(){
  const a=document.getElementById('auth');a.hidden=false;
  const head=`<div class="authlogo">${S.club&&S.club.name?logoHtml(52):KG_MARK}<div><b>${esc(clubName())}</b><span class="muted">KulüpGo ile kulüp takip</span></div></div>`;
  const err=AUTH.err?`<div class="autherr" role="alert">${esc(AUTH.err)}</div>`:'';
  let body;
  if(AUTH.mode==='pending'){const u=curUser();
    body=`<div class="authcard">${head}<h1>Başvurun alındı</h1><p>${esc(u?u.name.split(' ')[0]:'')}, ${esc(clubName())} ${u?ROLE_L[u.role].toLocaleLowerCase('tr'):''} başvurunu aldı. Başkan veya yönetici onayladığında bu e-posta ve şifreyle giriş yapabileceksin.</p>
      <div class="lockbox">Onay genellikle aynı gün içinde verilir. Acil durumda kulüp başkanına veya antrenörüne haber ver.</div>
      <div class="row" style="gap:8px;margin-top:16px;flex-wrap:wrap"><button class="btn pri" data-act="pendCheck">Durumu kontrol et</button><button class="btn" data-act="logout">Çıkış yap</button></div></div>`;
  }else{
    const J=AUTH.join,i=findInv(J&&J.code);
    if(!J||!invValid(i)){body=`<div class="authcard">${head}<h1>Bağlantı geçersiz</h1><p>Bu davet bağlantısı kapatılmış ya da süresi dolmuş. Kulübünden yeni bir bağlantı iste.</p><button class="btn pri" data-act="authMode" data-v="login" style="width:100%">Giriş ekranına git</button></div>`}
    else{
      const role=i.role,total=role==='veli'?3:2,tm=i.team&&TEAM[i.team]?' · '+esc(TEAM[i.team].name):'';
      const steps=`<div class="jsteps" aria-label="Adım ${J.step} / ${total}">${Array.from({length:total},(_,k)=>`<span class="${k<J.step?'on':''}"></span>`).join('')}<small>Adım ${J.step} / ${total}</small></div>`;
      const intro=`<span class="pill ${role==='player'?'good':role==='veli'?'lock':'warn'}">${INV_ROLE[role]} kaydı${tm}</span>`;
      const pw=(n,l)=>`<label>${l}<span class="pwrap"><input type="password" name="${n}" autocomplete="new-password" required minlength="8"><button type="button" class="pwshow" data-act="pwShow" aria-label="Şifreyi göster">Göster</button></span></label>`;
      const D=J.data;
      if(J.step===1)body=`<div class="authcard">${head}${steps}<h1>${esc(clubName())}'e katıl</h1>${intro}
        <form id="joinform1" novalidate>${err}
          <label>E-posta<input type="email" name="email" autocomplete="username" required value="${esc(D.email||'')}" placeholder="ornek@mail.com"></label>
          ${pw('p1','Şifre (en az 8 karakter)')}${pw('p2','Şifre (tekrar)')}
          <label class="chk" style="flex-direction:row;font-weight:500;font-size:13.5px;align-items:flex-start;gap:10px"><input type="checkbox" name="kvkk" ${D.kvkk?'checked':''} style="min-height:auto;width:auto;margin-top:3px"> <span>Kişisel verilerimin ve ${role==='veli'||role==='player'?'sporcunun':'görevimle ilgili'} bilgilerin kulüp takibi amacıyla işlenmesine ilişkin aydınlatma metnini okudum, kabul ediyorum.</span></label>
          <button class="btn pri" type="submit">Devam et</button>
          <button type="button" class="linkbtn" data-act="authMode" data-v="login">Zaten hesabım var · Giriş yap</button></form></div>`;
      else if(J.step===2){
        const common=`<label>Ad<input type="text" name="first" required maxlength="40" value="${esc(D.first||'')}"></label><label>Soyad<input type="text" name="last" required maxlength="40" value="${esc(D.last||'')}"></label>`;
        const tel=(n,l,req)=>`<label>${l}<input type="tel" name="${n}" ${req?'required':''} inputmode="tel" value="${esc(D[n]||'')}" placeholder="05xx xxx xx xx"></label>`;
        let f='';
        if(role==='player')f=`${common}<label>Doğum tarihi<input type="date" name="birth" required value="${esc(D.birth||'')}"></label>
          <label>Mevki<select name="pos">${POS.map(x=>`<option ${D.pos===x?'selected':''}>${x}</option>`).join('')}</select></label>
          <label>Güçlü ayak<select name="foot">${['Sağ','Sol','İki ayak'].map(x=>`<option ${D.foot===x?'selected':''}>${x}</option>`).join('')}</select></label>${tel('phone','Telefon',false)}
          <div class="jsub">Veli bilgileri <span class="muted">· 18 yaşından küçüksen zorunlu</span></div>
          <label>Velinin adı soyadı<input type="text" name="g_name" maxlength="60" value="${esc(D.g_name||'')}"></label>
          <label>Yakınlık<select name="g_rel">${['Anne','Baba','Diğer'].map(x=>`<option ${D.g_rel===x?'selected':''}>${x}</option>`).join('')}</select></label>${tel('g_phone','Velinin telefonu',false)}`;
        else if(role==='veli')f=`${common}${tel('phone','Telefon',true)}<label>Yakınlık<select name="rel">${['Anne','Baba','Diğer'].map(x=>`<option ${D.rel===x?'selected':''}>${x}</option>`).join('')}</select></label>`;
        else f=`${common}${tel('phone','Telefon',true)}`;
        body=`<div class="authcard">${head}${steps}<h1>Bilgilerin</h1>${intro}<form id="joinform2" novalidate>${err}<div class="jgrid">${f}</div>
          <button class="btn pri" type="submit">${role==='veli'?'Devam et':'Kaydı tamamla'}</button><button type="button" class="linkbtn" data-act="joinBack">Geri</button></form></div>`;
      }else{
        const ph=phoneKey(D.phone),byPhone=ph.length>=10?S.players.filter(p=>!p.left&&!J.kids.includes(p.id)&&p.guardian&&(phoneKey(p.guardian.phone)===ph||phoneKey(p.guardian.phone2)===ph)):[];
        body=`<div class="authcard">${head}${steps}<h1>Çocuklarını ekle</h1><div class="muted">Birden fazla çocuğun kulüpteyse hepsini ekle; panelinde aralarında geçiş yapabilirsin.</div>
          ${J.kids.length?`<div class="list" style="margin-top:14px">${J.kids.map(id=>{const p=byId(id);return p?`<div class="li"><i class="av" style="width:34px;height:34px;background:var(--good);font-size:12px;font-style:normal">${esc(initials(pName(p)))}</i><span class="grow"><b>${esc(pName(p))}</b><span class="muted" style="display:block;font-size:12.5px">${esc(teamsLabel(p))} · eklendi</span></span><button type="button" class="x" data-act="kidUnpick" data-id="${p.id}" aria-label="Çıkar">×</button></div>`:''}).join('')}</div>`:''}
          ${byPhone.length?`<div class="kfbox" style="margin-top:14px"><b>Telefon numaranla eşleşen kayıtlar</b><div class="muted" style="font-size:13px;margin-bottom:6px">Bu çocukların kulüp kaydında veli telefonu olarak senin numaran var.</div>
            <div class="list">${byPhone.map(p=>`<div class="li"><span class="grow"><b>${esc(pName(p))}</b><span class="muted" style="display:block;font-size:12.5px">${esc(teamsLabel(p))}</span></span><button type="button" class="btn sm pri" data-act="kidPhone" data-id="${p.id}">Ekle</button></div>`).join('')}</div></div>`:''}
          <div style="margin-top:16px">${kidFinder('join')}</div>${err}
          <div class="row" style="gap:8px;margin-top:18px;flex-wrap:wrap"><button class="btn pri" data-act="joinFinish" style="flex:1;min-height:50px;justify-content:center">${J.kids.length?'Kaydı tamamla':'Şimdilik çocuk eklemeden tamamla'}</button><button class="btn" data-act="joinBack">Geri</button></div></div>`;
      }
    }
  }
  a.innerHTML=`<div class="authbox">${body}<div class="authfoot muted">KulüpGo · app.kulupgo.com</div></div>`;
}
const JOIN_FORMS={
  joinform1:d=>{const J=AUTH.join;J.data.email=d.email;J.data.kvkk=!!d.kvkk;const bad=m=>{AUTH.err=m;renderJoin()};
    if(!emailOk(d.email))return bad('Geçerli bir e-posta adresi yaz.');
    if(userByEmail(d.email))return bad('Bu e-postayla zaten bir hesap var. Giriş yap veya başka bir e-posta kullan.');
    if((d.p1||'').length<8)return bad('Şifre en az 8 karakter olmalı.');
    if(d.p1!==d.p2)return bad('İki şifre aynı değil.');
    if(!d.kvkk)return bad('Devam etmek için aydınlatma metnini onaylaman gerekiyor.');
    J.data.hash=pwHash(d.email,d.p1);J.step=2;AUTH.err='';renderJoin()},
  joinform2:d=>{const J=AUTH.join,i=findInv(J.code);Object.assign(J.data,d);const bad=m=>{AUTH.err=m;renderJoin()};
    if(!(d.first||'').trim()||!(d.last||'').trim())return bad('Adını ve soyadını yaz.');
    if(i.role==='player'){if(!d.birth)return bad('Doğum tarihini gir.');if(d.birth>TODAY)return bad('Doğum tarihi ileri bir tarih olamaz.');
      const age=(ymd(TODAY)-ymd(d.birth))/(365.25*864e5);if(age<18&&(!(d.g_name||'').trim()||phoneKey(d.g_phone).length<10))return bad('18 yaşından küçük sporcular için velinin adını ve telefonunu yaz.')}
    else if(phoneKey(d.phone).length<10)return bad('Telefon numaranı 10 haneli olarak yaz.');
    AUTH.err='';if(i.role==='veli'){J.step=3;renderJoin()}else joinFinish()}
};
function joinFinish(){
  const J=AUTH.join,i=findInv(J&&J.code);if(!J||!invValid(i)){renderJoin();return}
  const D=J.data,first=D.first.trim(),last=D.last.trim(),name=first+' '+last,role=i.role;
  const u={id:uid('u'),email:normEmail(D.email),name,phone:(role==='player'?D.phone:D.phone)||'',role,ref:null,active:true,mustChange:false,created:TODAY,hash:D.hash,via:i.code};
  let msg='';
  if(role==='player'){
    u.pending=true;u.team=i.team||'';u.reg={first,last,birth:D.birth,pos:D.pos,foot:D.foot||'Sağ',phone:D.phone||'',g_name:(D.g_name||'').trim(),g_rel:D.g_rel||'Anne',g_phone:D.g_phone||''};
    pushNotif({aud:'admin',kind:'team',title:'Onay bekleyen sporcu kaydı',text:`${name} sporcu olarak kaydoldu${i.team&&TEAM[i.team]?' · '+TEAM[i.team].name:''} · Kulüp sayfasından onayla`,by:'KulüpGo'});
  }else if(role==='veli'){
    u.refs=[...J.kids];u.rel=D.rel;
    pushNotif({aud:'admin',kind:'team',title:'Yeni veli kaydı',text:`${name} veli olarak kaydoldu${J.kids.length?' · '+J.kids.map(id=>pName(byId(id))).join(', '):''}`,by:'KulüpGo'});
  }else{
    u.pending=true;u.team=i.team||'';
    pushNotif({aud:'admin',kind:'team',title:'Onay bekleyen başvuru',text:`${name} ${ROLE_L[role].toLocaleLowerCase('tr')} olarak katılmak istiyor · Kulüp sayfasından onayla`,by:'KulüpGo'});
  }
  S.users.push(u);i.uses=(i.uses||0)+1;save();leaveJoin();kfReset();
  if(u.pending){UI.uid=u.id;setSession(u.id);showAuth('pending');return}
  applyUser(u);setSession(u.id);UI.view='home';enterApp();toast(msg||`Hoş geldin, ${first}`);
}

function regMatch(R){return S.players.find(x=>!x.left&&normName(x.first)===normName(R.first)&&normName(x.last)===normName(R.last)&&x.birth===R.birth&&!(S.users||[]).some(y=>y.role==='player'&&!y.pending&&y.ref===x.id))}
function approvePlayer(u){
  const R=u.reg||{},name=R.first+' '+R.last;let p=regMatch(R),how;
  if(p){if(R.phone)p.phone=R.phone;how='kulüp kaydındaki kartına bağlandı'}
  else{p=newPlayerRec({first:R.first,last:R.last,pos:R.pos,birth:R.birth,joined:TODAY,team:u.team,notes:'Davet bağlantısıyla kaydoldu'});p.foot=R.foot||'Sağ';p.phone=R.phone||'';
    if(R.g_name)p.guardian={name:R.g_name,rel:R.g_rel||'Anne',phone:R.g_phone||'',phone2:''};p.selfReg=TODAY;
    if(u.team&&TEAM[u.team]){notifyCoaches(u.team,'team','Kadrona yeni sporcu katıldı',`${name} davet bağlantısıyla kaydoldu ve ${TEAM[u.team].name} kadrosuna eklendi`);how=TEAM[u.team].name+' kadrosuna eklendi'}
    else how='takım ataması bekliyor'}
  u.ref=p.id;delete u.reg;return how;
}
function regInfo(u){const R=u.reg,m=regMatch(R),age=R.birth?Math.floor((ymd(TODAY)-ymd(R.birth))/(365.25*864e5)):null;
  return `<div class="muted" style="font-size:12.5px">${R.birth?fmtD(R.birth)+' · '+age+' yaş':''}${R.pos?' · '+esc(R.pos):''}${R.g_name?' · Veli: '+esc(R.g_name)+(R.g_phone?' ('+esc(R.g_phone)+')':''):''}</div>
    ${m?`<div style="margin-top:4px"><span class="pill lock">Kulüp kaydında var: ${esc(pName(m))} · ID ${m.code}</span> <span class="muted" style="font-size:12px">Onaylarsan hesabı bu karta bağlanır.</span></div>`:'<div style="margin-top:4px"><span class="pill neu">Yeni oyuncu</span> <span class="muted" style="font-size:12px">Onaylarsan oyuncu kaydı açılır.</span></div>'}`}

/* gelir-gider kategorileri: hazırları çıkar/geri ekle, kendi kategorilerini ekle (v30) */
const CAT_SYS={Aidat:'Aidat tahsilatı','Oyuncu maaşı':'Maaş ödemeleri','Teknik ekip maaşı':'Maaş ödemeleri','Transfer geliri':'Transferler','Transfer & kiralama':'Transferler'};
const catHidden=k=>(((S.catsHidden||{})[k])||[]);
const catList=k=>[...CATS[k].filter(c=>!catHidden(k).includes(c)),...(((S.catsCustom||{})[k])||[])];
function catManager(){
  const cc=S.catsCustom||{gelir:[],gider:[]},used=(k,c)=>S.tx.filter(t=>t.kind===k&&t.cat===c).length;
  const col=k=>{const on=CATS[k].filter(c=>!catHidden(k).includes(c)),off=CATS[k].filter(c=>catHidden(k).includes(c));
    return `<div><h3 style="margin:0 0 6px">${k==='gelir'?'Gelir':'Gider'} kategorileri</h3><div class="list">
    ${on.map(c=>`<div class="li"><span class="grow">${c}${CAT_SYS[c]?`<span class="muted" style="display:block;font-size:12px">${CAT_SYS[c]} bunu kullanır</span>`:''}</span><span class="pill neu">Hazır</span><button type="button" class="btn sm" data-act="catHide" data-k="${k}" data-c="${esc(c)}">Çıkar</button></div>`).join('')}
    ${(cc[k]||[]).map(c=>{const n=used(k,c),key='cat'+k+'|'+c;return `<div class="li"><span class="grow"><b>${esc(c)}</b>${n?`<span class="muted" style="display:block;font-size:12px">${n} harekette kullanılıyor</span>`:''}</span><span class="pill good">Senin</span><button type="button" class="btn sm danger" data-act="catDel" data-k="${k}" data-c="${esc(c)}">${UI.pendDel===key?'Onayla':'Sil'}</button></div>`}).join('')}</div>
    ${off.length?`<div class="muted" style="font-size:12.5px;font-weight:700;margin:12px 0 4px">Çıkarılan hazır kategoriler</div><div class="list">${off.map(c=>`<div class="li" style="opacity:.75"><span class="grow">${c}</span><button type="button" class="btn sm" data-act="catShow" data-k="${k}" data-c="${esc(c)}">Geri ekle</button></div>`).join('')}</div>`:''}</div>`};
  return `<form id="catform" class="form" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:end">
      <label>Tür<select name="kind"><option value="gider">Gider</option><option value="gelir">Gelir</option></select></label>
      <label>Yeni kategori adı<input type="text" name="name" maxlength="30" required placeholder="Örn. Turnuva katılım ücreti"></label>
      <button class="btn pri" type="submit">Ekle</button></form>
    <div class="grid g2e" style="margin-top:16px;align-items:start">${col('gelir')}${col('gider')}</div>
    <div class="muted" style="font-size:12.5px">İşine yaramayan hazır kategorileri <b>Çıkar</b> ile listeden kaldırabilir, sonra <b>Geri ekle</b> ile geri getirebilirsin. Çıkardığın veya sildiğin bir kategoriyle girilmiş eski hareketler o adla kalır ve raporlarda görünmeye devam eder. Aidat, maaş ve transfer ekranları kendi kategorilerini çıkarsan da kullanmaya devam eder.</div>
    <div class="row" style="margin-top:10px"><button type="button" class="btn" data-act="newTx">Gelir / gider eklemeye geç</button></div>`;
}
function catAdd(d){
  const k=d.kind==='gelir'?'gelir':'gider',n=String(d.name||'').trim().replace(/\s+/g,' ');
  if(!n){toast('Kategori adını yaz');return}
  if(/[<>"'`&]/.test(n)){toast('Kategori adında < > " \' ` & işaretleri kullanılamaz');return}
  const hid=CATS[k].find(c=>c.toLocaleLowerCase('tr')===n.toLocaleLowerCase('tr')&&catHidden(k).includes(c));
  if(hid){S.catsHidden[k]=catHidden(k).filter(x=>x!==hid);save();document.getElementById('modalBody').innerHTML=catManager();toast(`"${hid}" hazır kategorisi geri eklendi`);return}
  if(catList(k).some(c=>c.toLocaleLowerCase('tr')===n.toLocaleLowerCase('tr'))){toast('Bu kategori zaten var');return}
  S.catsCustom=S.catsCustom||{gelir:[],gider:[]};(S.catsCustom[k]=S.catsCustom[k]||[]).push(n);save();
  document.getElementById('modalBody').innerHTML=catManager();toast(`"${n}" ${k} kategorisi eklendi`);
}
function catToggle(k,c,hide){
  if(!CATS[k]||!CATS[k].includes(c))return;
  S.catsHidden=S.catsHidden||{gelir:[],gider:[]};const h=catHidden(k).filter(x=>x!==c);
  if(hide){if(catList(k).length<=1){toast('En az bir kategori kalmalı');return}h.push(c)}
  S.catsHidden[k]=h;save();document.getElementById('modalBody').innerHTML=catManager();render();toast(hide?`"${c}" listeden çıkarıldı`:`"${c}" geri eklendi`);
}

/* ---------- raporlar: kulüp, takım ve oyuncu raporları, PDF çıktısı (v29) ---------- */
const RP_SEC={
  club:[['ozet','Genel özet'],['kadro','Kadro ve oyuncu sayıları'],['mac','Maçlar ve sonuçlar'],['oyuncu','Oyuncu istatistikleri'],['idman','İdman ve katılım'],
        ['saglik','Sakatlıklar'],['gelisim','Gelişim testleri ve karneler'],['transfer','Transferler'],['mali','Gelir-gider',1],['aidat','Aidat tahsilatı',1],['malzeme','Malzeme ve stok']],
  player:[['p_bilgi','Oyuncu bilgileri'],['p_mac','Maç performansı'],['p_idman','İdman katılımı ve puanları'],['p_gelisim','Testler ve karneler'],['p_saglik','Sakatlık geçmişi'],['p_transfer','Transfer geçmişi'],['p_aidat','Aidat ödemeleri',1]]
};
const RP_NOT_TEAM=['mali','malzeme'];
const PDFMAKE_SRC='https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.11/pdfmake.min.js',PDFVFS_SRC='https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.11/vfs_fonts.min.js';
const p2=n=>String(n).padStart(2,'0');
const nf=n=>Number(n||0).toLocaleString('tr-TR');
const pctS=(a,b)=>b?'%'+Math.round(a/b*100):'—';
const pctN=(a,b)=>b?Math.round(a/b*100):0;
const avgS=(arr,d=1)=>arr.length?(arr.reduce((x,y)=>x+y,0)/arr.length).toFixed(d).replace('.',','):'—';
const signS=n=>n>0?'+'+n:String(n);
const ascii=s=>String(s||'').replace(/[çÇ]/g,'c').replace(/[ğĞ]/g,'g').replace(/[ıİ]/g,'i').replace(/[öÖ]/g,'o').replace(/[şŞ]/g,'s').replace(/[üÜ]/g,'u').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'');

function rpState(){
  const R=UI.rp=UI.rp||{};
  const coach=UI.role==='coach',mt=coach?myTeams():TEAMS.map(t=>t.id);
  if(!R.scope||(coach&&R.scope==='club'))R.scope=coach?'team':'club';
  R.teams=(R.teams||[]).filter(t=>mt.includes(t));if(!R.teams.length&&mt.length)R.teams=coach?[...mt]:[mt[0]];
  const pl=rpPlayersPool();if(!pl.some(p=>p.id===R.pid))R.pid=(pl[0]||{}).id||null;
  R.mode=R.mode||'season';R.season=R.season||SEASON_CUR;R.year=R.year||TODAY.slice(0,4);R.ym=R.ym||CUR_YM;R.from=R.from||CUR_YM+'-01';R.to=R.to||TODAY;
  if(!R.sec){R.sec={};[...RP_SEC.club,...RP_SEC.player].forEach(([k])=>R.sec[k]=true)}
  return R;
}
const tOrd=p=>{const i=TEAMS.findIndex(t=>t.id===pTeams(p)[0]);return i<0?99+(p.left?1:0):i};
function rpPlayersPool(){const mt=UI.role==='coach'?myTeams():null;return S.players.filter(p=>!mt||pTeams(p).some(t=>mt.includes(t))).sort((a,b)=>tOrd(a)-tOrd(b)||byName(a,b))}
function rpPeriod(R){
  if(R.mode==='year')return {from:R.year+'-01-01',to:R.year+'-12-31',label:R.year+' yılı'};
  if(R.mode==='month'){const [y,m]=R.ym.split('-').map(Number),last=new Date(Date.UTC(y,m,0)).getUTCDate();return {from:R.ym+'-01',to:R.ym+'-'+p2(last),label:ymLabel(R.ym)}}
  if(R.mode==='custom'){let f=R.from||TODAY,t=R.to||TODAY;if(f>t)[f,t]=[t,f];return {from:f,to:t,label:fmtD(f)+' – '+fmtD(t)}}
  const y=+R.season.slice(0,4);return {from:y+'-07-01',to:(y+1)+'-06-30',label:R.season+' sezonu'};
}
function rpSections(R){
  const fin=can.fin(),list=R.scope==='player'?RP_SEC.player:RP_SEC.club.filter(([k])=>R.scope==='club'||!RP_NOT_TEAM.includes(k));
  return list.filter(x=>!x[2]||fin);
}
function rpYears(){const ys=new Set([TODAY.slice(0,4)]);[...S.matches,...(S.archive||[]),...S.trainings,...S.tx,...(S.transfers||[])].forEach(x=>x.date&&ys.add(x.date.slice(0,4)));return [...ys].sort().reverse()}
function rpMonths(){const out=[];let [y,m]=CUR_YM.split('-').map(Number);for(let i=0;i<24;i++){out.push(y+'-'+p2(m));m--;if(!m){m=12;y--}}return out}

/* ---- veri toplama ---- */
function rpData(R){
  const P=rpPeriod(R),inR=d=>!!d&&d>=P.from&&d<=P.to,upto=P.to<TODAY?P.to:TODAY;
  const teams=R.scope==='club'?TEAMS.map(t=>t.id):R.scope==='team'?R.teams.filter(t=>TEAM[t]):[];
  const pl=R.scope==='player'?byId(R.pid):null;
  const tset=pl?pTeams(pl):teams;
  const inScopeP=p=>R.scope==='club'||pTeams(p).some(t=>teams.includes(t))||(p.left&&teams.includes(p.left.prevTeam))||(p.loan&&(p.loan.prevTeams||[]).some(t=>teams.includes(t)));
  const players=pl?[pl]:S.players.filter(inScopeP);
  const MS=[...S.matches.filter(m=>m.status==='played'),...(S.archive||[])].filter(m=>inR(m.date)&&TEAM[m.team]&&(pl?m.apps&&m.apps[pl.id]:teams.includes(m.team))).sort((a,b)=>a.date.localeCompare(b.date));
  const TR=S.trainings.filter(t=>inR(t.date)&&t.date<=TODAY&&TEAM[t.team]&&(pl?t.rec&&t.rec[pl.id]:teams.includes(t.team))).sort((a,b)=>a.date.localeCompare(b.date));
  const ATR=pl?[]:(S.archTeamTr||[]).filter(t=>inR(t.date)&&teams.includes(t.team));
  return {R,P,inR,upto,teams,tset,pl,players,MS,TR,ATR};
}
const resOf=m=>m.us>m.them?'G':m.us===m.them?'B':'M';
function wdl(ms){const o={n:ms.length,G:0,B:0,M:0,AG:0,YG:0};ms.forEach(m=>{o[resOf(m)]++;o.AG+=m.us||0;o.YG+=m.them||0});o.P=o.G*3+o.B;return o}
function pAgg(D){const A={};D.MS.forEach(m=>Object.entries(m.apps||{}).forEach(([pid,a])=>{if(!a||!a.min&&!a.goal)return;const s=A[pid]=A[pid]||{apps:0,min:0,goal:0,ast:0,y:0,r:0};s.apps++;s.min+=a.min||0;s.goal+=a.goal||0;s.ast+=a.ast||0;s.y+=a.y||0;s.r+=a.r||0}));return A}
function trAgg(D){const A={};D.TR.forEach(t=>Object.entries(t.rec||{}).forEach(([pid,r])=>{const s=A[pid]=A[pid]||{n:0,g:0,i:0,p:[]};s.n++;if(r.s==='geldi'){s.g++;if(r.p)s.p.push(r.p)}else if(r.s==='izinli')s.i++}));return A}
const monthsIn=D=>{const out=[];let [y,m]=D.P.from.slice(0,7).split('-').map(Number);const end=(D.upto<D.P.from?D.P.from:D.upto).slice(0,7);while((y+'-'+p2(m))<=end&&out.length<36){out.push(y+'-'+p2(m));m++;if(m>12){m=1;y++}}return out};
const tName=id=>TEAM[id]?TEAM[id].name:'—';
const activeAt=(p,d)=>(p.joined||'0000')<=d&&!(p.left&&p.left.date<=d);

/* ---- rapor modeli ---- */
function rpBuild(R){
  const D=rpData(R),secs=rpSections(R).filter(([k])=>R.sec[k]);
  const scopeL=R.scope==='club'?'Kulüp geneli':R.scope==='team'?(D.teams.map(tName).join(', ')||'Takım seçilmedi'):(D.pl?pName(D.pl)+' · '+teamsLabel(D.pl):'Oyuncu seçilmedi');
  const title=R.scope==='player'?'Oyuncu raporu':R.scope==='team'?(D.teams.length===1?tName(D.teams[0])+' takım raporu':'Takım raporu'):'Kulüp raporu';
  const M={title,scope:scopeL,period:D.P.label,from:D.P.from,to:D.P.to,partial:D.P.to>TODAY,sections:[]};
  if(R.scope==='player'&&!D.pl)return M;
  if(R.scope==='team'&&!D.teams.length)return M;
  secs.forEach(([k,l])=>{const f=RPB[k];if(f){const s=f(D);if(s){s.key=k;s.title=s.title||l;M.sections.push(s)}}});
  return M;
}
const RPB={
  ozet(D){
    const w=wdl(D.MS),act=D.players.filter(p=>activeAt(p,D.upto)),nw=D.players.filter(p=>D.inR(p.joined)),lf=D.players.filter(p=>p.left&&D.inR(p.left.date));
    const ta=trAgg(D);let tn=0,tg=0;Object.values(ta).forEach(s=>{tn+=s.n;tg+=s.g});D.ATR.forEach(t=>{tn+=t.n;tg+=t.a});
    const inj=injList(D),tf=(S.transfers||[]).filter(t=>D.inR(t.date)&&(D.R.scope==='club'||D.teams.includes(t.team)));
    const coaches=S.coaches.filter(c=>c.teams.some(t=>D.teams.includes(t)));
    const K=[{l:'Aktif oyuncu',v:nf(act.length),s:`${nw.length} yeni · ${lf.length} ayrılan`},{l:D.R.scope==='club'?'Takım':'Seçili takım',v:nf(D.teams.length),s:`${coaches.length} antrenör`},
      {l:'Oynanan maç',v:nf(w.n),s:`${w.G} G · ${w.B} B · ${w.M} M`},{l:'Atılan / yenilen gol',v:`${w.AG} / ${w.YG}`,s:'Averaj '+signS(w.AG-w.YG)},
      {l:'İdman',v:nf(D.TR.length+D.ATR.length),s:'Katılım '+pctS(tg,tn)},{l:'Sakatlık',v:nf(inj.length),s:inj.filter(x=>!x.i.to).length+' hâlâ sakat'},
      {l:'Transfer',v:nf(tf.length),s:`${tf.filter(t=>t.dir==='in').length} gelen · ${tf.filter(t=>t.dir==='out').length} giden`}];
    if(D.R.scope==='club'&&can.fin()){const tx=S.tx.filter(t=>D.inR(t.date)),g=tx.filter(t=>t.kind==='gelir').reduce((a,t)=>a+t.amount,0),c=tx.filter(t=>t.kind==='gider').reduce((a,t)=>a+t.amount,0);K.push({l:'Gelir − gider',v:tl(g-c),s:`${tl(g)} gelir · ${tl(c)} gider`})}
    const hl=[];
    const A=pAgg(D),sc=Object.entries(A).sort((a,b)=>b[1].goal-a[1].goal)[0];if(sc&&sc[1].goal)hl.push(`En golcü oyuncu: ${pName(byId(sc[0])||{first:'?',last:''})} (${sc[1].goal} gol)`);
    const as=Object.entries(A).sort((a,b)=>b[1].ast-a[1].ast)[0];if(as&&as[1].ast)hl.push(`En çok asist: ${pName(byId(as[0])||{first:'?',last:''})} (${as[1].ast} asist)`);
    if(D.teams.length>1){const tw=D.teams.map(t=>[t,wdl(D.MS.filter(m=>m.team===t))]).filter(x=>x[1].n).sort((a,b)=>b[1].P/b[1].n-a[1].P/a[1].n)[0];if(tw)hl.push(`Maç başına en çok puan alan takım: ${tName(tw[0])} (${tw[1].G} galibiyet, ${tw[1].n} maç)`);
      const at=D.teams.map(t=>{let n=0,g=0;D.TR.filter(x=>x.team===t).forEach(x=>Object.values(x.rec).forEach(r=>{n++;if(r.s==='geldi')g++}));D.ATR.filter(x=>x.team===t).forEach(x=>{n+=x.n;g+=x.a});return [t,n?g/n:0,n]}).filter(x=>x[2]).sort((a,b)=>b[1]-a[1])[0];
      if(at)hl.push(`İdmana en düzenli katılan takım: ${tName(at[0])} (%${Math.round(at[1]*100)})`)}
    const big=[...D.MS].sort((a,b)=>(b.us-b.them)-(a.us-a.them))[0];if(big&&big.us>big.them)hl.push(`En farklı galibiyet: ${tName(big.team)} ${big.us}-${big.them} ${big.opp} (${fmtD(big.date)})`);
    return {lead:`${D.P.label} için ${D.R.scope==='club'?'kulübün':'seçili takımların'} genel tablosu.`,blocks:[{t:'kpi',items:K},hl.length?{t:'list',title:'Öne çıkanlar',items:hl}:null].filter(Boolean)};
  },
  kadro(D){
    const end=D.upto,rows=D.teams.map(t=>{const ps=S.players.filter(p=>inTeam(p,t)&&activeAt(p,end)),pc=k=>ps.filter(p=>p.pos===k).length,ages=ps.filter(p=>p.birth).map(p=>age(p.birth));
      return [tName(t),ps.length,pc('Kaleci'),pc('Defans'),pc('Orta Saha'),pc('Forvet'),avgS(ages),ps.filter(p=>activeInj(p)).length,ps.filter(p=>{const d=licDays(p);return d==null||d<30}).length]});
    const tot=['Toplam',...[1,2,3,4,5].map(i=>rows.reduce((a,r)=>a+r[i],0)),'',rows.reduce((a,r)=>a+r[7],0),rows.reduce((a,r)=>a+r[8],0)];
    const act=D.players.filter(p=>activeAt(p,end)),by={};act.forEach(p=>{if(p.birth){const y=p.birth.slice(0,4);by[y]=(by[y]||0)+1}});
    const nw=D.players.filter(p=>D.inR(p.joined)).sort((a,b)=>a.joined.localeCompare(b.joined)),lf=D.players.filter(p=>p.left&&D.inR(p.left.date));
    const coaches=S.coaches.filter(c=>c.teams.some(t=>D.teams.includes(t)));
    return {lead:'Oyuncu sayıları dönem sonundaki (veya bugünkü) kadroya göredir. Bir oyuncu birden fazla takımda oynuyorsa her takımda sayılır.',blocks:[
      {t:'table',title:'Takımlara göre kadro',head:['Takım','Oyuncu','Kaleci','Defans','Orta saha','Forvet','Ort. yaş','Sakat','Lisans sorunu'],al:'lrrrrrrrr',rows,foot:D.teams.length>1?tot:null,note:'Lisans sorunu: lisansı olmayan, bitmiş veya 30 gün içinde bitecek oyuncular.'},
      Object.keys(by).length?{t:'bars',title:'Doğum yılına göre oyuncu sayısı',items:Object.keys(by).sort().map(y=>({l:y+' doğumlular',v:by[y],d:by[y]+' oyuncu'}))}:null,
      {t:'table',title:`Dönemde kulübe katılanlar · ${nw.length}`,head:['Oyuncu','Takım','Mevki','Kayıt tarihi'],al:'llll',rows:nw.map(p=>[pName(p),teamsLabel(p),p.pos||'',fmtD(p.joined)]),empty:'Bu dönemde yeni oyuncu kaydı yok.'},
      {t:'table',title:`Dönemde ayrılanlar · ${lf.length}`,head:['Oyuncu','Son takımı','Ayrılış','Nereye'],al:'llll',rows:lf.map(p=>[pName(p),tName(p.left.prevTeam),fmtD(p.left.date),p.left.type==='birakti'?'Futbolu bıraktı':p.left.club||'']),empty:'Bu dönemde ayrılan oyuncu yok.'},
      {t:'table',title:'Antrenörler',head:['Antrenör','Takımları','Telefon'],al:'lll',rows:coaches.map(c=>[c.name,c.teams.filter(t=>TEAM[t]).map(tName).join(', '),c.phone||'']),empty:'Antrenör atanmamış.'}
    ].filter(Boolean)};
  },
  mac(D){
    const ms=D.MS;if(!ms.length)return {lead:'Bu dönemde oynanmış maç yok.',blocks:[]};
    const row=(l,arr)=>{const w=wdl(arr);return [l,w.n,w.G,w.B,w.M,w.AG,w.YG,signS(w.AG-w.YG),w.P,pctS(w.G,w.n)]};
    const H=['Takım','O','G','B','M','AG','YG','Av','Puan','Galibiyet'],al='lrrrrrrrrr';
    const trows=D.teams.filter(t=>ms.some(m=>m.team===t)).map(t=>row(tName(t),ms.filter(m=>m.team===t)));
    const hv=D.teams.filter(t=>ms.some(m=>m.team===t)).flatMap(t=>[row(tName(t)+' · iç saha',ms.filter(m=>m.team===t&&m.venue==='İç saha')),row(tName(t)+' · deplasman',ms.filter(m=>m.team===t&&m.venue!=='İç saha'))]);
    const mrows=monthsIn(D).map(ym=>row(ymLabel(ym),ms.filter(m=>m.date.startsWith(ym)))).filter(r=>r[1]);
    const best=[...ms].sort((a,b)=>(b.us-b.them)-(a.us-a.them)||b.us-a.us)[0],worst=[...ms].sort((a,b)=>(a.us-a.them)-(b.us-b.them))[0],w=wdl(ms);
    const cs=ms.filter(m=>!m.them).length,fts=ms.filter(m=>!m.us).length;
    return {lead:`Dönemde ${w.n} maç oynandı: ${w.G} galibiyet, ${w.B} beraberlik, ${w.M} mağlubiyet. Hazırlık maçları dahildir.`,blocks:[
      {t:'kpi',items:[{l:'Maç',v:w.n,s:`${w.G} G · ${w.B} B · ${w.M} M`},{l:'Galibiyet oranı',v:pctS(w.G,w.n),s:`${w.P} puan`},{l:'Maç başına gol',v:avgS(ms.map(m=>m.us),2),s:`Yenilen ${avgS(ms.map(m=>m.them),2)}`},{l:'Gol yenmeyen maç',v:cs,s:`${fts} maçta gol atılamadı`}]},
      {t:'table',title:'Takımlara göre sonuçlar',head:H,al,rows:trows,foot:trows.length>1?row('Toplam',ms):null},
      {t:'bars',title:'Sonuç dağılımı',items:[{l:'Galibiyet',v:w.G,d:`${w.G} maç · ${pctS(w.G,w.n)}`,c:'good'},{l:'Beraberlik',v:w.B,d:`${w.B} maç · ${pctS(w.B,w.n)}`,c:'neu'},{l:'Mağlubiyet',v:w.M,d:`${w.M} maç · ${pctS(w.M,w.n)}`,c:'bad'}]},
      {t:'table',title:'İç saha ve deplasman',head:H,al,rows:hv.filter(r=>r[1])},
      mrows.length>1?{t:'table',title:'Aylara göre',head:['Ay',...H.slice(1)],al,rows:mrows}:null,
      {t:'list',title:'Dikkat çeken maçlar',items:[best&&best.us>best.them?`En farklı galibiyet: ${tName(best.team)} ${best.us}-${best.them} ${best.opp} · ${fmtD(best.date)}`:null,worst&&worst.us<worst.them?`En farklı mağlubiyet: ${tName(worst.team)} ${worst.us}-${worst.them} ${worst.opp} · ${fmtD(worst.date)}`:null].filter(Boolean)},
      {t:'table',title:`Maç listesi · ${ms.length}`,head:['Tarih','Takım','Rakip','Saha','Skor','Sonuç'],al:'lllccc',w:['auto','auto','*','auto','auto','auto'],rows:ms.map(m=>[fmtD(m.date),tName(m.team),m.opp+(m.friendly?' (hazırlık)':''),m.venue==='İç saha'?'İç saha':'Deplasman',`${m.us}-${m.them}`,{G:'Galibiyet',B:'Beraberlik',M:'Mağlubiyet'}[resOf(m)]])}
    ].filter(Boolean)};
  },
  oyuncu(D){
    const A=pAgg(D),T=trAgg(D),E=Object.entries(A).map(([pid,s])=>({p:byId(pid),s})).filter(x=>x.p&&D.players.includes(x.p));
    if(!E.length&&!Object.keys(T).length)return {lead:'Bu dönemde oyuncu istatistiği yok.',blocks:[]};
    const top=(k,n,lab)=>E.filter(x=>x.s[k]>0).sort((a,b)=>b.s[k]-a.s[k]||a.s.apps-b.s.apps).slice(0,n).map((x,i)=>[i+1,pName(x.p),teamsLabel(x.p),x.s.apps,x.s[k],(x.s[k]/x.s.apps).toFixed(2).replace('.',',')]);
    const att=pid=>{const t=T[pid];return t?pctS(t.g,t.n):'—'};
    const all=D.players.filter(p=>A[p.id]||T[p.id]).sort((a,b)=>tOrd(a)-tOrd(b)||POS.indexOf(a.pos)-POS.indexOf(b.pos)||byName(a,b));
    const disc=E.filter(x=>x.s.y||x.s.r).sort((a,b)=>(b.s.r*3+b.s.y)-(a.s.r*3+a.s.y)).slice(0,15);
    return {lead:'Gol, asist, süre ve kart bilgileri oynanan maçlardan; idman katılımı antrenörlerin aldığı yoklamalardan hesaplanır.',blocks:[
      {t:'table',title:'Gol krallığı',head:['#','Oyuncu','Takım','Maç','Gol','Gol / maç'],al:'rllrrr',rows:top('goal',10),empty:'Bu dönemde gol yok.'},
      {t:'table',title:'Asist sıralaması',head:['#','Oyuncu','Takım','Maç','Asist','Asist / maç'],al:'rllrrr',rows:top('ast',10),empty:'Bu dönemde asist yok.'},
      {t:'table',title:'En çok süre alanlar',head:['#','Oyuncu','Takım','Maç','Dakika','Dk / maç'],al:'rllrrr',rows:E.sort((a,b)=>b.s.min-a.s.min).slice(0,10).map((x,i)=>[i+1,pName(x.p),teamsLabel(x.p),x.s.apps,nf(x.s.min),Math.round(x.s.min/x.s.apps)])},
      {t:'table',title:'Disiplin',head:['Oyuncu','Takım','Sarı kart','Kırmızı kart'],al:'llrr',rows:disc.map(x=>[pName(x.p),teamsLabel(x.p),x.s.y,x.s.r]),empty:'Bu dönemde kart görülmedi.'},
      {t:'table',title:`Tüm oyuncular · ${all.length}`,head:['Oyuncu','Takım','Mevki','Maç','Dakika','Gol','Asist','SK','KK','İdman'],al:'lllrrrrrrr',w:['*','auto','auto','auto','auto','auto','auto','auto','auto','auto'],
        rows:all.map(p=>{const s=A[p.id]||{apps:0,min:0,goal:0,ast:0,y:0,r:0};return [pName(p),teamsLabel(p),p.pos||'',s.apps,nf(s.min),s.goal,s.ast,s.y,s.r,att(p.id)]})}
    ]};
  },
  idman(D){
    if(!D.TR.length&&!D.ATR.length)return {lead:'Bu dönemde idman kaydı yok.',blocks:[]};
    const stat=(trs,atr)=>{let n=0,g=0,i=0;const pv=[];trs.forEach(t=>Object.values(t.rec).forEach(r=>{n++;if(r.s==='geldi'){g++;if(r.p)pv.push(r.p)}else if(r.s==='izinli')i++}));atr.forEach(t=>{n+=t.n;g+=t.a;i+=t.izin||0;if(t.avg)pv.push(t.avg)});return {c:trs.length+atr.length,n,g,i,pv}};
    const rows=D.teams.map(t=>{const s=stat(D.TR.filter(x=>x.team===t),D.ATR.filter(x=>x.team===t));return [tName(t),s.c,pctS(s.g,s.n),pctS(s.i,s.n),pctS(s.n-s.g-s.i,s.n),avgS(s.pv)]}).filter(r=>r[1]);
    const all=stat(D.TR,D.ATR);
    const mrows=monthsIn(D).map(ym=>{const s=stat(D.TR.filter(t=>t.date.startsWith(ym)),D.ATR.filter(t=>t.date.startsWith(ym)));return [ymLabel(ym),s.c,pctS(s.g,s.n),avgS(s.pv)]}).filter(r=>r[1]);
    const fc={};[...D.TR,...D.ATR].forEach(t=>{if(t.focus)fc[t.focus]=(fc[t.focus]||0)+1});
    const T=trAgg(D),low=Object.entries(T).filter(([pid,s])=>s.n>=4&&s.g/s.n<.7).map(([pid,s])=>({p:byId(pid),s})).filter(x=>x.p&&D.players.includes(x.p)).sort((a,b)=>a.s.g/a.s.n-b.s.g/b.s.n).slice(0,25);
    const best=Object.entries(T).filter(([pid,s])=>s.n>=4).map(([pid,s])=>({p:byId(pid),s})).filter(x=>x.p&&D.players.includes(x.p)).sort((a,b)=>b.s.g/b.s.n-a.s.g/a.s.n||b.s.n-a.s.n).slice(0,10);
    return {lead:`Dönemde ${all.c} idman yapıldı, ortalama katılım ${pctS(all.g,all.n)}. ${D.ATR.length?'Geçmiş sezon idmanları takım özetlerinden alınmıştır.':''}`,blocks:[
      {t:'kpi',items:[{l:'İdman',v:all.c,s:`${monthsIn(D).length} ay`},{l:'Katılım',v:pctS(all.g,all.n),s:`${nf(all.g)} / ${nf(all.n)} yoklama`},{l:'İzinli',v:pctS(all.i,all.n),s:'Mazeretli gelmeyenler'},{l:'Ortalama idman puanı',v:avgS(all.pv),s:'Antrenör değerlendirmesi, 10 üzerinden'}]},
      {t:'table',title:'Takımlara göre',head:['Takım','İdman','Katılım','İzinli','Gelmedi','Ort. puan'],al:'lrrrrr',rows},
      {t:'bars',title:'Takımlara göre katılım',items:D.teams.map(t=>{const s=stat(D.TR.filter(x=>x.team===t),D.ATR.filter(x=>x.team===t));return {l:tName(t),v:pctN(s.g,s.n),d:pctS(s.g,s.n)}}).filter(x=>x.v),max:100},
      mrows.length>1?{t:'table',title:'Aylara göre',head:['Ay','İdman','Katılım','Ort. puan'],al:'lrrr',rows:mrows}:null,
      Object.keys(fc).length?{t:'bars',title:'Çalışılan konular (idman sayısı)',items:Object.entries(fc).sort((a,b)=>b[1]-a[1]).map(([k,v])=>({l:k,v,d:v+' idman'}))}:null,
      {t:'table',title:'En düzenli katılanlar',head:['Oyuncu','Takım','Katıldı / toplam','Katılım'],al:'llrr',rows:best.map(x=>[pName(x.p),teamsLabel(x.p),`${x.s.g} / ${x.s.n}`,pctS(x.s.g,x.s.n)]),empty:'Yeterli yoklama yok.'},
      {t:'table',title:`Katılımı %70'in altında kalanlar · ${low.length}`,head:['Oyuncu','Takım','Katıldı / toplam','İzinli','Katılım'],al:'llrrr',rows:low.map(x=>[pName(x.p),teamsLabel(x.p),`${x.s.g} / ${x.s.n}`,x.s.i,pctS(x.s.g,x.s.n)]),empty:'Katılımı %70’in altında kalan oyuncu yok.'}
    ].filter(Boolean)};
  },
  saglik(D){
    const L=injList(D);
    const days=x=>Math.max(1,Math.round((ymd(x.i.to||TODAY)-ymd(x.i.from))/864e5));
    const by={};L.forEach(x=>by[x.i.desc]=(by[x.i.desc]||0)+1);
    return {lead:L.length?`Dönemde ${L.length} sakatlık kaydı var; ortalama süre ${Math.round(L.reduce((a,x)=>a+days(x),0)/L.length)} gün.`:'Bu dönemde sakatlık kaydı yok.',blocks:L.length?[
      {t:'kpi',items:[{l:'Sakatlık',v:L.length,s:`${new Set(L.map(x=>x.p.id)).size} farklı oyuncu`},{l:'Hâlâ sakat',v:L.filter(x=>!x.i.to).length,s:'Bugün itibarıyla'},{l:'Ortalama süre',v:Math.round(L.reduce((a,x)=>a+days(x),0)/L.length)+' gün',s:'Dönüşe kadar'},{l:'En uzun',v:Math.max(...L.map(days))+' gün',s:''}]},
      {t:'bars',title:'Sakatlık türleri',items:Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([k,v])=>({l:k,v,d:v+' kez',c:'bad'}))},
      {t:'table',title:'Sakatlık listesi',head:['Oyuncu','Takım','Sakatlık','Başlangıç','Dönüş','Süre'],al:'lllllr',rows:L.sort((a,b)=>a.i.from.localeCompare(b.i.from)).map(x=>[pName(x.p),teamsLabel(x.p),x.i.desc,fmtD(x.i.from),x.i.to?fmtD(x.i.to):'Devam ediyor'+(x.i.exp?' (tahmini '+fmtD(x.i.exp)+')':''),days(x)+' gün'])}]:[]};
  },
  gelisim(D){
    const tests=(S.tests||[]).filter(s=>D.inR(s.date)&&D.teams.includes(s.team)).sort((a,b)=>a.date.localeCompare(b.date));
    const rows=[];D.teams.forEach(t=>{const ts=tests.filter(s=>s.team===t);Object.keys(TESTS).forEach(k=>{const ss=ts.filter(s=>(s.types||[]).includes(k));if(!ss.length)return;
      const av=s=>{const v=Object.values(s.res||{}).map(r=>r&&r[k]).filter(x=>x!==''&&x!=null&&!isNaN(x)).map(Number);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};
      const f=av(ss[0]),l=av(ss[ss.length-1]),d=TESTS[k].d,fx=v=>v==null?'—':v.toFixed(d).replace('.',',');
      const ch=f!=null&&l!=null&&ss.length>1?l-f:null,dir=ch==null||TESTS[k].hi==null||Math.abs(ch)<1e-9?'—':(TESTS[k].hi?ch>0:ch<0)?'Gelişme':'Gerileme';
      rows.push([tName(t),TESTS[k].n+' ('+TESTS[k].u+')',ss.length,fx(f),fx(l),ch==null?'—':(ch>0?'+':'')+ch.toFixed(d).replace('.',','),dir])})});
    const reps=(S.reports||[]).filter(r=>D.inR(r.date)&&D.players.some(p=>p.id===r.pid));
    const rrows=D.teams.map(t=>{const rs=reps.filter(r=>{const p=byId(r.pid);return p&&inTeam(p,t)});return rs.length?[tName(t),rs.length,...CRIT.map(([k])=>avgS(rs.map(r=>r.scores&&r.scores[k]).filter(Number.isFinite)))]:null}).filter(Boolean);
    return {lead:'Test ortalamaları her ölçümdeki oyuncuların ortalamasıdır. İlk ve son ölçüm karşılaştırılır; sürat ve çeviklikte düşen süre gelişme sayılır.',blocks:[
      {t:'table',title:`Test ölçümleri · ${tests.length} oturum`,head:['Takım','Test','Ölçüm','İlk ort.','Son ort.','Değişim','Yön'],al:'llrrrrl',rows,empty:'Bu dönemde test yapılmadı.'},
      {t:'table',title:`Gelişim karneleri · ${reps.length}`,head:['Takım','Karne',...CRIT.map(c=>c[1])],al:'lr'+'r'.repeat(CRIT.length),rows:rrows,empty:'Bu dönemde karne verilmedi.',note:'Karne puanları 10 üzerindendir.'}
    ]};
  },
  transfer(D){
    const L=(S.transfers||[]).filter(t=>D.inR(t.date)&&(D.R.scope==='club'||D.teams.includes(t.team))).sort((a,b)=>a.date.localeCompare(b.date)),fin=can.fin();
    if(!L.length)return {lead:'Bu dönemde transfer kaydı yok.',blocks:[]};
    const inn=L.filter(t=>t.dir==='in'),out=L.filter(t=>t.dir==='out'),sum=a=>a.reduce((x,t)=>x+(t.fee||0),0);
    const route=t=>t.type==='birakti'?'Futbolu bıraktı':t.dir==='in'?`${t.club} → ${tName(t.team)}`:`${tName(t.team)} → ${t.club}`;
    return {lead:`Dönemde ${inn.length} oyuncu geldi, ${out.length} oyuncu ayrıldı.`,blocks:[
      {t:'kpi',items:[{l:'Gelen',v:inn.length,s:inn.filter(t=>t.type==='kiralik').length+' kiralık'},{l:'Giden',v:out.length,s:out.filter(t=>t.type==='kiralik').length+' kiralık · '+out.filter(t=>t.type==='birakti').length+' bıraktı'},
        ...(fin?[{l:'Ödenen bedel',v:tl(sum(inn)),s:''},{l:'Alınan bedel',v:tl(sum(out)),s:'Net '+tl(sum(out)-sum(inn))}]:[])]},
      {t:'table',title:'Transfer listesi',head:['Tarih','Oyuncu','Yön','Tür','Nereden → nereye',...(fin?['Bedel']:[])],al:'lllll'+(fin?'r':''),rows:L.map(t=>[fmtD(t.date),t.name,t.dir==='in'?'Gelen':'Giden',TT[t.dir][t.type],route(t),...(fin?[t.fee?tl(t.fee):'—']:[])])}
    ]};
  },
  mali(D){
    const tx=S.tx.filter(t=>D.inR(t.date)),g=tx.filter(t=>t.kind==='gelir'),c=tx.filter(t=>t.kind==='gider'),sum=a=>a.reduce((x,t)=>x+t.amount,0),G=sum(g),C=sum(c);
    const byCat=a=>{const m={};a.forEach(t=>m[t.cat]=(m[t.cat]||0)+t.amount);return Object.entries(m).sort((x,y)=>y[1]-x[1])};
    const mrows=monthsIn(D).map(ym=>{const a=tx.filter(t=>t.date.startsWith(ym)),gi=sum(a.filter(t=>t.kind==='gelir')),gd=sum(a.filter(t=>t.kind==='gider'));return {ym,gi,gd}}).filter(r=>r.gi||r.gd);
    return {lead:`Dönemde ${nf(tx.length)} hareket kaydedildi. Toplam gelir ${tl(G)}, toplam gider ${tl(C)}.`,blocks:tx.length?[
      {t:'kpi',items:[{l:'Gelir',v:tl(G),s:g.length+' hareket'},{l:'Gider',v:tl(C),s:c.length+' hareket'},{l:'Net',v:tl(G-C),s:G-C>=0?'Fazla':'Açık'},{l:'Kasa bakiyesi',v:tl(balance()),s:'Bugün itibarıyla'}]},
      {t:'table',title:'Gelirler · kategoriye göre',head:['Kategori','Hareket','Tutar','Pay'],al:'lrrr',rows:byCat(g).map(([k,v])=>[k,g.filter(t=>t.cat===k).length,tl(v),pctS(v,G)]),foot:['Toplam',g.length,tl(G),'%100'],empty:'Gelir yok.'},
      {t:'table',title:'Giderler · kategoriye göre',head:['Kategori','Hareket','Tutar','Pay'],al:'lrrr',rows:byCat(c).map(([k,v])=>[k,c.filter(t=>t.cat===k).length,tl(v),pctS(v,C)]),foot:['Toplam',c.length,tl(C),'%100'],empty:'Gider yok.'},
      mrows.length?{t:'pair',title:'Aylara göre gelir ve gider',items:mrows.map(r=>({l:ymLabel(r.ym),a:r.gi,b:r.gd,da:tl(r.gi),db:tl(r.gd)})),la:'Gelir',lb:'Gider'}:null,
      mrows.length?{t:'table',title:'Aylık tablo',head:['Ay','Gelir','Gider','Net'],al:'lrrr',rows:mrows.map(r=>[ymLabel(r.ym),tl(r.gi),tl(r.gd),tl(r.gi-r.gd)]),foot:['Toplam',tl(G),tl(C),tl(G-C)]}:null,
      {t:'table',title:'En büyük 10 gider',head:['Tarih','Açıklama','Kategori','Tutar'],al:'lllr',w:['auto','*','auto','auto'],rows:[...c].sort((a,b)=>b.amount-a.amount).slice(0,10).map(t=>[fmtD(t.date),t.desc||'',t.cat,tl(t.amount)])}
    ].filter(Boolean):[]};
  },
  aidat(D){
    const ms=monthsIn(D).filter(ym=>ym<=CUR_YM);
    const ps=D.players.filter(p=>p.fee>0||(p.left&&p.left.fee>0));const fee=p=>p.fee||(p.left&&p.left.fee)||0;
    const due=(p,ym)=>fee(p)>0&&(p.joined||'0000').slice(0,7)<=ym&&!(p.left&&p.left.date.slice(0,7)<ym);
    const rows=ms.map(ym=>{const d=ps.filter(p=>due(p,ym)),pd=d.filter(p=>aidatPaid(p.id,ym)),e=d.reduce((a,p)=>a+fee(p),0),c=pd.reduce((a,p)=>a+fee(p),0);return [ymLabel(ym),d.length,pd.length,tl(e),tl(c),tl(e-c),pctS(c,e)]});
    const debt=ps.map(p=>({p,n:ms.filter(ym=>due(p,ym)&&!aidatPaid(p.id,ym)).length})).filter(x=>x.n).sort((a,b)=>b.n-a.n||byName(a.p,b.p));
    let E=0,C=0;ms.forEach(ym=>ps.forEach(p=>{if(due(p,ym)){E+=fee(p);if(aidatPaid(p.id,ym))C+=fee(p)}}));
    return {lead:ps.length?`Aidat ödeyen ${ps.length} oyuncu için ${ms.length} aylık tahsilat durumu.`:'Kapsamdaki oyuncular için tanımlı aidat yok.',blocks:ps.length&&ms.length?[
      {t:'kpi',items:[{l:'Beklenen',v:tl(E),s:ms.length+' ay'},{l:'Tahsil edilen',v:tl(C),s:pctS(C,E)+' tahsilat'},{l:'Bekleyen',v:tl(E-C),s:debt.length+' oyuncu'},{l:'Ödeyen oyuncu',v:ps.length,s:'Aidatı tanımlı'}]},
      {t:'table',title:'Aylara göre tahsilat',head:['Ay','Aidatlı oyuncu','Ödeyen','Beklenen','Tahsil edilen','Kalan','Oran'],al:'lrrrrrr',rows},
      {t:'table',title:`Ödemesi bekleyenler · ${debt.length}`,head:['Oyuncu','Takım','Veli','Telefon','Aylık aidat','Ödenmeyen ay','Toplam borç'],al:'llllrrr',w:['*','auto','auto','auto','auto','auto','auto'],
        rows:debt.map(x=>[pName(x.p),teamsLabel(x.p),(x.p.guardian||{}).name||'',(x.p.guardian||{}).phone||'',tl(fee(x.p)),x.n,tl(x.n*fee(x.p))]),empty:'Bekleyen aidat yok.'}
    ]:[]};
  },
  malzeme(D){
    const it=S.items||[],as=(S.assigns||[]).filter(a=>!a.ret),mv=(S.moves||[]).filter(m=>D.inR(m.date));
    if(!it.length)return {lead:'Malzeme kaydı yok.',blocks:[]};
    const crit=it.filter(i=>i.qty<=i.min),kind={giris:'Stok girişi',cikis:'Stok çıkışı',zimmet:'Zimmet',iade:'İade'};
    const mk={};mv.forEach(m=>mk[m.kind]=(mk[m.kind]||0)+(m.qty||0));
    return {lead:`${it.length} çeşit malzeme kayıtlı; ${crit.length} tanesi kritik seviyede veya altında.`,blocks:[
      {t:'kpi',items:[{l:'Malzeme çeşidi',v:it.length,s:nf(it.reduce((a,i)=>a+i.qty,0))+' adet stokta'},{l:'Kritik seviyede',v:crit.length,s:'Sipariş gerekebilir'},{l:'Zimmetli',v:nf(as.reduce((a,x)=>a+(x.qty||1),0)),s:new Set(as.map(a=>a.pid)).size+' oyuncuda'},{l:'Dönemdeki hareket',v:mv.length,s:Object.entries(mk).map(([k,v])=>(kind[k]||k)+' '+v).join(' · ')}]},
      {t:'table',title:'Stok durumu',head:['Malzeme','Kategori','Stok','Kritik seviye','Zimmetli','Durum'],al:'llrrrl',rows:it.slice().sort((a,b)=>(a.qty-a.min)-(b.qty-b.min)).map(i=>[i.name,i.cat,i.qty,i.min,as.filter(a=>a.item===i.id).reduce((x,a)=>x+(a.qty||1),0),i.qty<=i.min?'Kritik':'Yeterli'])}
    ]};
  },
  /* oyuncu raporu */
  p_bilgi(D){const p=D.pl,l=licState(p),T=trAgg(D)[p.id]||{n:0,g:0};
    return {lead:'',blocks:[{t:'kpi',items:[{l:'Takım',v:teamsLabel(p),s:p.pos||''},{l:'Yaş',v:p.birth?age(p.birth):'—',s:p.birth?fmtD(p.birth):''},{l:'Kulüp ID',v:p.code,s:'Kayıt '+(p.joined?fmtD(p.joined):'—')},{l:'Lisans',v:p.license||'Yok',s:p.licenseExp?'Bitiş '+fmtD(p.licenseExp)+(l?' · '+l.t:''):''}]},
      {t:'table',title:'Kişisel bilgiler',head:['Bilgi','Değer'],al:'ll',rows:[['Güçlü ayak',p.foot||'—'],['Boy / kilo',(p.height?p.height+' cm':'—')+' · '+(p.weight?p.weight+' kg':'—')],['Okul / iş',p.school||'—'],['Telefon',p.phone||'—'],['Veli',p.guardian&&p.guardian.name?`${p.guardian.name} (${p.guardian.rel||''}) · ${p.guardian.phone||''}`:'—'],['Durum',p.left?(p.left.type==='birakti'?'Futbolu bıraktı':'Ayrıldı · '+(p.left.club||'')):p.loan?'Kiralıkta · '+p.loan.club:p.loanIn?'Kiralık · '+p.loanIn.club:activeInj(p)?'Sakat':'Aktif']]}]}},
  p_mac(D){const p=D.pl,ms=D.MS,a=m=>m.apps[p.id]||{};const tot=ms.reduce((o,m)=>{const x=a(m);o.min+=x.min||0;o.goal+=x.goal||0;o.ast+=x.ast||0;o.y+=x.y||0;o.r+=x.r||0;return o},{min:0,goal:0,ast:0,y:0,r:0});
    if(!ms.length)return {lead:'Bu dönemde oynadığı maç yok.',blocks:[]};
    return {lead:`${ms.length} maçta toplam ${nf(tot.min)} dakika oynadı.`,blocks:[{t:'kpi',items:[{l:'Maç',v:ms.length,s:wdl(ms).G+' galibiyet'},{l:'Dakika',v:nf(tot.min),s:Math.round(tot.min/ms.length)+' dk / maç'},{l:'Gol · asist',v:tot.goal+' · '+tot.ast,s:((tot.goal+tot.ast)/ms.length).toFixed(2).replace('.',',')+' skor katkısı / maç'},{l:'Kart',v:tot.y+' SK · '+tot.r+' KK',s:''}]},
      {t:'table',title:'Maçlar',head:['Tarih','Takım','Rakip','Skor','Dakika','Gol','Asist','Kart'],al:'lllcrrrl',w:['auto','auto','*','auto','auto','auto','auto','auto'],rows:ms.map(m=>{const x=a(m);return [fmtD(m.date),tName(m.team),m.opp,`${m.us}-${m.them}`,x.min||0,x.goal||0,x.ast||0,(x.y?'Sarı ':'')+(x.r?'Kırmızı':'')||'—']})}]}},
  p_idman(D){const p=D.pl,trs=D.TR;if(!trs.length)return {lead:'Bu dönemde idman yoklaması yok.',blocks:[]};
    const r=t=>t.rec[p.id],g=trs.filter(t=>r(t).s==='geldi'),iz=trs.filter(t=>r(t).s==='izinli'),pv=g.map(t=>r(t).p).filter(Boolean);
    const mrows=monthsIn(D).map(ym=>{const a=trs.filter(t=>t.date.startsWith(ym));return a.length?[ymLabel(ym),a.length,a.filter(t=>r(t).s==='geldi').length,a.filter(t=>r(t).s==='izinli').length,pctS(a.filter(t=>r(t).s==='geldi').length,a.length),avgS(a.map(t=>r(t).p).filter(Boolean))]:null}).filter(Boolean);
    return {lead:`${trs.length} idmanın ${g.length} tanesine katıldı (${pctS(g.length,trs.length)}).`,blocks:[{t:'kpi',items:[{l:'İdman',v:trs.length,s:''},{l:'Katıldı',v:g.length,s:pctS(g.length,trs.length)},{l:'İzinli',v:iz.length,s:''},{l:'Ortalama puan',v:avgS(pv),s:'Antrenör değerlendirmesi'}]},
      {t:'table',title:'Aylara göre',head:['Ay','İdman','Katıldı','İzinli','Katılım','Ort. puan'],al:'lrrrrr',rows:mrows},
      {t:'table',title:'Antrenör notları',head:['Tarih','Konu','Puan','Not'],al:'llrl',w:['auto','auto','auto','*'],rows:g.filter(t=>r(t).p||r(t).n).slice(-15).map(t=>[fmtD(t.date),t.focus||'',r(t).p||'—',r(t).n||'']),empty:'Not yok.'}]}},
  p_gelisim(D){const p=D.pl,ts=(S.tests||[]).filter(s=>D.inR(s.date)&&s.res&&s.res[p.id]).sort((a,b)=>a.date.localeCompare(b.date));
    const rows=[];ts.forEach(s=>Object.keys(TESTS).forEach(k=>{const v=s.res[p.id][k];if(v!==''&&v!=null&&!isNaN(v))rows.push([fmtD(s.date),TESTS[k].n,Number(v).toFixed(TESTS[k].d).replace('.',',')+' '+TESTS[k].u])}));
    const reps=(S.reports||[]).filter(r=>r.pid===p.id&&D.inR(r.date)).sort((a,b)=>a.date.localeCompare(b.date));
    return {lead:'',blocks:[{t:'table',title:'Test sonuçları',head:['Tarih','Test','Sonuç'],al:'llr',rows,empty:'Bu dönemde test sonucu yok.'},
      {t:'table',title:'Gelişim karneleri',head:['Dönem','Tarih',...CRIT.map(c=>c[1]),'Güçlü yön','Gelişim alanı'],al:'ll'+'r'.repeat(CRIT.length)+'ll',rows:reps.map(r=>[r.period||'',fmtD(r.date),...CRIT.map(([k])=>r.scores&&r.scores[k]!=null?r.scores[k]:'—'),r.strengths||'',r.improve||'']),empty:'Bu dönemde karne yok.'}]}},
  p_saglik(D){const L=injList(D);return {lead:L.length?'':'Bu dönemde sakatlık kaydı yok.',blocks:L.length?[{t:'table',title:'Sakatlıklar',head:['Sakatlık','Başlangıç','Dönüş','Süre'],al:'lllr',rows:L.map(x=>[x.i.desc,fmtD(x.i.from),x.i.to?fmtD(x.i.to):'Devam ediyor',Math.max(1,Math.round((ymd(x.i.to||TODAY)-ymd(x.i.from))/864e5))+' gün'])}]:[]}},
  p_transfer(D){const L=(S.transfers||[]).filter(t=>t.pid===D.pl.id).sort((a,b)=>a.date.localeCompare(b.date));return {lead:L.length?'Tüm transfer geçmişi (dönemden bağımsız).':'Transfer kaydı yok.',blocks:L.length?[{t:'table',title:'Transferler',head:['Tarih','Tür','Kulüp',...(can.fin()?['Bedel']:[])],al:'lll'+(can.fin()?'r':''),rows:L.map(t=>[fmtD(t.date),(t.dir==='in'?'Gelen · ':'Giden · ')+TT[t.dir][t.type],t.type==='birakti'?'—':t.club,...(can.fin()?[t.fee?tl(t.fee):'—']:[])])}]:[]}},
  p_aidat(D){const p=D.pl,f=p.fee||(p.left&&p.left.fee)||0,ms=monthsIn(D).filter(ym=>ym<=CUR_YM&&(p.joined||'0000').slice(0,7)<=ym);
    if(!f)return {lead:'Bu oyuncu için aidat tanımlı değil.',blocks:[]};
    const rows=ms.map(ym=>{const t=S.tx.find(x=>x.cat==='Aidat'&&x.pid===p.id&&x.period===ym);return [ymLabel(ym),tl(f),t?'Ödendi':'Bekliyor',t?fmtD(t.date):'—']});
    return {lead:`Aylık aidat ${tl(f)}. ${rows.filter(r=>r[2]==='Bekliyor').length} ay bekliyor.`,blocks:[{t:'table',title:'Aidat ödemeleri',head:['Ay','Tutar','Durum','Ödeme tarihi'],al:'lrll',rows}]}}
};
function injList(D){const out=[];D.players.forEach(p=>(p.injuries||[]).forEach(i=>{if(i.from<=D.P.to&&(!i.to||i.to>=D.P.from))out.push({p,i})}));return out}

/* ---- ekran: rapor oluşturucu ve önizleme ---- */
function rpHtml(M){
  const cell=(v,a)=>`<td class="${a==='r'?'r':a==='c'?'c':''}">${esc(v==null?'':String(v))}</td>`;
  const blk=b=>{
    if(b.t==='kpi')return `<div class="rkpis">${b.items.map(k=>`<div class="rkpi"><b>${esc(String(k.v))}</b><span>${esc(k.l)}</span>${k.s?`<small>${esc(String(k.s))}</small>`:''}</div>`).join('')}</div>`;
    if(b.t==='list')return b.items.length?`<div class="rblk">${b.title?`<h4>${esc(b.title)}</h4>`:''}<ul class="rlist">${b.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:'';
    if(b.t==='table'){const al=b.al||'';return `<div class="rblk">${b.title?`<h4>${esc(b.title)}</h4>`:''}${b.rows.length?`<div class="tbl-wrap"><table class="rtbl"><thead><tr>${b.head.map((h,i)=>`<th class="${al[i]==='r'?'r':al[i]==='c'?'c':''}">${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map((v,i)=>cell(v,al[i])).join('')}</tr>`).join('')}</tbody>${b.foot?`<tfoot><tr>${b.foot.map((v,i)=>cell(v,al[i])).join('')}</tr></tfoot>`:''}</table></div>`:`<div class="muted rempty">${esc(b.empty||'Veri yok.')}</div>`}${b.note&&b.rows.length?`<div class="muted rnote">${esc(b.note)}</div>`:''}</div>`}
    if(b.t==='bars'){const mx=b.max||Math.max(1,...b.items.map(x=>x.v));return b.items.length?`<div class="rblk"><h4>${esc(b.title)}</h4><div class="rbars">${b.items.map(x=>`<div class="rbar"><span class="rbl">${esc(x.l)}</span><span class="rbt"><i class="${x.c||''}" style="width:${Math.max(1.5,x.v/mx*100)}%"></i></span><span class="rbv">${esc(x.d)}</span></div>`).join('')}</div></div>`:''}
    if(b.t==='pair'){const mx=Math.max(1,...b.items.flatMap(x=>[x.a,x.b]));return `<div class="rblk"><h4>${esc(b.title)}</h4><div class="rlegend"><span><i class="good"></i>${esc(b.la)}</span><span><i class="bad"></i>${esc(b.lb)}</span></div><div class="rbars">${b.items.map(x=>`<div class="rbar two"><span class="rbl">${esc(x.l)}</span><span class="rbt2"><span class="rbt"><i class="good" style="width:${Math.max(1,x.a/mx*100)}%"></i></span><span class="rbt"><i class="bad" style="width:${Math.max(1,x.b/mx*100)}%"></i></span></span><span class="rbv">${esc(x.da)}<br>${esc(x.db)}</span></div>`).join('')}</div></div>`}
    return '';
  };
  return `<div class="rpaper" id="rpaper"><div class="rcover"><div class="rlogo">${logoHtml(56)}</div><div><div class="rclub">${esc(clubName())}</div><h2>${esc(M.title)}</h2>
    <div class="rmeta"><span>${esc(M.period)}</span><span>${esc(M.scope)}</span><span>Oluşturma: ${fmtD(TODAY)}</span></div></div></div>
    ${M.partial?`<div class="lockbox" style="margin:0 0 14px">Dönem henüz bitmedi; rakamlar ${fmtD(TODAY)} tarihine kadarki kayıtları gösterir.</div>`:''}
    ${M.sections.length?M.sections.map((s,i)=>`<section class="rsec"><h3><span class="rnum">${i+1}</span>${esc(s.title)}</h3>${s.lead?`<p class="rlead">${esc(s.lead)}</p>`:''}${s.blocks.map(blk).join('')}</section>`).join(''):'<div class="empty" style="padding:30px">Rapora eklenecek bölüm seçilmedi veya kapsam boş.</div>'}
  </div>`;
}
function vReports(){
  const R=rpState(),coach=UI.role==='coach',mt=coach?myTeams():TEAMS.map(t=>t.id),secs=rpSections(R);
  if(!TEAMS.length&&R.scope!=='player')return `<div class="card" style="max-width:640px"><h3>Raporlar</h3><div class="muted">Rapor oluşturmak için önce Takımlar sayfasından takım ve oyuncu ekle.</div></div>`;
  const M=rpBuild(R);
  const seg=(k,opts)=>`<div class="seg rseg">${opts.map(([v,l])=>`<button type="button" class="${R[k]===v?'on':''}" data-act="rpSet" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`;
  const pool=rpPlayersPool();
  const presets=[['month','Aylık kulüp raporu'],['team','Sezon takım raporu'],...(can.fin()?[['fin','Mali rapor']]:[]),['player','Oyuncu karnesi']].filter(([k])=>!(coach&&(k==='month'||k==='fin')));
  return `<div class="rpwrap">
  <aside class="card rbuild">
    <h3 style="margin:0">Rapor oluştur</h3>
    <div class="rgrp"><div class="rlab">Hazır raporlar</div><div class="row" style="gap:6px;flex-wrap:wrap">${presets.map(([k,l])=>`<button type="button" class="btn sm" data-act="rpPreset" data-v="${k}">${l}</button>`).join('')}</div></div>
    <div class="rgrp"><div class="rlab">Kapsam</div>${seg('scope',[...(coach?[]:[['club','Kulüp geneli']]),['team','Takım'],['player','Oyuncu']])}
      ${R.scope==='team'?`<div class="rchecks">${mt.map(t=>`<label class="chk"><input type="checkbox" data-ch="rpTeam" data-t="${t}" ${R.teams.includes(t)?'checked':''}> ${esc(tName(t))}</label>`).join('')}</div>`:''}
      ${R.scope==='player'?`<select data-ch="rpPid" aria-label="Oyuncu" style="width:100%;margin-top:8px">${pool.map(p=>`<option value="${p.id}" ${p.id===R.pid?'selected':''}>${esc(pName(p))} · ${esc(teamsLabel(p))}</option>`).join('')}</select>`:''}</div>
    <div class="rgrp"><div class="rlab">Dönem</div>${seg('mode',[['season','Sezon'],['year','Yıl'],['month','Ay'],['custom','Tarih aralığı']])}
      <div style="margin-top:8px">${R.mode==='season'?`<select data-ch="rpSeason" aria-label="Sezon" style="width:100%">${allSeasons().map(s=>`<option ${s===R.season?'selected':''}>${s}</option>`).join('')}</select>`
        :R.mode==='year'?`<select data-ch="rpYear" aria-label="Yıl" style="width:100%">${rpYears().map(y=>`<option ${y===R.year?'selected':''}>${y}</option>`).join('')}</select>`
        :R.mode==='month'?`<select data-ch="rpYm" aria-label="Ay" style="width:100%">${rpMonths().map(m=>`<option value="${m}" ${m===R.ym?'selected':''}>${ymLabel(m)}</option>`).join('')}</select>`
        :`<div class="row" style="gap:8px"><input type="date" data-ch="rpFrom" value="${R.from}" aria-label="Başlangıç" style="flex:1"><input type="date" data-ch="rpTo" value="${R.to}" aria-label="Bitiş" style="flex:1"></div>`}</div></div>
    <div class="rgrp"><div class="row between"><div class="rlab" style="margin:0">Bölümler</div><span class="row" style="gap:4px"><button type="button" class="linkbtn" style="padding:4px;font-size:13px" data-act="rpAll" data-v="1">Tümü</button><button type="button" class="linkbtn" style="padding:4px;font-size:13px" data-act="rpAll" data-v="0">Hiçbiri</button></span></div>
      <div class="rchecks">${secs.map(([k,l])=>`<label class="chk"><input type="checkbox" data-ch="rpSec" data-k="${k}" ${R.sec[k]?'checked':''}> ${l}</label>`).join('')}</div></div>
    <button type="button" class="btn pri rdl" data-act="rpPdf" ${M.sections.length?'':'disabled'}>PDF olarak indir</button>
    <div class="muted" style="font-size:12px">Sağdaki önizleme PDF'nin içeriğiyle aynıdır. PDF A4 boyutunda, sayfa numaralı ve kulüp logolu hazırlanır.</div>
  </aside>
  <div class="rprev"><div class="row between" style="margin-bottom:10px;gap:8px;flex-wrap:wrap"><span class="muted" style="font-size:13px">Önizleme · ${M.sections.length} bölüm</span><button type="button" class="btn pri sm" data-act="rpPdf" ${M.sections.length?'':'disabled'}>PDF indir</button></div>${rpHtml(M)}</div></div>`;
}

/* ---- PDF ---- */
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('yüklenemedi'));document.head.appendChild(s)})}
async function ensurePdfMake(){if(window.pdfMake&&window.pdfMake.vfs&&Object.keys(window.pdfMake.vfs).length)return;if(!window.pdfMake)await loadScript(PDFMAKE_SRC);if(!window.pdfMake.vfs||!Object.keys(window.pdfMake.vfs).length)await loadScript(PDFVFS_SRC)}
const PC={navy:'#101d34',ink:'#1b2333',muted:'#6b7280',line:'#e3e6ec',soft:'#f3f4f7',good:'#15803d',bad:'#c2410c',neu:'#64748b',lime:'#c5f438'};
const pt=v=>v==null?'':String(v).replace(/→/g,'»').replace(/–/g,'-');
function rpPdfDoc(M){
  const W=523;
  const tbl=b=>{const al=b.al||'',A=i=>al[i]==='r'?'right':al[i]==='c'?'center':'left';
    const body=[b.head.map((h,i)=>({text:h,style:'th',alignment:A(i)})),...b.rows.map(r=>r.map((v,i)=>({text:pt(v),alignment:A(i)})))];
    if(b.foot)body.push(b.foot.map((v,i)=>({text:pt(v),alignment:A(i),bold:true})));
    const star=b.head.findIndex(h=>h!=='#'),widths=b.w||b.head.map((h,i)=>i===star?'*':'auto');
    return {table:{headerRows:1,dontBreakRows:true,widths,body},fontSize:b.head.length>8?7.5:8.5,margin:[0,0,0,4],
      layout:{fillColor:(i)=>i===0?PC.navy:(b.foot&&i===body.length-1)?'#e8ebf1':(i%2===0?PC.soft:null),hLineWidth:()=>0,vLineWidth:()=>0,paddingTop:()=>4,paddingBottom:()=>4,paddingLeft:()=>5,paddingRight:()=>5}}};
  const bar=(v,mx,c,w)=>({canvas:[{type:'rect',x:0,y:2,w:w,h:9,r:2,color:'#eceff4'},{type:'rect',x:0,y:2,w:Math.max(1.5,v/mx*w),h:9,r:2,color:PC[c]||PC.navy}]});
  const blk=b=>{
    if(b.t==='kpi'){const rows=[];for(let i=0;i<b.items.length;i+=4){const r=b.items.slice(i,i+4).map(k=>({stack:[{text:String(k.v),fontSize:13,bold:true,color:PC.navy},{text:k.l,fontSize:8,color:PC.ink,margin:[0,2,0,0]},k.s?{text:String(k.s),fontSize:7,color:PC.muted}:''],fillColor:PC.soft,margin:[6,6,6,6]}));while(r.length<4)r.push({text:''});rows.push(r)}
      return {table:{widths:['*','*','*','*'],body:rows},layout:{hLineWidth:()=>3,vLineWidth:()=>3,hLineColor:()=>'#ffffff',vLineColor:()=>'#ffffff'},margin:[-3,0,-3,6]}}
    if(b.t==='list')return b.items.length?[b.title?{text:b.title,style:'h4',headlineLevel:2}:'',{ul:b.items.map(pt),fontSize:9,margin:[0,0,0,6]}]:'';
    if(b.t==='table')return [b.title?{text:pt(b.title),style:'h4',headlineLevel:2}:'',b.rows.length?tbl(b):{text:b.empty||'Veri yok.',color:PC.muted,fontSize:8.5,margin:[0,0,0,6]},b.note&&b.rows.length?{text:b.note,fontSize:7,color:PC.muted,margin:[0,0,0,6]}:''];
    if(b.t==='bars'){if(!b.items.length)return '';const mx=b.max||Math.max(1,...b.items.map(x=>x.v));
      return [{text:b.title,style:'h4',headlineLevel:2},{table:{widths:[120,'*',90],body:b.items.map(x=>[{text:pt(x.l),fontSize:8.5},bar(x.v,mx,x.c||'navy',280),{text:x.d,fontSize:8.5,alignment:'right'}])},layout:'noBorders',margin:[0,0,0,6]}]}
    if(b.t==='pair'){const mx=Math.max(1,...b.items.flatMap(x=>[x.a,x.b]));
      return [{text:b.title,style:'h4',headlineLevel:2},{text:[{text:b.la,color:PC.good,bold:true},'   ',{text:b.lb,color:PC.bad,bold:true}],fontSize:8,margin:[0,0,0,4]},
        {table:{widths:[90,'*',90],body:b.items.map(x=>[{text:x.l,fontSize:8.5},{stack:[bar(x.a,mx,'good',290),bar(x.b,mx,'bad',290)]},{text:x.da+'\n'+x.db,fontSize:8,alignment:'right'}])},layout:'noBorders',margin:[0,0,0,6]}]}
    return '';
  };
  const logo=S.club&&S.club.logo?{image:S.club.logo,fit:[54,54]}:{canvas:[{type:'ellipse',x:27,y:27,r1:27,r2:27,color:PC.navy}]};
  const content=[{columns:[{width:62,stack:[logo]},{width:'*',stack:[{text:clubName(),fontSize:11,color:PC.muted,bold:true},{text:M.title,fontSize:22,bold:true,color:PC.navy,margin:[0,2,0,4]},
      {text:[pt(M.period),'  ·  ',pt(M.scope),'  ·  Oluşturma: ',fmtD(TODAY)],fontSize:9,color:PC.ink}]}],columnGap:12,margin:[0,0,0,10]},
    {canvas:[{type:'rect',x:0,y:0,w:W,h:4,color:PC.lime}]},
    M.partial?{text:`Dönem henüz bitmedi; rakamlar ${fmtD(TODAY)} tarihine kadarki kayıtları gösterir.`,fontSize:8.5,color:PC.muted,italics:true,margin:[0,8,0,0]}:''];
  M.sections.forEach((s,i)=>{content.push({text:`${i+1}. ${s.title}`,style:'h2',headlineLevel:1},s.lead?{text:pt(s.lead),style:'lead'}:'',...s.blocks.map(blk).flat())});
  return {pageSize:'A4',pageMargins:[36,50,36,46],info:{title:`${clubName()} · ${M.title} · ${M.period}`,author:'KulüpGo',creator:'KulüpGo'},
    header:(c)=>c===1?null:{columns:[{text:clubName()+' · '+M.title,fontSize:7.5,color:PC.muted},{text:M.period,fontSize:7.5,color:PC.muted,alignment:'right'}],margin:[36,22,36,0]},
    footer:(c,n)=>({columns:[{text:'KulüpGo ile hazırlandı · '+fmtD(TODAY),fontSize:7.5,color:PC.muted},{text:c+' / '+n,fontSize:7.5,color:PC.muted,alignment:'right'}],margin:[36,16,36,0]}),
    pageBreakBefore:(node,next)=>!!node.headlineLevel&&next.length===0,
    content,defaultStyle:{fontSize:9,color:PC.ink,lineHeight:1.15},
    styles:{h2:{fontSize:14,bold:true,color:PC.navy,margin:[0,18,0,4]},h4:{fontSize:10,bold:true,color:PC.navy,margin:[0,8,0,4]},lead:{fontSize:9,color:PC.muted,margin:[0,0,0,6]},th:{bold:true,color:'#ffffff',fontSize:8}}};
}
async function rpDownload(btn){
  const R=rpState(),M=rpBuild(R);if(!M.sections.length){toast('Önce en az bir bölüm seç');return}
  if(btn){btn.disabled=true;btn.textContent='PDF hazırlanıyor…'}
  const done=()=>{if(btn){btn.disabled=false;btn.textContent='PDF olarak indir'}};
  try{await ensurePdfMake()}catch(e){done();toast('PDF aracı yüklenemedi; internet bağlantını kontrol et');return}
  let blob;try{blob=await new Promise((res,rej)=>{try{window.pdfMake.createPdf(rpPdfDoc(M)).getBlob(res)}catch(e){rej(e)}})}catch(e){done();toast('PDF oluşturulamadı');return}
  const name=`KulupGo_${ascii(clubName())}_${ascii(M.title)}_${ascii(M.period)}.pdf`;
  window.__lastPdf={name,size:blob.size,blob};done();
  let dl=null;try{dl=window.claude&&window.claude.use?await window.claude.use('downloads'):null}catch(e){dl=null}
  if(dl){try{await dl.save({filename:name,data:blob});toast('PDF kaydedildi')}catch(e){const c=e&&e.code;toast(c==='declined'?'İndirme iptal edildi':c==='host_unavailable'?'Bu uygulama dosya kaydedemiyor; raporu bilgisayardan veya tarayıcıdan indir':'PDF kaydedilemedi')}return}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},5000);toast('PDF indirildi')}catch(e){toast('PDF indirilemedi')}
}
function rpPreset(k){
  const R=rpState(),all=v=>Object.keys(R.sec).forEach(x=>R.sec[x]=v);
  if(k==='month'){R.scope='club';R.mode='month';R.ym=CUR_YM;all(true)}
  else if(k==='team'){R.scope='team';R.mode='season';R.season=SEASON_CUR;all(false);['kadro','mac','oyuncu','idman','saglik','gelisim','ozet'].forEach(x=>R.sec[x]=true)}
  else if(k==='fin'){R.scope='club';R.mode='year';R.year=TODAY.slice(0,4);all(false);['mali','aidat','ozet'].forEach(x=>R.sec[x]=true)}
  else if(k==='player'){R.scope='player';R.mode='season';R.season=SEASON_CUR;all(true)}
  render();
}

/* ---------- v31: fikstür içe aktarma + elle düzeltme ---------- */
const XLSX_SRC='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
const fxTeamsCan=()=>(UI.role==='admin'?TEAMS:myTeamObjs()).filter(t=>t.dur);
const fxCanEdit=()=>UI.role==='admin'&&perm('matches');
const trLow=s=>String(s||'').toLocaleLowerCase('tr');
const fxFold=s=>trLow(s).replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ı/g,'i').replace(/i̇/g,'i').replace(/ö/g,'o').replace(/ş/g,'s').replace(/ü/g,'u').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
const FX_STOP=['sk','spor','kulubu','kulub','fk','gsk','gk','as','a s','spor kulubu','gencler','genclik'];
const fxKey=s=>fxFold(s);
const fxTokens=s=>fxFold(s).split(' ').filter(w=>w&&!FX_STOP.includes(w));
function fxPretty(s){
  s=String(s||'').replace(/\s+/g,' ').trim();
  if(s!==s.toLocaleUpperCase('tr')||!/[A-ZÇĞİÖŞÜ]{4}/.test(s))return s;
  return s.split(' ').map(w=>w.length<=3&&!/^(VE|İLE)$/.test(w)?w:w.charAt(0)+w.slice(1).toLocaleLowerCase('tr')).join(' ');
}
const FX_DAYS=/\b(pazartesi|salı|sali|çarşamba|carsamba|perşembe|persembe|cuma|cumartesi|pazar|pzt|sal|çar|per|cum|cmt|paz)\b/gi;
function fxParse(text){
  const out=[],bad=[];let cw=null,cd='';
  String(text||'').split(/\r?\n/).forEach(raw=>{
    let line=raw.replace(/ /g,' ').trim();if(!line)return;
    const r={week:null,date:'',time:'',home:'',away:''};
    let m=line.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    if(m){r.date=`${m[1]}-${pad(+m[2])}-${pad(+m[3])}`;line=line.replace(m[0],' ')}
    else if((m=line.match(/(\d{1,2})[./](\d{1,2})[./](\d{2,4})/))){const y=m[3].length===2?'20'+m[3]:m[3];if(+m[2]>=1&&+m[2]<=12&&+m[1]>=1&&+m[1]<=31)r.date=`${y}-${pad(+m[2])}-${pad(+m[1])}`;line=line.replace(m[0],' ')}
    if((m=line.match(/(^|[^\d])([01]?\d|2[0-3])[:.]([0-5]\d)(?!\d)/))){r.time=pad(+m[2])+':'+m[3];line=line.replace(m[0],m[1]+' ')}
    if((m=line.match(/(\d{1,2})\s*\.?\s*hafta/i))||(m=line.match(/hafta\s*:?\s*(\d{1,2})/i))){r.week=+m[1];line=line.replace(m[0],' ')}
    line=line.replace(FX_DAYS,' ');
    if(r.week==null&&(m=line.match(/^\s*(\d{1,2})[.)]?\s+(?=[A-Za-zÇĞİÖŞÜçğıöşü])/))&&/\s[-–—]\s|\t|;/.test(line)){r.week=+m[1];line=line.slice(m[0].length)}
    let cells=line.includes('\t')?line.split('\t'):line.includes(';')?line.split(';'):line.split(/\s{2,}|,/);
    cells=cells.map(c=>c.trim()).filter(Boolean);
    if(r.week==null&&cells.length&&/^\d{1,2}\.?$/.test(cells[0])&&+cells[0].replace('.','')<=60){r.week=+cells[0].replace('.','');cells.shift()}
    const txt=cells.filter(c=>/[A-Za-zÇĞİÖŞÜçğıöşü]/.test(c));
    const sep=/\s+(?:\d{1,2}\s*)?[-–—](?:\s*\d{1,2})?\s+|\s+vs\.?\s+/i;
    const two=txt.find(c=>{const p=c.split(sep);return p.length===2&&p.every(x=>/[A-Za-zÇĞİÖŞÜçğıöşü]/.test(x))});
    if(two){[r.home,r.away]=two.split(sep).map(s=>s.trim())}
    else if(txt.length>=2){[r.home,r.away]=txt}
    const hdr=/^(ev sahibi|evsahibi|misafir|deplasman|konuk|takım|takim|tarih|saat|hafta|stat|saha)$/i;
    if(!r.home||!r.away||hdr.test(r.home.trim())||hdr.test(r.away.trim())){
      if(!txt.filter(c=>!/^(hafta|tarih|saat)$/i.test(c)).length&&(r.week!=null||r.date)){if(r.week!=null){cw=r.week;cd=''}if(r.date)cd=r.date;return}
      if(/[A-Za-zÇĞİÖŞÜçğıöşü]{3}/.test(raw)&&!/ev sahibi|misafir|konuk/i.test(raw))bad.push(raw.trim());return}
    if(r.week==null)r.week=cw;if(!r.date)r.date=cd;
    r.home=fxPretty(r.home.replace(/^[-–\s]+|[-–\s]+$/g,''));r.away=fxPretty(r.away.replace(/^[-–\s]+|[-–\s]+$/g,''));
    out.push(r);
  });
  const cnt={};out.forEach(r=>[r.home,r.away].forEach(n=>{if(fxKey(n)!=='bay')cnt[n]=(cnt[n]||0)+1}));
  return {rows:out,bad,names:Object.entries(cnt).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'tr'))};
}
function fxGuessOur(names){
  if(!names.length)return '';
  const ct=fxTokens(clubName());let best='',bs=0;
  names.forEach(([n])=>{const t=fxTokens(n),sh=t.filter(w=>ct.includes(w)).length;const s=ct.length?sh/ct.length:0;if(s>bs){bs=s;best=n}});
  return bs>0?best:names[0][0];
}
const fxReplaceable=(m,team)=>m.team===team&&m.status==='planned'&&!m.friendly&&!m.squad&&(m.tbd||m.date>TODAY);
const fxNextSat=()=>{let t=ymd(TODAY);while(new Date(t).getUTCDay()!==6)t+=864e5;return iso(t)};
function fxBuild(){
  const X=UI.fxi,P=X.parsed,ok=fxKey(X.our);X.byes=0;
  const mine=P.rows.filter(r=>fxKey(r.home)===ok||fxKey(r.away)===ok);
  const weeks=mine.filter(r=>r.week!=null).map(r=>r.week),w0=weeks.length?Math.min(...weeks):1;
  if(X.startAuto!==false){const a=mine.find(r=>r.week!=null&&r.date);X.start=a?iso(ymd(a.date)-(a.week-w0)*7*864e5):fxNextSat()}
  const existing=S.matches.filter(m=>fxReplaceable(m,X.team));
  X.rows=[];
  mine.forEach((r,i)=>{
    const home=fxKey(r.home)===ok,opp=home?r.away:r.home;
    if(fxKey(opp)==='bay'){X.byes++;return}
    const date=r.date||iso(ymd(X.start)+(r.week!=null?r.week-w0:i)*7*864e5);
    const wkOf=d=>weekBoundsOf(d)[0];
    const dup=existing.some(m=>fxKey(m.opp)===fxKey(opp)&&(m.venue==='İç saha')===home&&wkOf(m.date)===wkOf(date));
    const past=date<TODAY;
    X.rows.push({inc:!past&&(!dup||X.replace),opp,venue:home?'İç saha':'Deplasman',date,time:X.mode==='keep'&&r.date?r.time:'',srcTime:r.date?r.time:'',off:r.week!=null?r.week-w0:i,week:r.week,srcDate:!!r.date,dup,past});
  });
  X.undated=mine.some(r=>!r.date);
}
function fxCollect(){
  const f=document.getElementById('fxiform');if(!f||!UI.fxi||!UI.fxi.rows)return;
  UI.fxi.rows.forEach((r,i)=>{const q=n=>f.querySelector(`[name="${n}_${i}"]`);if(!q('opp'))return;
    r.inc=q('inc').checked;r.opp=q('opp').value;r.venue=q('venue').value;r.date=q('date').value||r.date;r.time=q('time').value});
}
function fxiStart(){
  const ts=fxTeamsCan();
  if(!ts.length){toast('Önce Takımlar sayfasından maç oynayan bir takım ekle');return}
  const keep=UI.fxi&&UI.fxi.step===1?UI.fxi:null;
  UI.fxi=keep||{startAuto:true,step:1,team:(UI.mTeam&&UI.mTeam!=='all'&&ts.some(t=>t.id===UI.mTeam))?UI.mTeam:ts[0].id,text:'',mode:'keep',replace:false,start:fxNextSat()};
  UI.fxi.step=1;openModal('Fikstürü içe aktar',fxiStep1());
}
const FX_SAMPLE=()=>{const our=clubName()==='KulüpGo'?'Kulübümüz':clubName(),o=['Söğütlü Spor','Kuzeykent Gençlik','Gölkıyı FK','Tepeüstü SK','Akçalı Gençlik','Mudanya Spor'];
  let d=ymd(fxNextSat());const L=['Hafta\tTarih\tSaat\tEv sahibi\tMisafir'];
  o.forEach((x,i)=>{const ds=iso(d+i*7*864e5).split('-').reverse().join('.');L.push(`${i+1}\t${ds}\t${i<2?'14:00':''}\t${i%2?x:our}\t${i%2?our:x}`)});
  L.push(`7\t\t\t${our}\tBAY`);return L.join('\n')};
function fxiStep1(){
  const X=UI.fxi,ts=fxTeamsCan();
  return `<form id="fxi1" class="form">
    <div class="full lockbox">Fikstürü TFF sayfasından, il temsilciliğinin Excel dosyasından ya da kendi listenden kopyalayıp aşağıya yapıştır veya dosyayı seç. Her satırda bir maç olsun: hafta veya tarih, ev sahibi ve misafir takım. Bütün grubun fikstürünü yapıştırabilirsin; senin takımının maçları ayıklanır.</div>
    <label>Hangi takımın fikstürü<select name="team">${ts.map(t=>`<option value="${t.id}" ${t.id===X.team?'selected':''}>${esc(t.name)}</option>`).join('')}</select></label>
    <label>Dosyadan al (Excel veya CSV)<input type="file" id="fxFile" accept=".xlsx,.xls,.csv,.txt,.tsv"></label>
    <label class="full">Fikstür tablosu<textarea name="text" rows="9" style="font-family:ui-monospace,monospace;font-size:13px" placeholder="1. Hafta   06.12.2026   14:00   ${esc(clubName())} - Söğütlü Spor&#10;2. Hafta   13.12.2026           Kuzeykent Gençlik - ${esc(clubName())}">${esc(X.text)}</textarea></label>
    <div class="full row between" style="flex-wrap:wrap;gap:8px"><span class="row" style="gap:6px;flex-wrap:wrap"><button type="button" class="btn sm" data-act="fxSample">Örnek tablo doldur</button><button type="button" class="btn sm" data-act="fxTpl">Boş şablon indir (CSV)</button></span>
      <button class="btn pri" type="submit">Devam · önizle</button></div></form>`;
}
function fxiStep2(){
  const X=UI.fxi,n=X.rows.filter(r=>r.inc).length,team=TEAM[X.team];
  const st=r=>r.past?'<span class="pill neu">Geçmiş tarih</span>':r.dup&&!X.replace?'<span class="pill warn">Fikstürde var</span>':'<span class="pill good">Yeni</span>';
  return `<form id="fxiform" class="form">
    <div class="full row between" style="flex-wrap:wrap;gap:10px"><div><b>${esc(team.name)}</b> <span class="muted">· ${X.rows.length} maç bulundu${X.byes?` · ${X.byes} bay haftası atlandı`:''}${X.parsed.bad.length?` · ${X.parsed.bad.length} satır okunamadı`:''}</span></div><button type="button" class="btn sm" data-act="fxBack">← Tabloyu değiştir</button></div>
    <label>Fikstürde kulübünün adı<select data-ch="fxOur">${X.parsed.names.map(([nm,c])=>`<option value="${esc(nm)}" ${nm===X.our?'selected':''}>${esc(nm)} (${c} maç)</option>`).join('')}</select></label>
    <label>Saati yazan maçlar<select data-ch="fxMode"><option value="keep" ${X.mode==='keep'?'selected':''}>Tarih ve saatiyle ekle</option><option value="week" ${X.mode==='week'?'selected':''}>Hepsini hafta olarak ekle (gün/saati antrenör girer)</option></select></label>
    ${X.undated?`<label>1. haftanın tarihi<input type="date" value="${X.start}" data-ch="fxStart"></label><div class="muted" style="font-size:12.5px;align-self:end">Tarihi yazmayan haftalar bu tarihten itibaren haftada bir sıralanır; her satırı aşağıda düzeltebilirsin.</div>`:''}
    <label class="full chk"><input type="checkbox" data-ch="fxRep" ${X.replace?'checked':''}> <span>${esc(team.name)} takımının ileri tarihli lig maçlarını sil, yerine bu fikstürü koy<span class="muted" style="display:block;font-size:12.5px;font-weight:500">(${S.matches.filter(m=>fxReplaceable(m,X.team)).length} maç; oynanmış, bugünkü ve esamesi girilmiş maçlara dokunulmaz)</span></span></label>
    ${X.parsed.bad.length?`<details class="full"><summary class="muted" style="cursor:pointer;font-size:13px">Okunamayan ${X.parsed.bad.length} satırı gör</summary><div class="muted" style="font-size:12.5px;font-family:ui-monospace,monospace;white-space:pre-wrap;margin-top:6px">${X.parsed.bad.slice(0,20).map(esc).join('\n')}</div></details>`:''}
    <div class="full tbl-wrap"><table class="fxi"><thead><tr><th></th><th>Hafta</th><th>Rakip</th><th>Saha</th><th>Tarih</th><th>Saat</th><th>Durum</th></tr></thead><tbody>
    ${X.rows.map((r,i)=>`<tr class="${r.inc?'':'off'}"><td><input type="checkbox" name="inc_${i}" ${r.inc?'checked':''} aria-label="Ekle"></td><td class="muted">${r.week!=null?r.week:i+1}</td>
      <td><input type="text" name="opp_${i}" value="${esc(r.opp)}" aria-label="Rakip"></td>
      <td><select name="venue_${i}" aria-label="Saha"><option ${r.venue==='İç saha'?'selected':''}>İç saha</option><option ${r.venue==='Deplasman'?'selected':''}>Deplasman</option></select></td>
      <td><input type="date" name="date_${i}" value="${r.date}" aria-label="Tarih"></td><td><input type="time" name="time_${i}" value="${r.time}" aria-label="Saat"></td><td>${st(r)}</td></tr>`).join('')||`<tr><td colspan="7" class="empty">Bu tabloda "${esc(X.our)}" için maç bulunamadı. Kulübünün adını yukarıdan seç.</td></tr>`}
    </tbody></table></div>
    <div class="full muted" style="font-size:12.5px">Saati boş kalan maçlar "hafta belli, gün ve saat belli değil" olarak eklenir; gün ve saat açıklanınca antrenör girer ve sporculara bildirim gider. Eklenen her maçı sonra Fikstür listesinden düzeltebilir veya silebilirsin.</div>
    <div class="full row between"><span class="muted">${n} maç eklenecek</span><button class="btn pri" type="submit">Fikstüre ekle</button></div></form>`;
}
const fxRefresh=()=>{document.getElementById('modalBody').innerHTML=fxiStep2()};
function fxiSubmit1(d){
  const X=UI.fxi;X.team=d.team;X.text=d.text;
  const P=fxParse(d.text);if(!P.rows.length){toast('Tabloda maç satırı bulunamadı. Her satırda ev sahibi ve misafir takım olmalı');return}
  X.parsed=P;X.our=fxGuessOur(P.names);X.step=2;fxBuild();
  document.querySelector('#modalBox .modal-h h2').textContent='Fikstürü içe aktar · önizleme';fxRefresh();
}
function fxiSubmit2(){
  fxCollect();const X=UI.fxi,team=X.team,sel=X.rows.filter(r=>r.inc);
  if(!sel.length){toast('Eklenecek maç seçmedin');return}
  if(sel.some(r=>!r.opp.trim()||!r.date)){toast('Seçili maçların rakibi ve tarihi dolu olmalı');return}
  let removed=0;
  if(X.replace){const keep=S.matches.filter(m=>!fxReplaceable(m,team));removed=S.matches.length-keep.length;S.matches=keep}
  sel.forEach(r=>{const m={id:uid('m'),team,date:r.date,time:r.time||'',opp:r.opp.trim(),venue:r.venue,status:'planned',squad:null,events:[],us:0,them:0,apps:{},scout:null,report:null};
    if(r.week!=null)m.wk=r.week;if(!r.time)m.tbd=true;S.matches.push(m)});
  const by=(curUser()||{}).name||'Yönetici';
  pushNotif({aud:'team',team,kind:'mac',title:'Sezon fikstürü yüklendi',text:`${TEAM[team].name} · ${sel.length} lig maçı eklendi. Gün ve saatler açıklandıkça bildirim gelecek.`,by});
  if(UI.role==='admin')notifyCoaches(team,'mac','Fikstür yüklendi',`${TEAM[team].name} · ${sel.length} lig maçı eklendi. Tarihi belli olmayan maçların gün ve saatini girmeyi unutma.`);
  UI.fxi=null;save();closeModal();render();toast(`${sel.length} maç fikstüre eklendi${removed?` · eski ${removed} maç kaldırıldı`:''}`);
}
async function fxReadFile(file){
  if(!file)return;const ta=document.querySelector('#fxi1 textarea[name="text"]');
  const nm=file.name.toLowerCase();
  try{
    if(/\.(xlsx|xls)$/.test(nm)){
      toast('Excel dosyası okunuyor…');
      if(!window.XLSX)await loadScript(XLSX_SRC);
      const wb=window.XLSX.read(await file.arrayBuffer(),{type:'array',cellDates:true});
      const ws=wb.Sheets[wb.SheetNames[0]];
      const rows=window.XLSX.utils.sheet_to_json(ws,{header:1,raw:false,dateNF:'dd.mm.yyyy',defval:''});
      ta.value=rows.map(r=>r.map(c=>String(c).trim()).join('\t')).filter(l=>l.replace(/\t/g,'').trim()).join('\n');
    }else ta.value=await file.text();
    UI.fxi.text=ta.value;toast('Dosya okundu · önizlemek için Devam');
  }catch(e){toast(/yüklenemedi/.test(e.message)?'Excel aracı yüklenemedi; internet bağlantını kontrol et veya tabloyu kopyalayıp yapıştır':'Dosya okunamadı; tabloyu kopyalayıp yapıştırmayı dene')}
}
async function fxTemplate(){
  const csv='﻿Hafta;Tarih;Saat;Ev sahibi;Misafir\n1;06.12.2026;14:00;'+clubName()+';Rakip Takım\n2;13.12.2026;;Rakip Takım 2;'+clubName()+'\n';
  const blob=new Blob([csv],{type:'text/csv'}),name='KulupGo_fikstur_sablonu.csv';
  let dl=null;try{dl=window.claude&&window.claude.use?await window.claude.use('downloads'):null}catch(e){dl=null}
  if(dl){try{await dl.save({filename:name,data:blob});toast('Şablon kaydedildi')}catch(e){toast(e&&e.code==='declined'?'İndirme iptal edildi':'Şablon kaydedilemedi')}return}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},5000);toast('Şablon indirildi')}catch(e){toast('Şablon indirilemedi')}
}

/* elle ekle / düzelt / sil */
function fxEditForm(id){
  const m=id?S.matches.find(x=>x.id===id):null,ts=fxTeamsCan();
  const del=m&&UI.pendDel==='fx'+m.id;
  const def=m||{team:(UI.mTeam&&ts.some(t=>t.id===UI.mTeam))?UI.mTeam:(ts[0]||{}).id,opp:'',venue:'İç saha',date:fxNextSat(),time:'',friendly:false,tbd:true};
  return `<form id="fxedit" class="form" data-id="${m?m.id:''}">
    ${m?`<input type="hidden" name="team" value="${m.team}"><div class="full muted">${esc(TEAM[m.team].name)}${m.wk?' · '+m.wk+'. hafta':''}${m.squad?' · <b>esame girildi</b>':''}</div>`:`<label>Takım<select name="team">${ts.map(t=>`<option value="${t.id}" ${t.id===def.team?'selected':''}>${esc(t.name)}</option>`).join('')}</select></label>`}
    <label>Rakip<input type="text" name="opp" value="${esc(def.opp)}" required maxlength="60" placeholder="Rakip takım"></label>
    <label>Saha<select name="venue"><option ${def.venue==='İç saha'?'selected':''}>İç saha</option><option ${def.venue==='Deplasman'?'selected':''}>Deplasman</option></select></label>
    <label>Maç türü<select name="kind"><option value="lig" ${!def.friendly?'selected':''}>Lig maçı</option><option value="haz" ${def.friendly?'selected':''}>Hazırlık maçı</option></select></label>
    <label>Tarih<input type="date" name="date" value="${def.date}" required></label>
    <label>Saat<input type="time" name="time" value="${def.tbd?'':def.time||''}"></label>
    <div class="full muted" style="font-size:12.5px">Gün ve saat henüz belli değilse saati boş bırak ve o haftanın herhangi bir gününü seç; maç "hafta belli, gün/saat bekleniyor" olarak görünür. Saat girilince takımın sporcularına bildirim gider.</div>
    <div class="full row between">${m?`<button type="button" class="btn danger" data-act="fixDel" data-id="${m.id}">${del?'Silmeyi onayla':'Maçı fikstürden sil'}</button>`:'<span></span>'}<button class="btn pri" type="submit">${m?'Kaydet':'Fikstüre ekle'}</button></div></form>`;
}
function fxEditSubmit(f,d){
  const id=f.dataset.id,opp=(d.opp||'').trim();if(!opp){toast('Rakip takımı yaz');return}
  let m=id?S.matches.find(x=>x.id===id):null,isNew=!m;
  if(isNew){m={id:uid('m'),team:d.team,status:'planned',squad:null,events:[],us:0,them:0,apps:{},scout:null,report:null};S.matches.push(m)}
  const was={date:m.date,time:m.tbd?'':m.time,tbd:!!m.tbd};
  Object.assign(m,{opp,venue:d.venue,date:d.date,time:d.time||''});
  if(d.kind==='haz')m.friendly=true;else delete m.friendly;
  if(d.time)delete m.tbd;else m.tbd=true;
  const by=(curUser()||{}).name||'Yönetici',T=TEAM[m.team].name;let n=0;
  if(d.time&&(isNew||was.tbd||was.date!==m.date||was.time!==m.time)){
    pushNotif({aud:'team',team:m.team,kind:'mac',title:isNew&&m.friendly?'Hazırlık maçı eklendi':was.tbd||isNew?'Maç günü açıklandı':'Maç bilgisi güncellendi',text:`${T} – ${m.opp} · ${fullDay(m.date)} ${m.time} · ${m.venue}`,by});n=teamPlayers(m.team).length}
  if(UI.role==='admin'&&(isNew||n))notifyCoaches(m.team,'mac',isNew?'Fikstüre maç eklendi':'Fikstür değişti',`${T} – ${m.opp} · ${m.tbd?weekLabel(m.date)+' haftası':fullDay(m.date)+' '+m.time}`);
  save();closeModal();render();toast((isNew?'Maç fikstüre eklendi':'Fikstür düzeltildi')+(n?` · ${n} sporcuya bildirim gitti`:''));
}
function fxDelete(el){
  const id=el.dataset.id,key='fx'+id;
  if(UI.pendDel!==key){UI.pendDel=key;document.getElementById('modalBody').innerHTML=fxEditForm(id);return}
  const m=S.matches.find(x=>x.id===id);UI.pendDel=null;S.matches=S.matches.filter(x=>x.id!==id);
  if(m&&!m.tbd&&m.date>=TODAY)pushNotif({aud:'team',team:m.team,kind:'mac',title:'Maç fikstürden çıkarıldı',text:`${TEAM[m.team].name} – ${m.opp} · ${fullDay(m.date)}`,by:(curUser()||{}).name||'Yönetici'});
  save();closeModal();render();toast('Maç fikstürden silindi');
}
const fxEditBtn=m=>m.status==='planned'&&(m.tbd||m.date>=TODAY)?`<button class="btn sm" data-act="fxEdit" data-id="${m.id}" title="Rakip, saha, hafta, gün/saat düzelt veya sil">Düzelt</button>`:'';
function fxToolsBar(){
  if(!fxCanEdit())return '';
  const tbd=S.matches.filter(m=>m.tbd&&m.status==='planned'&&fxTeamsCan().some(t=>t.id===m.team)).length;
  const coach=UI.role==='coach'&&myTeamObjs().some(t=>t.dur);
  return `<div class="card row between" style="flex-wrap:wrap;gap:10px;padding:14px 18px"><div style="flex:1 1 320px"><b>Sezon fikstürü</b><div class="muted" style="font-size:13px">Fikstürü tablodan veya Excel'den toplu yükle, eksik maçı elle ekle; her maçı "Düzelt" ile değiştirip silebilirsin.${coach?' Maçın günü ve saati açıklanınca "Gün/saat gir" ile gir; sporculara bildirim gider.':''}${tbd?` <b style="color:var(--warn)">${tbd} maçın günü bekleniyor.</b>`:''}</div></div>
    <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" data-act="fxNew">+ Fikstüre maç ekle</button><button class="btn ${coach?'':'pri'}" data-act="fxImport">Fikstürü içe aktar</button>${coach?'<button class="btn pri" data-act="mNew">+ Maç oluştur</button>':''}</div></div>`;
}
function adminFixture(){
  const ft=TEAMS.filter(t=>t.dur);
  if(!ft.length)return fxToolsBar()+'<div class="card empty">Maç oynayan takım yok. Önce Takımlar sayfasından takım ekle ve maç süresini gir.</div>';
  const sel=UI.mTeam==='all'?ft:ft.filter(t=>t.id===UI.mTeam);
  return `${fxToolsBar()}<div class="row between"><div class="seg">${[{id:'all',name:'Tümü'},...ft].map(t=>`<button class="${UI.mTeam===t.id?'on geldi':''}" data-act="mTeam" data-t="${t.id}">${esc(t.name)}</button>`).join('')}</div></div>
    ${sel.map(t=>{const list=S.matches.filter(m=>m.team===t.id&&seasonOf(m.date)===SEASON_CUR);const tbd=list.filter(m=>m.tbd).length;
      return `<div class="card"><div class="row between"><h3 style="margin:0">${esc(t.name)} · ${SEASON_CUR} fikstürü</h3><span class="muted">${list.length} maç${tbd?` · <b style="color:var(--warn)">${tbd} maçın günü bekleniyor</b>`:''}</span></div>
        ${list.length?recordGrid(seasonRecord(list),true)+`<div style="margin-top:12px">${fixtureTable(list,perm('matches')?{extra:fxEditBtn}:{})}</div>`:`<div class="empty" style="margin-top:8px">Bu sezon için fikstür girilmedi. "Fikstürü içe aktar" ile toplu yükleyebilirsin.</div>`}</div>`}).join('')}`;
}

const FXCH={
  fxOur:el=>{UI.fxi.our=el.value;fxBuild();fxRefresh()},
  fxMode:el=>{fxCollect();const X=UI.fxi;X.mode=el.value;X.rows.forEach(r=>r.time=X.mode==='keep'&&r.srcDate?r.srcTime:'');fxRefresh()},
  fxStart:el=>{if(!el.value)return;fxCollect();const X=UI.fxi;X.start=el.value;X.startAuto=false;X.rows.forEach(r=>{if(!r.srcDate){r.date=iso(ymd(X.start)+r.off*7*864e5);const p=r.date<TODAY;if(p!==r.past){r.past=p;r.inc=!p&&(!r.dup||X.replace)}}});fxRefresh()},
  fxRep:el=>{fxCollect();const X=UI.fxi;X.replace=el.checked;X.rows.forEach(r=>{if(r.dup&&!r.past)r.inc=X.replace});fxRefresh()}
};

function teamAbbr(n){const s=String(n||'').trim();const m=s.match(/^U\s?\d{1,2}/i);if(m)return m[0].replace(/\s/,'').toLocaleUpperCase('tr');
  return s.split(/\s+/).filter(w=>!/^tak[ıi]m$/i.test(w)).map(w=>w[0]).join('').slice(0,2).toLocaleUpperCase('tr')||'T'}
const teamWeekTr=id=>S.trainings.filter(x=>x.team===id&&x.date>=TODAY&&x.date<=iso(ymd(TODAY)+6*864e5)).length;
function teamCard(t){
  const ps=teamPlayers(t.id),inj=ps.filter(p=>activeInj(p)).length,cs=coachesOf(t.id),wk=teamWeekTr(t.id),att=teamAttendance(t.id);
  return `<button class="tcard" data-act="teamOpen" data-id="${t.id}" style="--tc:${t.color}" aria-label="${esc(t.name)} takımını aç">
    <span class="tbadge">${esc(teamAbbr(t.name))}</span>
    <span class="tname">${esc(t.name)}</span>
    <span class="tmeta"><b>${ps.length}</b> oyuncu${inj?` · <span style="color:var(--bad)">${inj} sakat</span>`:''}</span>
    <span class="tmeta">${cs.length?esc(cs.map(c=>c.name).join(', ')):'<span class="pill warn">Antrenör atanmadı</span>'}</span>
    <span class="tfoot"><span>${wk?`Bu hafta ${wk} idman`:'Bu hafta idman yok'}</span><span class="num" title="Son 4 hafta idman katılımı">%${att}</span></span>
  </button>`;
}
function vTeams(){
  if(UI.teamOpen&&!TEAM[UI.teamOpen])UI.teamOpen=null;
  if(UI.teamOpen)return teamDetail(TEAM[UI.teamOpen]);
  const tab=UI.teamTab==='coaches'?'coaches':'teams';
  const unas=S.players.filter(p=>!pTeams(p).length&&!p.left&&!p.loan);
  const seg=`<div class="row between" style="flex-wrap:wrap;gap:10px"><div class="seg" role="tablist">
      <button class="${tab==='teams'?'on':''}" data-act="teamTab" data-v="teams" role="tab" aria-selected="${tab==='teams'}">Takımlar <span class="c">${TEAMS.length}</span></button>
      <button class="${tab==='coaches'?'on':''}" data-act="teamTab" data-v="coaches" role="tab" aria-selected="${tab==='coaches'}">Antrenörler <span class="c">${S.coaches.length}</span></button></div>
    ${tab==='teams'?'<button class="btn pri" data-act="teamNew">+ Yeni takım</button>':'<button class="btn pri" data-act="coachNew">+ Antrenör ekle</button>'}</div>`;
  if(tab==='coaches')return seg+`<div class="card">
    <div class="muted" style="font-size:13px">Antrenör sadece kendisine atanan takımları görür. Bir antrenörü takıma atamak için takımın kartına gir.</div>
    ${S.coaches.length?`<div class="tbl-wrap" style="margin-top:8px"><table><thead><tr><th>Ad soyad</th><th>Telefon</th><th>E-posta</th><th>Takımları</th><th></th></tr></thead><tbody>
    ${S.coaches.map(c=>`<tr><td><b>${esc(c.name)}</b></td><td>${esc(c.phone)}</td><td>${esc(c.email)}</td><td>${c.teams.filter(id=>TEAM[id]).map(id=>`<button class="nchip" style="cursor:pointer" data-act="teamOpen" data-id="${id}">${esc(TEAM[id].name)}</button>`).join(' ')||'—'}</td><td class="r"><button class="btn sm danger" data-act="coachDel" data-id="${c.id}">${UI.pendDel===c.id?'Kaldırmayı onayla':'Kaldır'}</button></td></tr>`).join('')}
    </tbody></table></div>`:'<div class="empty" style="padding:24px">Henüz antrenör yok. <b>+ Antrenör ekle</b> ile ilkini ekle.</div>'}
    <div class="muted" style="font-size:12.5px;margin-top:8px">Eklenen antrenöre giriş hesabı açılır; geçici şifresini onunla paylaşırsın, ilk girişte kendi şifresini belirler.</div></div>`;
  return seg+`
  ${unas.length?`<div class="card focus"><div class="row between" style="flex-wrap:wrap;gap:8px"><div><b>${unas.length} oyuncu henüz bir takımda değil</b><div class="muted" style="font-size:13px">${unas.slice(0,8).map(p=>esc(pName(p))+' · ID '+p.code).join(', ')}${unas.length>8?' …':''}</div></div><span class="muted" style="font-size:13px">Takımın kartına girip "Oyuncu ekle" ile ekle</span></div></div>`:''}
  <div class="tgrid">${TEAMS.map(teamCard).join('')}
    <button class="tcard add" data-act="teamNew"><span class="tplus">+</span><span>Yeni takım</span></button></div>`;
}
function teamDetail(t){
  const ps=teamPlayers(t.id).sort((a,b)=>POS.indexOf(a.pos)-POS.indexOf(b.pos)||byName(a,b));
  const cs=coachesOf(t.id),free=S.coaches.filter(c=>!c.teams.includes(t.id));
  const inj=ps.filter(p=>activeInj(p)).length,wk=teamWeekTr(t.id),att=teamAttendance(t.id);
  const nextTr=S.trainings.filter(x=>x.team===t.id&&x.date>=TODAY).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||''))).slice(0,3);
  const nextM=S.matches.filter(m=>m.team===t.id&&m.status!=='played'&&m.date>=TODAY).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||''))).slice(0,2);
  const hasHist=S.trainings.some(x=>x.team===t.id)||S.matches.some(m=>m.team===t.id)||(S.tests||[]).some(x=>x.team===t.id);
  const byPos=POS.map(pos=>[pos,ps.filter(p=>p.pos===pos)]).filter(x=>x[1].length);
  const other=ps.filter(p=>!POS.includes(p.pos));if(other.length)byPos.push(['Diğer',other]);
  const prow=p=>{const ot=pTeams(p).filter(x=>x!==t.id&&TEAM[x]);const l=licState(p);
    return `<div class="li">${av(p,34)}<span class="grow" data-act="openPlayer" data-id="${p.id}" style="cursor:pointer"><b>${esc(pName(p))}</b>
      <div class="muted" style="font-size:12.5px">ID ${p.code}${p.team===t.id&&ot.length?' · ana takımı':''}${ot.length?' · ayrıca '+ot.map(x=>esc(TEAM[x].name)).join(', '):''}</div></span>
      ${activeInj(p)?'<span class="pill bad">Sakat</span>':''}${isSusp(p)?'<span class="pill bad">Cezalı</span>':''}${l&&l.days<=30?`<span class="pill ${l.cls}">${l.days<0?'Lisans bitti':'Lisans '+l.days+' gün'}</span>`:''}
      <button class="x" style="font-size:18px" data-act="tpRemove" data-p="${p.id}" data-t="${t.id}" aria-label="${esc(pName(p))} takımdan çıkar" title="Takımdan çıkar">${UI.pendDel===p.id+'|'+t.id?'<span class="pill bad" style="font-size:11px">Onayla</span>':'×'}</button></div>`};
  return `<div class="row between" style="flex-wrap:wrap;gap:10px"><button class="btn sm" data-act="teamBack">‹ Takımlar</button>
    <div class="row" style="gap:8px"><button class="btn" data-act="teamEdit" data-id="${t.id}">Düzenle</button></div></div>
  <div class="thead" style="--tc:${t.color}"><span class="tbadge big">${esc(teamAbbr(t.name))}</span><div><h2>${esc(t.name)}</h2>
    <div class="muted">${t.days&&t.days.length?t.days.map(d=>DOWS[d]).join(', ')+(t.time?' · '+t.time:'')+' · ':''}${t.dur?`Maç süresi ${t.dur} dk`:'Maç oynamıyor'}${t.by?` · ${t.by[0]}–${t.by[1]} doğumlular`:''}</div></div></div>
  <div class="grid g4">
    <div class="card kpi"><div class="l">Oyuncu</div><div class="v num">${ps.length}</div><div class="s">${inj?inj+' sakat':'Sakat yok'}</div></div>
    <div class="card kpi"><div class="l">Antrenör</div><div class="v num">${cs.length}</div><div class="s">${cs.length?esc(cs.map(c=>c.name.split(' ')[0]).join(', ')):'Atanmadı'}</div></div>
    <div class="card kpi"><div class="l">Bu hafta idman</div><div class="v num">${wk}</div><div class="s">Önümüzdeki 7 gün</div></div>
    <div class="card kpi"><div class="l">İdman katılımı</div><div class="v num">%${att}</div><div class="s">Son 4 hafta</div></div>
  </div>
  <div class="grid g2e" style="align-items:start">
    <div class="card"><div class="row between"><h3 style="margin:0">Oyuncular · ${ps.length}</h3><button class="btn sm pri" data-act="tpAdd" data-t="${t.id}">+ Oyuncu ekle</button></div>
      ${byPos.map(([pos,arr])=>`<div class="muted" style="font-size:12px;font-weight:700;margin-top:14px">${pos.toLocaleUpperCase('tr')} · ${arr.length}</div><div class="list">${arr.map(prow).join('')}</div>`).join('')||'<div class="empty" style="padding:22px">Bu takımda henüz oyuncu yok. <b>+ Oyuncu ekle</b> ile kadroyu kur.</div>'}
    </div>
    <div style="display:flex;flex-direction:column;gap:16px">
      <div class="card"><h3>Antrenörler</h3>
        <div class="list">${cs.map(c=>`<div class="li"><i class="av" style="width:34px;height:34px;background:var(--navy);font-size:13px;font-style:normal">${esc(initials(c.name))}</i><span class="grow"><b>${esc(c.name)}</b><div class="muted" style="font-size:12.5px">${esc(c.phone||c.email||'')}</div></span><button class="btn sm" data-act="coachUnassign" data-c="${c.id}" data-t="${t.id}">Takımdan çıkar</button></div>`).join('')||'<div class="muted" style="font-size:13.5px;padding:6px 0">Bu takıma henüz antrenör atanmadı. Antrenörü atanmayan takımın idman ve maçlarını kimse giremez.</div>'}</div>
        ${free.length?`<div class="row" style="margin-top:10px;gap:8px"><select id="as-${t.id}" aria-label="${esc(t.name)} için antrenör seç" style="flex:1">${free.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select><button class="btn sm pri" data-act="coachAssign" data-t="${t.id}">Ata</button></div>`:''}
        <button class="linkbtn" style="margin-top:8px" data-act="coachNew">Yeni antrenör ekle</button></div>
      <div class="card"><h3>Yaklaşan program</h3><div class="list">
        ${nextTr.map(x=>`<div class="li"><span class="grow"><b>İdman</b><div class="muted" style="font-size:12.5px">${fullDay(x.date)}${x.time?' · '+x.time:''}${x.place?' · '+esc(x.place):''}</div></span></div>`).join('')}
        ${nextM.map(m=>`<div class="li"><span class="grow"><b>Maç · ${esc(m.opp)}</b><div class="muted" style="font-size:12.5px">${m.tbd?weekLabel(m.date)+' haftası · gün ve saat belli değil':fullDay(m.date)+(m.time?' · '+m.time:'')}${m.venue?' · '+esc(m.venue):''}</div></span></div>`).join('')}
        ${!nextTr.length&&!nextM.length?'<div class="muted" style="font-size:13.5px;padding:6px 0">Planlanmış idman veya maç yok. İdman ve maçları takımın antrenörü oluşturur.</div>':''}</div></div>
      <div class="card"><h3>Takımı sil</h3><div class="muted" style="font-size:13px">${hasHist?'Bu takımın idman, maç veya test kayıtları olduğu için silinemez; geçmiş istatistikler bu kayıtlara bağlı.':ps.length?'Silmeden önce oyuncuları takımdan çıkar veya başka takıma taşı.':'Takım ve antrenör atamaları silinir. Bu işlem geri alınamaz.'}</div>
        ${!hasHist&&!ps.length?`<button class="btn danger" style="margin-top:10px" data-act="teamDel" data-id="${t.id}">${UI.pendDel==='tm'+t.id?'Silmeyi onayla':'Takımı sil'}</button>`:''}</div>
    </div>
  </div>`;
}
function teamForm(t){
  const n=!t; t=t||{name:'',days:[],time:'18:00',mtime:'15:00',dur:90,color:TEAM_COLORS[TEAMS.length%TEAM_COLORS.length]};
  return `<form id="teamform" class="form" data-id="${n?'':t.id}">
    <label>Takım adı<input type="text" name="name" required value="${esc(t.name)}" placeholder="Örn. U17"></label>
    <label>Renk<select name="color">${TEAM_COLORS.map(c=>`<option value="${c}" ${c===t.color?'selected':''} style="color:${c}">■ ${c}</option>`).join('')}</select></label>
    <label>Maç süresi (dk, maç oynamıyorsa 0)<input type="number" name="dur" min="0" max="120" value="${t.dur}"></label>
    <div class="full row between"><span></span><button class="btn pri" type="submit">${n?'Takımı ekle':'Kaydet'}</button></div></form>`;
}
function coachForm(){
  return `<form id="coachform" class="form">
    <label>Ad soyad<input type="text" name="name" required></label>
    <label>Telefon<input type="tel" name="phone"></label>
    <label class="full">E-posta (girişte bunu kullanacak)<input type="email" name="email" required></label>
    <fieldset><legend>Takımları</legend><div class="row" style="gap:12px;grid-column:1/-1">${TEAMS.map(t=>`<label class="chk" style="flex-direction:row;gap:6px;color:var(--ink)"><input type="checkbox" name="t_${t.id}"> ${esc(t.name)}</label>`).join('')}</div></fieldset>
    <div class="full row between"><span></span><button class="btn pri" type="submit">Antrenörü ekle</button></div></form>`;
}

/* --- Sporcu ve veli: yaklaşan etkinlikler --- */
function upcomingList(p){
  const t=TEAM[p.team], items=[];
  if(!t)return '';
  S.trainings.filter(x=>x.team===p.team&&x.date>=TODAY&&x.date<=iso(ymd(TODAY)+13*864e5)).forEach(x=>items.push({d:x.date,time:x.time||t.time,kind:'idman',title:t.name+' idmanı'}));
  S.matches.filter(m=>m.team===p.team&&m.status!=='played'&&!m.tbd&&m.date>=TODAY&&m.date<=iso(ymd(TODAY)+13*864e5))
    .forEach(m=>items.push({d:m.date,time:m.time||'',kind:'mac',m,title:m.venue==='İç saha'?`${t.name} – ${esc(m.opp)}`:`${esc(m.opp)} – ${t.name}`}));
  items.sort((a,b)=>(a.d+a.time).localeCompare(b.d+b.time));
  return items.slice(0,8).map(x=>{let pill='';
    if(x.kind==='mac'){const q=x.m.squad;
      pill=!q?'<span class="pill neu">Kadro açıklanmadı</span>':q.xi.includes(p.id)?`<span class="pill good">İlk 11 · #${q.nums[p.id]}</span>`:q.bench.includes(p.id)?`<span class="pill warn">Yedek · #${q.nums[p.id]}</span>`:'<span class="pill neu">Kadroda değil</span>';
      if(isSusp(p)&&DISC.susp[x.m.id]&&DISC.susp[x.m.id].has(p.id))pill='<span class="pill bad">Cezalı</span>'}
    return `<div class="li"><span class="evt ${x.kind}">${x.kind==='mac'?'MAÇ':'İDMAN'}</span><span class="grow"><b>${x.title}</b><div class="muted" style="font-size:12.5px">${dayLabel(x.d)} · ${x.time}${x.kind==='mac'?' · '+x.m.venue:''}</div></span>${pill}</div>`}).join('')
    ||'<div class="empty">Önümüzdeki günlerde etkinlik yok.</div>';
}
function vHomePlayer(){
  const p=byId(S.playerPid); if(!p)return '<div class="empty">Sporcu kaydı bulunamadı.</div>';
  return `<div class="card row between"><div><div class="muted">Merhaba</div><h3 style="margin:0">${esc(pName(p))}</h3></div><span class="pill neu">${teamsLabel(p)} · ID ${p.code}</span></div>
    <div class="card"><h3>Yaklaşan idman ve maçlar</h3><div class="list">${upcomingList(p)}</div></div>
    ${playerDetail(p)}
    <div class="lockbox">Sporcu hesabı sadece kendi kartını ve takımının programını görür. İdman puanları ve antrenör notları sadece antrenör ve yöneticiye açıktır.</div>`;
}
function vHomeVeli(){
  const p=byId(S.veliPid); if(!p)return '<div class="empty">Kayıtlı çocuk bulunamadı.</div>';
  const paid=aidatPaid(p.id,CUR_YM);
  return `<div class="card row between"><div><div class="muted">Hoş geldiniz</div><h3 style="margin:0">${esc((curUser()||{}).name||p.guardian.name)}</h3></div>
    <span class="pill ${paid?'good':'warn'}">${CUR_MN} aidatı: ${paid?'Ödendi':'Bekliyor · '+tl(p.fee)}</span></div>
    <div class="card"><h3>${esc(p.first)} için yaklaşan program</h3><div class="list">${upcomingList(p)}</div></div>
    ${playerDetail(p)}
    <div class="lockbox">Veli hesabı yalnızca kendi çocuğunun kartını görür. İdman performans puanları ve antrenör notları sadece antrenör ve yöneticilere açıktır.</div>`;
}
function roleOptions(){
  const pl=byId(S.playerPid), cur=UI.role==='coach'?'coach:'+UI.coachId:UI.role;
  const o=[['admin','Yönetici · Hakan Öz'],...S.coaches.map(c=>['coach:'+c.id,`Antrenör · ${c.name} (${c.teams.map(id=>TEAM[id]?TEAM[id].name:'').filter(Boolean).join(', ')||'takımsız'})`]),
    ['veli','Veli · '+(byId(S.veliPid)?byId(S.veliPid).guardian.name:'')],['player','Sporcu · '+(pl?pName(pl)+' ('+TEAM[pl.team].name+')':'')]];
  return o.map(([v,l])=>`<option value="${v}" ${v===cur?'selected':''}>${esc(l)}</option>`).join('');
}

/* ---------- antrenör: hızlı giriş + istatistik (v7) ---------- */
function allowedViews(){
  if(UI.role==='admin')return ['home','players','teams','training','matches','dev','finance','inv'];
  if(UI.role==='coach')return ['home','training','matches','fixture','players','dev'];
  return ['home','dev'];
}
function teamMatchStats(tid){
  const ms=S.matches.filter(m=>m.team===tid&&m.status==='played').sort((a,b)=>b.date.localeCompare(a.date));
  const r={w:0,d:0,l:0,gf:0,ga:0,ms,sc:{},as:{},y:0,rc:0};
  ms.forEach(m=>{r[m.us>m.them?'w':m.us<m.them?'l':'d']++;r.gf+=m.us;r.ga+=m.them;
    for(const [id,a] of Object.entries(m.apps)){if(a.goal)r.sc[id]=(r.sc[id]||0)+a.goal;if(a.ast)r.as[id]=(r.as[id]||0)+a.ast;r.y+=a.y||0;r.rc+=a.r||0}});
  const top=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([id,n])=>({p:byId(id),n})).filter(x=>x.p);
  r.topSc=top(r.sc);r.topAs=top(r.as);
  return r;
}
function playerAtt28(pid,tid){
  const from=iso(ymd(TODAY)-28*864e5);let a=0,n=0;
  S.trainings.filter(t=>t.team===tid&&t.date>=from&&hasAtt(t)).forEach(t=>{const r=t.rec[pid];if(r){n++;if(r.s==='geldi')a++}});
  return n?Math.round(a/n*100):null;
}
const resChip=m=>{const c=m.us>m.them?['good','G']:m.us<m.them?['bad','M']:['neu','B'];return `<span class="pill ${c[0]}" title="${fmtD(m.date)} · ${esc(m.opp)} ${m.us}-${m.them}">${c[1]} ${m.us}-${m.them}</span>`};
const miniList=(arr,unit)=>arr.length?arr.map((x,i)=>`<div class="li" data-act="openPlayer" data-id="${x.p.id}" style="cursor:pointer;padding:6px 0"><span class="rank">${i+1}</span><span class="grow">${esc(pName(x.p))}</span><b class="num">${x.n} ${unit}</b></div>`).join(''):'<div class="muted" style="font-size:13px">Henüz yok</div>';

/* Ana sayfa: her takım için özet istatistik (yaklaşan maç YOK) */
function teamOverviewCard(t){
  const ps=S.players.filter(p=>inTeam(p,t.id)), att=teamAttendance(t.id), st=t.dur?teamMatchStats(t.id):null;
  const warn=[...ps.filter(p=>activeInj(p)).map(p=>[p,'Sakat · '+esc(activeInj(p).desc),'Sakat']),
              ...ps.filter(p=>t.dur&&isSusp(p)).map(p=>[p,'Kart cezası · sıradaki maçta oynayamaz','Cezalı'])];
  return `<div class="card"><div class="row between"><h3 style="margin:0">${t.name}</h3><span class="muted">${ps.length} oyuncu</span></div>
    <div class="sumgrid">
      <div><span>İdman katılımı · 4 hafta</span><b style="color:${attColor(att)}">%${att}</b></div>
      ${st?`<div><span>Sezon · G / B / M</span><b class="num">${st.w} / ${st.d} / ${st.l}</b></div>
      <div><span>Gol · atılan / yenilen</span><b class="num">${st.gf} / ${st.ga}</b></div>
      <div><span>En golcü</span><b>${st.topSc[0]?esc(st.topSc[0].p.first[0]+'. '+st.topSc[0].p.last)+' · '+st.topSc[0].n:'—'}</b></div>`
      :`<div><span>Oyuncu</span><b>${ps.length}</b></div>`}
    </div>
    ${st&&st.ms.length?`<div class="row" style="gap:6px;margin-top:10px"><span class="muted" style="font-size:12.5px">Son maçlar</span>${st.ms.slice(0,5).map(resChip).join('')}</div>`:''}
    ${warn.length?`<div class="list" style="margin-top:8px">${warn.map(([p,sub,l])=>`<div class="li" data-act="openPlayer" data-id="${p.id}" style="cursor:pointer">${av(p,30)}<span class="grow"><b>${esc(pName(p))}</b><div class="muted" style="font-size:12.5px">${sub}</div></span><span class="pill bad">${l}</span></div>`).join('')}</div>`:''}
  </div>`;
}
/* İdman sekmesi: takımın idman istatistikleri */
function teamTrainingStats(t){
  const ps=S.players.filter(p=>inTeam(p,t.id)), att=teamAttendance(t.id);
  const last=S.trainings.filter(x=>x.team===t.id&&hasAtt(x)&&x.date<=TODAY).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
  const f30=iso(ymd(TODAY)-30*864e5), sc=[];S.trainings.filter(x=>x.team===t.id&&x.date>=f30).forEach(x=>Object.values(x.rec).forEach(r=>{if(r.p)sc.push(+r.p)}));
  const low=ps.map(p=>({p,v:playerAtt28(p.id,t.id)})).filter(x=>x.v!=null&&x.v<70).sort((a,b)=>a.v-b.v).slice(0,4);
  const f30d=iso(ymd(TODAY)-30*864e5);
  const best=ps.map(p=>{const v=(ST[p.id]?ST[p.id].perf:[]).filter(x=>x.date>=f30d);return {p,n:v.length,v:v.length?v.reduce((a,x)=>a+x.p,0)/v.length:0}}).filter(x=>x.n>=3).sort((a,b)=>b.v-a.v).slice(0,3);
  return `<div class="card"><h3>${t.name} · idman istatistikleri</h3>
    <div class="sumgrid">
      <div><span>Katılım · 4 hafta</span><b style="color:${attColor(att)}">%${att}</b></div>
      <div><span>Ort. performans · 30 gün</span><b>${sc.length?(sc.reduce((a,b)=>a+b,0)/sc.length).toFixed(1)+' / 10':'—'}</b></div>
      <div><span>Sakat oyuncu</span><b>${ps.filter(p=>activeInj(p)).length}</b></div>
    </div>
    <div class="grid g2e" style="margin-top:14px;gap:20px">
      <div><div class="muted" style="font-size:12px;font-weight:700">SON İDMANLAR</div>${last.map(x=>{const s=trSum(x);return `<div class="li" style="padding:6px 0"><span class="grow">${dayLabel(x.date)} <span class="muted">· ${x.focus}</span></span><span class="pill ${attClass(pct(s.a,s.n))}">${s.a}/${s.n}</span></div>`}).join('')||'<div class="muted" style="font-size:13px">Henüz idman yok</div>'}</div>
      <div><div class="muted" style="font-size:12px;font-weight:700">EN İYİ PERFORMANS · 30 GÜN</div>${miniList(best.map(x=>({p:x.p,n:x.v.toFixed(1)})),'')}
        ${low.length?`<div class="muted" style="font-size:12px;font-weight:700;margin-top:12px">KATILIMI DÜŞÜK · 4 HAFTA</div>${low.map(x=>`<div class="li" data-act="openPlayer" data-id="${x.p.id}" style="cursor:pointer;padding:6px 0"><span class="grow">${esc(pName(x.p))}</span><span class="pill bad">%${x.v}</span></div>`).join('')}`:''}</div>
    </div></div>`;
}
/* Maçlar sekmesi: takımın maç istatistikleri */
function teamMatchStatsCard(t){
  if(!t.dur)return '';
  const st=teamMatchStats(t.id), cz=S.players.filter(p=>inTeam(p,t.id)&&isSusp(p)), three=S.players.filter(p=>inTeam(p,t.id)&&!isSusp(p)&&DISC.yc[p.id]===YC_LIMIT-1);
  return `<div class="card"><h3>${t.name} · maç istatistikleri</h3>
    <div class="sumgrid">
      <div><span>Oynanan</span><b class="num">${st.ms.length}</b></div>
      <div><span>G / B / M</span><b class="num">${st.w} / ${st.d} / ${st.l}</b></div>
      <div><span>Gol · atılan / yenilen</span><b class="num">${st.gf} / ${st.ga}</b></div>
      <div><span>Kart · sarı / kırmızı</span><b class="num">${st.y} / ${st.rc}</b></div>
    </div>
    ${st.ms.length?`<div class="row" style="gap:6px;margin-top:10px"><span class="muted" style="font-size:12.5px">Son maçlar</span>${st.ms.slice(0,6).map(resChip).join('')}</div>`:''}
    <div class="grid g2e" style="margin-top:14px;gap:20px">
      <div><div class="muted" style="font-size:12px;font-weight:700">GOL</div>${miniList(st.topSc,'gol')}</div>
      <div><div class="muted" style="font-size:12px;font-weight:700">ASİST</div>${miniList(st.topAs,'asist')}</div>
    </div>
    ${cz.length||three.length?`<div class="muted" style="font-size:12px;font-weight:700;margin-top:12px">KART DURUMU</div>${cz.map(p=>`<div class="li" style="padding:6px 0"><span class="grow">${esc(pName(p))}</span><span class="pill bad">Cezalı</span></div>`).join('')}${three.map(p=>`<div class="li" style="padding:6px 0"><span class="grow">${esc(pName(p))}</span><span class="pill warn">3 sarı · bir sonrakinde ceza</span></div>`).join('')}`:''}
  </div>`;
}

function vHomeCoach(){
  const c=curCoach(); if(!c)return '<div class="empty">Antrenör bulunamadı.</div>';
  const tm=todayMatches(), tt=todayTrainTeams();
  return `<div class="row between"><div><div class="muted">${fmtD(TODAY)} · ${DOW[dowOf(TODAY)]}</div><h2>Merhaba ${esc(c.name.split(' ')[0])} Hoca</h2></div>
      <div class="row" style="gap:6px">${myTeamObjs().map(t=>`<span class="pill neu">${t.name}</span>`).join('')||'<span class="pill warn">Takım atanmadı</span>'}</div></div>
    ${coachCreateBar('both')}
    ${tm.map(todayMatchCard).join('')}${tt.map(todayTrainingCard).join('')}
    ${!tm.length&&!tt.length?'<div class="muted">Bugün takımlarının idmanı veya maçı yok.</div>':''}
    <div class="grid ${myTeamObjs().length>1?'g2e':''}">${myTeamObjs().map(teamOverviewCard).join('')}</div>`;
}
function vTraining(){
  if(UI.trMode==='att')return vAttSheet();
  if(UI.trMode==='rate')return vRateSheet();
  if(UI.trMode==='plan')return vPlanSheet();
  if(UI.role!=='coach')return vTrAdmin();
  const tt=todayTrainTeams();
  return `${tt.length?tt.map(todayTrainingCard).join(''):'<div class="card empty-state"><h3>Bugün idman yok</h3><p class="muted">Yoklama, idman günü burada açılır.</p></div>'}
    ${myTeamObjs().map(teamTrainingStats).join('')}`;
}
function vMatches(){
  if(UI.mMode==='mrate')return vMatchRateSheet();
  if(UI.mMode==='squad')return vSquadSheet();
  if(UI.mMode==='stats')return vStatsSheet();
  if(UI.role!=='coach')return vMatchesAdmin();
  const tm=todayMatches();
  return `${tm.length?tm.map(todayMatchCard).join(''):'<div class="card empty-state"><h3>Bugün maçın yok</h3><p class="muted">Esame ve maç bilgileri maç günü burada açılır. İleri tarihli maçlar Fikstür sekmesinde.</p></div>'}
    ${myTeamObjs().filter(t=>t.dur).map(teamMatchStatsCard).join('')}`;
}
/* Fikstür: sadece görüntüleme (antrenörün kendi takımları) */
function vFixture(){
  const mine=myTeams();
  const up=S.matches.filter(m=>mine.includes(m.team)&&m.status!=='played'&&m.date>=TODAY).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
  return `<div class="card"><h3>Fikstür</h3>${up.map(m=>{const t=TEAM[m.team],[,mo,d]=m.date.split('-').map(Number);
    return `<div class="fx"><div class="fx-date">${m.tbd?`<b style="font-size:13px">${d} ${MNS[mo-1]}</b><span>haftası</span>`:`<b>${d} ${MNS[mo-1]}</b><span>${DOWS[dowOf(m.date)]} ${m.time||''}</span>`}</div>
      <div class="grow" style="min-width:180px"><b>${t.name}</b> <span class="muted">vs</span> <b>${esc(m.opp)}</b><div class="muted" style="font-size:13px">${m.venue}</div></div>
      ${m.date===TODAY?'<span class="pill warn">Bugün</span>':`<span class="pill neu">${dayLabel(m.date)}</span>`}</div>`}).join('')||'<div class="empty">Fikstürde bekleyen maç yok.</div>'}
    <div class="muted" style="font-size:12.5px;margin-top:8px">Fikstürü yönetici belirler. Esame ve maç bilgileri maç günü Maçlar sekmesinden girilir.</div></div>`;
}
function vHomePlayer(){
  const p=byId(S.playerPid); if(!p)return '<div class="empty">Sporcu kaydı bulunamadı.</div>';
  return `<div class="card row between"><div><div class="muted">Merhaba</div><h3 style="margin:0">${esc(pName(p))}</h3></div><span class="pill neu">${teamsLabel(p)} · ID ${p.code}</span></div>
    ${nextTwo(p)}
    <button class="card" style="width:100%;text-align:left;cursor:pointer;font:inherit;color:inherit;display:flex;flex-direction:row;flex-wrap:nowrap;align-items:center;justify-content:space-between;gap:12px" data-act="go" data-v="profile"><span style="display:flex;align-items:center;gap:12px;min-width:0">${av(p,40)}<span><b>Profilim</b><span class="muted" style="display:block;font-size:13px">Oyuncu kartın, bilgilerin, test sonuçların ve takım geçmişin</span></span></span><span class="muted" style="font-size:20px">›</span></button>`;
}
function pastSeasonStats(p,season){
  const arch=(S.archive||[]).filter(a=>a.season===season), mine=arch.find(a=>a.apps&&a.apps[p.id]);
  const tid=mine?mine.team:teamAt(p,season.slice(0,4)+'-12-01');
  const games=arch.filter(a=>a.team===tid&&a.apps&&a.apps[p.id]&&a.apps[p.id].min).sort((a,b)=>b.date.localeCompare(a.date)).map(g=>({g,a:g.apps[p.id]}));
  const z={tid,games,apps:games.length,min:0,goal:0,ast:0,y:0,r:0};games.forEach(({a})=>{z.min+=a.min;z.goal+=a.goal||0;z.ast+=a.ast||0;z.y+=a.y||0;z.r+=a.r||0});return z;
}
function vProfilePlayer(){
  const vl=UI.role==='veli', p=byId(vl?S.veliPid:S.playerPid); if(!p)return '<div class="empty">Sporcu kaydı bulunamadı.</div>';
  const seasons=allSeasons().filter(se=>se===SEASON_CUR||(S.archive||[]).some(a=>a.season===se&&a.apps&&a.apps[p.id])||p.joined<=se.slice(0,4)+'-12-31');
  if(!seasons.includes(UI.prSeason))UI.prSeason=SEASON_CUR;
  return `<div class="card row between" style="flex-wrap:wrap;gap:10px"><div><b>${UI.prSeason===SEASON_CUR?'Bu sezon':UI.prSeason+' sezonu'}</b><div class="muted" style="font-size:13px">İstatistikler ve maç listesi seçtiğin sezona göre gösterilir.</div></div>
    <label class="row muted" style="gap:8px;font-weight:600">Sezon <select data-ch="prSeason" aria-label="Sezon">${seasons.map(se=>`<option value="${se}" ${se===UI.prSeason?'selected':''}>${se}${se===SEASON_CUR?' (bu sezon)':''}</option>`).join('')}</select></label></div>
  ${playerDetail(p,UI.prSeason)}
    <div class="lockbox">${vl?'Veli hesabı yalnızca kendi çocuğunun kartını görür. Bilgilerde bir hata varsa kulüp yönetimine bildirin.':'Sporcu hesabı sadece kendi kartını ve takımının programını görür. Bilgilerinde bir hata varsa kulüp yönetimine bildir.'} Antrenörün oyunculara yazdığı notlar sadece antrenör ve yöneticiye açıktır.</div>`;
}
function vHomeVeli(){
  const p=byId(S.veliPid); if(!p)return '<div class="empty">Kayıtlı çocuk bulunamadı.</div>';
  const paid=aidatPaid(p.id,CUR_YM);
  return `<div class="card row between"><div><div class="muted">Hoş geldiniz</div><h3 style="margin:0">${esc(p.guardian.name)}</h3><div class="muted" style="font-size:13px">${esc(pName(p))} · ${teamsLabel(p)} · ID ${p.code}</div></div>
    ${p.fee>0?`<span class="pill ${paid?'good':'warn'}">${MN[+CUR_YM.slice(5)-1]} aidatı: ${paid?'Ödendi':'Bekliyor · '+tl(p.fee)}</span>`:''}</div>
    ${nextTwo(p)}
    <div class="card"><h3>${esc(p.first)} için yaklaşan program</h3><div class="list">${upcomingList(p)||'<div class="muted">Önümüzdeki iki haftada planlanmış idman veya maç yok.</div>'}</div></div>
    <button class="card" style="width:100%;text-align:left;cursor:pointer;font:inherit;color:inherit;display:flex;flex-direction:row;flex-wrap:nowrap;align-items:center;justify-content:space-between;gap:12px" data-act="go" data-v="profile"><span style="display:flex;align-items:center;gap:12px;min-width:0">${av(p,40)}<span><b>Oyuncu profili · ${esc(p.first)}</b><span class="muted" style="display:block;font-size:13px">Oyuncu kartı, istatistikler, sakatlık durumu, test sonuçları ve takım geçmişi</span></span></span><span class="muted" style="font-size:20px">›</span></button>
    <div class="lockbox">Veli hesabı yalnızca kendi çocuğunun kartını ve takımının programını görür. Antrenörün verdiği puanlar ve notlar sadece antrenör ve yöneticilere açıktır.</div>`;
}

function nextTwo(p){
  const t=TEAM[p.team], td=nextTrainingDate(p.team,0), m=t.dur?upcomingMatch(p.team):null, vl=UI.role==='veli';
  let pill='';
  if(m){const q=m.squad;pill=!q?'<span class="pill neu">Kadro henüz açıklanmadı</span>':q.xi.includes(p.id)?`<span class="pill good">İlk 11 · forma #${q.nums[p.id]}</span>`:q.bench.includes(p.id)?`<span class="pill warn">Yedek · forma #${q.nums[p.id]}</span>`:`<span class="pill neu">${vl?'Kadroda değil':'Kadroda değilsin'}</span>`;
    if(DISC.susp[m.id]&&DISC.susp[m.id].has(p.id))pill=`<span class="pill bad">${vl?'Cezalı':'Cezalısın'}</span>`}
  return `<div class="grid ${t.dur?'g2e':''}">
    ${t.dur?'':'<!--'}<div class="card focus"><span class="evt mac">EN YAKIN MAÇ</span>${m?`<h2 style="margin-top:12px">${m.venue==='İç saha'?`${t.name} – ${esc(m.opp)}`:`${esc(m.opp)} – ${t.name}`}</h2>
      <div class="muted" style="margin-top:4px">${m.tbd?`${weekLabel(m.date)} haftası · <b style="color:var(--warn)">gün ve saat henüz açıklanmadı</b>`:`${dayLabel(m.date)} · ${m.time||''} · ${m.venue}${m.place?' · '+esc(m.place):''}`}</div>${m.meet&&!m.tbd?`<div class="muted" style="font-size:13px">Toplanma: ${esc(m.meet)}</div>`:''}<div style="margin-top:12px">${m.tbd?'<span class="pill warn">Antrenör açıklayınca bildirim gelecek</span>':pill}</div>`:'<h3 style="margin-top:12px">Fikstürde maç yok</h3>'}</div>${t.dur?'':'-->'}
    <div class="card focus"><span class="evt idman">EN YAKIN İDMAN</span>${td?(()=>{const x=findTr(p.team,td);return `<h2 style="margin-top:12px">${t.name} idmanı</h2>
      <div class="muted" style="margin-top:4px">${dayLabel(td)} · ${trTime(p.team,td)}${x&&x.place?' · '+esc(x.place):''}</div>${x&&x.focus?`<div class="muted" style="font-size:13px">Odak: ${x.focus}${x.dur?' · '+x.dur+' dk':''}</div>`:''}${x&&x.note?`<div class="muted" style="font-size:13px;margin-top:4px">Not: ${esc(x.note)}</div>`:''}`})():'<h3 style="margin-top:12px">Henüz idman planlanmadı</h3><div class="muted" style="font-size:13px;margin-top:4px">Antrenör idman koyunca bildirim gelecek.</div>'}</div>
  </div>`;
}
/* ---------- geçmiş idman/maç sekmeleri ve sporcu detayları (v8) ---------- */
function allowedViews(){
  if(UI.role==='admin')return ['home','calendar','players','teams','transfers','training','matches','dev','finance','inv','reports','club','settings'].filter(v=>!PERM_KEYS.includes(v)||perm(v));
  if(UI.role==='coach')return ['home','calendar','training','matches','fixture','players','dev','reports','settings'];
  if(UI.role==='player')return ['home','calendar','matches','training','dev','profile','settings'];
  return ['home','calendar','profile','dev','settings'];
}
const viewLabel=v=>UI.role==='player'?({matches:'Maçlarım',training:'İdmanlarım',dev:'Gelişimim',profile:'Profilim'}[v]||VIEWS[v]):UI.role==='veli'?({profile:'Oyuncu profili'}[v]||VIEWS[v]):VIEWS[v];
const subTabs=(key,items)=>`<div class="tabs">${items.map(([k,n])=>`<button class="${UI[key]===k?'on':''}" data-act="subTab" data-k="${key}" data-v="${k}">${n}</button>`).join('')}</div>`;
function histTeamFilter(){
  const ts=myTeamObjs(); if(ts.length<2)return '';
  return `<div class="seg" style="align-self:flex-start">${[{id:'all',name:'Tüm takımlarım'},...ts].map(t=>`<button class="${UI.hTeam===t.id?'on geldi':''}" data-act="subTab" data-k="hTeam" data-v="${t.id}">${t.name}</button>`).join('')}</div>`;
}
const histTeams=()=>{const ts=myTeams();return UI.hTeam!=='all'&&ts.includes(UI.hTeam)?[UI.hTeam]:ts};
const stPill=s=>s?`<span class="pill ${s==='geldi'?'good':s==='gelmedi'?'bad':'warn'}">${s==='geldi'?'Geldi':s==='gelmedi'?'Gelmedi':'İzinli'}</span>`:'<span class="muted">—</span>';
const fullDay=d=>`${DOW[dowOf(d)]} ${fmtD(d)}`;
const planList=pl=>pl&&pl.blocks&&pl.blocks.length?pl.blocks.map(b=>`<div class="li" style="padding:6px 0"><b style="min-width:96px">${b.type}</b><span class="grow">${esc(b.desc||'')}${b.eq?` <span class="muted">· ${esc(b.eq)}</span>`:''}</span><span class="muted num">${b.min} dk</span></div>`).join(''):'<div class="muted" style="font-size:13px">Bu idman için plan girilmemiş.</div>';

/* ===== ANTRENÖR: İDMAN ===== */
function vTraining(){
  if(UI.trMode==='att')return vAttSheet();
  if(UI.trMode==='rate')return vRateSheet();
  if(UI.trMode==='plan')return vPlanSheet();
  if(UI.trMode==='tpl')return vTplSheet();
  if(UI.role==='player')return vTrainingPlayer();
  if(UI.role!=='coach')return vTrAdmin();
  const head=subTabs('trTab',[['today','Bugün'],['hist','Geçmiş idmanlar'],['tpl','İdman şablonları']]);
  if(UI.trTab==='hist')return head+trHistory();
  if(UI.trTab==='tpl')return head+tplLibrary();
  const tt=todayTrainTeams();
  return head+coachCreateBar('idman')+`${tt.length?tt.map(todayTrainingCard).join(''):'<div class="card empty-state"><h3>Bugün idman yok</h3><p class="muted">Yoklama, idman günü burada açılır. Önceki idmanlar "Geçmiş idmanlar" sekmesinde.</p></div>'}
    ${plannedTrCard(myTeams(),true)}
    ${myTeamObjs().map(teamTrainingStats).join('')}`;
}
function trHistoryCur(){
  const sel=histTeams();
  const list=S.trainings.filter(t=>sel.includes(t.team)&&hasAtt(t)&&t.date<=TODAY).sort((a,b)=>b.date.localeCompare(a.date)||a.team.localeCompare(b.team)).slice(0,40);
  return histTeamFilter()+`<div class="card row between"><div><b>Kaydı girilmemiş bir idman mı var?</b><div class="muted" style="font-size:13px">Unutulan bir idmanın yoklamasını sonradan girebilirsin.</div></div>
    <div class="row"><select id="xTeam" aria-label="Takım">${myTeamObjs().map(t=>`<option value="${t.id}">${t.name}</option>`).join('')}</select><input type="date" id="xDate" value="${iso(ymd(TODAY)-864e5)}" max="${TODAY}" aria-label="İdman tarihi"><button class="btn" data-act="trStartX">Yoklama gir</button></div></div>
  <div class="card"><div class="tbl-wrap"><table><thead><tr><th>Tarih</th><th>Takım</th><th>Odak</th><th class="r">Katılım</th><th class="r">Ort. puan</th><th>Durum</th><th></th></tr></thead><tbody>
  ${list.map(t=>{const s=trSum(t);return `<tr><td style="white-space:nowrap">${fullDay(t.date)}</td><td><b>${TEAM[t.team].name}</b></td><td>${t.focus}</td>
    <td class="r"><span class="pill ${attClass(pct(s.a,s.n))}">${s.a}/${s.n}</span></td><td class="r">${s.avg?s.avg.toFixed(1):'—'}</td><td>${trStatusPill(t)}</td>
    <td class="r" style="white-space:nowrap"><button class="btn sm" data-act="trDetail" data-id="${t.id}">İncele ve düzenle</button></td></tr>`}).join('')||'<tr><td colspan="7" class="empty">Henüz idman yok</td></tr>'}
  </tbody></table></div><div class="muted" style="font-size:12.5px;margin-top:6px">Son ${list.length} idman. Yapılan her düzeltme oyuncu kartlarındaki istatistiklere hemen yansır.</div></div>`;
}
function trainingDetail(tr){
  const ps=teamPlayers(tr.team), s=trSum(tr);
  return `<div class="card"><div class="row between"><b>${TEAM[tr.team].name} · ${fullDay(tr.date)} · ${tr.focus}</b>${trStatusPill(tr)}</div>
    <div class="row" style="gap:8px;margin-top:10px"><span class="pill good">${s.a} geldi</span><span class="pill bad">${s.g} gelmedi</span><span class="pill warn">${s.i} izinli</span>${s.avg?`<span class="pill neu">Ort. puan ${s.avg.toFixed(1)}</span>`:''}</div></div>
  <div class="card"><h3>İdman planı</h3>${planList(tr.plan)}</div>
  <div class="card"><h3>Yoklama ve puanlar</h3><div class="tbl-wrap"><table><thead><tr><th>Oyuncu</th><th>Durum</th><th class="r">Puan</th><th>Antrenör notu</th></tr></thead><tbody>
  ${ps.map(p=>{const r=tr.rec[p.id];return `<tr><td>${esc(pName(p))}</td><td>${stPill(r&&r.s)}</td><td class="r">${r&&r.p?r.p+'/10':'—'}</td><td class="muted" style="font-size:13px">${esc(r&&r.n||'')}</td></tr>`}).join('')}
  </tbody></table></div></div>`;
}

/* ===== ANTRENÖR: MAÇLAR ===== */
function vMatches(){
  if(UI.mMode==='mrate')return vMatchRateSheet();
  if(UI.mMode==='squad')return vSquadSheet();
  if(UI.mMode==='stats')return vStatsSheet();
  if(UI.role==='player')return vMatchesPlayer();
  if(UI.role!=='coach')return vMatchesAdmin();
  if(UI.mTab==='table')UI.mTab='today';
  const head=subTabs('mTab',[['today','Bugün'],['hist','Geçmiş maçlar']]);
  if(UI.mTab==='hist')return head+mHistory();
  const tm=todayMatches();
  return head+coachCreateBar('mac')+`${tm.length?tm.map(todayMatchCard).join(''):'<div class="card empty-state"><h3>Bugün maçın yok</h3><p class="muted">Esame ve maç bilgileri maç günü burada açılır. Önceki maçlar "Geçmiş maçlar" sekmesinde, ileri tarihli maçlar Fikstür sekmesinde.</p></div>'}
    ${myTeamObjs().filter(t=>t.dur).map(teamMatchStatsCard).join('')}`;
}
function mHistoryCur(){
  const sel=histTeams();
  const list=S.matches.filter(m=>sel.includes(m.team)&&m.date<TODAY&&m.status!=='planned').sort((a,b)=>b.date.localeCompare(a.date));
  return histTeamFilter()+`<div class="card">${list.map(m=>{const t=TEAM[m.team],[,mo,d]=m.date.split('-').map(Number),res=m.us>m.them?'good':m.us<m.them?'bad':'neu';
    return `<div class="fx"><div class="fx-date"><b>${d} ${MNS[mo-1]}</b><span>${DOWS[dowOf(m.date)]}</span></div>
      <div class="grow" style="min-width:180px"><b>${t.name}</b> <span class="muted">vs</span> <b>${esc(m.opp)}</b><div class="muted" style="font-size:13px">${m.venue}${m.report?' · rapor yazıldı':''}${m.status==='played'?(isRated(m)?' · puanlar verildi':' · <span class="neg">puan verilmedi</span>'):''}</div></div>
      ${m.status==='played'?`<span class="pill ${res}">${m.us} - ${m.them}</span>`:'<span class="pill bad">Sonuç girilmedi</span>'}
      <div class="tact"><button class="btn sm" data-act="mDetail" data-id="${m.id}">İncele</button><button class="btn sm" data-act="stStart" data-id="${m.id}">Bilgileri düzenle</button><button class="btn sm" data-act="reportEdit" data-id="${m.id}">${m.report?'Raporu düzenle':'Rapor yaz'}</button>${m.status==='played'?`<button class="btn sm ${isRated(m)?'':'pri'}" data-act="mRateStart" data-id="${m.id}">${isRated(m)?'Puanları düzenle':'Puan ver'}</button>`:''}</div></div>`}).join('')||'<div class="empty">Henüz oynanan maç yok.</div>'}
    <div class="muted" style="font-size:12.5px;margin-top:6px">Gol, değişiklik ve kart düzeltmeleri oyuncu istatistiklerine hemen yansır.</div></div>`;
}

/* ===== SPORCU: MAÇLARIM / İDMANLARIM ===== */
function myLine(m,p){
  const q=m.squad,a=m.apps[p.id];
  if(!q||(!q.xi.includes(p.id)&&!q.bench.includes(p.id)))return {pill:'<span class="pill neu">Kadroda değildin</span>',txt:'Bu maçın kadrosunda yer almadın.'};
  const role=q.xi.includes(p.id)?'İlk 11':'Yedek';
  if(!a||!a.min)return {pill:`<span class="pill warn">${role} · #${q.nums[p.id]}</span>`,txt:'Kadrodaydın, oyuna girmedin.'};
  const parts=[`${a.min} dakika oynadın`];if(a.goal)parts.push(a.goal+' gol');if(a.ast)parts.push(a.ast+' asist');if(a.y)parts.push(a.y+' sarı kart');if(a.r)parts.push('kırmızı kart');
  return {pill:`<span class="pill good">${role} · #${q.nums[p.id]} · ${a.min}'</span>`,txt:parts.join(' · ')};
}
function vMatchesPlayerRecent(){
  const p=byId(S.playerPid); if(!p)return '';
  const s=ST[p.id], ms=S.matches.filter(m=>m.team===p.team&&m.status==='played').sort((a,b)=>b.date.localeCompare(a.date)).slice(0,12);
  return `<div class="card"><h3>Sezon özetim</h3><div class="sumgrid">
      <div><span>Maç</span><b>${s.apps}</b></div><div><span>Dakika</span><b>${s.min}'</b></div><div><span>Gol</span><b>${s.goal}</b></div><div><span>Asist</span><b>${s.ast}</b></div><div><span>Kart</span><b>${cardsHtml(s.y,s.r)||'0'}</b></div></div></div>
  ${ms.map(m=>{const t=TEAM[m.team],ln=myLine(m,p),res=m.us>m.them?'good':m.us<m.them?'bad':'neu';NUMS=m.squad?m.squad.nums:null;
    const evs=[...m.events].sort((a,b)=>a.min-b.min);
    return `<details class="mcard"><summary><span class="fx-date" style="width:64px"><b>${fmtDs(m.date)}</b><span>${DOWS[dowOf(m.date)]}</span></span>
        <span class="grow"><b>${m.venue==='İç saha'?`${t.name} – ${esc(m.opp)}`:`${esc(m.opp)} – ${t.name}`}</b><span class="muted" style="display:block;font-size:13px">${m.venue}</span></span>
        <span class="pill ${res}">${m.us} - ${m.them}</span>${ln.pill}</summary>
      <div class="mbody"><div class="mine">${ln.txt}</div>
        ${evs.length?`<div class="muted" style="font-size:12px;font-weight:700;margin-top:12px">MAÇ AKIŞI</div>${evs.map(e=>`<div class="evrow ${e.p===p.id||e.p2===p.id?'me':''}"><span class="evmin">${e.min}'</span><span class="evtx">${evText(e)}</span><span></span></div>`).join('')}`:''}
        ${m.squad?`<div class="muted" style="font-size:12px;font-weight:700;margin-top:12px">İLK 11</div><div class="nchips">${m.squad.xi.map(id=>`<span class="nchip ${id===p.id?'me':''}">${nmFull(id)}${m.squad.cap===id?' <span class="b-c">C</span>':''}</span>`).join('')}</div>`:''}
      </div></details>`}).join('')||'<div class="card empty">Henüz oynanan maç yok.</div>'}`;
}
function trPlayerRecent(){
  const p=byId(S.playerPid); if(!p)return '';
  const ts=S.trainings.filter(t=>t.team===p.team&&hasAtt(t)&&t.date<=TODAY&&t.rec[p.id]).sort((a,b)=>b.date.localeCompare(a.date));
  const cnt=k=>ts.filter(t=>t.rec[p.id].s===k).length, a28=playerAtt28(p.id,p.team);
  return `<div class="card"><h3>Katılım özetim</h3><div class="sumgrid">
      <div><span>Sezon</span><b>${cnt('geldi')} / ${ts.length} · %${pct(cnt('geldi'),ts.length)}</b></div>
      <div><span>Son 4 hafta</span><b style="color:${attColor(a28||0)}">%${a28??'—'}</b></div>
      <div><span>İzinli</span><b>${cnt('izinli')}</b></div><div><span>Gelmedi</span><b>${cnt('gelmedi')}</b></div></div></div>
  ${ts.slice(0,10).map(t=>{const r=t.rec[p.id],s=trSum(t);
    return `<details class="mcard"><summary><span class="fx-date" style="width:64px"><b>${fmtDs(t.date)}</b><span>${DOWS[dowOf(t.date)]}</span></span>
        <span class="grow"><b>${TEAM[t.team].name} idmanı</b><span class="muted" style="display:block;font-size:13px">${t.focus}${t.plan&&t.plan.blocks.length?' · '+planSum(t.plan):''}</span></span>${stPill(r.s)}</summary>
      <div class="mbody"><div class="muted" style="font-size:13px">Takımdan ${s.a}/${s.n} oyuncu katıldı.</div>
        <div class="muted" style="font-size:12px;font-weight:700;margin-top:12px">İDMANDA NE ÇALIŞILDI</div>${planList(t.plan)}</div></details>`}).join('')||'<div class="card empty">Henüz idman kaydı yok.</div>'}
`;
}

/* ---------- sezon fikstürü (v9) ---------- */
const seasonOf=d=>{const [y,m]=d.split('-').map(Number);const s=m>=7?y:y-1;return s+'-'+String(s+1).slice(2)};
const SEASON_CUR=seasonOf(TODAY);
['fxSeason','chSeason','pfSeason','piSeason','prSeason','ptSeason','lgSeason','plgSeason'].forEach(k=>UI[k]=SEASON_CUR);
const allSeasons=()=>[SEASON_CUR,...[...new Set((S.archive||[]).map(a=>a.season))].sort().reverse()];
const fixTitle=(t,m)=>m.venue==='İç saha'?`<b>${t.name}</b> – ${esc(m.opp)}`:`${esc(m.opp)} – <b>${t.name}</b>`;
function seasonRecord(list){
  const r={n:0,w:0,d:0,l:0,gf:0,ga:0,left:0};
  list.filter(m=>!m.friendly).forEach(m=>{const played=m.status?m.status==='played':true;if(!played){r.left++;return}
    r.n++;r.gf+=m.us;r.ga+=m.them;r[m.us>m.them?'w':m.us<m.them?'l':'d']++});
  r.pts=r.w*3+r.d;return r;
}
function fixtureTable(list,opt={}){
  const cols=3+(opt.showTeam?1:0)+(opt.extra?1:0);
  const sorted=[...list].sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
  let month='',rows='';
  sorted.forEach(m=>{
    const ym=m.date.slice(0,7);
    if(ym!==month){month=ym;rows+=`<tr class="mhead"><td colspan="${cols}">${ymLabel(ym)}</td></tr>`}
    const t=TEAM[m.team], played=m.status?m.status==='played':true, today=m.date===TODAY;
    const res=played?`<span class="pill ${m.us>m.them?'good':m.us<m.them?'bad':'neu'}">${m.us} - ${m.them}</span>`
      :m.tbd?'<span class="pill warn">Tarih bekleniyor</span>':today?'<span class="pill warn">Bugün</span>':m.date<TODAY?'<span class="pill bad">Sonuç girilmedi</span>':`<span class="pill neu">${m.time||'Planlandı'}</span>`;
    rows+=`<tr class="${today?'today-row':''}"><td style="white-space:nowrap">${m.tbd?`<span class="muted">${weekLabel(m.date)} haftası</span>`:`${fmtDs(m.date)} <span class="muted">${DOWS[dowOf(m.date)]}</span>`}${m.friendly?' <span class="pill neu" style="font-size:11px">Hazırlık</span>':''}</td>
      ${opt.showTeam?`<td>${t?t.name:''}</td>`:''}<td>${t?fixTitle(t,m):esc(m.opp)}</td><td class="r">${res}</td>${opt.extra?`<td class="r">${opt.extra(m)}</td>`:''}</tr>`;
  });
  return `<div class="tbl-wrap"><table class="fixt"><tbody>${rows||`<tr><td class="empty" colspan="${cols}">Bu sezon için maç yok.</td></tr>`}</tbody></table></div>`;
}
function recordGrid(r,cur){
  return `<div class="sumgrid">
    <div><span>Oynanan</span><b class="num">${r.n}${cur?` <span class="muted" style="font-size:13px;font-weight:500">· kalan ${r.left}</span>`:''}</b></div>
    <div><span>G / B / M</span><b class="num">${r.w} / ${r.d} / ${r.l}</b></div>
    <div><span>Gol · atılan / yenilen</span><b class="num">${r.gf} / ${r.ga}</b></div>
    <div><span>Puan</span><b class="num">${r.pts}</b></div></div>`;
}

/* Antrenör: Fikstür sekmesi – tüm sezon + geçmiş sezonlar */
function vFixture(){
  if(UI.fxTab!=='table')UI.fxTab='fix';
  return subTabs('fxTab',[['fix','Fikstür'],['table','Puan durumu']])+(UI.fxTab==='table'?histTeamFilter()+standingsView(histTeams(),'fxSeason'):fixtureMain());
}
function fixtureMain(){
  const seasons=allSeasons(); if(!seasons.includes(UI.fxSeason))UI.fxSeason=SEASON_CUR;
  const cur=UI.fxSeason===SEASON_CUR, sel=histTeams();
  const src=cur?S.matches.filter(m=>seasonOf(m.date)===SEASON_CUR):(S.archive||[]).filter(a=>a.season===UI.fxSeason);
  const multi=sel.length>1;
  return `${UI.role==='coach'&&cur?coachCreateBar('mac'):''}<div class="row between">
      <label class="row muted" style="gap:8px;font-weight:600">Sezon <select data-ch="fxSeason" aria-label="Sezon">${seasons.map(s=>`<option value="${s}" ${s===UI.fxSeason?'selected':''}>${s}${s===SEASON_CUR?' (bu sezon)':''}</option>`).join('')}</select></label>
      ${histTeamFilter()}</div>
    ${sel.filter(id=>TEAM[id]&&TEAM[id].dur).map(id=>{const list=src.filter(m=>m.team===id);return `<div class="card"><div class="row between"><h3 style="margin:0">${TEAM[id].name} · ${UI.fxSeason} fikstürü</h3><span class="muted">${list.length} maç</span></div>
      ${recordGrid(seasonRecord(list),cur)}<div style="margin-top:12px">${fixtureTable(list,cur&&UI.role==='coach'?{extra:fxCoachAct}:{})}</div></div>`}).join('')||'<div class="card empty">Takımlarının maç fikstürü yok.</div>'}
    <div class="muted" style="font-size:12.5px">Lig fikstürünü (rakip ve hafta) kulüp başkanı yükler ve düzeltir. Maçın günü ve saati açıklanınca "Gün/saat gir" ile sen girersin; takımın sporcularına bildirim gider. Hazırlık maçlarını "Maç oluştur › Hazırlık maçı" ile kendin eklersin. Esame ve maç bilgileri maç günü Maçlar sekmesinden girilir.</div>`;
}

/* Sporcu: Maçlarım › Fikstür */
function playerFixture(){
  const p=byId(S.playerPid), t=TEAM[p.team];
  const list=S.matches.filter(m=>m.team===p.team&&seasonOf(m.date)===SEASON_CUR);
  const mine=m=>{if(m.status==='played'){const q=m.squad,a=m.apps[p.id];if(!q||(!q.xi.includes(p.id)&&!q.bench.includes(p.id)))return '<span class="muted">Kadroda yok</span>';return a&&a.min?`<span class="pill good">${a.min}'${a.goal?' · '+a.goal+' gol':''}</span>`:'<span class="muted">Oynamadı</span>'}
    if(DISC.susp[m.id]&&DISC.susp[m.id].has(p.id))return '<span class="pill bad">Cezalı</span>';
    const q=m.squad;return !q?'':q.xi.includes(p.id)?'<span class="pill good">İlk 11</span>':q.bench.includes(p.id)?'<span class="pill warn">Yedek</span>':'<span class="muted">Kadroda yok</span>'};
  return `<div class="card"><div class="row between"><h3 style="margin:0">${t.name} · ${SEASON_CUR} fikstürü</h3><span class="muted">${list.length} maç</span></div>
    ${recordGrid(seasonRecord(list),true)}<div style="margin-top:12px">${fixtureTable(list,{extra:mine})}</div></div>`;
}
function vMatchesPlayer(){
  if(!['up','recent','fix','table'].includes(UI.pmTab))UI.pmTab='up';
  return subTabs('pmTab',[['up','Gelecek maçlar'],['recent','Son maçlarım'],['fix','Fikstür'],['table','Puan durumu']])+(UI.pmTab==='up'?vMatchesPlayerUp():UI.pmTab==='fix'?playerFixture():UI.pmTab==='table'?playerStandings():vMatchesPlayerRecent());
}
/* Sporcu: Maçlarım › Gelecek maçlar (günü açıklananlar + tarihi bekleyenler) */
function vMatchesPlayerUp(){
  const p=byId(S.playerPid); if(!p)return '';
  const tids=pTeams(p).filter(id=>TEAM[id].dur);
  if(!tids.length)return '<div class="card empty">Takımının maç fikstürü yok.</div>';
  const up=S.matches.filter(m=>tids.includes(m.team)&&m.status!=='played'&&(m.tbd||m.date>=TODAY)).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
  const dated=up.filter(m=>!m.tbd), tbd=up.filter(m=>m.tbd);
  const title=m=>{const t=TEAM[m.team];return m.venue==='İç saha'?`${t.name} – ${esc(m.opp)}`:`${esc(m.opp)} – ${t.name}`};
  const myPill=m=>{if(DISC.susp[m.id]&&DISC.susp[m.id].has(p.id))return '<span class="pill bad">Cezalısın</span>';
    const q=m.squad;return !q?'<span class="pill neu">Kadro açıklanmadı</span>':q.xi.includes(p.id)?`<span class="pill good">İlk 11 · #${q.nums[p.id]}</span>`:q.bench.includes(p.id)?`<span class="pill warn">Yedek · #${q.nums[p.id]}</span>`:'<span class="pill neu">Kadroda değilsin</span>'};
  const myTxt=m=>{if(DISC.susp[m.id]&&DISC.susp[m.id].has(p.id))return 'Kart cezası nedeniyle bu maçta oynayamazsın.';
    const q=m.squad;return !q?'Kadro henüz açıklanmadı. Antrenörün esameyi girince burada göreceksin.':q.xi.includes(p.id)?`İlk 11'desin · forma #${q.nums[p.id]}${q.cap===p.id?' · kaptan':''}`:q.bench.includes(p.id)?`Yedek kulübesindesin · forma #${q.nums[p.id]}`:'Bu maçın kadrosunda yer almıyorsun.'};
  return `<div class="card"><h3>Gelecek maçlar</h3><div class="sumgrid">
      <div><span>Günü açıklanan</span><b>${dated.length} maç</b></div><div><span>Tarihi bekleyen</span><b>${tbd.length} maç</b></div>
      <div><span>Sıradaki</span><b>${dated[0]?dayLabel(dated[0].date)+(dated[0].time?' · '+dated[0].time:''):'—'}</b></div></div></div>
  ${dated.map(m=>`<details class="mcard"><summary><span class="fx-date" style="width:64px"><b>${fmtDs(m.date)}</b><span>${DOWS[dowOf(m.date)]}</span></span>
      <span class="grow"><b>${title(m)}</b><span class="muted" style="display:block;font-size:13px">${dayLabel(m.date)}${m.time?' · '+m.time:''} · ${m.venue}${m.place?' · '+esc(m.place):''}${m.friendly?' · hazırlık maçı':''}</span></span>
      ${m.date===TODAY?'<span class="pill warn">Bugün</span>':''}${myPill(m)}</summary>
    <div class="mbody"><div class="mine">${myTxt(m)}</div>
      ${m.meet?`<div class="muted" style="font-size:13px;margin-top:8px">Toplanma: ${esc(m.meet)}</div>`:''}
      ${m.squad&&m.squad.kit&&KITS[m.squad.kit]?`<div class="muted" style="font-size:13px;margin-top:4px">Forma: ${KITS[m.squad.kit].n}</div>`:''}</div></details>`).join('')||'<div class="card empty">Günü açıklanmış maç yok. Antrenörün maçı oluşturunca bildirim gelecek.</div>'}
  ${tbd.length?`<div class="card"><div class="row between"><h3 style="margin:0">Tarihi henüz açıklanmayan maçlar</h3><span class="muted">${tbd.length>3?'sıradaki 3 maç':''}</span></div><div class="list" style="margin-top:6px">${tbd.slice(0,3).map(m=>`<div class="li"><span class="fx-date" style="width:64px"><b>${weekLabel(m.date).split('–')[0]}</b><span>haftası</span></span><span class="grow"><b>${title(m)}</b><div class="muted" style="font-size:12.5px">${m.venue}</div></span><span class="pill warn">Tarih bekleniyor</span></div>`).join('')}</div>
    <div class="row between" style="margin-top:8px;gap:8px"><span class="muted" style="font-size:12.5px">Günü ve saati açıklanınca bildirim gelir ve maç yukarıya taşınır.</span>${tbd.length>3?`<button class="btn sm" data-act="subTab" data-k="pmTab" data-v="fix">Tüm sezon · Fikstür</button>`:''}</div></div>`:''}`;
}

/* ---------- sporcu: sezon sezon fikstür ve istatistik (v10) ---------- */
function teamAt(p,date){const h=(p.teamHistory||[]).find(h=>h.from<=date&&(!h.to||date<h.to));return h?h.team:null}
function playerFixture(){
  const p=byId(S.playerPid); if(!p)return '';
  const seasons=allSeasons(); if(!seasons.includes(UI.pfSeason))UI.pfSeason=SEASON_CUR;
  const cur=UI.pfSeason===SEASON_CUR;
  let tid,list;
  if(cur){tid=p.team;list=S.matches.filter(m=>m.team===tid&&seasonOf(m.date)===SEASON_CUR)}
  else{const arch=(S.archive||[]).filter(a=>a.season===UI.pfSeason),mine=arch.find(a=>a.apps&&a.apps[p.id]);
    tid=mine?mine.team:teamAt(p,UI.pfSeason.slice(0,4)+'-12-01');list=tid?arch.filter(a=>a.team===tid):[]}
  const sel=`<label class="row muted" style="gap:8px;font-weight:600">Sezon <select data-ch="pfSeason" aria-label="Sezon">${seasons.map(s=>`<option value="${s}" ${s===UI.pfSeason?'selected':''}>${s}${s===SEASON_CUR?' (bu sezon)':''}</option>`).join('')}</select></label>`;
  if(!tid||!TEAM[tid]||!TEAM[tid].dur)return sel+`<div class="card empty-state"><h3>${UI.pfSeason} sezonunda kulüpte maç kaydın yok</h3><p class="muted">O sezon kulübe kayıtlı değildin ya da takımın resmi maç oynamıyordu.</p></div>`;
  const played=m=>m.status?m.status==='played':true;
  const sum={apps:0,min:0,goal:0,ast:0,y:0,r:0,st:0,rts:[]};
  list.filter(played).forEach(m=>{const a=m.apps&&m.apps[p.id];if(a&&a.min){sum.apps++;sum.rts.push(mRating(m,p.id));sum.min+=a.min;sum.goal+=a.goal||0;sum.ast+=a.ast||0;sum.y+=a.y||0;sum.r+=a.r||0;if(a.min>=TEAM[tid].dur*.5)sum.st++}});
  const n=list.filter(played).length;
  const mine=m=>{if(played(m)){const a=m.apps&&m.apps[p.id];
      if(a&&a.min)return `<span class="pill good">${a.min}'${a.goal?' · '+a.goal+' gol':''}${a.ast?' · '+a.ast+' asist':''}</span>`;
      if(m.squad&&(m.squad.xi.includes(p.id)||m.squad.bench.includes(p.id)))return '<span class="muted">Oynamadı</span>';
      return '<span class="muted">Kadroda yok</span>'}
    if(DISC.susp[m.id]&&DISC.susp[m.id].has(p.id))return '<span class="pill bad">Cezalı</span>';
    const q=m.squad;return !q?'':q.xi.includes(p.id)?'<span class="pill good">İlk 11</span>':q.bench.includes(p.id)?'<span class="pill warn">Yedek</span>':'<span class="muted">Kadroda yok</span>'};
  return `${sel}
  <div class="card"><div class="row between"><h3 style="margin:0">Benim ${UI.pfSeason} istatistiklerim</h3><span class="pill neu">${TEAM[tid].name}</span></div>
    <div class="sumgrid">
      <div><span>Maç</span><b class="num">${sum.apps}<span class="muted" style="font-size:13px;font-weight:500"> / ${n}</span></b></div>
      <div><span>Dakika</span><b class="num">${TL.format(sum.min)}'</b></div>
      <div><span>Gol</span><b class="num">${sum.goal}</b></div>
      <div><span>Asist</span><b class="num">${sum.ast}</b></div>
      <div><span>Kart</span><b>${cardsHtml(sum.y,sum.r)||'0'}</b></div>
      <div><span>Maç başına dakika</span><b class="num">${sum.apps?Math.round(sum.min/sum.apps)+"'":'—'}</b></div>
    </div></div>
  <div class="card"><div class="row between"><h3 style="margin:0">${TEAM[tid].name} · ${UI.pfSeason} fikstürü</h3><span class="muted">${list.length} maç</span></div>
    ${recordGrid(seasonRecord(list),cur)}<div style="margin-top:12px">${fixtureTable(list,{extra:mine})}</div></div>`;
}

/* ---------- sporcu: sakatlık takibim (v11) ---------- */
function injuryTracker(){
  const p=byId(S.playerPid); if(!p)return '';
  const list=[...(p.injuries||[])].sort((a,b)=>b.from.localeCompare(a.from)), act=activeInj(p);
  const end=i=>i.to||TODAY;
  const firstTr=[...S.trainings,...(S.archTr||[]).filter(t=>t.pid===p.id)].reduce((m,t)=>t.date<m?t.date:m,'9999');
  const sum=(arr,f)=>arr.reduce((a,i)=>a+f(i),0);
  const days=i=>Math.max(1,Math.round((ymd(end(i))-ymd(i.from))/864e5));
  const missedTr=i=>S.trainings.filter(t=>t.date>=i.from&&t.date<=end(i)&&t.rec[p.id]&&t.rec[p.id].s!=='geldi').length+(S.archTr||[]).filter(t=>t.pid===p.id&&t.date>=i.from&&t.date<=end(i)&&t.s!=='geldi').length;
  const missedM=i=>S.matches.filter(m=>m.status==='played'&&m.date>=i.from&&m.date<=end(i)&&m.team===teamAt(p,m.date)&&!(m.apps[p.id]&&m.apps[p.id].min)).length
                  +(S.archive||[]).filter(m=>m.date>=i.from&&m.date<=end(i)&&m.team===teamAt(p,m.date)&&!(m.apps&&m.apps[p.id])).length;
  const seasons=[...new Set([...allSeasons(),...list.map(i=>seasonOf(i.from))])].sort().reverse();
  if(UI.piSeason!=='all'&&!seasons.includes(UI.piSeason))UI.piSeason=SEASON_CUR;
  const inS=(i,se)=>seasonOf(i.from)===se||seasonOf(end(i))===se;
  const selAll=UI.piSeason==='all', shown=selAll?list:list.filter(i=>inS(i,UI.piSeason));
  const season=shown;
  let activeCard;
  if(act){
    const d=days(act), left=act.exp?Math.round((ymd(act.exp)-ymd(TODAY))/864e5):null, total=act.exp?Math.max(1,Math.round((ymd(act.exp)-ymd(act.from))/864e5)):null;
    const prog=total?Math.min(100,Math.round(d/total*100)):null;
    const miss=act.exp?S.matches.filter(m=>m.team===p.team&&m.status!=='played'&&m.date>=TODAY&&m.date<=act.exp):[];
    activeCard=`<div class="card focus"><div class="row between"><span class="pill bad">Sakatsın</span><span class="muted">${fmtD(act.from)} tarihinden beri · ${d} gün</span></div>
      <h2 style="margin-top:10px">${esc(act.desc)}</h2>
      ${act.exp?`<div class="muted" style="margin-top:4px">Tahmini dönüş: <b style="color:var(--ink)">${fmtD(act.exp)}</b> · ${left>0?left+' gün kaldı':'dönüş tarihi geldi, antrenörünle konuş'}</div>
        <div class="meter" style="margin-top:12px;height:10px"><i style="width:${prog}%;background:var(--good)"></i></div><div class="muted" style="font-size:12px;margin-top:4px">İyileşme süresinin %${prog}'i geçti</div>`
        :'<div class="muted" style="margin-top:4px">Tahmini dönüş tarihi henüz belirlenmedi.</div>'}
      ${miss.length?`<div class="muted" style="font-size:12px;font-weight:700;margin-top:14px">BU SÜREDE KAÇIRACAĞIN MAÇLAR</div>${miss.map(m=>`<div class="li" style="padding:6px 0"><span class="grow">${esc(m.opp)} <span class="muted">· ${m.venue}</span></span><span class="muted">${dayLabel(m.date)}</span></div>`).join('')}`:''}
    </div>`;
  } else {
    const last=list.find(i=>i.to);
    activeCard=`<div class="card row between"><div><span class="pill good">Sağlıklısın</span><div class="muted" style="margin-top:8px">${last?`Son sakatlığından (${esc(last.desc)}) ${fmtD(last.to)} tarihinde döndün · ${Math.round((ymd(TODAY)-ymd(last.to))/864e5)} gündür sakatlıksız`:'Kayıtlı bir sakatlığın yok.'}</div></div></div>`;
  }
  return `${activeCard}
  <div class="card"><div class="row between" style="flex-wrap:wrap;gap:10px"><h3 style="margin:0">${selAll?'Tüm sezonlar':UI.piSeason+(UI.piSeason===SEASON_CUR?' · bu sezon':' sezonu')}</h3>
    <label class="row muted" style="gap:8px;font-weight:600">Sezon <select data-ch="piSeason" aria-label="Sezon"><option value="all" ${selAll?'selected':''}>Tüm sezonlar</option>${seasons.map(se=>`<option value="${se}" ${se===UI.piSeason?'selected':''}>${se}${se===SEASON_CUR?' (bu sezon)':''}</option>`).join('')}</select></label></div>
    <div class="sumgrid" style="margin-top:12px">
    <div><span>Sakatlık</span><b class="num">${season.length}</b></div>
    <div><span>Sakat geçen gün</span><b class="num">${sum(season,days)}</b></div>
    <div><span>Kaçırılan idman</span><b class="num">${season.some(i=>end(i)>=firstTr)?sum(season.filter(i=>end(i)>=firstTr),missedTr):'—'}</b></div>
    <div><span>Kaçırılan maç</span><b class="num">${sum(season,missedM)}</b></div></div>
    ${!selAll&&!season.some(i=>end(i)>=firstTr)&&season.length?'<div class="muted" style="font-size:12px;margin-top:8px">Bu sezon için idman kaydı bulunmadığından kaçırılan idman gösterilmiyor.</div>':''}</div>
  <div class="card"><h3>Sezon sezon karşılaştırma</h3><div class="list">${seasons.map(se=>{const l=list.filter(i=>inS(i,se)),d=sum(l,days),mx=Math.max(1,...seasons.map(x=>sum(list.filter(i=>inS(i,x)),days)));
      return `<button class="li" style="width:100%;text-align:left;background:${se===UI.piSeason?'var(--soft,rgba(0,0,0,.04))':'none'};border:0;cursor:pointer;font:inherit;color:inherit" data-act="subTab" data-k="piSeason" data-v="${se}">
        <span style="width:84px;font-weight:700">${se}</span>
        <span class="grow"><div class="meter" style="height:8px"><i style="width:${Math.round(d/mx*100)}%;background:${l.length?'var(--bad)':'var(--good)'}"></i></div>
          <div class="muted" style="font-size:12px;margin-top:4px">${l.length?`${l.length} sakatlık · ${sum(l,missedM)} maç kaçırıldı`:'Sakatlık yok'}</div></span>
        <b class="num" style="white-space:nowrap">${d} gün</b></button>`}).join('')}</div></div>
  <div class="card"><h3>${selAll?'Sakatlık geçmişim':'Bu sezondaki sakatlıklarım'}</h3>${shown.length?`<div class="list">${shown.map(i=>`<div class="li" style="align-items:flex-start">
      <span class="${i.to?'pill good':'pill bad'}" style="margin-top:2px">${i.to?'İyileşti':'Devam ediyor'}</span>
      <span class="grow"><b>${esc(i.desc)}</b><div class="muted" style="font-size:12.5px">${fmtD(i.from)} – ${i.to?fmtD(i.to):'devam ediyor'} · ${seasonOf(i.from)} sezonu</div>
        <div class="muted" style="font-size:12.5px">${end(i)>=firstTr?missedTr(i)+' idman · ':''}${missedM(i)} maç kaçırıldı</div></span>
      <b class="num" style="white-space:nowrap">${days(i)} gün</b></div>`).join('')}</div>`:`<div class="muted">${selAll?'Kayıtlı sakatlık yok.':'Bu sezon sakatlık yaşamadın.'}</div>`}</div>
  <div class="lockbox">Sakatlık kayıtlarını antrenörün girer. Bir ağrın ya da sakatlığın varsa antrenörüne haber ver.</div>`;
}
function vDev(){
  if(UI.role==='player')return subTabs('pdTab',[['dev','Gelişimim'],['inj','Sakatlık takibim']])+(UI.pdTab==='inj'?injuryTracker():vDevVeli());
  if(UI.role==='veli')return vDevVeli();
  if(UI.gMode==='test')return vTestSheet();
  const mt=myTeams(); if(!mt.includes(UI.gTeam))UI.gTeam=mt[0];
  if(!UI.gTeam)return '<div class="empty">Sana atanmış takım yok.</div>';
  return `${UI.role==='admin'?'<div class="lockbox">Test sonuçları ve gelişim karneleri antrenörler tarafından girilir. Bu sayfa sadece görüntüleme içindir.</div>':''}
  <div class="tabs">${myTeamObjs().map(t=>`<button class="${UI.gTeam===t.id?'on':''}" data-act="gTeam" data-t="${t.id}">${t.name}</button>`).join('')}</div>
  <div class="seg" style="align-self:flex-start">${[['test','Test sonuçları'],['rep','Gelişim karneleri']].map(([k,n])=>`<button class="${UI.gTab===k?'on geldi':''}" data-act="gTab" data-t="${k}">${n}</button>`).join('')}</div>
  ${UI.gTab==='rep'?repList(UI.gTeam):testView(UI.gTeam)}`;
}


/* ---------- maç sonu oyuncu puanları ve sporcu puanları (v11) ---------- */
const isRated=m=>!!(m&&m.ratings&&Object.keys(m.ratings).length);
const mRating=(m,pid)=>m.ratings&&m.ratings[pid]?m.ratings[pid].p:(m.apps&&m.apps[pid]&&m.apps[pid].rt)||null;
const rtCls=v=>v>=8?'good':v>=6?'neu':'warn';
const rtPill=v=>v?`<span class="pill ${rtCls(v)}" title="Antrenör puanı">${v}/10</span>`:'';
const avgOf=arr=>{const a=arr.filter(x=>x);return a.length?(a.reduce((x,y)=>x+y,0)/a.length):null};
const fmtAvg=v=>v==null?'—':v.toFixed(1).replace('.',',');
function mrIds(m){if(!m||!m.squad)return[];const apps=m.apps||{};return [...m.squad.xi,...m.squad.bench].filter(id=>apps[id]&&apps[id].min>0)}
function startMRate(id){const m=S.matches.find(x=>x.id===id);if(!m)return;UI.view='matches';UI.mMode='mrate';UI.mr={id,rec:JSON.parse(JSON.stringify(m.ratings||{}))};render()}
function vMatchRateSheet(){
  const r=UI.mr,m=S.matches.find(x=>x.id===r.id),t=TEAM[m.team],ids=mrIds(m);NUMS=m.squad?m.squad.nums:null;
  const done=ids.filter(id=>r.rec[id]&&r.rec[id].p).length;
  return `<div class="card"><div class="row between"><button class="btn sm" data-act="mrBack">← Geri</button><span class="pill lock">Sadece antrenör & yönetici görür</span></div>
    <h2 style="margin-top:12px">Maç puanları · ${t.name} ${m.us} – ${m.them} ${esc(m.opp)}</h2>
    <div class="muted" style="margin-top:4px">${fmtD(m.date)} · ${m.venue} · oyuna giren ${ids.length} oyuncu</div></div>
  <div class="card" style="padding:4px 16px">
    ${ids.map(id=>{const p=byId(id),a=m.apps[id],x=r.rec[id]||{},st=[`${a.min}'`];if(a.goal)st.push(a.goal+' gol');if(a.ast)st.push(a.ast+' asist');if(a.y)st.push('sarı kart');if(a.r)st.push('kırmızı kart');
      return `<div class="rrow">${p?av(p,40):''}<div style="min-width:0"><b>${nmFull(id)}</b><div class="muted" style="font-size:12.5px">${m.squad.xi.includes(id)?'İlk 11':'Yedekten'} · ${st.join(' · ')}</div></div>
      <select data-ch="mrPerf" data-id="${id}" aria-label="${p?esc(pName(p)):''} maç puanı"><option value="">Puan</option>${[10,9,8,7,6,5,4,3,2,1].map(n=>`<option value="${n}" ${x.p==n?'selected':''}>${n} / 10</option>`).join('')}</select>
      <input type="text" placeholder="Not (isteğe bağlı)" value="${esc(x.n||'')}" data-ch="mrNote" data-id="${id}" aria-label="${p?esc(pName(p)):''} not"></div>`}).join('')||'<div class="empty">Bu maçta oyuna giren oyuncu yok.</div>'}
  </div>
  <div class="actionbar"><span class="num" id="mrCount"><b>${done}</b> / ${ids.length} puanlandı</span><button class="btn gold" data-act="mrSave">Puanları kaydet</button></div>`;
}
function myScores(p){
  const ms=S.matches.filter(m=>m.status==='played'&&seasonOf(m.date)===SEASON_CUR&&mRating(m,p.id)).sort((a,b)=>b.date.localeCompare(a.date));
  const ts=S.trainings.filter(t=>t.date<=TODAY&&seasonOf(t.date)===SEASON_CUR&&t.rec[p.id]&&t.rec[p.id].p).sort((a,b)=>b.date.localeCompare(a.date));
  return {ms,ts,mAvg:avgOf(ms.map(m=>mRating(m,p.id))),tAvg:avgOf(ts.map(t=>t.rec[p.id].p))};
}
const sparkBars=vals=>`<div class="sparkbars" aria-hidden="true">${vals.slice(0,8).reverse().map(v=>`<i style="height:${v*10}%;background:var(--${v>=8?'good':v>=6?'muted':'warn'})" title="${v}/10"></i>`).join('')}</div>`;
function scoreCard(p){
  const {ms,ts,mAvg,tAvg}=myScores(p), lastM=ms[0], lastT=ts[0];
  return `<div class="card"><h3>Puanlarım <span class="muted" style="font-size:13px;font-weight:500">· ${SEASON_CUR} sezonu</span></h3><div class="grid g2e" style="gap:12px">
    <div class="scorebox"><div class="muted" style="font-size:12px;font-weight:700">MAÇ PUANI ORTALAMAM</div><div class="row between" style="align-items:flex-end;margin:6px 0"><b class="num" style="font-size:30px">${fmtAvg(mAvg)}</b>${sparkBars(ms.map(m=>mRating(m,p.id)))}</div>
      <div class="muted" style="font-size:12.5px">${lastM?`Son maç: ${esc(lastM.opp)} · <b style="color:var(--ink)">${mRating(lastM,p.id)}/10</b> · ${ms.length} maçta puan aldın`:'Henüz puan verilmiş maçın yok'}</div></div>
    <div class="scorebox"><div class="muted" style="font-size:12px;font-weight:700">İDMAN PUANI ORTALAMAM</div><div class="row between" style="align-items:flex-end;margin:6px 0"><b class="num" style="font-size:30px">${fmtAvg(tAvg)}</b>${sparkBars(ts.map(t=>t.rec[p.id].p))}</div>
      <div class="muted" style="font-size:12.5px">${lastT?`Son idman: ${fmtD(lastT.date)} · <b style="color:var(--ink)">${lastT.rec[p.id].p}/10</b> · ${ts.length} idmanda puan aldın`:'Henüz puanlanan idmanın yok'}</div></div>
  </div><div class="muted" style="font-size:12px;margin-top:10px">Puanları antrenörün 1–10 arası verir. Son 8 puanın çubuklarla gösterilir.</div></div>`;
}


/* ---------- sporcu: son / geçmiş idmanlarım (v12) ---------- */
function vTrainingPlayer(){
  if(!['up','recent','hist'].includes(UI.ptTab))UI.ptTab='up';
  return subTabs('ptTab',[['up','Gelecek idmanlar'],['recent','Son idmanlarım'],['hist','Geçmiş idmanlarım']])+(UI.ptTab==='up'?trPlayerUp():UI.ptTab==='hist'?trPlayerHist():trPlayerRecent());
}
/* Sporcu: İdmanlarım › Gelecek idmanlar (yalnızca bu haftanın kalan idmanları) */
function trPlayerUp(){
  const p=byId(S.playerPid); if(!p)return '';
  const tids=pTeams(p), t0=ymd(TODAY), w=(new Date(t0).getUTCDay()+6)%7, sun=iso(t0+(6-w)*864e5);
  const ts=S.trainings.filter(t=>tids.includes(t.team)&&t.date>=TODAY&&t.date<=sun).sort((a,b)=>(a.date+(a.time||trTime(a.team,a.date))).localeCompare(b.date+(b.time||trTime(b.team,b.date))));
  const nx=S.trainings.filter(t=>tids.includes(t.team)&&t.date>sun).sort((a,b)=>a.date.localeCompare(b.date))[0];
  return `<div class="card"><div class="row between"><h3 style="margin:0">Bu hafta · ${weekLabel(TODAY)}</h3><span class="muted">${ts.length} idman</span></div>
    <div class="muted" style="font-size:13px;margin-top:6px">Bu haftanın kalan idmanları gösterilir. Gelecek haftanın programı antrenörün belirleyince burada görünür.</div></div>
  ${ts.map(t=>{const r=t.rec&&t.rec[p.id],done=hasAtt(t)&&r,tm=t.time||trTime(t.team,t.date);
    return `<details class="mcard"><summary><span class="fx-date" style="width:64px"><b>${fmtDs(t.date)}</b><span>${DOWS[dowOf(t.date)]}</span></span>
        <span class="grow"><b>${TEAM[t.team].name} idmanı</b><span class="muted" style="display:block;font-size:13px">${dayLabel(t.date)}${tm?' · '+tm:''}${t.place?' · '+esc(t.place):''}${t.focus?' · '+t.focus:''}${t.dur?' · '+t.dur+' dk':''}</span></span>
        ${done?stPill(r.s):t.date===TODAY?'<span class="pill warn">Bugün</span>':''}</summary>
      <div class="mbody">${t.note?`<div class="mine">Not: ${esc(t.note)}</div>`:''}
        <div class="muted" style="font-size:12px;font-weight:700;margin-top:${t.note?12:0}px">İDMANDA NE ÇALIŞILACAK</div>${planList(t.plan)||'<div class="muted" style="font-size:13px;margin-top:4px">Antrenör henüz idman planını girmedi.</div>'}</div></details>`}).join('')||`<div class="card empty">Bu hafta başka idman yok.${nx?` Sıradaki idman: ${fullDay(nx.date)}${(nx.time||trTime(nx.team,nx.date))?' · '+(nx.time||trTime(nx.team,nx.date)):''}.`:''}</div>`}`;
}
function myTrRows(p,season){
  if(season===SEASON_CUR)return S.trainings.filter(t=>seasonOf(t.date)===SEASON_CUR&&t.date<=TODAY&&hasAtt(t)&&t.rec[p.id]).map(t=>{const s=trSum(t),r=t.rec[p.id];return {date:t.date,team:t.team,focus:t.focus,s:r.s,p:r.p||null,a:s.a,n:s.n,avg:s.avg||null}});
  return (S.archTr||[]).filter(t=>t.season===season&&t.pid===p.id).map(t=>({date:t.date,team:t.team,focus:t.focus,s:t.s,p:t.p||null,a:t.a,n:t.n,avg:t.avg}));
}
function trPlayerHist(){
  const p=byId(S.playerPid); if(!p)return '';
  const seasons=allSeasons(); if(!seasons.includes(UI.ptSeason))UI.ptSeason=SEASON_CUR;
  const rows=myTrRows(p,UI.ptSeason).sort((a,b)=>b.date.localeCompare(a.date));
  const sel=`<label class="row muted" style="gap:8px;font-weight:600">Sezon <select data-ch="ptSeason" aria-label="Sezon">${seasons.map(s=>`<option value="${s}" ${s===UI.ptSeason?'selected':''}>${s}${s===SEASON_CUR?' (bu sezon)':''}</option>`).join('')}</select></label>`;
  if(!rows.length)return sel+`<div class="card empty-state"><h3>${UI.ptSeason} sezonunda idman kaydın yok</h3><p class="muted">O sezon kulübe kayıtlı değildin ya da idman kaydı tutulmadı.</p></div>`;
  const c=k=>rows.filter(r=>r.s===k).length, g=c('geldi'), tAvg=avgOf(rows.map(r=>r.avg)), mAvg=avgOf(rows.map(r=>r.p));
  const teams=[...new Set(rows.map(r=>r.team))].map(t=>TEAM[t]?TEAM[t].name:t).join(', ');
  const months=[];rows.forEach(r=>{const ym=r.date.slice(0,7);let m=months.find(x=>x.ym===ym);if(!m)months.push(m={ym,rows:[]});m.rows.push(r)});
  const focus={};rows.filter(r=>r.s==='geldi').forEach(r=>focus[r.focus]=(focus[r.focus]||0)+1);
  return `${sel}
  <div class="card"><div class="row between"><h3 style="margin:0">Benim ${UI.ptSeason} idman özetim</h3><span class="pill neu">${teams}</span></div>
    <div class="sumgrid" style="margin-top:12px">
      <div><span>Katılım</span><b class="num">${g} / ${rows.length} · %${pct(g,rows.length)}</b></div>
      <div><span>İzinli</span><b class="num">${c('izinli')}</b></div>
      <div><span>Gelmedi</span><b class="num">${c('gelmedi')}</b></div>
    </div></div>
  <div class="card"><h3>Ay ay katılım</h3><div class="list">${months.map(m=>{const gg=m.rows.filter(r=>r.s==='geldi').length,pc=pct(gg,m.rows.length),ap=avgOf(m.rows.map(r=>r.p));const [y,mo]=m.ym.split('-').map(Number);
      return `<div class="li"><span style="width:84px;font-weight:700">${MNS[mo-1]} ${y}</span><span class="grow"><div class="meter" style="height:8px"><i style="width:${pc}%;background:${attColor(pc)}"></i></div><div class="muted" style="font-size:12px;margin-top:4px">${gg}/${m.rows.length} idman · %${pc}</div></span><b class="num" style="min-width:48px;text-align:right">%${pc}</b></div>`}).join('')}</div></div>
  ${Object.keys(focus).length?`<div class="card"><h3>Katıldığın idmanların odağı</h3><div class="row" style="gap:6px;flex-wrap:wrap">${Object.entries(focus).sort((a,b)=>b[1]-a[1]).map(([f,n])=>`<span class="pill neu">${f} · ${n}</span>`).join('')}</div></div>`:''}
  <div class="card"><div class="row between"><h3 style="margin:0">Tüm idmanlarım</h3><span class="muted">${rows.length} idman</span></div>
    <div class="tbl-wrap" style="margin-top:8px"><table><thead><tr><th>Tarih</th><th>Odak</th><th>Durum</th><th class="r">Takım katılımı</th></tr></thead><tbody>
    ${rows.map(r=>`<tr><td style="white-space:nowrap">${fmtD(r.date)} <span class="muted">${DOWS[dowOf(r.date)]}</span></td><td>${r.focus}</td><td>${stPill(r.s)}</td><td class="r muted">${r.a}/${r.n}</td></tr>`).join('')}
    </tbody></table></div></div>
`;
}


/* ---------- puan durumu (v13) ---------- */
const LEAGUE_OPP=['Kuzeykent Gençlik','Yeşilvadi SK','Çınaraltı Spor','Karaağaç Gücü','Gölkıyı FK','Tepeüstü SK','Akçalı Gençlik','Söğütlü Spor'];
const LEAGUE_NAME={a:'Amatör Süper Lig · 3. Grup',u19:'U19 Ligi · 2. Grup',u18:'U18 Ligi · 2. Grup',u15:'U15 Ligi · 4. Grup'};
const ourName=tid=>clubName()+(tid==='a'?'':' '+TEAM[tid].name);
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function mulb(a){return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
function leagueTable(tid,season){
  const cur=season===SEASON_CUR;
  const ms=(cur?S.matches.filter(m=>m.team===tid&&m.status==='played'&&!m.friendly&&seasonOf(m.date)===season):(S.archive||[]).filter(a=>a.team===tid&&a.season===season)).sort((a,b)=>a.date.localeCompare(b.date));
  const us=ourName(tid), teams=[us,...LEAGUE_OPP], rnd=mulb(hashStr(season+'|'+tid));
  const str={};LEAGUE_OPP.forEach(o=>str[o]=.75+rnd()*.9);
  const pois=l=>{let L=Math.exp(-l),k=0,p=1;do{k++;p*=rnd()}while(p>L);return k-1};
  const R={};teams.forEach(t=>R[t]={t,o:0,g:0,b:0,m:0,ag:0,yg:0,form:[],me:t===us});
  const add=(a,b,ga,gb)=>{[[a,ga,gb],[b,gb,ga]].forEach(([t,x,y])=>{const r=R[t];r.o++;r.ag+=x;r.yg+=y;const res=x>y?'G':x<y?'M':'B';if(res==='G')r.g++;else if(res==='M')r.m++;else r.b++;r.form.push(res)})};
  ms.forEach((m,i)=>{
    const opp=LEAGUE_OPP.includes(m.opp)?m.opp:LEAGUE_OPP[i%LEAGUE_OPP.length];
    add(us,opp,m.us,m.them);
    const rest=LEAGUE_OPP.filter(o=>o!==opp);rest.splice(i%rest.length,1);
    for(let k=rest.length-1;k>0;k--){const j=Math.floor(rnd()*(k+1));[rest[k],rest[j]]=[rest[j],rest[k]]}
    for(let k=0;k+1<rest.length;k+=2){const a=rest[k],b=rest[k+1];add(a,b,pois(1.45*str[a]/str[b]**.6),pois(1.2*str[b]/str[a]**.6))}
  });
  const rows=Object.values(R).map(r=>({...r,av:r.ag-r.yg,p:r.g*3+r.b}));
  rows.sort((a,b)=>b.p-a.p||b.av-a.av||b.ag-a.ag||a.t.localeCompare(b.t,'tr'));
  return {rows,played:ms.length};
}
function formDots(f){return `<span class="form5">${f.slice(-5).map(x=>`<i class="f${x}" title="${x==='G'?'Galibiyet':x==='M'?'Mağlubiyet':'Beraberlik'}">${x}</i>`).join('')}</span>`}
function standingsCard(tid,season){
  const {rows,played}=leagueTable(tid,season), n=rows.length, me=rows.findIndex(r=>r.me)+1;
  if(!played)return `<div class="card"><h3>${TEAM[tid].name} · ${LEAGUE_NAME[tid]||'Lig'}</h3><div class="muted">${season} sezonunda henüz oynanan maç yok.</div></div>`;
  return `<div class="card"><div class="row between" style="flex-wrap:wrap;gap:8px"><div><h3 style="margin:0">${TEAM[tid].name} · ${LEAGUE_NAME[tid]||'Lig'}</h3><div class="muted" style="font-size:13px">${season} · ${played}. hafta sonu</div></div>
      <span class="pill ${me<=2?'good':me>n-2?'bad':'neu'}">${me}. sıradayız · ${rows[me-1].p} puan</span></div>
    <div class="tbl-wrap" style="margin-top:10px"><table class="lg"><thead><tr><th class="r">#</th><th>Takım</th><th class="r">O</th><th class="r">G</th><th class="r">B</th><th class="r">M</th><th class="r hide-s">AG</th><th class="r hide-s">YG</th><th class="r">Av</th><th class="r">P</th><th class="hide-s">Son 5</th></tr></thead><tbody>
    ${rows.map((r,i)=>`<tr class="${r.me?'me':''}"><td class="r"><span class="pos ${i<2?'up':i>=n-2?'down':''}">${i+1}</span></td><td style="font-weight:${r.me?800:500}">${esc(r.t)}</td><td class="r">${r.o}</td><td class="r">${r.g}</td><td class="r">${r.b}</td><td class="r">${r.m}</td><td class="r hide-s">${r.ag}</td><td class="r hide-s">${r.yg}</td><td class="r">${r.av>0?'+':''}${r.av}</td><td class="r"><b>${r.p}</b></td><td class="hide-s">${formDots(r.form)}</td></tr>`).join('')}
    </tbody></table></div>
    <div class="row muted" style="gap:14px;font-size:12px;margin-top:10px;flex-wrap:wrap"><span><i class="lgkey up"></i>Üst lige yükselme</span><span><i class="lgkey down"></i>Düşme hattı</span><span>O: oynanan · Av: averaj · P: puan</span></div></div>`;
}
function standingsView(tids,key){
  const seasons=allSeasons(); if(!seasons.includes(UI[key]))UI[key]=SEASON_CUR;
  return `<label class="row muted" style="gap:8px;font-weight:600">Sezon <select data-ch="lgSeason" data-k="${key}" aria-label="Sezon">${seasons.map(s=>`<option value="${s}" ${s===UI[key]?'selected':''}>${s}${s===SEASON_CUR?' (bu sezon)':''}</option>`).join('')}</select></label>
  ${tids.filter(t=>TEAM[t]&&TEAM[t].dur).map(t=>standingsCard(t,UI[key])).join('')||'<div class="card empty">Lig maçı oynayan takımın yok.</div>'}
  <div class="muted" style="font-size:12px">Bizim maçlarımız antrenörün girdiği sonuçlardan hesaplanır. Diğer takımların sonuçları gerçek sistemde federasyon/ASKF sonuç listesinden alınır; prototipte örnek sonuçlar kullanılıyor.</div>`;
}
function playerStandings(){
  const p=byId(S.playerPid); if(!p)return '';
  const se=allSeasons().includes(UI.plgSeason)?UI.plgSeason:SEASON_CUR;
  let tid=p.team;
  if(se!==SEASON_CUR){const mine=(S.archive||[]).find(a=>a.season===se&&a.apps&&a.apps[p.id]);tid=mine?mine.team:teamAt(p,se.slice(0,4)+'-12-01')}
  return standingsView(tid?[tid]:[],'plgSeason');
}


/* ---------- antrenör: geçmiş sezon seçimi (v13) ---------- */
function chSeasonSel(){
  const seasons=allSeasons(); if(!seasons.includes(UI.chSeason))UI.chSeason=SEASON_CUR;
  return `<div class="row between" style="flex-wrap:wrap;gap:10px"><label class="row muted" style="gap:8px;font-weight:600">Sezon <select data-ch="chSeason" aria-label="Sezon">${seasons.map(s=>`<option value="${s}" ${s===UI.chSeason?'selected':''}>${s}${s===SEASON_CUR?' (bu sezon)':''}</option>`).join('')}</select></label>
    ${UI.chSeason!==SEASON_CUR?'<span class="pill neu">Geçmiş sezon · sadece görüntüleme</span>':''}</div>`;
}
function trHistory(){
  const sel=chSeasonSel(); if(UI.chSeason===SEASON_CUR)return sel+trHistoryCur();
  const ts=histTeams(), list=(S.archTeamTr||[]).filter(t=>t.season===UI.chSeason&&ts.includes(t.team)).sort((a,b)=>b.date.localeCompare(a.date)||a.team.localeCompare(b.team));
  const sumCards=ts.filter(id=>TEAM[id]).map(id=>{const l=list.filter(t=>t.team===id);if(!l.length)return '';const a=l.reduce((x,t)=>x+t.a,0),n=l.reduce((x,t)=>x+t.n,0),pc=pct(a,n);
    const best=[...l].sort((x,y)=>pct(y.a,y.n)-pct(x.a,x.n))[0];
    return `<div class="card"><div class="row between"><h3 style="margin:0">${TEAM[id].name} · ${UI.chSeason} idmanları</h3><span class="pill ${attClass(pc)}">Ort. katılım %${pc}</span></div>
      <div class="sumgrid" style="margin-top:12px"><div><span>İdman sayısı</span><b class="num">${l.length}</b></div><div><span>Ort. katılım</span><b class="num">${(a/l.length).toFixed(1).replace('.',',')} / ${Math.round(n/l.length)}</b></div>
      <div><span>Ort. idman puanı</span><b class="num">${fmtAvg(avgOf(l.map(t=>t.avg)))}</b></div><div><span>En yüksek katılım</span><b class="num">%${pct(best.a,best.n)} <span class="muted" style="font-size:12px;font-weight:500">${fmtDs(best.date)}</span></b></div></div></div>`}).join('');
  return sel+histTeamFilter()+(list.length?sumCards+`<div class="card"><div class="tbl-wrap"><table><thead><tr><th>Tarih</th><th>Takım</th><th>Odak</th><th class="r">Katılım</th><th class="r">İzinli</th><th class="r">Ort. puan</th></tr></thead><tbody>
    ${list.slice(0,150).map(t=>`<tr><td style="white-space:nowrap">${fmtD(t.date)} <span class="muted">${DOWS[dowOf(t.date)]}</span></td><td><b>${TEAM[t.team].name}</b></td><td>${t.focus}</td><td class="r"><span class="pill ${attClass(pct(t.a,t.n))}">${t.a}/${t.n}</span></td><td class="r">${t.izin}</td><td class="r">${fmtAvg(t.avg)}</td></tr>`).join('')}
    </tbody></table></div><div class="muted" style="font-size:12.5px;margin-top:6px">${list.length>150?'Son 150 idman gösteriliyor · ':''}Geçmiş sezon kayıtları arşivdedir; değiştirilemez.</div></div>`:'<div class="card empty">Bu sezon için idman kaydı yok.</div>');
}
function mHistory(){
  const sel=chSeasonSel(); if(UI.chSeason===SEASON_CUR)return sel+mHistoryCur();
  const ts=histTeams().filter(id=>TEAM[id]&&TEAM[id].dur), arch=S.archive||[];
  const list=arch.map((m,i)=>({m,i})).filter(({m})=>m.season===UI.chSeason&&ts.includes(m.team)).sort((a,b)=>b.m.date.localeCompare(a.m.date));
  const sums=ts.map(id=>{const l=list.filter(x=>x.m.team===id).map(x=>x.m);if(!l.length)return '';const r=seasonRecord(l);
    const sc={};l.forEach(m=>{for(const pid in m.apps||{}){const a=m.apps[pid];if(a.goal)sc[pid]=(sc[pid]||0)+a.goal}});const top=Object.entries(sc).sort((a,b)=>b[1]-a[1]).slice(0,3);
    return `<div class="card"><h3>${TEAM[id].name} · ${UI.chSeason}</h3>${recordGrid(r,false)}${top.length?`<div class="muted" style="font-size:13px;margin-top:10px">Gol krallığı: ${top.map(([pid,g])=>`<b style="color:var(--ink)">${byId(pid)?esc(pName(byId(pid))):'?'}</b> ${g}`).join(' · ')}</div>`:''}</div>`}).join('');
  return sel+histTeamFilter()+(list.length?sums+`<div class="card">${list.map(({m,i})=>{const t=TEAM[m.team],[,mo,d]=m.date.split('-').map(Number),res=m.us>m.them?'good':m.us<m.them?'bad':'neu';
    return `<div class="fx"><div class="fx-date"><b>${d} ${MNS[mo-1]}</b><span>${DOWS[dowOf(m.date)]}</span></div>
      <div class="grow" style="min-width:180px"><b>${t.name}</b> <span class="muted">vs</span> <b>${esc(m.opp)}</b><div class="muted" style="font-size:13px">${m.venue} · ${Object.keys(m.apps||{}).length} oyuncu forma giydi</div></div>
      <span class="pill ${res}">${m.us} - ${m.them}</span><div class="tact"><button class="btn sm" data-act="aDetail" data-i="${i}">İncele</button></div></div>`}).join('')}
    <div class="muted" style="font-size:12.5px;margin-top:6px">Geçmiş sezon maçları arşivdedir; değiştirilemez.</div></div>`:'<div class="card empty">Bu sezon için maç kaydı yok.</div>');
}
function archMatchDetail(m){
  const ids=Object.keys(m.apps||{}).sort((a,b)=>m.apps[b].min-m.apps[a].min);
  return `<div class="card"><div class="board"><div><span>${TEAM[m.team].name}</span></div><b class="num">${m.us} – ${m.them}</b><div><span>${esc(m.opp)}</span></div></div>
    <div class="muted" style="text-align:center">${fmtD(m.date)} ${m.time||''} · ${m.venue} · ${m.season} sezonu</div></div>
  <div class="card"><h3>Oyuncu istatistikleri ve puanlar</h3><div class="tbl-wrap"><table><thead><tr><th>Oyuncu</th><th class="r">Dakika</th><th class="r">Gol</th><th class="r">Asist</th><th>Kart</th><th class="r">Puan</th></tr></thead><tbody>
  ${ids.map(id=>{const a=m.apps[id];return `<tr><td>${nmFull(id)}${a.min<TEAM[m.team].dur*.5?' <span class="muted" style="font-size:12px">(yedekten)</span>':''}</td><td class="r">${a.min}'</td><td class="r">${a.goal||''}</td><td class="r">${a.ast||''}</td><td>${cardsHtml(a.y,a.r)}</td><td class="r">${a.rt?rtPill(a.rt):'—'}</td></tr>`}).join('')}
  </tbody></table></div><div class="muted" style="font-size:12.5px;margin-top:6px">Arşivlenmiş sezon kaydı · değiştirilemez.</div></div>`;
}


/* ---------- takımlara oyuncu ekleme (v14) ---------- */
function teamRoster(t){
  const ps=teamPlayers(t.id).sort((a,b)=>POS.indexOf(a.pos)-POS.indexOf(b.pos)||byName(a,b));
  return `<details class="roster" ${UI.openRoster===t.id?'open':''}><summary class="row between"><span class="muted" style="font-size:12px;font-weight:700">OYUNCULAR (${ps.length})</span><button type="button" class="btn sm pri" data-act="tpAdd" data-t="${t.id}">+ Oyuncu ekle</button></summary>
    <div class="list" style="margin-top:6px">${ps.map(p=>{const ot=pTeams(p).filter(x=>x!==t.id);return `<div class="li" style="padding:6px 0">${av(p,28)}<span class="grow"><b style="font-size:14px">${esc(pName(p))}</b> <span class="muted" style="font-size:12px">· ${p.pos} · ID ${p.code}${p.team===t.id&&ot.length?' · ana takımı':''}${ot.length?' · ayrıca '+ot.map(x=>TEAM[x].name).join(', '):''}</span></span>
      <button class="x" style="font-size:18px" data-act="tpRemove" data-p="${p.id}" data-t="${t.id}" aria-label="${esc(pName(p))} takımdan çıkar" title="Takımdan çıkar">${UI.pendDel===p.id+'|'+t.id?'<span class="pill bad" style="font-size:11px">Onayla</span>':'×'}</button></div>`}).join('')||'<div class="muted" style="font-size:13px">Bu takımda oyuncu yok.</div>'}</div></details>`;
}
function tpAddForm(tid){
  const t=TEAM[tid], cand=S.players.filter(p=>!inTeam(p,tid)).sort((a,b)=>(pTeams(a).length?1:0)-(pTeams(b).length?1:0)||byName(a,b));
  return `<form id="tpform" data-t="${tid}">
    <input type="text" class="search" placeholder="İsim veya ID ara" aria-label="Oyuncu ara" oninput="const q=this.value.toLocaleLowerCase('tr');document.querySelectorAll('#tpform .tprow').forEach(r=>r.style.display=r.dataset.s.includes(q)?'':'none')" style="width:100%;margin-bottom:10px">
    <div class="list">${cand.map(p=>{const ts=pTeams(p);return `<label class="li tprow" data-s="${esc((pName(p)+' '+p.code).toLocaleLowerCase('tr'))}" style="cursor:pointer;padding:8px 0"><input type="checkbox" name="p_${p.id}" style="width:20px;height:20px">${av(p,32)}<span class="grow"><b>${esc(pName(p))}</b><div class="muted" style="font-size:12.5px">ID ${p.code} · ${p.pos} · ${age(p.birth)} yaş · doğum yılı ${p.birth.slice(0,4)}</div></span>${ts.length?`<span class="pill neu">${ts.map(x=>TEAM[x].name).join(', ')}</span>`:'<span class="pill warn">Takımsız</span>'}</label>`}).join('')||'<div class="empty">Eklenebilecek oyuncu yok.</div>'}</div>
    <div class="row between" style="margin-top:14px;position:sticky;bottom:-16px;background:var(--surface);padding:12px 0;border-top:1px solid var(--line)"><span class="muted" style="font-size:13px">Başka takımda olan oyuncu o takımdan çıkmaz; iki takımda birden yer alır.</span><button class="btn pri" type="submit">${esc(t.name)} takımına ekle</button></div></form>`;
}
function addToTeam(p,tid){
  if(inTeam(p,tid))return;
  p.teams=[...new Set([...(p.teams||[]),tid])];
  if(!p.team||p.team==='none'){p.team=tid}
  p.teamHistory=p.teamHistory||[];p.teamHistory.push({team:tid,from:TODAY,to:null});
}
function removeFromTeam(p,tid){
  p.teams=(p.teams||[]).filter(x=>x!==tid);
  if(p.team===tid)p.team=p.teams[0]||'none';
  (p.teamHistory||[]).filter(h=>h.team===tid&&!h.to).forEach(h=>h.to=TODAY);
}


/* ---------- antrenör: idman ve maç oluşturma, bildirimler (v15) ---------- */
function weekLabel(d){const t=ymd(d),w=(new Date(t).getUTCDay()+6)%7,mon=iso(t-w*864e5),sun=iso(t+(6-w)*864e5);return `${fmtDs(mon)}–${fmtDs(sun)}`}
function notify(team,kind,title,text){
  S.notifs=S.notifs||[];S.nseq=(S.nseq||0)+1;const c=curCoach();
  S.notifs.push({id:uid('n'),seq:S.nseq,team,kind,title,text,date:TODAY,by:c?c.name:'Antrenör'});
  return teamPlayers(team).length;
}
function coachCreateBar(kind){
  if(UI.role!=='coach')return '';
  const tr=`<button class="btn gold" data-act="trNew">+ İdman oluştur</button>`, mc=myTeamObjs().some(t=>t.dur)?`<button class="btn pri" data-act="mNew">+ Maç oluştur</button>`:'';
  const tbd=S.matches.filter(m=>m.tbd&&myTeams().includes(m.team)&&m.status==='planned');
  return `<div class="card row between" style="flex-wrap:wrap;gap:10px;padding:14px 18px"><div><b>${kind==='idman'?'İdman programı':kind==='mac'?'Maç programı':'Program'}</b><div class="muted" style="font-size:13px">${kind==='idman'?'Haftalık idmanları sen belirlersin; oluşturduğun idman takımın sporcularına bildirim olarak gider.':kind==='mac'?`Maçın günü ve saati açıklanınca buradan gir; sporculara bildirim gider.${tbd.length?` <b style="color:var(--warn)">${tbd.length} maçın tarihi bekleniyor.</b>`:''}`:'İdman ve maç programını buradan oluştur; takımının sporcularına bildirim gider.'}</div></div>
    <div class="row" style="gap:8px">${kind!=='mac'?tr:''}${kind!=='idman'?mc:''}</div></div>`;
}
function plannedTrCard(tids,editable){
  const list=S.trainings.filter(t=>tids.includes(t.team)&&t.date>=TODAY&&!hasAtt(t)).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
  const noPlan=tids.filter(id=>TEAM[id]&&!list.some(t=>t.team===id&&t.date>TODAY));
  return `<div class="card"><div class="row between"><h3 style="margin:0">Planlanan idmanlar</h3><span class="muted">${list.length} idman</span></div>
    ${list.length?`<div class="list" style="margin-top:6px">${list.map(t=>`<div class="li"><span class="fx-date" style="width:58px"><b>${fmtDs(t.date)}</b><span>${DOWS[dowOf(t.date)]}</span></span>
      <span class="grow"><b>${TEAM[t.team].name}</b> <span class="muted">· ${t.time||''}${t.dur?' · '+t.dur+' dk':''}</span><div class="muted" style="font-size:12.5px">${t.focus||''}${t.place?' · '+esc(t.place):''}${t.plan&&t.plan.blocks&&t.plan.blocks.length?' · plan hazır':''}${t.note?' · '+esc(t.note):''}</div></span>
      ${t.date===TODAY?'<span class="pill warn">Bugün</span>':''}${editable?`<span class="tact"><button class="btn sm" data-act="planStart" data-t="${t.team}" data-d="${t.date}">Plan</button><button class="btn sm" data-act="trEdit" data-id="${t.id}">Düzenle</button></span>`:`<span class="muted" style="font-size:12.5px">${coachesOf(t.team).map(c=>esc(c.name)).join(', ')}</span>`}</div>`).join('')}</div>`:'<div class="muted" style="margin-top:6px">Planlanmış idman yok.</div>'}
    ${noPlan.length?`<div class="muted" style="font-size:12.5px;margin-top:8px">İleri tarihli idmanı olmayan takım: ${noPlan.map(id=>TEAM[id].name).join(', ')}</div>`:''}</div>`;
}
function trCreateForm(pre){
  const ts=myTeamObjs(), t0=ts[0]||{time:'19:00'};
  const st=pre?(pre===TODAY?ymd(TODAY):pre>iso(ymd(TODAY)+14*864e5)?ymd(pre):ymd(TODAY)+864e5):ymd(TODAY)+864e5;
  const days=[...Array(14)].map((_,i)=>iso(st+i*864e5));
  return `<form id="trnew" class="form">
    <label>Takım<select name="team">${ts.map(t=>`<option value="${t.id}">${t.name}</option>`).join('')}</select></label>
    <label>Odak<select name="focus">${FOCUS.map(f=>`<option>${f}</option>`).join('')}</select></label>
    <label class="full">İdman şablonu<select name="tpl" onchange="const o=this.selectedOptions[0],F=this.form.elements;if(o.dataset.f)F.focus.value=o.dataset.f;if(o.dataset.m)F.dur.value=o.dataset.m;document.getElementById('tplPrev').innerHTML=o.dataset.p||'İdman planını sonra Plan ekranından da ekleyebilirsin.'">
      <option value="">Şablon kullanma (planı sonra hazırlarım)</option>
      ${(()=>{const mine=S.templates.filter(tplOwn),club=S.templates.filter(t=>!tplOwn(t));const o=t=>`<option value="${t.id}" data-f="${t.focus||''}" data-m="${tplMin(t)}" data-p="${esc(tplBar(t.blocks)+'<div style=&quot;margin-top:6px&quot;>'+t.blocks.map(b=>b.type+' '+b.min+' dk').join(' · ')+'</div>')}">${esc(t.name)} · ${t.blocks.length} bölüm</option>`;
        return (mine.length?`<optgroup label="Benim şablonlarım">${mine.map(o).join('')}</optgroup>`:'')+(club.length?`<optgroup label="Kulüp ve diğer antrenörler">${club.map(o).join('')}</optgroup>`:'')})()}
    </select><span id="tplPrev" class="muted" style="font-size:12.5px;font-weight:500">İdman planını sonra Plan ekranından da ekleyebilirsin.</span></label>
    <div class="full"><div class="muted" style="font-size:13px;font-weight:600;margin-bottom:6px">Günler · 2 haftalık takvim (birden fazla seçebilirsin)</div>
      <div class="daychips">${days.map((d,i)=>{const busy=ts.filter(t=>findTr(t.id,d)).map(t=>t.name);return `<label class="daychip ${busy.length?'busy':''}" title="${busy.length?'Zaten idman var: '+busy.join(', '):''}" style="position:relative"><input type="checkbox" name="d_${d}" ${(pre?d===pre:i===0)&&!busy.length?'checked':''}><span>${DOWS[dowOf(d)]}</span><b>${+d.slice(8)}</b><span style="font-size:10.5px">${MNS[+d.slice(5,7)-1]}</span></label>`}).join('')}</div>
      <div class="muted" style="font-size:12px;margin-top:6px">Soluk günlerde takımlarından birinin idmanı zaten var.</div></div>
    <label>Saat<input type="time" name="time" value="${t0.time||'19:00'}" required></label>
    <label>Süre (dk)<input type="number" name="dur" min="30" max="180" step="5" value="90"></label>
    <label class="full">Yer<input type="text" name="place" value="${DEMO?'Altınşehir Stadı':''}" placeholder="Örn. Kulüp sahası, B sahası"></label>
    <label class="full">Sporculara not (isteğe bağlı)<textarea name="note" placeholder="Örn. Krampon ve tozluk getirin, 15 dk önce sahada olun."></textarea></label>
    <div class="full row between"><span class="muted" style="font-size:13px">Kaydedince takımın tüm sporcularına bildirim gider.</span><button class="btn pri" type="submit">İdmanı oluştur</button></div></form>`;
}
function trEditForm(t){
  const conf=UI.pendDel==='c'+t.id;
  return `<form id="tredit" class="form" data-id="${t.id}">
    <label>Tarih<input type="date" name="date" value="${t.date}" min="${TODAY}" required></label>
    <label>Saat<input type="time" name="time" value="${t.time||''}" required></label>
    <label>Odak<select name="focus">${FOCUS.map(f=>`<option ${f===t.focus?'selected':''}>${f}</option>`).join('')}</select></label>
    <label>Süre (dk)<input type="number" name="dur" min="30" max="180" step="5" value="${t.dur||90}"></label>
    <label class="full">Yer<input type="text" name="place" value="${esc(t.place||'')}"></label>
    <label class="full">Sporculara not<textarea name="note">${esc(t.note||'')}</textarea></label>
    <div class="full row between"><button type="button" class="btn danger" data-act="trCancel" data-id="${t.id}">${conf?'İptali onayla · sporculara bildirilecek':'İdmanı iptal et'}</button><button class="btn pri" type="submit">Kaydet ve bildir</button></div></form>`;
}
function mCreateForm(id,pre){
  if(!id)return mNewForm(pre);
  const m=id?S.matches.find(x=>x.id===id):null, ts=myTeamObjs().filter(t=>t.dur);
  const tbd=S.matches.filter(x=>x.tbd&&x.status==='planned'&&myTeams().includes(x.team)).sort((a,b)=>a.date.localeCompare(b.date));
  const conf=m&&UI.pendDel==='m'+m.id;
  const def=m&&!m.tbd?m:null;
  return `<form id="mnew" class="form">
    ${m?`<input type="hidden" name="mid" value="${m.id}"><div class="full card" style="margin:0;padding:12px 14px"><b>${TEAM[m.team].name} – ${esc(m.opp)}</b><div class="muted" style="font-size:13px">${m.friendly?'Hazırlık maçı':'Lig maçı'}${m.tbd?` · ${weekLabel(m.date)} haftası · gün/saat bekleniyor`:''}</div></div>`
      :`<label class="full">Maç<select name="mid" onchange="document.getElementById('mfNew').style.display=this.value?'none':''">${tbd.map((x,i)=>`<option value="${x.id}" ${i===0?'selected':''}>${TEAM[x.team].name} · ${esc(x.opp)} · ${weekLabel(x.date)} haftası (fikstür)</option>`).join('')}<option value="" ${tbd.length?'':'selected'}>Hazırlık maçı / fikstürde olmayan maç</option></select></label>
      <div id="mfNew" class="full form" style="display:${tbd.length?'none':''};padding:0;margin:0"><label>Takım<select name="team">${ts.map(t=>`<option value="${t.id}">${t.name}</option>`).join('')}</select></label><label>Rakip<input type="text" name="opp" placeholder="Rakip takım"></label></div>`}
    <label>Tarih<input type="date" name="date" value="${def?def.date:pre?pre:(m?m.date:(tbd[0]?tbd[0].date:iso(ymd(TODAY)+864e5*3)))}" min="${TODAY}" required></label>
    <label>Saat<input type="time" name="time" value="${def?def.time:''}" required></label>
    <label>Saha<select name="venue">${['İç saha','Deplasman'].map(v=>`<option ${(m?m.venue:'İç saha')===v?'selected':''}>${v}</option>`).join('')}</select></label>
    <label>Toplanma (isteğe bağlı)<input type="text" name="meet" value="${esc(m&&m.meet||'')}" placeholder="Örn. 13:00 · kulüp binası"></label>
    <label class="full">Stat / adres<input type="text" name="place" value="${esc(m&&m.place||'')}" placeholder="Örn. Kulüp sahası"></label>
    <div class="full row between">${m&&!m.tbd?`<button type="button" class="btn danger" data-act="mCancel" data-id="${m.id}">${conf?(m.friendly?'İptali onayla':'Ertelemeyi onayla'):(m.friendly?'Maçı iptal et':'Maç ertelendi')}</button>`:'<span class="muted" style="font-size:13px">Kaydedince takımın sporcularına bildirim gider.</span>'}<button class="btn pri" type="submit">${m&&!m.tbd?'Kaydet ve bildir':'Maçı oluştur'}</button></div></form>`;
}
function mNewForm(pre){
  const ts=myTeamObjs().filter(t=>t.dur);
  const lig=S.matches.filter(x=>x.status==='planned'&&!x.friendly&&myTeams().includes(x.team)&&(x.tbd||x.date>=TODAY)).sort((a,b)=>a.date.localeCompare(b.date));
  if(UI.mcTab!=='haz')UI.mcTab='lig';
  const tabs=`<div class="full tabs" role="tablist"><button type="button" class="${UI.mcTab==='lig'?'on':''}" data-act="mcTab" data-v="lig" role="tab" aria-selected="${UI.mcTab==='lig'}">Lig maçı</button><button type="button" class="${UI.mcTab==='haz'?'on':''}" data-act="mcTab" data-v="haz" role="tab" aria-selected="${UI.mcTab==='haz'}">Hazırlık maçı</button></div>`;
  const dmin=d=>d<TODAY?TODAY:d;
  const tail=`<label>Toplanma (isteğe bağlı)<input type="text" name="meet" placeholder="Örn. 13:00 · kulüp binası"></label>
    <label class="full">Stat / adres<input type="text" name="place" placeholder="Örn. Kulüp sahası"></label>`;
  if(UI.mcTab==='lig'){
    if(!lig.length)return `<div class="form">${tabs}<div class="full card empty" style="margin:0">Fikstürde bekleyen lig maçı yok. Lig fikstürünü kulüp başkanı yükler; yüklenince maçlar burada seçilebilir. Fikstürde olmayan bir maç için "Hazırlık maçı" sekmesini kullan.</div></div>`;
    const lab=x=>`${TEAM[x.team].name} – ${x.opp} · ${x.venue} · ${x.tbd?weekLabel(x.date)+' haftası (gün/saat bekleniyor)':fullDay(x.date)+' '+(x.time||'')}`;
    const f=lig.find(x=>x.tbd)||lig[0];
    return `<form id="mnew" class="form">${tabs}
      <label class="full">Fikstürdeki maç<select name="mid" onchange="const o=this.selectedOptions[0];this.form.date.value=o.dataset.d;this.form.time.value=o.dataset.t;document.getElementById('mcVen').textContent=o.dataset.v">${lig.map(x=>`<option value="${x.id}" data-d="${dmin(x.date)}" data-t="${x.tbd?'':x.time||''}" data-v="${esc(x.venue)}" ${x===f?'selected':''}>${esc(lab(x))}</option>`).join('')}</select></label>
      <div class="full muted" style="font-size:12.5px;margin-top:-4px">Rakip ve saha fikstürden gelir: <b id="mcVen">${esc(f.venue)}</b>. Fikstürde bir hata varsa kulüp başkanına bildir.</div>
      <label>Tarih<input type="date" name="date" value="${pre&&pre>=TODAY?pre:dmin(f.date)}" min="${TODAY}" required></label>
      <label>Saat<input type="time" name="time" value="${f.tbd?'':f.time||''}" required></label>
      ${tail}
      <div class="full row between"><span class="muted" style="font-size:13px">Kaydedince takımın sporcularına bildirim gider.</span><button class="btn pri" type="submit">Gün ve saati kaydet</button></div></form>`;
  }
  return `<form id="mnew" class="form">${tabs}
    <label>Takım<select name="team">${ts.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select></label>
    <label>Rakip<input type="text" name="opp" placeholder="Rakip takım" maxlength="60" required></label>
    <label>Tarih<input type="date" name="date" value="${pre&&pre>=TODAY?pre:iso(ymd(TODAY)+864e5*3)}" min="${TODAY}" required></label>
    <label>Saat<input type="time" name="time" required></label>
    <label>Saha<select name="venue"><option>İç saha</option><option>Deplasman</option></select></label>
    ${tail}
    <div class="full row between"><span class="muted" style="font-size:13px">Hazırlık maçı fikstüre ve puan durumuna sayılmaz. Kaydedince sporculara bildirim gider.</span><button class="btn pri" type="submit">Hazırlık maçını oluştur</button></div></form>`;
}
function fxCoachAct(m){
  if(m.status!=='planned'||(m.date<TODAY&&!m.tbd))return '';
  return m.tbd?`<button class="btn sm pri" data-act="mNew" data-id="${m.id}">Gün/saat gir</button>`:`<button class="btn sm" data-act="mNew" data-id="${m.id}">Düzenle</button>`;
}
function notifCard(p){
  const ts=pTeams(p), list=(S.notifs||[]).filter(n=>ts.includes(n.team)).sort((a,b)=>b.seq-a.seq).slice(0,5);
  if(!list.length)return '';
  const seen=(S.nseen||{})[p.id]||0, nw=list.filter(n=>n.seq>seen).length, mx=Math.max(...list.map(n=>n.seq));
  if(mx>seen)setTimeout(()=>{S.nseen=S.nseen||{};S.nseen[p.id]=mx;save()},0);
  const ic={idman:'🏃',mac:'⚽',iptal:'⚠️'};
  return `<div class="card"><div class="row between"><h3 style="margin:0">Bildirimler</h3>${nw?`<span class="pill warn">${nw} yeni</span>`:''}</div>
    <div style="margin-top:4px">${list.map(n=>`<div class="notif ${n.seq>seen?'new':''}"><span class="ic">${ic[n.kind]||'🔔'}</span><span class="grow"><b>${esc(n.title)}</b><div class="muted" style="font-size:13px">${esc(n.text)}</div><div class="muted" style="font-size:11.5px">${TEAM[n.team]?TEAM[n.team].name:''} · ${esc(n.by)} · ${dayLabel(n.date)==='Bugün'?'bugün':fmtDs(n.date)}</div></span>${n.seq>seen?'<span class="dotnew"></span>':''}</div>`).join('')}</div></div>`;
}


/* ---------- bildirim zili (v16) ---------- */
function userKey(){return 'u:'+UI.uid}
function pushNotif(o){S.notifs=S.notifs||[];S.nseq=(S.nseq||0)+1;S.notifs.push({id:uid('n'),seq:S.nseq,date:TODAY,...o})}
function notify(team,kind,title,text){
  const c=curCoach();pushNotif({aud:'team',team,kind,title,text,by:c?c.name:'Antrenör'});
  return teamPlayers(team).length;
}
function notifyCoaches(team,kind,title,text){coachesOf(team).forEach(c=>pushNotif({aud:'coach',coach:c.id,team,kind,title,text,by:'Yönetici'}))}
function myNotifs(){
  const all=S.notifs||[];
  if(UI.role==='player'||UI.role==='veli'){const p=byId(UI.role==='player'?S.playerPid:S.veliPid);if(!p)return[];const ts=pTeams(p);return all.filter(n=>(n.aud||'team')==='team'&&ts.includes(n.team))}
  if(UI.role==='coach')return all.filter(n=>n.aud==='coach'&&n.coach===UI.coachId);
  return all.filter(n=>(n.aud||'team')==='team'||n.aud==='admin').map(n=>(n.aud||'team')==='team'?{...n,title:`${n.by} · ${TEAM[n.team]?TEAM[n.team].name:''}`,text:`${n.title}: ${n.text}`}:n);
}
function myTodos(){
  const out=[];
  if(UI.role==='coach'){const ts=myTeams();
    myTeamObjs().forEach(t=>{const tr=findTr(t.id,TODAY);if(tr&&!hasAtt(tr))out.push({kind:'idman',title:`${t.name} · bugün idman var`,text:`Saat ${tr.time||t.time} · yoklama bekleniyor`,view:'training'})});
    S.trainings.filter(t=>ts.includes(t.team)&&hasAtt(t)&&!t.rated&&t.date<=TODAY).slice(-3).forEach(t=>out.push({kind:'idman',title:`${TEAM[t.team].name} · puanlama bekliyor`,text:`${fullDay(t.date)} idmanı henüz puanlanmadı`,view:'training'}));
    S.matches.filter(m=>ts.includes(m.team)&&m.status==='played'&&!isRated(m)).forEach(m=>out.push({kind:'mac',title:`${TEAM[m.team].name} – ${m.opp}`,text:'Maç sonu oyuncu puanları verilmedi',view:'matches',mtab:'hist'}));
    myTeamObjs().forEach(t=>{if(!S.trainings.some(x=>x.team===t.id&&x.date>TODAY&&x.date<=iso(ymd(TODAY)+7*864e5)))out.push({kind:'idman',title:`${t.name} · önümüzdeki hafta idman yok`,text:'İdman oluşturmayı unutma',view:'training'})});
    const tbd=S.matches.filter(m=>ts.includes(m.team)&&m.tbd&&m.date<=iso(ymd(TODAY)+10*864e5));tbd.forEach(m=>out.push({kind:'mac',title:`${TEAM[m.team].name} – ${m.opp}`,text:`${weekLabel(m.date)} haftası · gün ve saat girilmedi`,view:'fixture'}));
  }
  if(UI.role==='admin'){
    const un=perm('teams')?S.players.filter(p=>!pTeams(p).length&&!p.left&&!p.loan).length:0;if(un)out.push({kind:'info',title:`${un} oyuncu takımsız`,text:'Takımlar bölümünden bir takıma ekle',view:'teams'});
    const lic=perm('players')?S.players.filter(p=>{const l=licState(p);return l&&l.days<=30}).length:0;if(lic)out.push({kind:'warn',title:`${lic} oyuncunun lisansı bitiyor`,text:'30 gün içinde bitecek veya bitmiş lisanslar',view:'home'});
    const fee=perm('finance')?S.players.filter(p=>p.fee>0&&!aidatPaid(p.id,CUR_YM)).length:0;if(fee)out.push({kind:'warn',title:`${fee} aidat bekliyor`,text:'Bu ayın ödenmemiş aidatları',view:'finance'});
    const nt=TEAMS.filter(t=>perm('training')&&!S.trainings.some(x=>x.team===t.id&&x.date>TODAY&&x.date<=iso(ymd(TODAY)+7*864e5)));if(nt.length)out.push({kind:'info',title:'İdmanı planlanmamış takım',text:nt.map(t=>t.name).join(', ')+' · önümüzdeki 7 gün',view:'training'});
  }
  return out;
}
const NIC={idman:'🏃',mac:'⚽',iptal:'⚠️',team:'👥',info:'ℹ️',warn:'⏰'};
function notifAllowed(n){if(UI.role==='player'||UI.role==='veli')return getPref(n.kind in PREF_DEF?n.kind:'idman');if(UI.role==='coach')return n.kind==='team'?getPref('team'):true;return (n.aud||'team')==='team'?getPref('activity'):true}
function renderBell(){
  const w=document.getElementById('bellWrap');if(!w)return;
  const list=myNotifs().filter(notifAllowed).sort((a,b)=>b.seq-a.seq), seen=(S.nseen||{})[userKey()]||0, unread=list.filter(n=>n.seq>seen).length;
  const todo=getPref('todo')?myTodos():[], seenAtOpen=UI.bellSeen!=null?UI.bellSeen:seen;
  const viewOf=n=>n.kind==='idman'?'training':n.kind==='mac'?(UI.role==='player'||UI.role==='coach'?'matches':'matches'):n.kind==='team'?'players':'home';
  const item=(n,isNew)=>`<button class="notif ${isNew?'new':''}" data-act="notifGo" data-v="${n.view||viewOf(n)}" ${n.mtab?`data-t="${n.mtab}"`:''}><span class="ic">${NIC[n.kind]||'🔔'}</span><span class="grow"><b>${esc(n.title)}</b><div class="muted" style="font-size:13px">${esc(n.text)}</div>${n.seq?`<div class="muted" style="font-size:11.5px">${UI.role==='player'||UI.role==='veli'?(TEAM[n.team]?TEAM[n.team].name+' · ':'')+esc(n.by)+' · ':''}${n.date===TODAY?'bugün':fmtDs(n.date)}</div>`:''}</span>${isNew?'<span class="dotnew"></span>':''}</button>`;
  w.innerHTML=`<button class="bell" data-act="bell" aria-label="Bildirimler${unread?' · '+unread+' yeni':''}" aria-expanded="${!!UI.bellOpen}">${BELL_SVG}${unread?`<span class="bdg">${unread>9?'9+':unread}</span>`:''}</button>
    ${UI.bellOpen?`<div class="bellpanel" role="dialog" aria-label="Bildirimler"><div class="row between" style="padding:12px 16px;border-bottom:1px solid var(--line)"><b style="font-size:16px">Bildirimler</b><button class="x" data-act="bell" aria-label="Kapat">×</button></div>
      <div class="bellbody">${todo.length?`<div class="bsec">YAPILACAKLAR</div>${todo.map(n=>item(n,false)).join('')}`:''}
      ${todo.length?'<div class="bsec">BİLDİRİMLER</div>':''}${list.slice(0,20).map(n=>item(n,n.seq>seenAtOpen)).join('')||'<div class="muted" style="padding:16px">Henüz bildirim yok.</div>'}</div></div>`:''}`;
}
const BELL_SVG='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';
function toggleBell(){
  if(UI.bellOpen){UI.bellOpen=false;UI.bellSeen=null}
  else{UI.bellOpen=true;const k=userKey();S.nseen=S.nseen||{};UI.bellSeen=S.nseen[k]||0;const mx=Math.max(0,...myNotifs().filter(notifAllowed).map(n=>n.seq));S.nseen[k]=mx;save()}
  renderBell();
}
document.addEventListener('click',e=>{if(UI.bellOpen&&!e.target.closest('#bellWrap')){UI.bellOpen=false;UI.bellSeen=null;renderBell()}},true);

function renderBellSafe(){setTimeout(renderBell,0)}

/* ---------- oyuncu filtre ve sıralama (v17) ---------- */
const licDays=p=>p.licenseExp?Math.round((ymd(p.licenseExp)-ymd(TODAY))/864e5):null;
const attOf=p=>{const s=ST[p.id];return s&&s.tr?s.att/s.tr:1};
function playerFilters(){
  const st=UI.role==='admin'||UI.role==='coach';
  const L=[
    {k:'all',l:'Tüm oyuncular',f:()=>true},
    {k:'inj',l:'Sakat oyuncular',f:p=>!!activeInj(p),grp:'Sağlık ve ceza'},
    {k:'fit',l:'Oynayabilir (sakat/cezalı değil)',f:p=>!activeInj(p)&&!(p.team!=='okul'&&isSusp(p))},
    {k:'susp',l:'Cezalı oyuncular',f:p=>p.team!=='okul'&&isSusp(p)},
    {k:'yc',l:'Ceza sınırında (3 sarı)',f:p=>p.team!=='okul'&&!isSusp(p)&&DISC.yc[p.id]===YC_LIMIT-1,end:1},
    {k:'lic30',l:'Lisansı 30 gün içinde bitecek',f:p=>{const d=licDays(p);return d!=null&&d>=0&&d<=30},grp:'Lisans'},
    {k:'lic90',l:'Lisansı 90 gün içinde bitecek',f:p=>{const d=licDays(p);return d!=null&&d>=0&&d<=90}},
    {k:'licx',l:'Lisansı bitmiş',f:p=>{const d=licDays(p);return d!=null&&d<0}},
    {k:'nolic',l:'Lisansı olmayan',f:p=>!p.license,end:1},
    {k:'lowatt',l:'Katılımı düşük (%70 altı)',f:p=>attOf(p)<.7,grp:'Katılım ve takım'},
    {k:'multi',l:'Birden fazla takımda',f:p=>pTeams(p).length>1,end:!can.fin()},
  ];
  if(can.fin())L.push({k:'fee',l:'Aidatı bekleyen',f:p=>p.fee>0&&!aidatPaid(p.id,CUR_YM),end:1});
  if(UI.role==='admin'&&S.players.some(p=>p.loan||p.loanIn))L.push({k:'loanout',l:'Kiralıkta olanlar',f:p=>!!p.loan,grp:'Transfer'},{k:'loanin',l:'Kiralık gelenler',f:p=>!!p.loanIn,end:1});
  POS.forEach((ps,i)=>L.push({k:'pos:'+ps,l:ps,f:p=>p.pos===ps,grp:i===0?'Mevki':null,end:i===POS.length-1}));
  return L;
}
const PSORTS=[
  {k:'pos',l:'Mevkiye göre',f:(a,b)=>POS.indexOf(a.pos)-POS.indexOf(b.pos)},
  {k:'name',l:'İsme göre (A–Z)',f:(a,b)=>byName(a,b)},
  {k:'code',l:'Kulüp ID',f:(a,b)=>a.code.localeCompare(b.code)},
  {k:'young',l:'Yaş · küçükten büyüğe',f:(a,b)=>b.birth.localeCompare(a.birth)},
  {k:'old',l:'Yaş · büyükten küçüğe',f:(a,b)=>a.birth.localeCompare(b.birth)},
  {k:'attlo',l:'Katılım · düşükten yükseğe',f:(a,b)=>attOf(a)-attOf(b)},
  {k:'atthi',l:'Katılım · yüksekten düşüğe',f:(a,b)=>attOf(b)-attOf(a)},
  {k:'goal',l:'Gol sayısı',f:(a,b)=>(ST[b.id].goal-ST[a.id].goal)||(ST[b.id].ast-ST[a.id].ast)},
  {k:'min',l:'Süre (dakika)',f:(a,b)=>ST[b.id].min-ST[a.id].min},
  {k:'lic',l:'Lisans bitişi · en yakın',f:(a,b)=>(licDays(a)??99999)-(licDays(b)??99999)},
  {k:'joined',l:'Kayıt tarihi · en yeni',f:(a,b)=>b.joined.localeCompare(a.joined)},
];


/* ---------- yönetici: haftalık görünüm (v18) ---------- */
function weekBounds(off){const t=ymd(TODAY),w=(new Date(t).getUTCDay()+6)%7,mon=t-w*864e5+off*7*864e5;return [iso(mon),iso(mon+6*864e5)]}
function weekNav(key,min,max){const off=UI[key]||0,[a,b]=weekBounds(off);
  const lab=off===0?'Bu hafta':off===1?'Gelecek hafta':off===-1?'Geçen hafta':(off>0?off+' hafta sonra':(-off)+' hafta önce');
  return `<div class="weeknav"><button class="btn sm" data-act="wkNav" data-k="${key}" data-d="-1" ${off<=min?'disabled':''} aria-label="Önceki hafta">‹</button>
    <div style="text-align:center;min-width:150px"><b>${lab}</b><div class="muted" style="font-size:12.5px">${fmtDs(a)} – ${fmtDs(b)}</div></div>
    <button class="btn sm" data-act="wkNav" data-k="${key}" data-d="1" ${off>=max?'disabled':''} aria-label="Sonraki hafta">›</button>${off!==0?`<button class="btn sm" data-act="wkNav" data-k="${key}" data-d="0">Bu haftaya dön</button>`:''}</div>`;
}
function adminWeekTrCard(){
  const [a,b]=weekBounds(UI.awTr||0), from=a<TODAY?TODAY:a;
  const list=S.trainings.filter(t=>t.date>=from&&t.date<=b&&!hasAtt(t)).sort((x,y)=>(x.date+(x.time||'')).localeCompare(y.date+(y.time||'')));
  const noPlan=TEAMS.filter(t=>!list.some(x=>x.team===t.id));
  return `<div class="card"><div class="row between" style="flex-wrap:wrap;gap:10px"><h3 style="margin:0">Planlanan idmanlar</h3>${weekNav('awTr',0,3)}</div>
    ${list.length?`<div class="list" style="margin-top:8px">${list.map(t=>`<div class="li"><span class="fx-date" style="width:58px"><b>${fmtDs(t.date)}</b><span>${DOWS[dowOf(t.date)]}</span></span>
      <span class="grow"><b>${TEAM[t.team].name}</b> <span class="muted">· ${t.time||''}${t.dur?' · '+t.dur+' dk':''}</span><div class="muted" style="font-size:12.5px">${t.focus||''}${t.place?' · '+esc(t.place):''}${t.plan&&t.plan.blocks&&t.plan.blocks.length?' · plan hazır':''}${t.note?' · '+esc(t.note):''}</div></span>
      ${t.date===TODAY?'<span class="pill warn">Bugün</span>':''}<span class="muted" style="font-size:12.5px">${coachesOf(t.team).map(c=>esc(c.name)).join(', ')}</span></div>`).join('')}</div>`:`<div class="muted" style="margin-top:8px">Bu hafta için planlanmış idman yok.</div>`}
    ${noPlan.length?`<div class="muted" style="font-size:12.5px;margin-top:8px">Bu hafta idmanı planlanmamış takım: ${noPlan.map(t=>t.name).join(', ')}</div>`:''}</div>`;
}


/* ---------- takvim (v19) ---------- */
function calScope(){
  if(UI.role==='player'||UI.role==='veli'){const p=byId(UI.role==='player'?S.playerPid:S.veliPid);return {teams:p?pTeams(p):[],p}}
  const all=UI.role==='admin'?TEAMS.map(t=>t.id):myTeams();
  if(UI.calTeam!=='all'&&!all.includes(UI.calTeam))UI.calTeam='all';
  return {teams:UI.calTeam==='all'?all:[UI.calTeam],all};
}
function calEvents(from,to,sc){
  const ev=[],ts=sc.teams,staff=UI.role==='admin'||UI.role==='coach';
  S.trainings.filter(t=>ts.includes(t.team)&&t.date>=from&&t.date<=to).forEach(t=>ev.push({d:t.date,time:t.time||TEAM[t.team].time||'',kind:'idman',team:t.team,t}));
  S.matches.filter(m=>ts.includes(m.team)&&!m.tbd&&m.date>=from&&m.date<=to).forEach(m=>ev.push({d:m.date,time:m.time||'',kind:'mac',team:m.team,m}));
  if(staff){const ys=[...new Set([from.slice(0,4),to.slice(0,4)])];
    S.players.filter(p=>ts.some(t=>inTeam(p,t))).forEach(p=>ys.forEach(y=>{const d=y+p.birth.slice(4);if(d>=from&&d<=to)ev.push({d,time:'',kind:'bday',team:p.team,p})}))}
  return ev.sort((a,b)=>(a.d+(a.kind==='bday'?'':'~')+a.time).localeCompare(b.d+(b.kind==='bday'?'':'~')+b.time));
}
let CAL_MULTI=false;
const tShort=id=>TEAM[id].name.replace(' Takım','').replace('Futbol Okulu','Okul');
const calShort=e=>e.kind==='idman'?`${e.time} ${CAL_MULTI?tShort(e.team):'İdman'}`:e.kind==='mac'?`${e.time||''} ${CAL_MULTI?tShort(e.team)+' · ':''}${e.m.opp}`:`🎂 ${e.p.first}`;
function vCalendar(){
  const sc=calScope(); CAL_MULTI=sc.teams.length>1; if(!UI.calYM)UI.calYM=TODAY.slice(0,7); if(!UI.calDay)UI.calDay=TODAY;
  const [y,mo]=UI.calYM.split('-').map(Number), first=Date.UTC(y,mo-1,1), dim=new Date(Date.UTC(y,mo,0)).getUTCDate();
  const lead=(new Date(first).getUTCDay()+6)%7, start=first-lead*864e5, weeks=Math.ceil((lead+dim)/7);
  const from=iso(start), to=iso(start+(weeks*7-1)*864e5), ev=calEvents(from,to,sc);
  const byD={};ev.forEach(e=>(byD[e.d]=byD[e.d]||[]).push(e));
  const monthEv=ev.filter(e=>e.d.slice(0,7)===UI.calYM);
  const nTr=monthEv.filter(e=>e.kind==='idman').length, nM=monthEv.filter(e=>e.kind==='mac').length;
  let cells='';
  for(let i=0;i<weeks*7;i++){const d=iso(start+i*864e5),inM=d.slice(0,7)===UI.calYM,list=byD[d]||[];
    cells+=`<button class="calc ${inM?'':'out'} ${d===TODAY?'today':''} ${d===UI.calDay?'sel':''}" data-act="calDay" data-d="${d}" aria-label="${fullDay(d)}${list.length?' · '+list.length+' etkinlik':''}">
      <span class="cn">${+d.slice(8)}</span>
      <span class="cev">${list.slice(0,3).map(e=>`<i class="ce ${e.kind}${e.kind==='idman'&&hasAtt(e.t)?' done':''}${e.kind==='mac'&&e.m.status==='played'?' done':''}" title="${esc(calShort(e))}">${esc(calShort(e))}</i>`).join('')}${list.length>3?`<i class="ce more">+${list.length-3}</i>`:''}</span>
      <span class="cdots">${list.slice(0,4).map(e=>`<i class="cd ${e.kind}"></i>`).join('')}</span></button>`}
  const tbd=S.matches.filter(m=>sc.teams.includes(m.team)&&m.tbd&&m.status==='planned'&&m.date.slice(0,7)<=UI.calYM&&weekBoundsOf(m.date)[1].slice(0,7)>=UI.calYM);
  const teamFilter=sc.all&&sc.all.length>1?`<div class="seg">${[{id:'all',name:'Tüm takımlar'},...sc.all.map(id=>TEAM[id])].map(t=>`<button class="${UI.calTeam===t.id?'on geldi':''}" data-act="subTab" data-k="calTeam" data-v="${t.id}">${t.name}</button>`).join('')}</div>`:'';
  return `${teamFilter}
  <div class="calwrap">
    <div class="card calcard">
      <div class="row between" style="flex-wrap:wrap;gap:10px"><div class="row" style="gap:6px"><button class="btn sm" data-act="calMonth" data-d="-1" aria-label="Önceki ay">‹</button><h3 style="margin:0;min-width:150px;text-align:center">${MN[mo-1]} ${y}</h3><button class="btn sm" data-act="calMonth" data-d="1" aria-label="Sonraki ay">›</button>${UI.calYM!==TODAY.slice(0,7)||UI.calDay!==TODAY?'<button class="btn sm" data-act="calMonth" data-d="0">Bugün</button>':''}</div>
        <span class="muted" style="font-size:13px">${nTr} idman · ${nM} maç</span></div>
      <div class="calgrid" style="margin-top:12px">${['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'].map(d=>`<div class="cdh">${d}</div>`).join('')}${cells}</div>
      <div class="row muted" style="gap:14px;font-size:12px;margin-top:10px;flex-wrap:wrap"><span><i class="cd idman"></i> İdman</span><span><i class="cd mac"></i> Maç</span>${UI.role==='admin'||UI.role==='coach'?'<span><i class="cd bday"></i> Doğum günü</span>':''}<span style="opacity:.7">Soluk: tamamlandı</span></div>
    </div>
    <div class="calside">${calAgenda(UI.calDay,byD[UI.calDay]||calEvents(UI.calDay,UI.calDay,sc),sc)}
      ${tbd.length?`<div class="card"><h3>Günü belli olmayan maçlar</h3><div class="list">${tbd.map(m=>`<div class="li"><span class="evt mac">MAÇ</span><span class="grow"><b>${TEAM[m.team].name} – ${esc(m.opp)}</b><div class="muted" style="font-size:12.5px">${weekLabel(m.date)} haftası · gün ve saat bekleniyor</div></span>${UI.role==='coach'?`<button class="btn sm pri" data-act="mNew" data-id="${m.id}">Gün/saat gir</button>`:''}</div>`).join('')}</div></div>`:''}
    </div>
  </div>`;
}
function weekBoundsOf(d){const t=ymd(d),w=(new Date(t).getUTCDay()+6)%7;return [iso(t-w*864e5),iso(t+(6-w)*864e5)]}
function calAgenda(d,list,sc){
  const coach=UI.role==='coach', p=sc.p, fut=d>=TODAY;
  const items=list.map(e=>{
    if(e.kind==='bday')return `<div class="li"><span class="ic" style="font-size:20px">🎂</span><span class="grow"><b>${esc(pName(e.p))}</b><div class="muted" style="font-size:12.5px">${teamsLabel(e.p)} · ${age(e.p.birth)+(d>TODAY?1:0)} yaşına giriyor</div></span></div>`;
    if(e.kind==='idman'){const t=e.t,s=hasAtt(t)?trSum(t):null,r=p&&t.rec[p.id];
      return `<div class="li" style="align-items:flex-start"><span class="evt idman">İDMAN</span><span class="grow"><b>${TEAM[t.team].name} idmanı</b> <span class="muted">· ${e.time}${t.dur?' · '+t.dur+' dk':''}</span>
        <div class="muted" style="font-size:12.5px">${t.focus||''}${t.place?' · '+esc(t.place):''}</div>${t.note?`<div class="muted" style="font-size:12.5px">Not: ${esc(t.note)}</div>`:''}
        ${s&&!p?`<div class="muted" style="font-size:12.5px">Yoklama alındı · ${s.a}/${s.n} katıldı</div>`:''}
        ${coach&&!hasAtt(t)&&t.date>=TODAY?`<div class="row" style="gap:6px;margin-top:6px">${t.date===TODAY?'<button class="btn sm gold" data-act="go" data-v="training">Yoklamaya git</button>':''}<button class="btn sm" data-act="planStart" data-t="${t.team}" data-d="${t.date}">Plan</button><button class="btn sm" data-act="trEdit" data-id="${t.id}">Düzenle</button></div>`:''}</span>
        ${r&&r.s?stPill(r.s):''}</div>`}
    const m=e.m,t=TEAM[m.team],q=m.squad;let pill=`<span class="pill ${STATUS[m.status][0]}">${STATUS[m.status][1]}</span>`;
    if(m.status==='played')pill=`<span class="pill ${m.us>m.them?'good':m.us<m.them?'bad':'neu'}">${m.us} - ${m.them}</span>`;
    else if(p)pill=!q?'<span class="pill neu">Kadro açıklanmadı</span>':q.xi.includes(p.id)?`<span class="pill good">İlk 11 · #${q.nums[p.id]}</span>`:q.bench.includes(p.id)?`<span class="pill warn">Yedek · #${q.nums[p.id]}</span>`:'<span class="pill neu">Kadroda değil</span>';
    return `<div class="li" style="align-items:flex-start"><span class="evt mac">MAÇ</span><span class="grow"><b>${m.venue==='Deplasman'?`${esc(m.opp)} – ${t.name}`:`${t.name} – ${esc(m.opp)}`}</b> <span class="muted">· ${m.time||''}</span>${m.friendly?' <span class="pill neu" style="font-size:11px">Hazırlık</span>':''}
      <div class="muted" style="font-size:12.5px">${m.venue}${m.place?' · '+esc(m.place):''}${m.meet?' · toplanma '+esc(m.meet):''}</div>
      ${coach&&m.status!=='played'&&m.date>=TODAY?`<div class="row" style="gap:6px;margin-top:6px">${m.date===TODAY?'<button class="btn sm gold" data-act="go" data-v="matches">Maça git</button>':''}<button class="btn sm" data-act="mNew" data-id="${m.id}">Düzenle</button></div>`:''}
      ${m.status==='played'&&UI.role!=='player'&&UI.role!=='veli'?`<div style="margin-top:6px"><button class="btn sm" data-act="mDetail" data-id="${m.id}">Maç detayı</button></div>`:''}</span>${pill}</div>`;
  }).join('');
  return `<div class="card"><h3>${fullDay(d)}${d===TODAY?' · bugün':''}</h3>
    ${items?`<div class="list">${items}</div>`:`<div class="muted">${d<TODAY?'Bu gün etkinlik yoktu.':'Bu gün için planlanmış etkinlik yok.'}</div>`}
    ${coach&&fut?`<div class="row" style="gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn sm gold" data-act="trNew" data-d="${d}">+ Bu güne idman</button>${myTeamObjs().some(t=>t.dur)?`<button class="btn sm pri" data-act="mNew" data-d="${d}">+ Bu güne maç</button>`:''}</div>`:''}</div>`;
}


/* ---------- mobil alt menü: Ana Sayfa + Menü (v20) ---------- */
const MENU_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
function bnavHtml(av_){
  const onHome=UI.view==='home'&&!UI.menuOpen, cur=av_.includes(UI.view)&&UI.view!=='home'?viewLabel(UI.view):'';
  return `<button class="${onHome?'on':''}" data-act="go" data-v="home">${IC.home}<span>Ana Sayfa</span></button>
    <button class="${!onHome?'on':''}" data-act="mMenu" aria-haspopup="dialog" aria-expanded="${!!UI.menuOpen}">${MENU_SVG}<span>${cur&&!UI.menuOpen?esc(cur):'Menü'}</span></button>`;
}
function renderMenuSheet(av_){
  const el=document.getElementById('msheet');if(!el)return;
  if(!UI.menuOpen){el.innerHTML='';return}
  const items=av_.filter(v=>v!=='home');
  const rl=whoLabel();
  el.innerHTML=`<div class="msbg" data-act="mMenu"></div><div class="msheet" role="dialog" aria-label="Menü">
    <div class="msgrip"></div><div class="row between" style="padding:0 4px 10px"><div><b style="font-size:17px">Menü</b><div class="muted" style="font-size:12.5px">${esc(rl)}</div></div><button class="x" data-act="mMenu" aria-label="Menüyü kapat">×</button></div>
    <div class="msgrid">${items.map(v=>`<button class="${UI.view===v?'on':''}" data-act="go" data-v="${v}">${IC[v]}<span>${viewLabel(v)}</span></button>`).join('')}</div></div>`;
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&UI.menuOpen){UI.menuOpen=false;render()}});


/* ---------- ayarlar ve tema (v21) ---------- */
const THEME_KEY='kulup-tema';
function getTheme(){try{return localStorage.getItem(THEME_KEY)||'system'}catch(e){return 'system'}}
function applyTheme(t){const r=document.documentElement;if(t==='light'||t==='dark')r.dataset.theme=t;else delete r.dataset.theme}
function setTheme(t){try{localStorage.setItem(THEME_KEY,t)}catch(e){}applyTheme(t)}
applyTheme(getTheme());
const PREF_DEF={idman:true,mac:true,iptal:true,team:true,activity:true,todo:true,push:true};
function getPref(k){const p=(S.prefs||{})[userKey()]||{};return k in p?p[k]:PREF_DEF[k]}
function setPref(k,v){S.prefs=S.prefs||{};const u=userKey();S.prefs[u]=S.prefs[u]||{};S.prefs[u][k]=v;save()}
function prefRows(){
  if(UI.role==='player'||UI.role==='veli')return [['idman','Yeni ve değişen idmanlar','Antrenör idman koyduğunda veya saatini değiştirdiğinde'],['mac','Maç bildirimleri','Maçın günü-saati açıklandığında veya güncellendiğinde'],['iptal','İptal ve ertelemeler','İdman iptal edildiğinde veya maç ertelendiğinde']];
  if(UI.role==='coach')return [['team','Kadro değişiklikleri','Yönetici takımına oyuncu eklediğinde veya çıkardığında'],['todo','Yapılacaklar hatırlatmaları','Yoklama, puanlama ve tarih girilmemiş maç hatırlatmaları']];
  return [['activity','Antrenör hareketleri','Antrenörlerin oluşturduğu idman ve maçlar, iptaller'],['todo','Yapılacaklar hatırlatmaları','Takımsız oyuncu, lisans bitişi, bekleyen aidat']];
}
function vSettings(){
  const th=getTheme(), sw=(bg,s,i,a)=>`<span class="thprev" style="background:${bg}"><i style="background:${s}"></i><i style="background:${s};width:60%"></i><b style="background:${a}"></b></span>`;
  const who=whoLabel();
  const tog=(k,t,d)=>`<label class="setrow"><span class="grow"><b>${t}</b><span class="muted" style="display:block;font-size:13px">${d}</span></span><span class="sw"><input type="checkbox" data-ch="pref" data-k="${k}" ${getPref(k)?'checked':''} aria-label="${t}"><i></i></span></label>`;
  return `<div class="card"><h3>Görünüm</h3><div class="muted" style="font-size:13px;margin-bottom:12px">Seçtiğin tema bu cihazda saklanır.</div>
    <div class="themes" role="radiogroup" aria-label="Tema">
      ${[['light','Aydınlık',sw('#f2f4f8','#ffffff','#141c33','#a87a0c')],['dark','Karanlık',sw('#0d1220','#1b2337','#eceff6','#e2b04a')],['system','Sistem',`<span class="thprev split">${sw('#f2f4f8','#ffffff','','#a87a0c')}${sw('#0d1220','#1b2337','','#e2b04a')}</span>`]].map(([k,l,pv])=>`<button class="thopt ${th===k?'on':''}" data-act="theme" data-v="${k}" role="radio" aria-checked="${th===k}">${pv}<span class="row between" style="width:100%"><b>${l}</b><span class="thdot"></span></span>${k==='system'?'<span class="muted" style="font-size:12px">Telefonun ayarını izler</span>':''}</button>`).join('')}
    </div></div>
  <div class="card"><h3>Bildirimler</h3>
    ${tog('push','Telefon bildirimleri','Uygulama kapalıyken de bildirim al (Google Play uygulamasında)')}
    ${prefRows().map(r=>tog(...r)).join('')}
    <div class="muted" style="font-size:12.5px;margin-top:8px">Kapattığın bildirim türleri zildeki listede de gösterilmez.</div></div>
  <div class="card"><h3>Hesap</h3><div class="list">
    <div class="li"><span class="grow"><span class="muted" style="font-size:12.5px">Giriş yapan</span><div><b>${esc(who)}</b></div></span></div>
    <div class="li"><span class="grow"><span class="muted" style="font-size:12.5px">E-posta</span><div><b>${esc((curUser()||{}).email||'')}</b></div></span></div>
    <div class="li"><span class="grow"><span class="muted" style="font-size:12.5px">Kulüp</span><div><b>${esc(clubName())}</b></div></span></div>
    ${(curUser()||{}).role==='admin'?`<div class="li"><span class="grow"><span class="muted" style="font-size:12.5px">Erişimin · başkan belirler</span><div style="margin-top:4px">${permSummary(curUser())}</div></span></div>`:''}
    ${UI.role==='admin'?'<div class="li"><span class="grow"><span class="muted" style="font-size:12.5px">İki adımlı doğrulama</span><div><b>Sunucuya geçişte açılacak</b> <span class="muted">· yönetici hesapları için zorunlu olacak</span></div></span></div>':''}
    </div><div class="row" style="gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn" data-act="pwChange">Şifre değiştir</button><button class="btn danger" data-act="logout">Çıkış yap</button></div></div>
  ${UI.role==='veli'?kidsCard():''}
  ${DEMO?`<div class="card"><h3>Test sürümü</h3><div class="row between" style="flex-wrap:wrap;gap:10px"><span class="muted" style="font-size:13px">Örnek veriler bu tarayıcıda tutulur. Sıfırlarsan yaptığın deneme değişiklikleri silinir.</span><button class="btn" data-act="reset">${UI.pendDel==='reset'?'Onaylamak için tekrar bas':'Örnek verileri sıfırla'}</button></div></div>`:''}`;
}


/* ---------- antrenör: idman şablonları (v22) ---------- */
const BT_COL={'Isınma':'#7aa7e0','Teknik':'#2a78d6','Taktik':'#6c4bd1','Kondisyon':'#d0453c','Bitiricilik':'#e08a1e','Duran top':'#b8860b','Oyun':'#1f8a55','Soğuma':'#98a2b6'};
const tplMin=t=>t.blocks.reduce((a,b)=>a+(+b.min||0),0);
const tplOwn=t=>t.by&&t.by===UI.coachId;
function tplBar(blocks){const tot=Math.max(1,blocks.reduce((a,b)=>a+(+b.min||0),0));
  return `<div class="tplbar" aria-hidden="true">${blocks.map(b=>`<i style="flex:${(+b.min||0)/tot};background:${BT_COL[b.type]||'#999'}" title="${b.type} · ${b.min} dk"></i>`).join('')}</div>`}
function tplLibrary(){
  const all=S.templates||[], fs=[...new Set(all.map(t=>t.focus).filter(Boolean))];
  if(UI.tplF!=='all'&&UI.tplF!=='mine'&&!fs.includes(UI.tplF))UI.tplF='all';
  const list=all.filter(t=>UI.tplF==='all'||(UI.tplF==='mine'?tplOwn(t):t.focus===UI.tplF)).sort((a,b)=>(tplOwn(b)?1:0)-(tplOwn(a)?1:0)||(b.uses||0)-(a.uses||0));
  const legend=[...new Set(all.flatMap(t=>t.blocks.map(b=>b.type)))];
  return `<div class="card row between" style="flex-wrap:wrap;gap:10px;padding:14px 18px"><div><b>İdman şablonları</b><div class="muted" style="font-size:13px">Sık kullandığın idmanları şablon olarak sakla; "İdman oluştur" derken şablon seçince idmanın planı hazır gelir. Kulüp şablonları tüm antrenörlere açıktır.</div></div>
    <button class="btn gold" data-act="tplNew">+ Yeni şablon</button></div>
  <div class="seg" style="align-self:flex-start;flex-wrap:wrap">${[['all','Tümü'],['mine','Benim şablonlarım'],...fs.map(f=>[f,f])].map(([k,l])=>`<button class="${UI.tplF===k?'on geldi':''}" data-act="subTab" data-k="tplF" data-v="${k}">${l}</button>`).join('')}</div>
  <div class="tplgrid">${list.map(t=>{const own=tplOwn(t),c=t.by?S.coaches.find(x=>x.id===t.by):null;
    return `<div class="card tplcard"><div class="row between" style="gap:8px;align-items:flex-start"><div style="min-width:0"><h3 style="margin:0">${esc(t.name)}</h3>
        <div class="muted" style="font-size:12.5px;margin-top:2px">${own?'Senin şablonun':c?esc(c.name):'Kulüp şablonu'}${t.uses?` · ${t.uses} kez kullanıldı`:''}</div></div>
        ${t.focus?`<span class="pill neu">${t.focus}</span>`:''}</div>
      <div class="row between" style="margin-top:10px"><b class="num">${tplMin(t)} dk</b><span class="muted" style="font-size:12.5px">${t.blocks.length} bölüm</span></div>
      ${tplBar(t.blocks)}
      ${t.note?`<div class="muted" style="font-size:13px;margin-top:8px">${esc(t.note)}</div>`:''}
      <details style="margin-top:8px"><summary class="muted" style="cursor:pointer;font-size:13px;font-weight:600">Bölümleri göster</summary>
        <div class="list" style="margin-top:6px">${t.blocks.map((b,i)=>`<div class="li" style="padding:6px 0;align-items:flex-start"><span class="tpldot" style="background:${BT_COL[b.type]||'#999'}"></span><span class="grow"><b style="font-size:14px">${b.type}</b> <span class="muted">· ${b.min} dk</span><div class="muted" style="font-size:12.5px">${esc(b.desc||'')}${b.eq?' · Malzeme: '+esc(b.eq):''}</div></span></div>`).join('')}</div></details>
      <div class="row" style="gap:6px;margin-top:12px;flex-wrap:wrap">${own?`<button class="btn sm" data-act="tplEdit" data-id="${t.id}">Düzenle</button>`:''}<button class="btn sm" data-act="tplCopy" data-id="${t.id}">${own?'Kopyala':'Kopyala ve düzenle'}</button>
        ${own?`<button class="btn sm danger" data-act="tplDel" data-id="${t.id}">${UI.pendDel==='tp'+t.id?'Silmeyi onayla':'Sil'}</button>`:''}</div></div>`}).join('')||'<div class="card empty">Bu filtrede şablon yok.</div>'}</div>
  <div class="row muted" style="gap:12px;font-size:12px;flex-wrap:wrap">${legend.map(b=>`<span><span class="tpldot" style="background:${BT_COL[b]}"></span> ${b}</span>`).join('')}</div>`;
}
function vTplSheet(){
  const x=UI.tpx, tot=tplMin(x);
  return `<div class="card"><div class="row between"><button class="btn sm" data-act="tplBack">← Geri</button><span class="pill neu">${x.id?'Şablonu düzenle':'Yeni şablon'}</span></div>
    <div class="form" style="margin-top:12px"><label>Şablon adı<input type="text" value="${esc(x.name)}" data-ch="tpF" data-k="name" placeholder="Örn. Maç öncesi hafif idman"></label>
      <label>Odak<select data-ch="tpF" data-k="focus"><option value="">Belirtilmedi</option>${FOCUS.map(f=>`<option ${f===x.focus?'selected':''}>${f}</option>`).join('')}</select></label>
      <label class="full">Not (isteğe bağlı)<input type="text" value="${esc(x.note||'')}" data-ch="tpF" data-k="note" placeholder="Örn. Maçtan bir gün önce, düşük yoğunluk"></label></div></div>
  <div class="card" style="padding:6px 16px">
    ${x.blocks.map((b,i)=>`<div class="prow tprow"><span class="pidx" style="background:${BT_COL[b.type]||'var(--surface-2)'};color:#fff;border-radius:6px">${i+1}</span>
      <select data-ch="tpB" data-i="${i}" data-k="type" aria-label="Bölüm türü">${BLOCK_TYPES.map(t=>`<option ${t===b.type?'selected':''}>${t}</option>`).join('')}</select>
      <input type="text" value="${esc(b.desc)}" placeholder="Ne çalışılacak?" data-ch="tpB" data-i="${i}" data-k="desc" aria-label="Açıklama">
      <label class="pmin"><input type="number" min="1" max="120" value="${esc(b.min)}" data-ch="tpB" data-i="${i}" data-k="min" aria-label="Süre"> dk</label>
      <input type="text" value="${esc(b.eq)}" placeholder="Malzeme" data-ch="tpB" data-i="${i}" data-k="eq" aria-label="Malzeme">
      <span class="tpact"><button class="x" data-act="tpMove" data-i="${i}" data-d="-1" aria-label="Yukarı taşı" ${i===0?'disabled':''}>↑</button><button class="x" data-act="tpMove" data-i="${i}" data-d="1" aria-label="Aşağı taşı" ${i===x.blocks.length-1?'disabled':''}>↓</button><button class="x" style="font-size:20px" data-act="tpDelB" data-i="${i}" aria-label="Bölümü sil">×</button></span></div>`).join('')||'<div class="empty">Şablon boş. Bölüm ekle.</div>'}
    <div class="row" style="padding:12px 0;gap:6px;flex-wrap:wrap">${BLOCK_TYPES.map(t=>`<button class="btn sm" data-act="tpAddB" data-v="${t}"><span class="tpldot" style="background:${BT_COL[t]}"></span> ${t}</button>`).join('')}</div>
  </div>
  <div class="actionbar"><span>Toplam <b id="tpTot">${tot}</b> dk · ${x.blocks.length} bölüm</span><button class="btn gold" data-act="tplSaveX">Şablonu kaydet</button></div>`;
}
function tplUseForm(id){
  const t=S.templates.find(x=>x.id===id), list=S.trainings.filter(x=>myTeams().includes(x.team)&&x.date>=TODAY&&!hasAtt(x)).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
  if(!list.length)return `<div class="empty-state"><p>Planlanmış idmanın yok. Önce "İdman oluştur" ile idman ekle.</p></div>`;
  return `<form id="tpluse" class="form" data-id="${id}"><div class="full muted" style="font-size:13px">"${esc(t.name)}" (${tplMin(t)} dk) hangi idmanlara uygulansın? Planı olan idmanların planı değişir.</div>
    <div class="full list">${list.map((x,i)=>{const has=x.plan&&x.plan.blocks&&x.plan.blocks.length;return `<label class="li" style="cursor:pointer"><input type="checkbox" name="t_${x.id}" ${i===0?'checked':''} style="width:20px;height:20px"><span class="grow"><b>${DOWS[dowOf(x.date)]} ${fmtDs(x.date)} · ${TEAM[x.team].name}</b> <span class="muted">${x.time||''}</span><div class="muted" style="font-size:12.5px">${x.focus||''}${has?' · mevcut plan: '+planSum(x.plan):' · plan boş'}</div></span></label>`}).join('')}</div>
    ${t.focus?`<label class="full row" style="gap:8px;font-weight:500"><input type="checkbox" name="setFocus" checked style="width:18px;height:18px"> İdman odağını da "${t.focus}" yap</label>`:''}
    <div class="full row between"><span></span><button class="btn pri" type="submit">Uygula</button></div></form>`;
}

/* ---------- finans ---------- */
function vFinance(){
  const ym=UI.finYm, all=ym==='all';
  const txs=S.tx.filter(t=>all||t.date.startsWith(ym));
  const g=txs.filter(t=>t.kind==='gelir').reduce((a,t)=>a+t.amount,0), c=txs.filter(t=>t.kind==='gider').reduce((a,t)=>a+t.amount,0);
  const pym=all?CUR_YM:ym;
  let body='';
  if(UI.finTab==='cat')body=finCatView(all?CUR_YM:ym);
  else if(UI.finTab==='tx'){
    body=`<div class="card"><div class="row between" style="margin-bottom:8px"><h3 style="margin:0">Hareketler</h3><button class="btn pri" data-act="newTx">+ Gelir / gider ekle</button></div>
    <div class="tbl-wrap"><table><thead><tr><th>Tarih</th><th>Açıklama</th><th>Kategori</th><th>Tür</th><th class="r">Tutar</th><th></th></tr></thead><tbody>
    ${txs.slice(0,200).map(t=>`<tr><td style="white-space:nowrap">${fmtD(t.date)}</td><td>${esc(t.desc)}</td><td>${esc(t.cat)}</td><td><span class="pill ${t.kind==='gelir'?'good':'bad'}">${t.kind==='gelir'?'Gelir':'Gider'}</span></td><td class="r ${t.kind==='gelir'?'pos':'neg'}">${t.kind==='gelir'?'+':'−'}${tl(t.amount)}</td><td class="r"><button class="btn sm danger" data-act="delTx" data-id="${t.id}">${UI.pendDel===t.id?'Onayla':'Sil'}</button></td></tr>`).join('')||'<tr><td colspan="6" class="empty">Bu dönemde hareket yok</td></tr>'}
    </tbody></table></div>${txs.length>200?'<div class="muted">İlk 200 hareket gösteriliyor.</div>':''}</div>`;
  } else if(UI.finTab==='fee'){
    const ps=S.players.filter(p=>p.fee>0).sort((a,b)=>aidatPaid(a.id,pym)-aidatPaid(b.id,pym)||a.team.localeCompare(b.team));
    const paid=ps.filter(p=>aidatPaid(p.id,pym));
    body=`<div class="card"><div class="row between" style="margin-bottom:8px"><h3 style="margin:0">Aidat takibi · ${ymLabel(pym)}</h3><div class="row" style="gap:6px"><span class="pill good">${paid.length} ödedi · ${tl(paid.reduce((a,p)=>a+p.fee,0))}</span><span class="pill warn">${ps.length-paid.length} bekliyor · ${tl(ps.filter(p=>!aidatPaid(p.id,pym)).reduce((a,p)=>a+p.fee,0))}</span></div></div>
    <div class="tbl-wrap"><table><thead><tr><th>Oyuncu</th><th>Takım</th><th>Veli</th><th class="r">Aylık aidat</th><th>Durum</th><th></th></tr></thead><tbody>
    ${ps.map(p=>{const ok=aidatPaid(p.id,pym);return `<tr><td><b>${esc(pName(p))}</b></td><td>${teamsLabel(p)}</td><td>${esc(p.guardian.name)}<div class="muted" style="font-size:12.5px">${esc(p.guardian.phone)}</div></td><td class="r">${tl(p.fee)}</td><td><span class="pill ${ok?'good':'warn'}">${ok?'Ödendi':'Bekliyor'}</span></td><td class="r">${ok?'':`<button class="btn sm" data-act="payFee" data-id="${p.id}" data-ym="${pym}">Tahsil et</button>`}</td></tr>`}).join('')}
    </tbody></table></div></div>`;
  } else {
    const ps=S.players.filter(p=>p.salary>0).sort((a,b)=>b.salary-a.salary);
    const rows=[...ps.map(p=>({k:'pid',v:p.id,name:pName(p),role:'A Takım · '+p.pos,sal:p.salary})),...S.staff.map(s=>({k:'sid',v:s.id,name:s.name,role:s.role,sal:s.salary}))];
    const unpaid=rows.filter(r=>!salPaid(r.k,r.v,pym));
    body=`<div class="card"><div class="row between" style="margin-bottom:8px"><h3 style="margin:0">Maaşlar · ${ymLabel(pym)}</h3><div class="row" style="gap:8px"><span class="pill ${unpaid.length?'warn':'good'}">${unpaid.length?unpaid.length+' ödenmedi · '+tl(unpaid.reduce((a,r)=>a+r.sal,0)):'Hepsi ödendi'}</span>${unpaid.length?`<button class="btn gold sm" data-act="payAll" data-ym="${pym}">Tümünü gider olarak işle</button>`:''}</div></div>
    <div class="tbl-wrap"><table><thead><tr><th>Ad soyad</th><th>Görev</th><th class="r">Aylık</th><th>Durum</th><th></th></tr></thead><tbody>
    ${rows.map(r=>{const ok=salPaid(r.k,r.v,pym);return `<tr><td><b>${esc(r.name)}</b></td><td>${esc(r.role)}</td><td class="r">${tl(r.sal)}</td><td><span class="pill ${ok?'good':'warn'}">${ok?'Ödendi':'Ödenmedi'}</span></td><td class="r">${ok?'':`<button class="btn sm" data-act="paySal" data-k="${r.k}" data-id="${r.v}" data-ym="${pym}">Öde</button>`}</td></tr>`}).join('')}
    </tbody></table></div><div class="muted" style="margin-top:8px;font-size:13px">Toplam aylık maaş yükü: <b>${tl(rows.reduce((a,r)=>a+r.sal,0))}</b></div></div>`;
  }
  return `
  <div class="row between">
    <select data-ch="finYm" aria-label="Dönem">${[...MONTHS].reverse().map(m=>`<option value="${m}" ${m===ym?'selected':''}>${ymLabel(m)}</option>`).join('')}<option value="all" ${all?'selected':''}>Tüm dönemler</option></select>
    <span class="row" style="gap:12px;flex-wrap:wrap"><button class="btn sm" data-act="catManage">Kategoriler</button><span class="muted">Kasa bakiyesi: <b class="num" style="color:var(--ink)">${tl(balance())}</b></span></span>
  </div>
  <div class="grid g3">
    <div class="card kpi"><div class="l">Gelir</div><div class="v num pos">${tl(g)}</div></div>
    <div class="card kpi"><div class="l">Gider</div><div class="v num neg">${tl(c)}</div></div>
    <div class="card kpi"><div class="l">Net</div><div class="v num ${g-c>=0?'pos':'neg'}">${tl(g-c)}</div></div>
  </div>
  <div class="tabs">${[['tx','Hareketler'],['cat','Kategori toplamları'],['fee','Aidatlar<span class="tlong">&nbsp;(Futbol Okulu & U15)</span>'],['sal','Maaşlar<span class="tlong">&nbsp;(A Takım & teknik ekip)</span>']].map(([k,n])=>`<button class="${UI.finTab===k?'on':''}" data-act="finTab" data-t="${k}">${n}</button>`).join('')}</div>
  ${body}`;
}
/* Gelir-Gider › Kategori toplamları: ay ve yıl bazında, kategoriye göre toplam (kümülatif) */
function finCatView(ym){
  const per=UI.catPer==='y'?'y':'m';
  const years=[...new Set(S.tx.map(t=>t.date.slice(0,4)))].sort();
  if(!years.includes(UI.catYear))UI.catYear=years.includes(CUR_YM.slice(0,4))?CUR_YM.slice(0,4):years[years.length-1];
  const cats=k=>{const fromData=[...new Set(S.tx.filter(t=>t.kind===k).map(t=>t.cat))],base=catList(k);return [...base,...fromData.filter(c=>!base.includes(c))]};
  const sum=(k,f)=>S.tx.filter(t=>t.kind===k&&f(t)).reduce((a,t)=>a+t.amount,0);
  const seg=`<div class="seg" style="align-self:flex-start">${[['m','Ay bazında'],['y','Yıl bazında']].map(([k,n])=>`<button class="${per===k?'on':''}" data-act="subTab" data-k="catPer" data-v="${k}">${n}</button>`).join('')}</div>`;
  if(per==='m'){
    const y=ym.slice(0,4), inM=t=>t.date.startsWith(ym), ytd=t=>t.date.startsWith(y)&&t.date.slice(0,7)<=ym;
    const box=k=>{const list=cats(k).map(c=>({c,m:sum(k,t=>t.cat===c&&inM(t)),y:sum(k,t=>t.cat===c&&ytd(t))}));
      const tm=list.reduce((a,x)=>a+x.m,0),ty=list.reduce((a,x)=>a+x.y,0),mx=Math.max(1,...list.map(x=>x.m));
      return `<div class="card" style="min-width:0"><div class="row between" style="margin-bottom:8px"><h3 style="margin:0">${k==='gelir'?'Gelir':'Gider'} kategorileri</h3><span class="pill ${k==='gelir'?'good':'bad'}">${ymLabel(ym)} · ${tl(tm)}</span></div>
      <div class="tbl-wrap"><table class="cattbl"><thead><tr><th>Kategori</th><th class="catbar" style="width:34%"></th><th class="r">${MN[+ym.slice(5)-1]}</th><th class="r cpay">Pay</th><th class="r">Yıl başından</th></tr></thead><tbody>
      ${list.map(x=>`<tr><td>${esc(x.c)}</td><td class="catbar"><span class="hbar" style="display:block;padding:0"><span class="t" style="display:block"><i style="width:${x.m/mx*100}%;background:var(--${k==='gelir'?'good':'bad'})"></i></span></span></td><td class="r">${x.m?tl(x.m):'<span class="muted">—</span>'}</td><td class="r muted cpay">${tm&&x.m?'%'+Math.round(x.m/tm*100):'—'}</td><td class="r">${x.y?tl(x.y):'<span class="muted">—</span>'}</td></tr>`).join('')}
      <tr><td><b>Toplam</b></td><td class="catbar"></td><td class="r"><b class="${k==='gelir'?'pos':'neg'}">${tl(tm)}</b></td><td class="cpay"></td><td class="r"><b>${tl(ty)}</b></td></tr></tbody></table></div></div>`};
    const gm=sum('gelir',inM),cm=sum('gider',inM),gy=sum('gelir',ytd),cy=sum('gider',ytd);
    return `<div class="row between">${seg}<span class="muted" style="font-size:13px">Dönemi üstteki seçimden değiştirebilirsin · "Yıl başından" ${y} Ocak'tan ${ymLabel(ym)} sonuna kadarki toplamdır.</span></div>
    <div class="grid g2e">${box('gelir')}${box('gider')}</div>
    <div class="card"><h3>Net durum</h3><div class="sumgrid">
      <div><span>${ymLabel(ym)} · gelir</span><b class="pos">${tl(gm)}</b></div><div><span>${ymLabel(ym)} · gider</span><b class="neg">${tl(cm)}</b></div><div><span>${ymLabel(ym)} · net</span><b class="${gm-cm>=0?'pos':'neg'}">${tl(gm-cm)}</b></div>
      <div><span>Yıl başından · gelir</span><b class="pos">${tl(gy)}</b></div><div><span>Yıl başından · gider</span><b class="neg">${tl(cy)}</b></div><div><span>Yıl başından · net</span><b class="${gy-cy>=0?'pos':'neg'}">${tl(gy-cy)}</b></div></div></div>`;
  }
  const y=UI.catYear, inY=t=>t.date.startsWith(y);
  const ms=[...new Set(S.tx.filter(inY).map(t=>t.date.slice(0,7)))].filter(m=>m<=CUR_YM).sort();
  const mLab=m=>MN[+m.slice(5)-1].slice(0,3);
  const rows=k=>cats(k).map(c=>{const v=ms.map(m=>sum(k,t=>t.cat===c&&t.date.startsWith(m))),tot=sum(k,t=>t.cat===c&&inY(t));
      return `<tr><td>${esc(c)}</td>${v.map(x=>`<td class="r">${x?tl(x):'<span class="muted">—</span>'}</td>`).join('')}<td class="r"><b>${tot?tl(tot):'—'}</b></td></tr>`}).join('');
  const totRow=(k,lab,cls)=>`<tr><td><b>${lab}</b></td>${ms.map(m=>`<td class="r"><b class="${cls}">${tl(sum(k,t=>t.date.startsWith(m)))}</b></td>`).join('')}<td class="r"><b class="${cls}">${tl(sum(k,inY))}</b></td></tr>`;
  const net=ms.map(m=>sum('gelir',t=>t.date.startsWith(m))-sum('gider',t=>t.date.startsWith(m)));
  let run=0;const cum=net.map(v=>run+=v);
  const gY=sum('gelir',inY),cY=sum('gider',inY);
  const head=`<thead><tr><th>Kategori</th>${ms.map(m=>`<th class="r">${mLab(m)}</th>`).join('')}<th class="r">${y} toplam</th></tr></thead>`;
  return `<div class="row between">${seg}<label class="row muted" style="gap:8px;font-weight:600">Yıl <select data-ch="catYear" aria-label="Yıl">${years.map(x=>`<option value="${x}" ${x===y?'selected':''}>${x}</option>`).join('')}</select></label></div>
  <div class="grid g3"><div class="card kpi"><div class="l">${y} toplam gelir</div><div class="v num pos">${tl(gY)}</div></div><div class="card kpi"><div class="l">${y} toplam gider</div><div class="v num neg">${tl(cY)}</div></div><div class="card kpi"><div class="l">${y} net</div><div class="v num ${gY-cY>=0?'pos':'neg'}">${tl(gY-cY)}</div></div></div>
  <div class="card"><div class="row between" style="margin-bottom:8px"><h3 style="margin:0">Gelir kategorileri · ${y}</h3><span class="muted" style="font-size:13px">${ms.length?mLab(ms[0])+'–'+mLab(ms[ms.length-1]):''}</span></div>
    <div class="tbl-wrap"><table>${head}<tbody>${rows('gelir')}${totRow('gelir','Toplam gelir','pos')}</tbody></table></div></div>
  <div class="card"><div class="row between" style="margin-bottom:8px"><h3 style="margin:0">Gider kategorileri · ${y}</h3><span class="muted" style="font-size:13px">${ms.length?mLab(ms[0])+'–'+mLab(ms[ms.length-1]):''}</span></div>
    <div class="tbl-wrap"><table>${head}<tbody>${rows('gider')}${totRow('gider','Toplam gider','neg')}</tbody></table></div></div>
  <div class="card"><h3>Aylık net ve kümülatif kasa akışı · ${y}</h3><div class="tbl-wrap"><table><thead><tr><th></th>${ms.map(m=>`<th class="r">${mLab(m)}</th>`).join('')}<th class="r">${y} toplam</th></tr></thead><tbody>
    <tr><td>Aylık net</td>${net.map(v=>`<td class="r ${v>=0?'pos':'neg'}">${tl(v)}</td>`).join('')}<td class="r"><b class="${gY-cY>=0?'pos':'neg'}">${tl(gY-cY)}</b></td></tr>
    <tr><td><b>Kümülatif (yıl başından)</b></td>${cum.map(v=>`<td class="r"><b class="${v>=0?'pos':'neg'}">${tl(v)}</b></td>`).join('')}<td></td></tr></tbody></table></div>
    <div class="muted" style="font-size:12.5px;margin-top:8px">${y===CUR_YM.slice(0,4)?`${ymLabel(CUR_YM)} henüz bitmedi; rakamlar bugüne kadarki hareketleri gösterir.`:''}</div></div>`;
}
function txForm(){
  return `<form id="txform" class="form">
   <label>Kategori<select name="cat">${['gelir','gider'].map(k=>[k,catList(k)]).map(([k,arr])=>`<optgroup label="${k==='gelir'?'Gelir':'Gider'}">${arr.map(c=>`<option value="${k}|${esc(c)}">${esc(c)}</option>`).join('')}</optgroup>`).join('')}</select><button type="button" class="linkbtn" style="align-self:flex-start;padding:2px 0;font-size:13px" data-act="catManage">Kategori ekle veya düzenle</button></label>
   <label>Tarih<input type="date" name="date" value="${TODAY}" required></label>
   <label>Tutar (₺)<input type="number" name="amount" min="1" step="1" required></label>
   <label>Açıklama<input type="text" name="desc" placeholder="Örn. ${PREV_MN} elektrik faturası" required></label>
   <div class="full row between"><span></span><button class="btn pri" type="submit">Kaydet</button></div>
  </form>`;
}

/* ---------- modal & toast ---------- */
function openModal(title,body,actions=''){
  document.getElementById('modalBox').classList.remove('fixed');
  document.getElementById('modalBox').innerHTML=`<div class="modal-h"><h2>${title}</h2><div class="row" style="gap:8px">${actions}<button class="x" data-act="close" aria-label="Kapat">×</button></div></div><div class="modal-b" id="modalBody">${body}</div>`;
  document.getElementById('modal').classList.add('open'); document.body.style.overflow='hidden';
}
function closeModal(){document.getElementById('modal').classList.remove('open');document.body.style.overflow='';UI.md=null;UI.pendDel=null}
let tt; function toast(m){const t=document.getElementById('toast');t.textContent=m;t.style.display='block';clearTimeout(tt);tt=setTimeout(()=>t.style.display='none',2600)}

/* ---------- işlemler ---------- */
function payFee(id,ym){const p=byId(id);if(!p||aidatPaid(id,ym))return;
  S.tx.unshift({id:uid('x'),date:ym===CUR_YM?TODAY:ym+'-28',kind:'gelir',cat:'Aidat',amount:p.fee,desc:`${pName(p)} · ${teamsLabel(p)} aidatı`,pid:id,period:ym});save();toast(`${pName(p)} aidatı gelir olarak işlendi`)}
function paySal(k,id,ym){
  if(salPaid(k,id,ym))return;
  if(k==='pid'){const p=byId(id);S.tx.unshift({id:uid('x'),date:ym===CUR_YM?TODAY:ym+'-28',kind:'gider',cat:'Oyuncu maaşı',amount:p.salary,desc:`${pName(p)} maaşı`,pid:id,period:ym})}
  else{const s=S.staff.find(x=>x.id===id);S.tx.unshift({id:uid('x'),date:ym===CUR_YM?TODAY:ym+'-28',kind:'gider',cat:'Teknik ekip maaşı',amount:s.salary,desc:`${s.name} maaşı`,sid:id,period:ym})}
  save();
}
const ACT={
  logout:()=>logout(),
  authMode:el=>{if(AUTH.join)leaveJoin();AUTH.mode=el.dataset.v;AUTH.err='';renderAuth()},
  pwShow:el=>{const i=el.parentElement.querySelector('input'),sh=i.type==='password';i.type=sh?'text':'password';el.textContent=sh?'Gizle':'Göster';el.setAttribute('aria-label',sh?'Şifreyi gizle':'Şifreyi göster')},
  demoLogin:el=>{const u=userByEmail(el.dataset.e);if(u)loginAs(u)},
  permEdit:el=>{const u=(S.users||[]).find(x=>x.id===el.dataset.id);if(!u||u.role!=='admin'||!isOwner())return;openModal(`${esc(u.name)} · yetkiler`,permForm(u))},
  permPreset:el=>{const u=(S.users||[]).find(x=>x.id===el.dataset.id);if(!u||u.role!=='admin'||!isOwner())return;u.perms=Object.fromEntries(PERM_KEYS.map(k=>[k,el.dataset.v==='all'||k!=='finance']));save();render();
    document.getElementById('modalBody').innerHTML=permForm(u);toast(el.dataset.v==='all'?'Bütün bölümler açıldı':'Mali işler kapatıldı, diğerleri açık')},
  teamOpen:el=>{if(UI.view!=='teams'){UI.view='teams';try{history.replaceState(null,'','#'+HASH.teams)}catch(e){}}UI.teamOpen=el.dataset.id;UI.teamTab='teams';UI.pendDel=null;render();window.scrollTo(0,0)},
  teamBack:()=>{UI.teamOpen=null;UI.pendDel=null;render();window.scrollTo(0,0)},
  teamTab:el=>{UI.teamTab=el.dataset.v;UI.teamOpen=null;UI.pendDel=null;render()},
  teamDel:el=>{const id=el.dataset.id,t=TEAM[id];if(!t||UI.role!=='admin')return;
    if(S.players.some(p=>inTeam(p,id))||S.trainings.some(x=>x.team===id)||S.matches.some(m=>m.team===id)||(S.tests||[]).some(x=>x.team===id)){toast('Bu takımın kayıtları olduğu için silinemez');return}
    const k='tm'+id;if(UI.pendDel!==k){UI.pendDel=k;render();return}
    UI.pendDel=null;S.teams=S.teams.filter(x=>x.id!==id);S.coaches.forEach(c=>c.teams=c.teams.filter(x=>x!==id));refreshTeams();UI.teamOpen=null;
    if(UI.team!=='all'&&UI.team!=='none'&&!TEAM[UI.team])UI.team='all';if(!TEAM[UI.gTeam])UI.gTeam=(TEAMS[0]||{}).id||'a';save();render();toast(t.name+' silindi')},
  ptab:el=>{const box=el.closest('.pdetail');if(!box)return;UI.ptab=el.dataset.k;
    box.querySelectorAll('.ptabs button').forEach(b=>{const on=b.dataset.k===UI.ptab;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
    box.querySelectorAll('.ppanel').forEach(pn=>pn.hidden=pn.dataset.k!==UI.ptab);const sc=box.querySelector('.ppanels');if(sc)sc.scrollTop=0;
    try{el.scrollIntoView({block:'nearest',inline:'nearest'})}catch(e){}},
  trfNew:()=>{openModal('Transfer ekle',trfForm());trfSync(document.getElementById('trfform'))},
  trfTab:el=>{UI.trfTab=el.dataset.v;UI.pendDel=null;render()},
  trfLoanEnd:el=>{const p=byId(el.dataset.id);if(!p)return;const out=el.dataset.k==='out';
    openModal(out?'Kiralıktan dönüş':'Kiralık oyuncuyu kulübüne gönder',trfForm({dir:out?'in':'out',type:'donus',pid:p.id}));trfSync(document.getElementById('trfform'))},
  trfEdit:el=>{const t=(S.transfers||[]).find(x=>x.id===el.dataset.id);if(t)openModal('Transferi düzenle',trfEditForm(t))},
  trfDel:el=>{const id=el.dataset.id,k='trf'+id;if(UI.pendDel!==k){UI.pendDel=k;render();return}UI.pendDel=null;S.transfers=S.transfers.filter(x=>x.id!==id);save();render();toast('Transfer kaydı silindi')},
  reqOk:el=>{const u=(S.users||[]).find(x=>x.id===el.dataset.id);if(!u||!u.pending||!canApprove(u))return;
    if(u.role==='coach'){const cid=uid('c'),tm=u.team&&TEAM[u.team]?[u.team]:[];S.coaches.push({id:cid,name:u.name,phone:u.phone||'',email:u.email,teams:tm});u.ref=cid;
      tm.forEach(t=>pushNotif({aud:'coach',coach:cid,team:t,kind:'team',title:'Kulübe hoş geldin',text:`${TEAM[t].name} takımına antrenör olarak atandın`,by:'Yönetici'}))}
    if(u.role==='admin')u.perms={finance:false};
    const how=u.role==='player'?approvePlayer(u):'';
    u.pending=false;delete u.team;UI.pendDel=null;save();render();toast(`${u.name} onaylandı${how?' · '+how:''}${u.role==='admin'?' · mali işler kapalı başladı, Yetkiler\'den açabilirsin':''}`)},
  reqNo:el=>{const u=(S.users||[]).find(x=>x.id===el.dataset.id);if(!u||!u.pending||!canApprove(u))return;const k='rq'+u.id;if(UI.pendDel!==k){UI.pendDel=k;render();return}
    S.users=S.users.filter(x=>x.id!==u.id);UI.pendDel=null;save();render();toast('Başvuru reddedildi')},
  invNew:()=>openModal('Davet bağlantısı oluştur',invForm()),
  invCopy:el=>{try{navigator.clipboard.writeText(el.dataset.t).then(()=>toast('Davet mesajı kopyalandı'),()=>toast('Kopyalanamadı; bağlantıyı elle kopyala'))}catch(e){toast('Kopyalanamadı; bağlantıyı elle kopyala')}},
  invTry:el=>{const c=el.dataset.c;try{history.replaceState(null,'','#katil-'+c)}catch(e){}startJoin(c)},
  invOff:el=>{const i=(S.invites||[]).find(x=>x.id===el.dataset.id);if(!i||!canInvite(i.role))return;const k='inv'+i.id;if(UI.pendDel!==k){UI.pendDel=k;render();return}
    i.active=false;UI.pendDel=null;save();render();toast('Bağlantı kapatıldı; artık kimse bununla kaydolamaz')},
  kidPick:el=>{KF.pick=el.dataset.id;KF.err='';kfRefresh(el.dataset.ctx)},
  kidCancel:el=>{KF.pick=null;KF.err='';kfRefresh(el.dataset.ctx)},
  kidVerify:el=>{const ctx=el.dataset.ctx,p=byId(KF.pick),b=(document.getElementById('kidBirth')||{}).value;if(!p)return;
    if(KF.tries>=5){KF.err='Çok fazla hatalı deneme yapıldı. Kulübünden seni eklemesini iste.';kfRefresh(ctx);return}
    if(!b){KF.err='Doğum tarihini seç.';kfRefresh(ctx);return}
    if(b!==p.birth){KF.tries++;KF.err='Doğum tarihi kulüp kaydıyla uyuşmuyor.'+(KF.tries>=3?' Kalan deneme hakkı: '+Math.max(0,5-KF.tries):'');kfRefresh(ctx);return}
    kidAdd(ctx,p.id)},
  kidPhone:el=>kidAdd('join',el.dataset.id),
  kidUnpick:el=>{AUTH.join.kids=AUTH.join.kids.filter(x=>x!==el.dataset.id);renderJoin()},
  joinBack:()=>{const J=AUTH.join;if(!J)return;J.step=Math.max(1,J.step-1);AUTH.err='';kfReset();renderJoin()},
  joinFinish:()=>joinFinish(),
  pendCheck:()=>{const u=curUser();if(u&&!u.pending)loginAs(u);else toast('Başvurun henüz onaylanmadı')},
  kidSel:el=>{if(!veliRefs(curUser()).includes(el.dataset.id))return;S.veliPid=el.dataset.id;save();render()},
  kidNew:()=>{kfReset();openModal('Çocuğunu ekle',`<div class="muted" style="font-size:13.5px;margin-bottom:12px">Çocuğunu adıyla bul, doğum tarihiyle doğrula. Eklediğin her çocuğun idman, maç ve gelişim bilgilerini panelinin üstündeki seçiciden takip edebilirsin.</div>${kidFinder('app')}`)},
  kidRemove:el=>{const u=curUser(),id=el.dataset.id;if(!u)return;const k='kr'+id;if(UI.pendDel!==k){UI.pendDel=k;render();return}
    u.refs=veliRefs(u).filter(x=>x!==id);delete u.ref;if(S.veliPid===id)S.veliPid=u.refs.find(x=>byId(x))||null;UI.pendDel=null;save();render();toast('Çocuk hesabından kaldırıldı')},
  catManage:()=>{UI.pendDel=null;openModal('Gelir-gider kategorileri',catManager())},
  catDel:el=>{const k=el.dataset.k,c=el.dataset.c,key='cat'+k+'|'+c;if(UI.pendDel!==key){UI.pendDel=key;document.getElementById('modalBody').innerHTML=catManager();return}
    UI.pendDel=null;S.catsCustom[k]=(S.catsCustom[k]||[]).filter(x=>x!==c);save();document.getElementById('modalBody').innerHTML=catManager();render();toast(`"${c}" kategorisi silindi`)},
  rpSet:el=>{const R=rpState();R[el.dataset.k]=el.dataset.v;render()},
  rpAll:el=>{const R=rpState();rpSections(R).forEach(([k])=>R.sec[k]=el.dataset.v==='1');render()},
  rpPreset:el=>rpPreset(el.dataset.v),
  rpPdf:el=>rpDownload(el),
  catHide:el=>catToggle(el.dataset.k,el.dataset.c,true),
  catShow:el=>catToggle(el.dataset.k,el.dataset.c,false),
  fxImport:()=>{UI.pendDel=null;fxiStart()},
  fxNew:()=>{UI.pendDel=null;if(!fxTeamsCan().length){toast('Önce Takımlar sayfasından maç oynayan bir takım ekle');return}openModal('Fikstüre maç ekle',fxEditForm(null))},
  fxEdit:el=>{UI.pendDel=null;openModal('Fikstürü düzelt',fxEditForm(el.dataset.id))},
  fixDel:el=>fxDelete(el),
  fxBack:()=>{fxCollect();UI.fxi.step=1;document.querySelector('#modalBox .modal-h h2').textContent='Fikstürü içe aktar';document.getElementById('modalBody').innerHTML=fxiStep1()},
  fxSample:()=>{const ta=document.querySelector('#fxi1 textarea[name="text"]');if(ta){ta.value=FX_SAMPLE();UI.fxi.text=ta.value}},
  fxTpl:()=>fxTemplate(),
  mcTab:el=>{UI.mcTab=el.dataset.v;document.getElementById('modalBody').innerHTML=mNewForm()},
  adminNew:()=>{if(!isOwner()){toast('Yönetici eklemek başkanın yetkisinde');return}openModal('Yönetici ekle',adminForm())},
  famNew:()=>openModal('Veli veya sporcu hesabı aç',famForm()),
  pwChange:()=>openModal('Şifre değiştir',pwForm()),
  accReset:el=>{const u=(S.users||[]).find(x=>x.id===el.dataset.id);if(!u||!canManage(u))return;const k='rs'+u.id;if(UI.pendDel!==k){UI.pendDel=k;render();return}
    UI.pendDel=null;const pw=genPw();u.hash=pwHash(u.email,pw);u.mustChange=true;save();render();credModal('Yeni geçici şifre',u,pw)},
  accDel:el=>{const u=(S.users||[]).find(x=>x.id===el.dataset.id);if(!u||!canManage(u)||u.id===UI.uid)return;const k='ad'+u.id;if(UI.pendDel!==k){UI.pendDel=k;render();return}
    S.users=S.users.filter(x=>x.id!==u.id);UI.pendDel=null;save();render();toast(ROLE_L[u.role]+' hesabı kaldırıldı')},
  logoDel:()=>{if(UI.pendDel!=='logo'){UI.pendDel='logo';render();return}UI.pendDel=null;S.club.logo=null;save();renderBrand();render();toast('Logo kaldırıldı')},
  credCopy:el=>{try{navigator.clipboard.writeText(el.dataset.t).then(()=>toast('Giriş bilgileri kopyalandı'),()=>toast('Kopyalanamadı; bilgileri elle not al'))}catch(e){toast('Kopyalanamadı; bilgileri elle not al')}},
  subTab:el=>{UI[el.dataset.k]=el.dataset.v;render()},
  trDetail:el=>{const t=S.trainings.find(x=>x.id===el.dataset.id);openModal(`${TEAM[t.team].name} idmanı · ${fmtD(t.date)}`,trainingDetail(t),can.enter()?`<button class="btn" data-act="trStart" data-t="${t.team}" data-d="${t.date}">Yoklamayı düzenle</button><button class="btn" data-act="rateStart" data-id="${t.id}">Puanları düzenle</button><button class="btn" data-act="planStart" data-t="${t.team}" data-d="${t.date}">Odak ve planı düzenle</button>`:'')},
  teamNew:()=>openModal('Yeni takım',teamForm(null)),
  bell:()=>toggleBell(),
  pfClear:()=>{UI.pf='all';UI.q='';render()},
  calDay:el=>{UI.calDay=el.dataset.d;if(el.dataset.d.slice(0,7)!==UI.calYM)UI.calYM=el.dataset.d.slice(0,7);render();if(innerWidth<821){const a=document.querySelector('.calside');if(a)a.scrollIntoView({behavior:'smooth',block:'start'})}},
  calMonth:el=>{const d=+el.dataset.d;if(!d){UI.calYM=TODAY.slice(0,7);UI.calDay=TODAY}else{const [y,m]=UI.calYM.split('-').map(Number),t=new Date(Date.UTC(y,m-1+d,1));UI.calYM=iso(t.getTime()).slice(0,7);UI.calDay=UI.calYM===TODAY.slice(0,7)?TODAY:UI.calYM+'-01'}render()},
  wkNav:el=>{const d=+el.dataset.d,k=el.dataset.k;UI[k]=d===0?0:(UI[k]||0)+d;render()},
  notifGo:el=>{UI.bellOpen=false;UI.bellSeen=null;const v=el.dataset.v;if(el.dataset.t){if(v==='matches')UI.mTab=el.dataset.t}if(v==='training')UI.trTab='today';if(allowedViews().includes(v))go(v);else renderBell()},
  trNew:el=>openModal('İdman oluştur',trCreateForm(el&&el.dataset.d)),
  trEdit:el=>{const t=S.trainings.find(x=>x.id===el.dataset.id);UI.pendDel=null;openModal(`${TEAM[t.team].name} idmanı · ${fmtD(t.date)}`,trEditForm(t))},
  trCancel:el=>{const id=el.dataset.id;if(UI.pendDel!=='c'+id){UI.pendDel='c'+id;openModal('İdmanı iptal et',trEditForm(S.trainings.find(x=>x.id===id)));return}
    const t=S.trainings.find(x=>x.id===id);S.trainings=S.trainings.filter(x=>x.id!==id);const n=notify(t.team,'iptal','İdman iptal edildi',`${fullDay(t.date)} · ${t.time||''} idmanı iptal edildi`);UI.pendDel=null;save();closeModal();render();toast(`İdman iptal edildi · ${n} sporcuya bildirim gitti`)},
  mNew:el=>{UI.pendDel=null;if(!el.dataset.id)UI.mcTab='lig';const m=el.dataset.id&&S.matches.find(x=>x.id===el.dataset.id);openModal(m&&!m.tbd?'Maçı düzenle':m?'Maçın gün ve saatini gir':'Maç oluştur',mCreateForm(el.dataset.id||null,el.dataset.d))},
  mCancel:el=>{const id=el.dataset.id;if(UI.pendDel!=='m'+id){UI.pendDel='m'+id;openModal('Maçı düzenle',mCreateForm(id));return}
    const m=S.matches.find(x=>x.id===id);if(m.friendly)S.matches=S.matches.filter(x=>x.id!==id);else{m.tbd=true;m.time='';delete m.place;delete m.meet}
    const n=notify(m.team,'iptal',m.friendly?'Maç iptal edildi':'Maç ertelendi',`${esc(m.opp)} maçı ${m.friendly?'iptal edildi':'ertelendi · yeni gün ve saat açıklanacak'}`);UI.pendDel=null;save();closeModal();render();toast(`${m.friendly?'Maç iptal edildi':'Maç tarihi kaldırıldı'} · ${n} sporcuya bildirim gitti`)},
  tpAdd:(el,e)=>{if(e)e.preventDefault();openModal(`${TEAM[el.dataset.t].name} · oyuncu ekle`,tpAddForm(el.dataset.t))},
  tpRemove:el=>{const k=el.dataset.p+'|'+el.dataset.t;UI.openRoster=el.dataset.t;if(UI.pendDel!==k){UI.pendDel=k;render();return}
    const p=byId(el.dataset.p);removeFromTeam(p,el.dataset.t);notifyCoaches(el.dataset.t,'team','Kadrodan oyuncu çıkarıldı',`${pName(p)} ${TEAM[el.dataset.t].name} kadrosundan çıkarıldı`);UI.pendDel=null;save();render();toast(`${pName(p)} ${TEAM[el.dataset.t].name} takımından çıkarıldı${pTeams(p).length?'':' · artık takımsız'}`)},
  teamEdit:el=>openModal('Takımı düzenle',teamForm(TEAM[el.dataset.id])),
  coachNew:()=>openModal('Antrenör ekle',coachForm()),
  coachAssign:el=>{const c=S.coaches.find(x=>x.id===document.getElementById('as-'+el.dataset.t).value);if(c&&!c.teams.includes(el.dataset.t)){c.teams.push(el.dataset.t);pushNotif({aud:'coach',coach:c.id,team:el.dataset.t,kind:'team',title:'Yeni takım atandı',text:`${TEAM[el.dataset.t].name} takımına antrenör olarak atandın`,by:'Yönetici'})}save();render();toast(`${c.name} → ${TEAM[el.dataset.t].name}`)},
  coachUnassign:el=>{const c=S.coaches.find(x=>x.id===el.dataset.c);c.teams=c.teams.filter(t=>t!==el.dataset.t);save();render();toast(`${c.name} ${TEAM[el.dataset.t].name} takımından çıkarıldı`)},
  coachDel:el=>{const id=el.dataset.id;if(UI.pendDel!==id){UI.pendDel=id;render();return}S.coaches=S.coaches.filter(c=>c.id!==id);S.users=(S.users||[]).filter(u=>!(u.role==='coach'&&u.ref===id));UI.pendDel=null;if(UI.coachId===id){UI.role='admin';UI.coachId=null}save();render();toast('Antrenör kaldırıldı')},
  fxDel:el=>{const id=el.dataset.id;if(UI.pendDel!==id){UI.pendDel=id;render();return}S.matches=S.matches.filter(m=>m.id!==id);UI.pendDel=null;save();render();toast('Maç fikstürden silindi')},
  theme:el=>{setTheme(el.dataset.v);render();toast(el.dataset.v==='dark'?'Karanlık tema':el.dataset.v==='light'?'Aydınlık tema':'Tema telefonun ayarını izliyor')},
  mMenu:()=>{UI.menuOpen=!UI.menuOpen;render()},
  go:el=>{UI.menuOpen=false;closeModal();UI.trMode=null;UI.tr=null;UI.mMode=null;UI.mx=null;UI.gMode=null;UI.gx=null;go(el.dataset.v)},
  team:el=>{UI.team=el.dataset.t;render()},
  openPlayer:el=>openPlayer(el.dataset.id),
  close:()=>{closeModal();render()},
  newPlayer:()=>openModal('Yeni oyuncu',playerForm(null)),
  editPlayer:el=>{UI.pendDel=null;openModal('Oyuncuyu düzenle',playerForm(byId(el.dataset.id)))},
  delPlayer:el=>{const id=el.dataset.id;if(UI.pendDel!==id){UI.pendDel=id;el.textContent='Silmeyi onayla';return}
    S.players=S.players.filter(p=>p.id!==id);S.users=(S.users||[]).filter(u=>!(u.role==='player'&&u.ref===id));S.users.forEach(u=>{if(u.role==='veli'){u.refs=veliRefs(u).filter(x=>x!==id);delete u.ref}});if(S.veliPid===id)S.veliPid=null;save();closeModal();render();toast('Oyuncu silindi')},
  payFee:el=>{payFee(el.dataset.id,el.dataset.ym);const open=document.getElementById('modal').classList.contains('open');render();if(open)openPlayer(el.dataset.id)},
  paySal:el=>{paySal(el.dataset.k||'pid',el.dataset.id,el.dataset.ym||CUR_YM);toast('Maaş gider olarak işlendi');const open=document.getElementById('modal').classList.contains('open');render();if(open)openPlayer(el.dataset.id)},
  payAll:el=>{const ym=el.dataset.ym;S.players.filter(p=>p.salary>0).forEach(p=>paySal('pid',p.id,ym));S.staff.forEach(s=>paySal('sid',s.id,ym));toast(ymLabel(ym)+' maaşları gider olarak işlendi');render()},
  finTab:el=>{UI.finTab=el.dataset.t;if(UI.view!=='finance')go('finance');else render()},
  newTx:()=>openModal('Gelir / gider ekle',txForm()),
  delTx:el=>{const id=el.dataset.id;if(UI.pendDel!==id){UI.pendDel=id;render();return}S.tx=S.tx.filter(t=>t.id!==id);UI.pendDel=null;save();render();toast('Hareket silindi')},
  trStart:el=>startTr(el.dataset.t,el.dataset.d,'att'),
  trStartX:()=>{const t=document.getElementById('xTeam').value,d=document.getElementById('xDate').value;if(!d){toast('Tarih seç');return}if(d>TODAY){toast('İleri tarihli idmana yoklama girilemez');return}if(UI.role==='coach'&&!myTeams().includes(t))return;startTr(t,d,'att')},
  rateStart:el=>{const t=S.trainings.find(x=>x.id===el.dataset.id);if(t)startTr(t.team,t.date,'rate')},
  tplNew:()=>{UI.tpx={name:'',focus:'',note:'',blocks:[{type:'Isınma',min:15,desc:'',eq:''}]};UI.trMode='tpl';render();window.scrollTo(0,0)},
  tplEdit:el=>{const t=S.templates.find(x=>x.id===el.dataset.id);UI.tpx=JSON.parse(JSON.stringify(t));UI.trMode='tpl';render();window.scrollTo(0,0)},
  tplCopy:el=>{const t=S.templates.find(x=>x.id===el.dataset.id);const c=JSON.parse(JSON.stringify(t));delete c.id;c.name=t.name+' (kopya)';c.uses=0;UI.tpx=c;UI.trMode='tpl';render();window.scrollTo(0,0)},
  tplDel:el=>{const id=el.dataset.id;if(UI.pendDel!=='tp'+id){UI.pendDel='tp'+id;render();return}S.templates=S.templates.filter(x=>x.id!==id);UI.pendDel=null;save();render();toast('Şablon silindi')},
  tplBack:()=>{UI.trMode=null;UI.tpx=null;render();window.scrollTo(0,0)},
  tpAddB:el=>{UI.tpx.blocks.push({type:el.dataset.v,min:el.dataset.v==='Isınma'||el.dataset.v==='Soğuma'?10:15,desc:'',eq:''});render()},
  tpDelB:el=>{UI.tpx.blocks.splice(+el.dataset.i,1);render()},
  tpMove:el=>{const i=+el.dataset.i,j=i+(+el.dataset.d),b=UI.tpx.blocks;if(j<0||j>=b.length)return;[b[i],b[j]]=[b[j],b[i]];render()},
  tplSaveX:()=>{const x=UI.tpx;if(!x.name.trim()){toast('Şablona bir ad ver');return}if(!x.blocks.length){toast('En az bir bölüm ekle');return}x.blocks.forEach(b=>b.min=+b.min||0);x.name=x.name.trim();
    if(x.id){const k=S.templates.findIndex(t=>t.id===x.id);S.templates[k]=x}else{x.id=uid('tp');x.by=UI.coachId;x.uses=0;S.templates.push(x)}
    save();UI.trMode=null;UI.tpx=null;UI.trTab='tpl';UI.tplF='mine';render();window.scrollTo(0,0);toast('Şablon kaydedildi')},
  tplUse:el=>openModal('Şablonu idmana uygula',tplUseForm(el.dataset.id)),
  trBack:()=>{UI.trMode=null;UI.tr=null;render();window.scrollTo(0,0)},
  trSet:el=>{const r=UI.tr.rec[el.dataset.id]||(UI.tr.rec[el.dataset.id]={});r.s=el.dataset.s;if(r.s!=='geldi'){delete r.p;delete r.n}render()},
  trAll:()=>{teamPlayers(UI.tr.team).forEach(p=>{const r=UI.tr.rec[p.id]||(UI.tr.rec[p.id]={});if(!r.s)r.s='geldi'});render()},
  trClose:()=>{const tr=UI.tr;const un=teamPlayers(tr.team).filter(p=>!tr.rec[p.id]?.s).length;
    if(un){toast(`${un} oyuncu henüz işaretlenmedi`);return}
    Object.values(tr.rec).forEach(r=>{if(r.s!=='geldi'){delete r.p;delete r.n}});
    const first=!hasAtt(S.trainings.find(t=>t.id===tr.id)); storeTr(tr);UI.trMode=null;UI.tr=null;render();window.scrollTo(0,0);
    toast(first?'Yoklama kapatıldı. İdman bitince "Puanla" ile puanları gir.':'Yoklama güncellendi')},
  rateSave:()=>{const tr=UI.tr;const ps=teamPlayers(tr.team).filter(p=>tr.rec[p.id]?.s==='geldi');const miss=ps.filter(p=>!tr.rec[p.id].p).length;
    tr.rated=miss===0;storeTr(tr);UI.trMode=null;UI.tr=null;render();window.scrollTo(0,0);
    toast(miss?`Kaydedildi · ${miss} oyuncu puansız, sonra tamamlayabilirsin`:'Puanlama tamamlandı')},
  newInj:el=>{const p=byId(el.dataset.id);openModal('Sakatlık ekle · '+esc(pName(p)),injForm(p))},
  healInj:el=>{const p=byId(el.dataset.pid);const i=p.injuries.find(x=>x.id===el.dataset.id);if(i)i.to=TODAY;save();render();openPlayer(p.id);toast(pName(p)+' iyileşti olarak işaretlendi')},
  mTeam:el=>{UI.mTeam=el.dataset.t;render()},
  planStart:el=>startTr(el.dataset.t,el.dataset.d,'plan'),
  plAdd:()=>{UI.tr.plan.blocks.push({type:'Teknik',min:15,desc:'',eq:''});render()},
  plDel:el=>{UI.tr.plan.blocks.splice(+el.dataset.i,1);render()},
  tplApply:()=>{const t=S.templates.find(x=>x.id===document.getElementById('tplSel').value);if(!t)return;t.uses=(t.uses||0)+1;UI.tr.plan={blocks:t.blocks.map(b=>({...b}))};render();toast('Şablon uygulandı: '+t.name)},
  tplSave:()=>{const n=document.getElementById('tplName').value.trim();if(!n){toast('Şablona bir ad ver');return}if(!UI.tr.plan.blocks.length){toast('Plan boş');return}
    S.templates.push({id:uid('tp'),name:n,focus:UI.tr.focus||'',by:UI.coachId,uses:0,blocks:UI.tr.plan.blocks.map(b=>({...b}))});save();render();toast('Şablon kaydedildi · İdman şablonları sekmesinde')},
  planSave:()=>{const tr=UI.tr;if(!tr.plan.blocks.length&&!hasAtt(tr)){toast('Plana en az bir bölüm ekle');return}tr.plan.blocks.forEach(b=>b.min=+b.min||0);storeTr(tr);UI.trMode=null;UI.tr=null;render();window.scrollTo(0,0);toast(hasAtt(tr)?'İdman bilgileri güncellendi':'İdman planı kaydedildi')},
  scoutEdit:el=>{const m=S.matches.find(x=>x.id===el.dataset.id);openModal('Rakip notu · '+esc(m.opp),scoutForm(m))},
  reportEdit:el=>{const m=S.matches.find(x=>x.id===el.dataset.id);openModal('Maç raporu · '+esc(m.opp),reportForm(m))},
  gTeam:el=>{UI.gTeam=el.dataset.t;render()},
  gTab:el=>{UI.gTab=el.dataset.t;render()},
  gTest:el=>{UI.gTest=el.dataset.k;render()},
  devGo:el=>{UI.gTeam=el.dataset.t;UI.gTab='test';closeModal();go('dev')},
  testNew:()=>{UI.gx={id:null,team:UI.gTeam,date:TODAY,types:UI.gTeam==='okul'?['sprint','jump','height','weight']:['yoyo','sprint','jump'],res:{}};UI.gMode='test';render();window.scrollTo(0,0)},
  testEdit:el=>{UI.gx=JSON.parse(JSON.stringify(S.tests.find(x=>x.id===el.dataset.id)));UI.gMode='test';render();window.scrollTo(0,0)},
  gxType:el=>{const g=UI.gx,k=el.dataset.k;g.types=g.types.includes(k)?g.types.filter(x=>x!==k):Object.keys(TESTS).filter(x=>x===k||g.types.includes(x));render()},
  gBack:()=>{UI.gMode=null;UI.gx=null;render();window.scrollTo(0,0)},
  testSave:()=>{const g=UI.gx,res={};
    for(const pid in g.res){const r={};g.types.forEach(k=>{const v=g.res[pid][k];if(isVal(v)&&!isNaN(+v))r[k]=+v});if(Object.keys(r).length)res[pid]=r}
    if(!Object.keys(res).length){toast('Hiç sonuç girilmedi');return}
    const c={id:g.id||uid('ts'),date:g.date,team:g.team,types:[...g.types],res};
    S.tests=g.id?S.tests.map(x=>x.id===g.id?c:x):[...S.tests,c];
    const latest=S.tests.filter(x=>x.team===c.team).sort((a,b)=>b.date.localeCompare(a.date))[0];
    if(latest.id===c.id)for(const pid in res){const p=byId(pid);if(!p)continue;if(res[pid].height)p.height=res[pid].height;if(res[pid].weight)p.weight=res[pid].weight}
    save();UI.gTeam=c.team;UI.gMode=null;UI.gx=null;render();window.scrollTo(0,0);toast(`Test sonuçları kaydedildi · ${Object.keys(res).length} oyuncu`)},
  repEdit:el=>{const p=byId(el.dataset.pid);openModal('Gelişim karnesi · '+esc(pName(p)),repForm(p,S.reports.find(r=>r.pid===p.id&&r.period===CUR_PERIOD)))},
  repView:el=>{const r=S.reports.find(x=>x.id===el.dataset.id),p=byId(r.pid);openModal(`Karne · ${esc(pName(p))}`,`<div class="card"><div class="muted" style="font-size:13px">${esc(r.period)} · ${fmtD(r.date)} · ${esc(r.coach||'')} · ortalama ${repAvg(r).toFixed(1)}/10 · ${r.shared?'veliyle paylaşıldı':'veliyle paylaşılmadı'}</div>${repCard(r,true)}</div>`,can.enter()?`<button class="btn" data-act="repEdit" data-pid="${p.id}">${r.period===CUR_PERIOD?'Düzenle':'Bu dönemin karnesini yaz'}</button>`:'')},
  iTab:el=>{UI.iTab=el.dataset.t;render()},
  itemNew:()=>openModal('Yeni malzeme',itemForm()),
  invIn:el=>{const i=itemById(el.dataset.id);openModal('Stok girişi · '+esc(i.name),moveForm(i,'giris'))},
  invOut:el=>{const i=itemById(el.dataset.id);openModal('Stok çıkışı · '+esc(i.name),moveForm(i,'cikis'))},
  invAsg:el=>openModal('Zimmet ver',assignForm(el.dataset.id||null,null)),
  invAsgP:el=>openModal('Zimmet ver',assignForm(null,el.dataset.pid)),
  invRet:el=>{const a=S.assigns.find(x=>x.id===el.dataset.id);if(!a||a.ret)return;a.ret=TODAY;const i=itemById(a.item);if(i)i.qty+=a.qty;logMove({item:a.item,kind:'iade',qty:a.qty,pid:a.pid});save();
    const open=document.getElementById('modal').classList.contains('open');render();if(open&&el.dataset.pid)openPlayer(el.dataset.pid);toast('İade alındı, stoğa eklendi')},
  newFx:()=>openModal('Fikstüre maç ekle',fxForm()),
  sqStart:el=>{const m=S.matches.find(x=>x.id===el.dataset.id);if(!can.enter()){toast('Esameyi sadece antrenör girer');return}const q=m.squad;
    UI.mx={mid:m.id,xi:q?[...q.xi]:[],bench:q?[...q.bench]:[],gk:q?q.gk:null,cap:q?q.cap:null,kit:q?q.kit:(m.venue==='İç saha'?'lacivert':'beyaz'),gkKit:q?q.gkKit:'yesil',nums:q&&q.nums?{...q.nums}:{}};
    closeModal();UI.view='matches';UI.mMode='squad';render();window.scrollTo(0,0)},
  mBack:()=>{UI.mMode=null;UI.mx=null;render();window.scrollTo(0,0)},
  kitSet:el=>{UI.mx[el.dataset.f]=el.dataset.k;render()},
  sqSet:el=>{const d=UI.mx,id=el.dataset.id,r=el.dataset.r,cur=d.xi.includes(id)?'xi':d.bench.includes(id)?'bench':null;
    d.xi=d.xi.filter(x=>x!==id);d.bench=d.bench.filter(x=>x!==id);
    if(cur!==r){if(r==='xi'&&d.xi.length>=11){toast('İlk 11 dolu. Önce birini çıkar.');if(cur==='bench')d.bench.push(id);render();return}
      if(r==='bench'&&d.bench.length>=10){toast('Yedek listesi dolu (en fazla 10).');if(cur==='xi')d.xi.push(id);render();return}
      d[r].push(id);if(r==='xi'&&!d.gk&&byId(id).pos==='Kaleci')d.gk=id;
      if(!d.nums[id]){const ln=lastNum(id);if(ln&&!Object.entries(d.nums).some(([k,v])=>k!==id&&+v===+ln&&(d.xi.includes(k)||d.bench.includes(k))))d.nums[id]=ln}}
    if(!d.xi.includes(id)&&!d.bench.includes(id))delete d.nums[id];
    if(!d.xi.includes(d.gk))d.gk=null;if(!d.xi.includes(d.cap))d.cap=null;render()},
  sqGk:el=>{UI.mx.gk=UI.mx.gk===el.dataset.id?null:el.dataset.id;render()},
  sqCap:el=>{UI.mx.cap=UI.mx.cap===el.dataset.id?null:el.dataset.id;render()},
  sqSave:()=>{const d=UI.mx;
    const sus=DISC.susp[d.mid]||new Set();if([...d.xi,...d.bench].some(id=>sus.has(id))){toast('Esamede cezalı oyuncu var, çıkarman gerekiyor');return}
    const sel=[...d.xi,...d.bench], nn=sel.map(id=>+d.nums[id]), bad=nn.filter(n=>!(n>=1&&n<=99)).length, dup=nn.length!==new Set(nn).size;
    const err=bad?`${bad} oyuncunun forma numarası eksik (1-99)`:dup?'Aynı forma numarası iki oyuncuya verilmiş':d.xi.length!==11?`İlk 11'de ${d.xi.length} oyuncu var, 11 olmalı`:!d.gk?'Kaleciyi seç':!d.cap?'Kaptanı seç':d.kit===d.gkKit?'Kaleci forması takım formasından farklı olmalı':'';
    if(err){toast(err);return}
    const m=S.matches.find(x=>x.id===d.mid);m.squad={xi:[...d.xi],bench:[...d.bench],gk:d.gk,cap:d.cap,kit:d.kit,gkKit:d.gkKit,nums:Object.fromEntries(sel.map(id=>[id,+d.nums[id]]))};
    const ok=new Set([...d.xi,...d.bench]);m.events=m.events.filter(e=>(!e.p||ok.has(e.p))&&(!e.p2||ok.has(e.p2)));
    if(m.status==='planned')m.status='squad';save();UI.mMode=null;UI.mx=null;render();window.scrollTo(0,0);toast('Esame kaydedildi')},
  stStart:el=>{const m=S.matches.find(x=>x.id===el.dataset.id);if(!can.enter()){toast('Maç bilgilerini sadece antrenör girer');return}if(m.date>TODAY){toast('İleri tarihli maça bilgi girilemez; maç günü açılır');return}if(!m.squad){toast('Önce esame girilmeli');return}
    UI.mx=JSON.parse(JSON.stringify(m));UI.ev={type:'goal',min:'',p:'',p2:''};closeModal();UI.view='matches';UI.mMode='stats';render();window.scrollTo(0,0)},
  evType:el=>{UI.ev={type:el.dataset.t,min:UI.ev.min,p:'',p2:''};render()},
  evAdd:()=>{const e=UI.ev,m=UI.mx,D=TEAM[m.team].dur,min=parseInt(e.min,10);
    if(!(min>=1&&min<=D+15)){toast(`Dakika 1 ile ${D+15} arasında olmalı`);return}
    if(e.type!=='opp'&&!e.p){toast('Oyuncu seç');return}
    if(e.type==='sub'&&!e.p2){toast('Giren oyuncuyu seç');return}
    if(e.type==='goal'&&e.p2===e.p){toast('Asist yapan, golü atanla aynı olamaz');return}
    const n={id:uid('e'),type:e.type,min};if(e.p)n.p=e.p;if(e.p2)n.p2=e.p2;m.events.push(n);
    UI.ev={type:e.type,min:'',p:'',p2:''};render()},
  evDel:el=>{UI.mx.events=UI.mx.events.filter(e=>e.id!==el.dataset.id);render()},
  mDraft:()=>{const m=UI.mx;S.matches=S.matches.map(x=>x.id===m.id?JSON.parse(JSON.stringify(m)):x);save();UI.mMode=null;UI.mx=null;render();window.scrollTo(0,0);toast('Taslak kaydedildi')},
  mFinish:()=>{const m=UI.mx,first=m.status!=='played';m.status='played';finalizeMatch(m);S.matches=S.matches.map(x=>x.id===m.id?JSON.parse(JSON.stringify(m)):x);save();UI.mx=null;
    if(first&&UI.role==='coach'){startMRate(m.id);window.scrollTo(0,0);toast(`Maç kaydedildi (${m.us}-${m.them}). Şimdi oyunculara puan ver.`)}else{UI.mMode=null;render();window.scrollTo(0,0);toast(`Maç kaydedildi (${m.us}-${m.them}), oyuncu istatistikleri güncellendi`)}},
  aDetail:el=>{const m=S.archive[+el.dataset.i];openModal(`${TEAM[m.team].name} – ${esc(m.opp)} · ${fmtD(m.date)}`,archMatchDetail(m))},
  mRateStart:el=>{closeModal();startMRate(el.dataset.id);window.scrollTo(0,0)},
  mrBack:()=>{UI.mMode=null;UI.mr=null;render();window.scrollTo(0,0)},
  mrSave:()=>{const r=UI.mr,m=S.matches.find(x=>x.id===r.id);const ids=mrIds(m),miss=ids.filter(id=>!r.rec[id]||!r.rec[id].p).length;
    m.ratings={};for(const id in r.rec)if(r.rec[id].p)m.ratings[id]={p:+r.rec[id].p,...(r.rec[id].n&&r.rec[id].n.trim()?{n:r.rec[id].n.trim()}:{})};
    save();UI.mMode=null;UI.mr=null;render();window.scrollTo(0,0);toast(miss?`Puanlar kaydedildi · ${miss} oyuncu puansız kaldı`:'Maç puanları kaydedildi')},
  mDetail:el=>{const m=S.matches.find(x=>x.id===el.dataset.id);openModal(`${TEAM[m.team].name} – ${esc(m.opp)}`,matchDetail(m),can.enter()&&m.squad&&m.date<=TODAY?`<button class="btn" data-act="stStart" data-id="${m.id}">${m.status==='played'?'İstatistikleri düzenle':'Maç bilgilerini gir'}</button>`:'')},
  reset:()=>{if(UI.pendDel!=='reset'){UI.pendDel='reset';toast('Sıfırlamak için tekrar tıkla');return}const em=(curUser()||{}).email;S=seedDemo();refreshTeams();const u=userByEmail(em);save();UI.pendDel=null;UI.tr=null;if(!u){logout();return}applyUser(u);setSession(u.id);save();renderBrand();render();toast('Örnek veriler yüklendi')}
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el)return;e.preventDefault();ACT[el.dataset.act]?.(el,e)});
document.getElementById('modal').addEventListener('click',e=>{if(e.target.id==='modal'){closeModal();render()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('modal').classList.contains('open')){closeModal();render()}});
const CH={
  ...FXCH,
  rpTeam:el=>{const R=rpState(),t=el.dataset.t;R.teams=el.checked?[...new Set([...R.teams,t])]:R.teams.filter(x=>x!==t);if(!R.teams.length){R.teams=[t];el.checked=true;toast('En az bir takım seçili olmalı')}render()},
  rpPid:el=>{rpState().pid=el.value;render()},
  rpSeason:el=>{rpState().season=el.value;render()},
  rpYear:el=>{rpState().year=el.value;render()},
  rpYm:el=>{rpState().ym=el.value;render()},
  rpFrom:el=>{if(el.value){rpState().from=el.value;render()}},
  rpTo:el=>{if(el.value){rpState().to=el.value;render()}},
  rpSec:el=>{rpState().sec[el.dataset.k]=el.checked;render()},
  kidq:el=>{KF.q=el.value;KF.pick=null;KF.err='';kfRefresh(el.closest('.kf').dataset.ctx)},
  trfSeason:el=>{UI.trfSeason=el.value;render()},
  perm:el=>{const u=(S.users||[]).find(x=>x.id===el.dataset.u);if(!u||u.role!=='admin'||!isOwner())return;u.perms={...(u.perms||{}),[el.dataset.k]:el.checked};save();render();
    const l=(PERMS.find(x=>x[0]===el.dataset.k)||[])[1]||'';toast(`${u.name.split(' ')[0]} · ${l} ${el.checked?'açıldı':'kapatıldı'}`)},
  catYear:el=>{UI.catYear=el.value;render()},
  q:el=>{UI.q=el.value;const pos=el.selectionStart;render();const n=document.getElementById('q');n.focus();n.setSelectionRange(pos,pos)},
  trFocus:el=>{UI.tr.focus=el.value},
  trPerf:el=>{const r=UI.tr.rec[el.dataset.id]||(UI.tr.rec[el.dataset.id]={});if(el.value)r.p=+el.value;else delete r.p;const c=document.getElementById('rateCount');if(c){const ps=teamPlayers(UI.tr.team).filter(p=>UI.tr.rec[p.id]?.s==='geldi');c.innerHTML=`<b>${ps.filter(p=>UI.tr.rec[p.id].p).length}</b> / ${ps.length} puanlandı`}},
  trNote:el=>{const r=UI.tr.rec[el.dataset.id]||(UI.tr.rec[el.dataset.id]={});r.n=el.value},
  finYm:el=>{UI.finYm=el.value;render()},
  ev:el=>{UI.ev[el.dataset.k]=el.value},
  fxSeason:el=>{UI.fxSeason=el.value;render()},
  pfSeason:el=>{UI.pfSeason=el.value;render()},
  mrPerf:el=>{const r=UI.mr.rec[el.dataset.id]||(UI.mr.rec[el.dataset.id]={});if(el.value)r.p=+el.value;else delete r.p;const c=document.getElementById('mrCount');if(c){const ids=mrIds(S.matches.find(x=>x.id===UI.mr.id));c.innerHTML=`<b>${ids.filter(id=>UI.mr.rec[id]&&UI.mr.rec[id].p).length}</b> / ${ids.length} puanlandı`}},
  mrNote:el=>{const r=UI.mr.rec[el.dataset.id]||(UI.mr.rec[el.dataset.id]={});r.n=el.value},
  piSeason:el=>{UI.piSeason=el.value;render()},
  prSeason:el=>{UI.prSeason=el.value;render()},
  ptSeason:el=>{UI.ptSeason=el.value;render()},
  tpF:el=>{UI.tpx[el.dataset.k]=el.value},
  tpB:el=>{const b=UI.tpx.blocks[+el.dataset.i];b[el.dataset.k]=el.value;if(el.dataset.k==='type')render();else if(el.dataset.k==='min'){const t=document.getElementById('tpTot');if(t)t.textContent=tplMin(UI.tpx)}},
  pref:el=>{setPref(el.dataset.k,el.checked);renderBell();toast(el.checked?'Bildirim açıldı':'Bildirim kapatıldı')},
  pf:el=>{UI.pf=el.value;render()},
  psort:el=>{UI.psort=el.value;render()},
  lgSeason:el=>{UI[el.dataset.k]=el.value;render()},
  chSeason:el=>{UI.chSeason=el.value;render()},
  plB:el=>{const b=UI.tr.plan.blocks[+el.dataset.i];b[el.dataset.k]=el.value;if(el.dataset.k==='min'){const t=document.getElementById('planTot');if(t)t.textContent=UI.tr.plan.blocks.reduce((a,x)=>a+(+x.min||0),0)}},
  gxTeam:el=>{UI.gx.team=el.value;UI.gx.res={};UI.gx.types=el.value==='okul'?['sprint','jump','height','weight']:['yoyo','sprint','jump'];render()},
  gxDate:el=>{if(el.value)UI.gx.date=el.value},
  tv:el=>{const g=UI.gx;(g.res[el.dataset.pid]=g.res[el.dataset.pid]||{})[el.dataset.k]=el.value;const c=document.getElementById('tvCount');if(c)c.innerHTML=`<b>${Object.values(g.res).reduce((a,r)=>a+Object.values(r).filter(isVal).length,0)}</b> sonuç girildi`},
  iCat:el=>{UI.iCat=el.value;render()},
  iTeam:el=>{UI.iTeam=el.value;render()},
  sqNum:el=>{const d=UI.mx;if(el.value)d.nums[el.dataset.id]=el.value;else delete d.nums[el.dataset.id];
    const cnt={};Object.values(d.nums).forEach(v=>cnt[+v]=(cnt[+v]||0)+1);
    const cn=document.querySelector(`[data-cid="${el.dataset.id}"] .cn`);if(cn)cn.textContent=el.value?'#'+el.value+' ':'';
    document.querySelectorAll('.numin').forEach(i=>{i.classList.toggle('dup',!!i.value&&cnt[+i.value]>1);i.classList.toggle('miss',!i.value)})}
};
['input','change'].forEach(ev=>document.addEventListener(ev,e=>{const el=e.target.closest('[data-ch]');if(!el)return;
  const k=el.dataset.ch; const isText=el.tagName==='INPUT'&&['text','number','tel'].includes(el.type);
  if(isText?ev!=='input':ev!=='change')return;
  CH[k]?.(el)}));
document.addEventListener('change',e=>{if(e.target.id!=='phIn')return;const f=e.target.files[0];if(!f)return;const rd=new FileReader();
  rd.onload=()=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas'),s=256,k=Math.max(s/img.width,s/img.height);c.width=c.height=s;const x=c.getContext('2d');x.drawImage(img,(s-img.width*k)/2,(s-img.height*k)/2,img.width*k,img.height*k);UI.photoDraft=c.toDataURL('image/jpeg',.82);document.getElementById('phPrev').innerHTML=`<span class="av" style="width:72px;height:72px"><img src="${UI.photoDraft}" alt=""></span>`};img.src=rd.result};rd.readAsDataURL(f)});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;const d=Object.fromEntries(new FormData(f));
  if(AUTH_FORMS[f.id]){AUTH_FORMS[f.id](d);return}
  if(f.id==='trfform'){saveTransfer(d);return}
  if(f.id==='catform'){catAdd(d);return}
  if(f.id==='fxi1'){fxiSubmit1(d);return}
  if(f.id==='fxiform'){fxiSubmit2();return}
  if(f.id==='fxedit'){fxEditSubmit(f,d);return}
  if(JOIN_FORMS[f.id]){JOIN_FORMS[f.id](d);return}
  if(f.id==='invform'){if(!canInvite(d.role)){toast('Bu bağlantıyı yalnızca başkan oluşturabilir');return}const days=+d.days;S.invites=S.invites||[];
    S.invites.unshift({id:uid('iv'),code:genCode(),role:d.role,team:d.team&&TEAM[d.team]?d.team:'',created:TODAY,expires:days?iso(ymd(TODAY)+days*864e5):null,active:true,uses:0,by:UI.uid});
    save();closeModal();render();toast('Bağlantı hazır · WhatsApp\'ta paylaşabilirsin');return}
  if(f.id==='trfedit'){const t=(S.transfers||[]).find(x=>x.id===f.dataset.id);if(!t)return;const club=(d.club||'').trim();if(!club&&t.type!=='birakti'){toast('Kulüp adını yaz');return}
    if(t.type==='kiralik'&&d.until&&d.until<d.date){toast('Kiralık bitişi transfer tarihinden önce olamaz');return}
    Object.assign(t,{date:d.date||t.date,club,note:(d.note||'').trim()});if('until' in d)t.until=d.until||'';if('fee' in d)t.fee=Math.max(0,+d.fee||0);
    const p=t.pid&&byId(t.pid);if(p&&t.type==='kiralik'){const l=t.dir==='out'?p.loan:p.loanIn;if(l&&l.since===t.date){l.club=club;l.until=t.until}else if(l){l.club=club;l.until=t.until}}
    const x=t.txId&&S.tx.find(y=>y.id===t.txId);if(x){x.amount=t.fee||x.amount;x.date=t.date;S.tx.sort((a,b)=>b.date.localeCompare(a.date))}
    UI.trfSeason=seasonOf(t.date);save();closeModal();render();toast('Transfer güncellendi');return}
  if((f.id==='trnew'||f.id==='fxform'||(f.id==='mnew'&&!d.mid))&&!(d.team&&d.team!=='none'&&TEAM[d.team])){toast('Önce bir takım seçilmeli. Takımı ve antrenörünü yönetici Takımlar sayfasından tanımlar.');return}
  if(f.id==='clubform'){const n=(d.name||'').trim();if(!n){toast('Kulüp adını yaz');return}S.club.name=n;save();renderBrand();render();toast('Kulüp adı kaydedildi');return}
  if(f.id==='adminform'){if(!isOwner())return;const r=addAccount({...d,role:'admin'});if(!r)return;r.u.perms=Object.fromEntries(PERM_KEYS.map(k=>[k,!!d['p_'+k]]));save();closeModal();render();credModal('Yönetici eklendi',r.u,r.pw);return}
  if(f.id==='famform'){const p=byId(d.pid);if(!p){toast('Oyuncu seç');return}const ex=userByEmail(d.email);if(ex&&ex.role==='veli'&&d.role==='veli'){ex.refs=[...new Set([...veliRefs(ex),p.id])];delete ex.ref;save();closeModal();render();toast(pName(p)+' mevcut veli hesabına eklendi');return}const g=p.guardian||{};const nm=(d.name||'').trim()||(d.role==='veli'?g.name||'':pName(p));
    const r=addAccount({name:nm,email:d.email,role:d.role,ref:p.id,phone:d.role==='veli'?g.phone:p.phone});if(!r)return;save();closeModal();render();credModal((d.role==='veli'?'Veli':'Sporcu')+' hesabı açıldı',r.u,r.pw);return}
  if(f.id==='pwchange'){const u=curUser();if(!u)return;if(u.hash!==pwHash(u.email,d.old||'')){toast('Mevcut şifre yanlış');return}if((d.p1||'').length<8){toast('Yeni şifre en az 8 karakter olmalı');return}if(d.p1!==d.p2){toast('Yeni şifreler aynı değil');return}u.hash=pwHash(u.email,d.p1);save();closeModal();toast('Şifren değiştirildi');return}
  if(f.id==='pform'){const id=f.dataset.id;const base=id?byId(id):{id:uid('p'),_r:.85,_sk:6.5,injuries:[],team:'none',teams:[],teamHistory:[]};
    Object.assign(base,{first:d.first.trim(),last:d.last.trim(),pos:d.pos,foot:d.foot,birth:d.birth,joined:d.joined,height:+d.height||'',weight:+d.weight||'',phone:d.phone,license:d.license,licenseExp:d.licenseExp,school:d.school,address:d.address,notes:d.notes,
      guardian:{name:d.g_name,rel:d.g_rel,phone:d.g_phone,phone2:d.g_phone2},fee:'fee' in d?(+d.fee||0):(base.fee||0),salary:'salary' in d?(+d.salary||0):(base.salary||0),photo:UI.photoDraft||null});
    if(!id){base.code=pad4(S.nextCode++);S.players.push(base)}if(UI.team!=='all'&&(base.team!=='none'||UI.role==='admin'))UI.team=base.team;save();closeModal();render();toast(id?'Oyuncu güncellendi':'Oyuncu kaydedildi · Takımlar bölümünden bir takıma ekleyebilirsin');openPlayer(base.id)}
  if(f.id==='tpform'){const tid=f.dataset.t;const ids=Object.keys(d).filter(k=>k.startsWith('p_')).map(k=>k.slice(2));if(!ids.length){toast('Önce en az bir oyuncu seç');return}
    ids.forEach(id=>addToTeam(byId(id),tid));notifyCoaches(tid,'team',ids.length>1?ids.length+' oyuncu kadrona eklendi':'Kadrona oyuncu eklendi',ids.map(id=>pName(byId(id))).join(', ')+` ${TEAM[tid].name} kadrosuna eklendi`);UI.openRoster=tid;save();closeModal();render();toast(`${ids.length} oyuncu ${TEAM[tid].name} takımına eklendi`)}
  if(f.id==='tpluse'){const t=S.templates.find(x=>x.id===f.dataset.id);const ids=Object.keys(d).filter(k=>k.startsWith('t_')).map(k=>k.slice(2));if(!ids.length){toast('En az bir idman seç');return}
    ids.forEach(id=>{const x=S.trainings.find(y=>y.id===id);x.plan={blocks:t.blocks.map(b=>({...b}))};if(d.setFocus&&t.focus)x.focus=t.focus});t.uses=(t.uses||0)+ids.length;save();closeModal();render();toast(`"${t.name}" ${ids.length} idmana uygulandı`)}
  if(f.id==='trnew'){const dates=Object.keys(d).filter(k=>k.startsWith('d_')).map(k=>k.slice(2)).sort();if(!dates.length){toast('En az bir gün seç');return}
    const tid=d.team,ok=dates.filter(x=>!findTr(tid,x)),skip=dates.length-ok.length;if(!ok.length){toast('Seçtiğin günlerde bu takımın zaten idmanı var');return}
    const tp=d.tpl?S.templates.find(t=>t.id===d.tpl):null;if(tp)tp.uses=(tp.uses||0)+ok.length;
    ok.forEach(x=>S.trainings.push({id:uid('t'),team:tid,date:x,time:d.time,place:d.place.trim(),dur:+d.dur||90,focus:d.focus,note:d.note.trim(),rec:{},rated:false,plan:{blocks:tp?tp.blocks.map(b=>({...b})):[]},created:TODAY}));
    const n=notify(tid,'idman',ok.length>1?ok.length+' yeni idman eklendi':'Yeni idman eklendi',`${ok.map(x=>DOWS[dowOf(x)]+' '+fmtDs(x)).join(', ')} · ${d.time}${d.place.trim()?' · '+d.place.trim():''}`);
    save();closeModal();render();toast(`${ok.length} idman oluşturuldu · ${n} sporcuya bildirim gitti${skip?` · ${skip} gün zaten doluydu`:''}`)}
  if(f.id==='tredit'){const t=S.trainings.find(x=>x.id===f.dataset.id);if(d.date!==t.date&&findTr(t.team,d.date)){toast('Bu takımın o gün zaten idmanı var');return}
    Object.assign(t,{date:d.date,time:d.time,place:d.place.trim(),dur:+d.dur||90,focus:d.focus,note:d.note.trim()});
    const n=notify(t.team,'idman','İdman güncellendi',`${fullDay(t.date)} · ${t.time}${t.place?' · '+t.place:''}`);save();closeModal();render();toast(`İdman güncellendi · ${n} sporcuya bildirim gitti`)}
  if(f.id==='mnew'){let m;
    if(d.mid){m=S.matches.find(x=>x.id===d.mid)}else{if(!d.opp.trim()){toast('Rakip takımı yaz');return}m={id:uid('m'),team:d.team,opp:d.opp.trim(),status:'planned',squad:null,events:[],us:0,them:0,apps:{},friendly:true};S.matches.push(m)}
    const first=m.tbd||!m.time;Object.assign(m,{date:d.date,time:d.time,venue:d.venue||m.venue,place:(d.place||'').trim(),meet:(d.meet||'').trim()});delete m.tbd;
    const n=notify(m.team,'mac',first?(m.friendly?'Hazırlık maçı eklendi':'Maç günü açıklandı'):'Maç bilgisi güncellendi',`${TEAM[m.team].name} – ${m.opp} · ${fullDay(m.date)} ${m.time} · ${m.venue}${m.place?' · '+m.place:''}${m.meet?' · toplanma '+m.meet:''}`);
    save();closeModal();render();toast(`Maç kaydedildi · ${n} sporcuya bildirim gitti`)}
  if(f.id==='teamform'){const old=f.dataset.id?TEAM[f.dataset.id]:null;const v={name:d.name.trim(),color:d.color,days:old?old.days:[],time:old?old.time:'19:00',mtime:old?old.mtime:'15:00',dur:+d.dur||0};
    if(f.dataset.id)Object.assign(TEAM[f.dataset.id],v);else{const nid=uid('tm');S.teams.push({id:nid,...v});UI.teamOpen=nid;UI.teamTab='teams'}refreshTeams();save();closeModal();render();toast('Takım kaydedildi')}
  if(f.id==='coachform'){const cid=uid('c'),r=addAccount({name:d.name,email:d.email,phone:d.phone,role:'coach',ref:cid});if(!r)return;S.coaches.push({id:cid,name:d.name.trim(),phone:d.phone.trim(),email:normEmail(d.email),teams:TEAMS.filter(t=>d['t_'+t.id]).map(t=>t.id)});save();closeModal();render();credModal('Antrenör eklendi',r.u,r.pw)}
  if(f.id==='scoutform'){const m=S.matches.find(x=>x.id===f.dataset.id);m.scout={strengths:d.strengths.trim(),weak:d.weak.trim(),keys:d.keys.trim(),plan:d.plan.trim()};save();closeModal();render();toast('Rakip notları kaydedildi')}
  if(f.id==='reportform'){const m=S.matches.find(x=>x.id===f.dataset.id);m.report={text:d.text.trim(),good:d.good.trim(),improve:d.improve.trim(),mvp:d.mvp||null};save();closeModal();render();toast('Maç raporu kaydedildi')}
  if(f.id==='repform'){const pid=f.dataset.pid,sc={};CRIT.forEach(([k])=>sc[k]=+d['s_'+k]);
    const r={id:f.dataset.id||uid('r'),pid,period:d.period.trim(),date:d.date,coach:(curUser()||{}).name||'',scores:sc,strengths:d.strengths.trim(),improve:d.improve.trim(),note:d.note.trim(),parent:d.parent.trim(),shared:!!d.shared};
    const ex=S.reports.find(x=>x.id===r.id)||S.reports.find(x=>x.pid===pid&&x.period===r.period);if(ex)Object.assign(ex,r,{id:ex.id});else S.reports.push(r);save();closeModal();render();toast('Karne kaydedildi'+(r.shared?' ve veliyle paylaşıldı':''))}
  if(f.id==='itemform'){const it={id:uid('it'),name:d.name.trim(),cat:d.cat,qty:+d.qty||0,min:+d.min||0,assignable:!!d.assignable,note:d.note.trim()};S.items.push(it);if(it.qty)logMove({item:it.id,kind:'giris',qty:it.qty,note:'İlk stok kaydı'});save();closeModal();render();toast('Malzeme eklendi')}
  if(f.id==='moveform'){const i=itemById(f.dataset.id),k=f.dataset.kind,q=+d.qty;if(!(q>0)){toast('Adet gir');return}
    if(k==='cikis'&&q>i.qty){toast(`Depoda sadece ${i.qty} adet var`);return}
    i.qty+=k==='giris'?q:-q;logMove({date:d.date,item:i.id,kind:k,qty:q,note:[d.reason,d.note].filter(Boolean).join(' · ')});
    if(k==='giris'&&+d.price>0){S.tx.unshift({id:uid('x'),date:d.date,kind:'gider',cat:'Ekipman',amount:q*+d.price,desc:`Stok girişi: ${i.name} × ${q}`});S.tx.sort((a,b)=>b.date.localeCompare(a.date))}
    S.moves.sort((a,b)=>b.date.localeCompare(a.date));save();closeModal();render();toast(k==='giris'?'Stok girişi kaydedildi'+(+d.price>0?', gider olarak da işlendi':''):'Stok çıkışı kaydedildi')}
  if(f.id==='asgform'){const i=itemById(d.item),q=+d.qty;if(!d.pid){toast('Oyuncu seç');return}if(!(q>0)||q>i.qty){toast(`Depoda ${i.qty} adet var`);return}
    i.qty-=q;S.assigns.unshift({id:uid('z'),item:i.id,pid:d.pid,qty:q,size:d.size.trim(),date:d.date,ret:null});logMove({date:d.date,item:i.id,kind:'zimmet',qty:q,pid:d.pid,note:[d.size&&'Beden '+d.size,d.note].filter(Boolean).join(' · ')});
    S.moves.sort((a,b)=>b.date.localeCompare(a.date));save();closeModal();render();toast(`${pName(byId(d.pid))} adına zimmetlendi`)}
  if(f.id==='fxform'){S.matches.push({id:uid('m'),team:d.team,date:d.date,time:d.time,opp:d.opp.trim(),venue:d.venue,status:'planned',squad:null,events:[],us:0,them:0,apps:{}});save();closeModal();render();toast('Maç fikstüre eklendi')}
  if(f.id==='injform'){const p=byId(f.dataset.id);p.injuries=p.injuries||[];p.injuries.push({id:uid('i'),desc:d.desc.trim(),from:d.from,exp:d.exp||null,to:null});save();closeModal();render();openPlayer(p.id);toast('Sakatlık kaydedildi')}
  if(f.id==='txform'){const [kind,cat]=d.cat.split('|');S.tx.unshift({id:uid('x'),date:d.date,kind,cat,amount:+d.amount,desc:d.desc});S.tx.sort((a,b)=>b.date.localeCompare(a.date));save();closeModal();render();toast('Hareket eklendi')}
});
document.addEventListener('change',e=>{const f=e.target.form;if(f&&f.id==='trfform'&&(e.target.name==='dir'||e.target.name==='type'))trfSync(f)});
document.addEventListener('change',e=>{if(e.target.id==='logoIn'){readLogo(e.target.files[0]);e.target.value=''}});
document.addEventListener('change',e=>{if(e.target.id==='fxFile'){fxReadFile(e.target.files[0]);e.target.value=''}});
document.addEventListener('keydown',e=>{const b=e.target.closest&&e.target.closest('.ptabs button');if(!b||(e.key!=='ArrowRight'&&e.key!=='ArrowLeft'))return;
  const bs=[...b.parentElement.children],n=bs[(bs.indexOf(b)+(e.key==='ArrowRight'?1:bs.length-1))%bs.length];e.preventDefault();n.focus();n.click()});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('label[for=logoIn]')){e.preventDefault();document.getElementById('logoIn').click()}});
renderBrand();
const h=location.hash.slice(1);const hv=Object.keys(HASH).find(k=>HASH[k]===h);
UI.view=hv||'home';
window.addEventListener('hashchange',()=>{if(checkJoinHash())return;if(!UI.uid||document.body.classList.contains('locked'))return;const v=Object.keys(HASH).find(k=>HASH[k]===location.hash.slice(1));if(v&&v!==UI.view)go(v)});
if(!checkJoinHash()){const su=(S.users||[]).find(u=>u.id===getSession()&&u.active);
  if(su&&su.pending){UI.uid=su.id;showAuth('pending')}else if(su){applyUser(su);if(su.mustChange)showAuth('change');else enterApp()}else showAuth('login');}
