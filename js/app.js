(function(){
'use strict';
var NAMES=['King Man','Babii','Polcasan','Mr. SaturnWorld','PaoDy','PermPoon','ToMaFox','Jaidee','Avocean','Yuzu Mumu','Look KhunNoo','Samruay','Nong Nooong','Domiia','Wesley','Jummo','Guinzly','Momo','Ceri','Rexxa','PonPon','Ting Ting','MuvMuv','Lunar','Any','Vimmy','Jewel','Metaa','NilkNhake','Smyle','Neona','Renjin','Lykyou','Flarey','Lume'];
var COL=['#df3e44','#4aa83a','#1368a9','#825b32','#e8567c','#2fa9a4','#f2622e','#d9a800','#8862af','#e1490a','#e56a9e','#4a9fd0','#6597cc','#373739','#d54c56','#c9b400','#633693','#8073c2','#d9b000','#c98548','#542e1b','#473425','#6aa84f','#43becd','#f27241','#c09f90','#e0607a','#5aa86a','#3d7abb','#4aa0dc','#e0508f','#835f3f','#2aa9e0','#ad322d','#716b75'];
var TH={bdBtn:'🎂 วันเกิด',bdTitle:'วันเกิดหลาน',back:'กลับ',backTo:'กลับไป {n}',bdSoon:'ใกล้ถึง',bdArrL:'เลื่อนไปทางซ้าย',bdArrR:'เลื่อนไปทางขวา',bdNext:'วันเกิดถัดไปอีก',bdUnit:'วัน',bdThen:'ต่อไป',bdYear:'ทั้งปี',bdEmptyMon:'เดือนนี้ไม่มีวันเกิด',bdToday:'วันนี้วันเกิด!',bdTomorrow:'พรุ่งนี้',bdIn:'อีก {n} วัน',bdAge:'ครบ {n} ปี',bdBorn:'เกิด',bdNone:'ยังไม่มีข้อมูลวันเกิด',bdClose:'ปิด',langAria:'เปลี่ยนภาษา (ไทย / English)',themeDark:'เปลี่ยนเป็นโหมดมืด',themeLight:'เปลี่ยนเป็นโหมดสว่าง',langBtn:'EN',title:'สมุดบันทึกคาเฟ่หลานเจม',sub:'นับทุกครั้งที่หลานๆ มาคาเฟ่ ใครมาบ่อยที่สุด วันไหนมีใครมาบ้าง ดูได้ในที่เดียว',
logTitle:'บันทึกการมาคาเฟ่',logHint:'เลือกวันที่ แล้วแตะหลานที่มาในวันนั้นด้านล่าง เลือกได้หลายคน',date:'วันที่',save:'บันทึก',clear:'ล้างที่เลือก',
top:'อันดับหลานที่มาบ่อยที่สุด',recent:'การมาล่าสุด',all:'หลานๆ ทั้ง 35 คน',birthday:'วันเกิด',debut:'วันคลอด',firstJob:'งานแรก',guardian:'ผู้ปกครอง',follow:'FOLLOW · ติดตามหลาน',unset:'ยังไม่ระบุ',
hist:'ประวัติการมาคาเฟ่',saveInfo:'บันทึกข้อมูล',admin:'โหมดแอดมิน',adminOff:'ออกจากโหมดแอดมิน',loading:'กำลังโหลดข้อมูล…',
slow:'ยังติดต่อฐานข้อมูลไม่ได้ ข้อมูลที่เห็นอาจไม่ล่าสุด',nodb:'หน้านี้ต้องเข้าสู่ระบบ Claude ก่อนจึงจะดูข้อมูลได้',noData:'ยังไม่มีการบันทึกการมาคาเฟ่',
noRecent:'ยังไม่มีรายการ',dayHint:'แตะวันที่ที่มีจุดสีหรือสัญลักษณ์ เพื่อดูว่าหลานคนไหนมา หรือมีอะไรพิเศษ',bdayLbl:'วันเกิด',debutLbl:'วันคลอด',cafeOpen:'วันเปิดคาเฟ่',came:'หลานที่มา',today:'วันนี้',prev:'เดือนก่อนหน้า',next:'เดือนถัดไป',close:'ปิด',
remove:'ลบรายการนี้',tapView:'แตะหลานแต่ละคนเพื่อดูโปรไฟล์และสถิติ',tapPick:'โหมดแอดมิน: แตะเพื่อเลือกหลานที่มาในวันนั้น',
saved:'บันทึกแล้ว',cancelEdit:'ยกเลิกการแก้ไข',editing:'กำลังแก้ไขรายการวันที่ ',saveEdit:'บันทึกการแก้ไข',addLhanTitle:'เพิ่มหลานใหม่',newName:'ชื่อหลาน',newColor:'สีประจำตัว',addLhan:'เพิ่มหลาน',addLhanHint:'หลานใหม่จะใช้วงกลมสีกับตัวอักษรแรกของชื่อไปก่อน ถ้าจะใส่รูป ให้นำไฟล์ PNG ไปไว้ในโฟลเดอร์ img แล้วตั้งชื่อเป็น p ตามด้วยเลขรหัส เช่น p36.png (เลขรหัสดูได้ใน Sheet แท็บ roster)',manage:'จัดการรายการที่บันทึกไว้',edit:'แก้ไข',del:'ลบ',delLhan:'ลบหลานคนนี้',needName:'ใส่ชื่อหลานก่อน',dupName:'มีชื่อนี้อยู่แล้ว',editInfo:'แก้ข้อมูล',noManage:'ยังไม่มีรายการ',confirmShort:'ยืนยันลบ?',csvTag:'จากไฟล์ CSV',loginTitle:'เข้าสู่โหมดแอดมิน',cancel:'ยกเลิก',share:'แชร์',download:'ดาวน์โหลดรูป',copyLink:'คัดลอกลิงก์',copied:'คัดลอกลิงก์แล้ว',making:'กำลังสร้างรูป…',imgSaved:'บันทึกรูปแล้ว',imgFail:'สร้างรูปไม่สำเร็จ',topAll:'ดูทั้งหมด',showUnborn:'แสดงหลานที่ยังไม่คลอด',hideUnborn:'ซ่อนหลานที่ยังไม่คลอด',topLess:'ย่อลง',refreshed:'อัปเดตข้อมูลแล้ว',refreshFail:'อัปเดตไม่สำเร็จ',wdTitle:'วันที่มาบ่อย',noConn:'เชื่อมต่อไม่ได้ ลองใหม่อีกครั้ง',adminMore:'เพิ่มหลานใหม่ / จัดการรายการที่บันทึกไว้',failedBg:'บันทึกไม่สำเร็จ ข้อมูลถูกย้อนกลับแล้ว ลองใหม่อีกครั้ง',search:'ค้นหาชื่อหลาน…',noMatch:'ไม่พบหลานที่ค้นหา',saving:'กำลังบันทึก…',checking:'กำลังตรวจสอบรหัส…',removing:'กำลังลบ…',adminKey:'รหัสแอดมิน',unlock:'เข้าสู่ระบบ',wrongKey:'รหัสไม่ถูกต้อง หรือเชื่อมต่อไม่ได้',failed:'บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง',needPick:'เลือกหลานอย่างน้อย 1 คนก่อน',confirmDel:'ลบอีกครั้งเพื่อยืนยัน',deleted:'ลบแล้ว',
solo:'มาคนเดียว',withTxt:'มากับ',noVisit:'ยังไม่เคยบันทึกการมา',lastVisit:'ล่าสุด '};
var EN={bdBtn:'🎂 Birthdays',bdTitle:'Lhan birthdays',back:'Back',backTo:'Back to {n}',bdSoon:'Coming up',bdArrL:'Scroll left',bdArrR:'Scroll right',bdNext:'Next birthday in',bdUnit:'days',bdThen:'Coming up',bdYear:'All year',bdEmptyMon:'No birthdays this month',bdToday:'Birthday today!',bdTomorrow:'Tomorrow',bdIn:'In {n} days',bdAge:'Turns {n}',bdBorn:'Born',bdNone:'No birthdays recorded yet',bdClose:'Close',langAria:'Change language (ไทย / English)',themeDark:'Switch to dark mode',themeLight:'Switch to light mode',langBtn:'ไทย',title:'Lhan Gemm Café Log',sub:'Every time a lhan visits the café, counted. See who comes most and who showed up on which day.',
logTitle:'Log a café visit',logHint:'Pick a date, then tap every lhan who came that day below.',date:'Date',save:'Save',clear:'Clear picks',
top:'Most frequent visitors',recent:'Latest visits',all:'All 35 lhans',birthday:'Birthday',debut:'Debut day',firstJob:'First event',guardian:'Guardian',follow:'FOLLOW',unset:'Not set yet',
hist:'Café visit history',saveInfo:'Save info',admin:'Admin mode',adminOff:'Exit admin mode',loading:'Loading data…',
slow:"Can't reach the database yet. What you see may be out of date.",nodb:'Sign in to Claude to see the data on this page.',noData:'No café visits logged yet',
noRecent:'Nothing yet',dayHint:'Tap a day with colored dots or a symbol to see who came, or what is special.',bdayLbl:'Birthday',debutLbl:'Debut day',cafeOpen:'Café opening day',came:'Lhans who came',today:'Today',prev:'Previous month',next:'Next month',close:'Close',
remove:'Remove this entry',tapView:'Tap a lhan to see their profile and stats',tapPick:'Admin mode: tap to pick who came that day',
saved:'Saved',cancelEdit:'Cancel edit',editing:'Editing the visit on ',saveEdit:'Save changes',addLhanTitle:'Add a new lhan',newName:'Name',newColor:'Color',addLhan:'Add lhan',addLhanHint:'A new lhan shows a colored circle with the first letter until you add a picture. Put a PNG in the img folder named p plus the id, such as p36.png (the id is in the roster tab of the Sheet).',manage:'Manage saved visits',edit:'Edit',del:'Delete',delLhan:'Delete this lhan',needName:'Enter a name first',dupName:'That name already exists',editInfo:'Edit info',noManage:'Nothing yet',confirmShort:'Confirm delete?',csvTag:'From CSV file',loginTitle:'Admin sign-in',cancel:'Cancel',share:'Share',download:'Save picture',copyLink:'Copy link',copied:'Link copied',making:'Making picture…',imgSaved:'Picture saved',imgFail:'Could not make the picture',topAll:'View all',showUnborn:'Show lhans not born yet',hideUnborn:'Hide lhans not born yet',topLess:'Show less',refreshed:'Updated',refreshFail:'Could not update',wdTitle:'Favorite weekday',noConn:'Could not connect. Try again.',adminMore:'Add a lhan / manage saved visits',failedBg:'Could not save. The change was rolled back. Please try again.',search:'Search lhan name…',noMatch:'No lhan found',saving:'Saving…',checking:'Checking passcode…',removing:'Removing…',adminKey:'Admin passcode',unlock:'Sign in',wrongKey:'Wrong passcode, or could not connect',failed:"Couldn't save. Please try again.",needPick:'Pick at least one lhan first',confirmDel:'Tap again to confirm',deleted:'Removed',
solo:'Came solo',withTxt:'With',noVisit:'No visits logged yet',lastVisit:'Last visit: '};
var MSTH=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'],MSEN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var MLTH=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'],MLEN=['January','February','March','April','May','June','July','August','September','October','November','December'];
var WDC=['#ff7a7a','#ffd84d','#ff9ec7','#7ed957','#ffa24d','#6ec1ff','#b18cff'];
var WDFTH=['อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์'],WDFEN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function wday(d){var p=d.split('-');return new Date(+p[0],+p[1]-1,+p[2]).getDay()}
function wdName(i){return (S.lang==='th'?WDFTH:WDFEN)[i]}
var WDTH=['อา','จ','อ','พ','พฤ','ศ','ส'],WDEN=['Su','Mo','Tu','We','Th','Fr','Sa'];
var $=function(id){return document.getElementById(id)};
function pad(n){return String(n).padStart(2,'0')}
function ymd(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function img(id){return 'img/p'+pad(id)+'.png?v=4'}
function h(tag,props,kids){var e=document.createElement(tag);if(props)for(var k in props){if(k==='class')e.className=props[k];else if(k==='text')e.textContent=props[k];else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),props[k]);else e.setAttribute(k,props[k])}(kids||[]).forEach(function(c){if(c)e.appendChild(c)});return e}
function im(id,size){var name=nm(id),color=cl(id);var e=h('img',{'data-lid':id,src:img(id),loading:'lazy',decoding:'async',alt:name,title:name,width:size,height:size,style:'border-radius:50%'});
e.addEventListener('error',function(){var f=h('span',{'data-lid':id,title:name,role:'img','aria-label':name,style:'width:'+size+'px;height:'+size+'px;border-radius:50%;background:'+color+'66;color:#12305c;display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:'+Math.round(size*.45)+'px;flex:none;overflow:hidden',text:initial(name)});if(e.parentNode)e.parentNode.replaceChild(f,e)},{once:true});return e}

var now=new Date();
var S={lang:'th',owner:false,pick:false,visits:[],info:{},picked:[],date:ymd(now),calY:now.getFullYear(),calM:now.getMonth(),selDay:'',profile:0,loaded:false,dbOk:null,slow:false,delArm:''};
try{var sv=localStorage.getItem('lgc-lang');if(sv==='en'||sv==='th')S.lang=sv}catch(e){}
S.csvVisits=[];S.apiVisits=[];S.csvInfo={};S.social={};S.dbInfo={};S.csvRoster=[];S.apiRoster=[];S.order=[];S.showUnborn=false;S.editId='';
var BUILTIN_N=NAMES.length,R={},IDS=[],NIDX={},POS={},SLUG={},BYSLUG={},PALETTE=['#8fd0ff','#ffb3cd','#ffe27a','#b7e5a0','#d1b8ff','#ffc999'];
function okColor(c){c=String(c||'').trim();return /^#[0-9a-fA-F]{6}$/.test(c)?c:''}
function rebuildRoster(){R={};NAMES.forEach(function(n,i){R[i+1]={id:i+1,name:n.toUpperCase(),color:COL[i],builtin:true}});
S.csvRoster.forEach(function(x){R[x.id]={id:x.id,name:x.name.toUpperCase(),color:x.color,csv:true}});
S.apiRoster.forEach(function(x){if(!R[x.id])R[x.id]={id:x.id,name:x.name.toUpperCase(),color:x.color}});
IDS=Object.keys(R).map(Number).sort(function(a,b){return a-b});NIDX={};IDS.forEach(function(id){NIDX[norm(R[id].name)]=id});
// display order: data/order.csv first (top to bottom), anyone not listed follows by id
POS={};S.order.forEach(function(n,i){var id=NIDX[n];if(id&&POS[id]===undefined)POS[id]=i});
IDS.sort(function(a,b){var pa=POS[a]===undefined?1e6+a:POS[a],pb=POS[b]===undefined?1e6+b:POS[b];return pa-pb});
// readable link names: rexxa, mr-saturnworld, look-khunnoo (a number is added only if two names would collide)
SLUG={};BYSLUG={};IDS.forEach(function(id){var s=String(R[id].name).toLowerCase().trim().replace(/[^a-z0-9\u0e00-\u0e7f]+/g,'-').replace(/^-+|-+$/g,'')||String(id);if(BYSLUG[s])s+='-'+id;SLUG[id]=s;BYSLUG[s]=id})}
function nm(id){return R[id]?R[id].name:'?'}
function cl(id){return R[id]?R[id].color:'#8aa4c8'}
function initial(n){return Array.from(String(n).trim())[0]||'?'}
rebuildRoster();
var db=null,api=null,adminKey='';
function mergeData(){rebuildRoster();
S.visits=S.csvVisits.concat(S.apiVisits).map(function(v){return {id:v.id,date:v.date,ids:v.ids.filter(function(id){return R[id]}),at:v.at,csv:v.csv}}).filter(function(v){return v.ids.length});
var m={},F=['birthday','guardian','debut','first','firstEn'];[S.csvInfo,S.dbInfo].forEach(function(src){Object.keys(src).forEach(function(id){var cur=m[id]||{},n={};F.forEach(function(k){n[k]=src[id][k]||cur[k]||''});if(src[id].first&&cur.first&&src[id].first!==cur.first)n.firstEn='';m[id]=n})});S.info=m}
// the first event in the current language (English text comes from the CSV only; an edited Thai value drops it)
function fst(inf){return (S.lang==='en'&&inf.firstEn)||inf.first||''}
function parseCsv(text){var rows=[],row=[],f='',q=false;text=text.replace(/^\uFEFF/,'');
for(var i=0;i<text.length;i++){var c=text[i];
if(q){if(c==='"'){if(text[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
else if(c==='"')q=true;else if(c===','){row.push(f);f=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(f);f='';if(row.some(function(x){return x.trim()}))rows.push(row);row=[]}else f+=c}
row.push(f);if(row.some(function(x){return x.trim()}))rows.push(row);return rows}
function norm(x){return String(x).toLowerCase().replace(/[^a-z0-9\u0e00-\u0e7fø]/g,'')}
function lhanId(x){x=String(x).trim();if(/^\d+$/.test(x)){var n=+x;return R[n]?n:0}return NIDX[norm(x)]||0}
function fixDate(x){var m=String(x).trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);return m?m[1]+'-'+pad(+m[2])+'-'+pad(+m[3]):''}
async function loadCsv(path){try{var r=await fetch(path+'?t='+Date.now());if(!r.ok)return [];return parseCsv(await r.text()).slice(1)}catch(e){return []}}
async function loadCsvData(){
var ro=await loadCsv('data/roster.csv');
S.csvRoster=ro.map(function(r,i){var id=+String(r[0]||'').trim(),name=String(r[1]||'').trim().slice(0,40);if(!(id>BUILTIN_N&&id<=9999&&id%1===0)||!name){if(r.join('').trim())console.warn('roster.csv: skipped row '+(i+2)+' (id must be '+(BUILTIN_N+1)+' or more)');return null}return {id:id,name:name,color:okColor(r[2])||PALETTE[id%PALETTE.length]}}).filter(Boolean);rebuildRoster();
var v=await loadCsv('data/visits.csv'),l=await loadCsv('data/lhans.csv'),od=await loadCsv('data/order.csv'),so=await loadCsv('data/social.csv').catch(function(){return[]});
S.social={};so.forEach(function(r){var id=lhanId(r[0]||'');if(!id)return;S.social[id]={instagram:socUrl('instagram',r[1]),x:socUrl('x',r[2]),tiktok:socUrl('tiktok',r[3])}});
S.order=od.map(function(r){return norm(r[0]||'')}).filter(Boolean);
S.csvVisits=v.map(function(r,i){var date=fixDate(r[0]||''),ids=[];String(r[1]||'').split(/[;|]/).forEach(function(n){var id=lhanId(n);if(id&&ids.indexOf(id)<0)ids.push(id);else if(n.trim()&&!id)console.warn('visits.csv: unknown lhan "'+n.trim()+'" on row '+(i+2))});
if(!date||!ids.length){if(r.join('').trim())console.warn('visits.csv: skipped row '+(i+2));return null}return {id:'csv'+i,date:date,ids:ids,at:0,csv:true}}).filter(Boolean);
var info={};l.forEach(function(r,i){var id=lhanId(r[0]||'');if(!id){if(r.join('').trim())console.warn('lhans.csv: unknown lhan on row '+(i+2));return}info[id]={birthday:String(r[1]||'').trim().slice(0,60),guardian:String(r[2]||'').trim().slice(0,80),debut:String(r[3]||'').trim().slice(0,60),first:String(r[4]||'').trim().slice(0,120),firstEn:String(r[5]||'').trim().slice(0,120)}});
S.csvInfo=info;mergeData()}
// official accounts: a handle (@name) or a full URL on the right site; anything else is dropped
function socUrl(k,v){v=String(v||'').trim();if(!v)return '';var H={instagram:'https://www.instagram.com/',x:'https://x.com/',tiktok:'https://www.tiktok.com/@'},D={instagram:/^https:\/\/(www\.)?instagram\.com\//,x:/^https:\/\/(www\.)?(x|twitter)\.com\//,tiktok:/^https:\/\/(www\.)?tiktok\.com\//};if(/^https?:/i.test(v))return D[k].test(v)?v.slice(0,200):'';v=v.replace(/^@/,'');return /^[A-Za-z0-9._]{1,40}$/.test(v)?H[k]+v:''}
var SOCN={instagram:'Instagram',x:'X',tiktok:'TikTok'},SOCI={instagram:'M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3zm5 3.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM17.5 6a1 1 0 110 2 1 1 0 010-2z',x:'M17.7 3h3.1l-6.8 7.7L22 21h-6.3l-4.9-6.4L5.1 21H2l7.3-8.3L1.8 3h6.4l4.4 5.9zm-1.1 16.2h1.7L7.3 4.7H5.5z',tiktok:'M16.6 2h-3.3v13.2a2.9 2.9 0 11-2.9-2.9c.3 0 .6 0 .9.1V9a6.2 6.2 0 106.2 6.2V8.7a7.5 7.5 0 004.2 1.3V6.8a4.3 4.3 0 01-4.2-4.8z'};
// the lhan's official accounts that are filled in: [{k,url,handle:'@name'}]
function socList(id){var d=S.social[id]||{};return ['instagram','x','tiktok'].filter(function(k){return d[k]}).map(function(k){var seg=d[k].replace(/[?#].*$/,'').replace(/\/+$/,'').split('/').pop().replace(/^@/,'');return {k:k,url:d[k],handle:'@'+seg}})}
function socIcon(k){var n='http://www.w3.org/2000/svg',v=document.createElementNS(n,'svg');v.setAttribute('viewBox','0 0 24 24');v.setAttribute('aria-hidden','true');var p=document.createElementNS(n,'path');p.setAttribute('d',SOCI[k]);v.appendChild(p);return v}
function T(){return S.lang==='th'?TH:EN}
function MS(){return S.lang==='th'?MSTH:MSEN}
function fmt(d){var y=+d.slice(0,4),m=+d.slice(5,7)-1,dd=+d.slice(8,10);return S.lang==='th'?dd+' '+MS()[m]+' '+y:MS()[m]+' '+dd+', '+y}
var busyN=0;async function busy(label,fn){busyN++;$('busyTxt').textContent=label;$('busy').hidden=false;try{return await fn()}finally{if(--busyN<=0){busyN=0;$('busy').hidden=true}}}
var toastT;function toast(msg){var t=$('toast');t.textContent=msg;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(function(){t.hidden=true},2600)}

function stats(){var count={},last={},dayIds={},idWd={},tot=[0,0,0,0,0,0,0];
S.visits.forEach(function(v){var wd=wday(v.date);tot[wd]+=v.ids.length;v.ids.forEach(function(id){(idWd[id]=idWd[id]||[0,0,0,0,0,0,0])[wd]++});dayIds[v.date]=dayIds[v.date]||[];v.ids.forEach(function(id){count[id]=(count[id]||0)+1;if(!last[id]||v.date>last[id])last[id]=v.date;if(dayIds[v.date].indexOf(id)<0)dayIds[v.date].push(id)})});
var order=IDS.slice().sort(function(a,b){return (count[b]||0)-(count[a]||0)||IDS.indexOf(a)-IDS.indexOf(b)});
var rank={};order.forEach(function(id,i){rank[id]=(i&&(count[order[i-1]]||0)===(count[id]||0))?rank[order[i-1]]:i+1});
return {count:count,last:last,dayIds:dayIds,order:order,rank:rank,idWd:idWd,tot:tot}}
// text that names the busiest weekday(s) of a counts array
function topDays(a){var m=Math.max.apply(null,a);if(!m)return null;var d=[];a.forEach(function(n,i){if(n===m)d.push(i)});return {max:m,days:d,sum:a.reduce(function(p,q){return p+q},0)}}

// light / dark: saved choice wins, otherwise follow the device (the head script sets it before first paint)
function setTheme(m,save){document.documentElement.setAttribute('data-theme',m);if(save){try{localStorage.setItem('lgc-theme',m)}catch(e){}}var mt=document.querySelector('meta[name=theme-color]');if(mt)mt.setAttribute('content',m==='dark'?'#0d1830':'#d5ecff');applyText()}
function applyText(){var t=T();document.documentElement.lang=S.lang;
document.querySelectorAll('[data-i]').forEach(function(e){e.textContent=t[e.getAttribute('data-i')]});
$('langBtn').setAttribute('data-lang',S.lang);$('bdBtn').textContent=t.bdBtn;$('langBtn').setAttribute('aria-label',t.langAria);var dk=document.documentElement.getAttribute('data-theme')==='dark';$('themeBtn').setAttribute('aria-label',dk?t.themeLight:t.themeDark);$('themeBtn').title=dk?t.themeLight:t.themeDark;document.querySelectorAll('[data-ph]').forEach(function(e){e.placeholder=t[e.getAttribute('data-ph')]});$('adminBtn').textContent=S.pick?t.adminOff:t.admin;
$('adminBtn').classList.toggle('on',S.pick);
$('prevM').setAttribute('aria-label',t.prev);$('nextM').setAttribute('aria-label',t.next);$('mClose').setAttribute('aria-label',t.close);
var gn=gridIds().length;$('allTitle').textContent=S.lang==='th'?'หลานๆ ทั้ง '+gn+' คน':'All '+gn+' lhans';
document.title='Lhan Gemm Café Log'}
function renderStatus(){var t=T(),s=$('status'),m='';
if(S.dbOk===false)m=t.nodb;else if(!S.loaded)m=S.slow?t.slow:t.loading;else if(S.slow&&!S.loaded)m=t.slow;
s.textContent=m;s.hidden=!m}
// not born yet = no debut date, or a debut date still in the future (and no visits recorded)
function unborn(id,st){if(st.count[id])return false;var d=fixDate((S.info[id]||{}).debut||'');var n=new Date();return !d||d>n.getFullYear()+'-'+pad(n.getMonth()+1)+'-'+pad(n.getDate())}
// the lhans shown in the ranking, in ranking order (also the order the profile arrows follow when opened from it)
// lhans not born yet (no debut day, no visits) are left out of the grid and ranking; only the owner can bring them back with the toggle button
function gridHide(id,st){return !(S.owner&&S.showUnborn)&&unborn(id,st||stats())}
function gridIds(){var st=stats();return IDS.filter(function(id){return !gridHide(id,st)})}
function rankIds(st){return (S.owner&&S.showUnborn)?st.order:st.order.filter(function(id){return !unborn(id,st)})}
function renderTop(){var st=stats(),box=$('top'),t=T();box.textContent='';
var any=st.order.some(function(id){return st.count[id]});
if(!any){box.appendChild(h('div',{class:'empty',text:t.noData}));$('topMore').hidden=true;return}
var ub=st.order.filter(function(id){return unborn(id,st)}),list=rankIds(st);box.classList.toggle('scroll',!S.topAll);
var max=st.count[st.order[0]],medals={1:'#ffd84d',2:'#d9e2ee',3:'#f0b27a'};
list.forEach(function(id){var n=st.count[id]||0,r=st.rank[id];box.appendChild(h('div',{class:'rank'+(n?'':' zero')},[
h('span',{class:'no',text:String(r),style:'background:'+(medals[r]&&n?medals[r]:'#fff')}),im(id,52),
h('div',{class:'mid'},[h('div',{class:'l1'},[h('span',{text:nm(id)}),h('b',{text:String(n)})]),
h('div',{class:'bar'},[h('i',{style:'width:'+(n?Math.max(6,Math.round(n/max*100)):0)+'%;background:'+cl(id)})])])]))});
var m=$('topMore');m.hidden=list.length<=5;m.textContent=S.topAll?t.topLess:t.topAll;
var u=$('topUnborn');u.hidden=!(S.owner&&ub.length);u.textContent=S.showUnborn?t.hideUnborn:t.showUnborn;topFade()}
function topFade(){var b=$('top');b.classList.toggle('more',b.classList.contains('scroll')&&b.scrollTop+b.clientHeight<b.scrollHeight-6)}
var CAFE_OPEN='2026-08-25';
// special things on a calendar day: birthdays (every year), debut days (with the event), the café opening
function dayEvents(key){var ev=[];if(key===CAFE_OPEN)ev.push({k:'cafe'});
IDS.forEach(function(id){var inf=S.info[id]||{},b=fixDate(inf.birthday||''),d=fixDate(inf.debut||'');
if(b&&b.slice(5)===key.slice(5)&&b.slice(0,4)<=key.slice(0,4))ev.push({k:'bday',id:id,age:+key.slice(0,4)-(+b.slice(0,4))});
if(d&&d===key)ev.push({k:'debut',id:id,note:fst(inf)})});return ev}
var EVI={bday:'🎂',debut:'⭐',cafe:'☕'};
function renderCal(){var st=stats(),t=T();
$('calTitle').textContent=(S.lang==='th'?MLTH:MLEN)[S.calM]+' '+S.calY;
var nw=new Date();$('todayBtn').hidden=(S.calY===nw.getFullYear()&&S.calM===nw.getMonth());
var c=$('cal');c.textContent='';(S.lang==='th'?WDTH:WDEN).forEach(function(w){c.appendChild(h('div',{class:'wd',text:w}))});
var first=new Date(S.calY,S.calM,1).getDay(),dim=new Date(S.calY,S.calM+1,0).getDate(),today=ymd(new Date());
for(var i=0;i<first;i++)c.appendChild(h('div'));
for(var d=1;d<=dim;d++){(function(d){var key=S.calY+'-'+pad(S.calM+1)+'-'+pad(d),ids=st.dayIds[key]||[],ev=dayEvents(key);
var wdc=WDC[new Date(S.calY,S.calM,d).getDay()];var cls='day'+(ids.length?' has':'')+(ev.length?' ev':'')+(S.selDay===key?' sel':'')+(key===today?' today':'');
var label=fmt(key)+(ids.length?' · '+ids.map(function(x){return nm(x)}).join(', '):'')+ev.map(function(e){return ' · '+(e.k==='cafe'?t.cafeOpen:(e.k==='bday'?t.bdayLbl:t.debutLbl)+' '+nm(e.id))}).join('');
c.appendChild(h('button',{type:'button',class:cls,'aria-label':label,style:ids.length?'background:'+wdc:'',onclick:function(){if(ids.length||ev.length){S.selDay=S.selDay===key?'':key;renderCal()}}},
[h('span',{text:String(d)}),h('span',{class:'dots'},ids.map(function(x){return h('i',{style:'background:'+cl(x)})})),ev.length?h('span',{class:'evm','aria-hidden':'true',text:ev.reduce(function(a,e){return a.indexOf(EVI[e.k])<0?a+EVI[e.k]:a},'')}):null]))})(d)}
var box=$('dayBox');box.textContent='';var sel=st.dayIds[S.selDay]||[],sev=S.selDay?dayEvents(S.selDay):[];
if(sel.length||sev.length){box.appendChild(h('b',{text:fmt(S.selDay)+(sel.length?' · '+t.came+' ('+sel.length+')':'')}));
if(sel.length)box.appendChild(h('div',{class:'chips'},sel.map(function(x){return h('div',{class:'chip',style:'border-color:'+cl(x)},[im(x,36),h('span',{text:nm(x)})])})));
sev.forEach(function(e){if(e.k==='cafe'){box.appendChild(h('div',{class:'evrow'},[h('span',{class:'evi',text:EVI.cafe}),h('div',{},[h('b',{text:t.cafeOpen})])]))}
else box.appendChild(h('div',{class:'evrow evclick',onclick:function(){openProfile(e.id)}},[im(e.id,36),h('div',{},[h('b',{text:EVI[e.k]+' '+(e.k==='bday'?t.bdayLbl:t.debutLbl)+' · '+nm(e.id)}),(e.k==='debut'&&e.note)?h('small',{text:e.note}):(e.k==='bday'&&e.age>0?h('small',{text:(S.lang==='th'?'อายุ '+e.age+' ปี':'Turns '+e.age)}):null)])]))})}
else box.appendChild(h('div',{text:t.dayHint}))}
function renderRecent(){var t=T(),box=$('recent');box.textContent='';
var rows=S.visits.slice().sort(function(a,b){return b.date.localeCompare(a.date)||(b.at||0)-(a.at||0)}).slice(0,5);
if(!rows.length){box.appendChild(h('div',{class:'empty',text:t.noRecent}));return}
rows.forEach(function(v){var kids=[h('div',{class:'in'},[h('span',{class:'d',text:fmt(v.date)}),h('div',{class:'av'},v.ids.map(function(x){return im(x,34)}))])];
if(S.owner&&S.pick&&!v.csv)kids.push(h('button',{type:'button',class:'del','aria-label':t.remove,text:S.delArm==='v'+v.id?'?':'×',onclick:function(){armDel('v'+v.id,function(){delVisit(v.id)})}}));
box.appendChild(h('div',{class:'rec'},kids))})}
var gc={};
function makeCard(id,st,t){var c=st.count[id]||0;
var btn=h('button',{type:'button',class:'lh',style:'background:'+cl(id)+'29;width:100%',onclick:function(){
if(S.owner&&S.pick){var k=S.picked.indexOf(id);if(k>=0)S.picked.splice(k,1);else S.picked.push(id);btn.classList.toggle('sel',k<0);btn.setAttribute('aria-pressed',String(k<0));renderPicked()}else openProfile(id)}},
[im(id,84),h('span',{class:'n',text:nm(id)}),h('span',{class:'c',text:S.lang==='th'?'มา '+c+' ครั้ง':c+(c===1?' visit':' visits')})]);
var ie=btn.querySelector('img');if(ie){ie.alt='';ie.removeAttribute('title')}
var kids=[btn];if(S.owner&&S.pick)kids.push(h('button',{type:'button',class:'lhedit','aria-label':t.editInfo+' '+nm(id),text:'✎',onclick:function(){openProfile(id)}}));
var w=h('div',{class:'lhw'},kids);w.setAttribute('data-id',id);return {w:w,btn:btn}}
// cards are reused between renders; only the ones whose content changed are rebuilt
function renderGrid(){var st=stats(),t=T(),g=$('grid');
var pickMode=S.owner&&S.pick;$('gridHint').textContent=pickMode?t.tapPick:t.tapView;
IDS.forEach(function(id,i){var sig=[nm(id),cl(id),st.count[id]||0,S.lang,pickMode].join('|'),e=gc[id];
if(!e||e.sig!==sig){var n=makeCard(id,st,t);n.sig=sig;if(e&&e.w.parentNode)e.w.parentNode.replaceChild(n.w,e.w);gc[id]=e=n}
var sel=pickMode&&S.picked.indexOf(id)>=0;e.btn.classList.toggle('sel',sel);e.btn.setAttribute('aria-pressed',String(sel));
if(g.children[i]!==e.w)g.insertBefore(e.w,g.children[i]||null)});
while(g.children.length>IDS.length)g.removeChild(g.lastChild);applySearch();var gn=gridIds().length;$('allTitle').textContent=S.lang==='th'?'หลานๆ ทั้ง '+gn+' คน':'All '+gn+' lhans'}
var gridH=0;function applySearch(){var raw=$('search').value.trim(),q=norm(raw),n=0,st=stats();document.querySelectorAll('#grid .lhw').forEach(function(w){var id=+w.getAttribute('data-id'),show=!gridHide(id,st)&&(!raw||(!!q&&norm(nm(id)).indexOf(q)>=0)||String(id)===raw);w.hidden=!show;if(show)n++});if(!raw){$('grid').style.minHeight='';gridH=$('grid').offsetHeight}else $('grid').style.minHeight=gridH+'px';$('noMatch').hidden=n>0;$('searchCount').textContent=raw?(S.lang==='th'?'พบ '+n+' คน':n+' found'):''}
function renderPicked(){var n=S.picked.length;var ch=$('chosen');ch.textContent='';ch.hidden=!(S.owner&&S.pick&&n);S.picked.forEach(function(id,i){ch.appendChild(h('button',{type:'button','aria-label':nm(id),onclick:function(){S.picked.splice(S.picked.indexOf(id),1);var b=document.querySelector('#grid .lhw[data-id="'+id+'"] .lh');if(b){b.classList.remove('sel');b.setAttribute('aria-pressed','false')}renderPicked()}},[h('b',{text:String(i+1)}),im(id,28),h('span',{text:nm(id)+' ×'})]))});$('pickedLabel').textContent=S.lang==='th'?'เลือกแล้ว '+n+' คน':n+' selected';$('saveBtn').disabled=!n;$('saveBtn').textContent=S.editId?T().saveEdit:T().save}
function renderAdminUi(){$('adminBtn').hidden=!(S.owner||S.canTry);$('adminPanel').hidden=!(S.owner&&S.pick);$('pickRow').hidden=!(S.owner&&S.pick);renderPicked();renderEditNote();renderManage()}
function renderAll(){applyText();if(!$('bdOverlay').hidden)renderBd();renderStatus();renderTop();renderCal();renderRecent();renderGrid();renderAdminUi();if(S.profile)renderModal(false)}

function renderModal(full){var id=S.profile,st=stats(),t=T();if(!id)return;if(!R[id]){closeProfile();return}var pv=S.trail&&S.trail.length?S.trail[S.trail.length-1]:0;$('mBack').hidden=!(S.fromBd||pv);navArrows();$('mBack').setAttribute('aria-label',pv?t.backTo.replace('{n}',nm(pv)):t.back);$('mBack').title=pv?t.backTo.replace('{n}',nm(pv)):t.back;
$('mImg').textContent='';$('mImg').appendChild(im(id,118));$('mName').textContent=nm(id);$('modal').style.setProperty('--lc',cl(id));$('modal').style.background='linear-gradient(135deg,#d5ecff,'+cl(id)+' 50%,#8fd0ff)';$('mArt').style.background='linear-gradient(135deg,'+cl(id)+'cc,#ffffffee)';
var c=st.count[id]||0,r=c?st.rank[id]:'-';
$('mLine').textContent=S.lang==='th'?c+' ครั้ง':c+(c===1?' visit':' visits');var rk=$('mRank');rk.hidden=!c;rk.textContent=c?'#'+r:'';
var inf=S.info[id]||{},info=$('mInfo');info.textContent='';
var edit=S.owner;$('mEdit').hidden=!edit;info.hidden=edit;var rr=R[id];$('fDel').hidden=!(edit&&rr&&!rr.builtin&&!rr.csv);updateFDel();
[['birthday',inf.birthday,0],['debut',inf.debut,0],['guardian',inf.guardian,0],['firstJob',fst(inf),1]].forEach(function(p){if(p[0]==='debut'&&!p[1])return;var v=p[1]?(/^\d{4}-\d{1,2}-\d{1,2}$/.test(p[1])?fmt(fixDate(p[1])):p[1]):'';info.appendChild(p[2]?h('div',{class:'dl2'},[h('small',{text:t[p[0]]}),h('b',{text:v||t.unset})]):h('div',{class:'dl'},[h('small',{text:t[p[0]]}),h('i'),h('b',{text:v||t.unset})]))});
if(full&&edit){$('fBirth').value=inf.birthday||'';$('fGuard').value=inf.guardian||'';$('fDebut').value=inf.debut||'';$('fFirst').value=inf.first||''}
var sc=$('mSocial'),sl=socList(id);sc.textContent='';sc.hidden=!sl.length;if(sl.length){sc.appendChild(h('div',{class:'st',text:t.follow}));sl.forEach(function(x){var a=h('a',{class:'sr',href:x.url,target:'_blank',rel:'noopener noreferrer'},[h('i',{class:'sb sb-'+x.k},[socIcon(x.k)]),h('span',{class:'sn',text:SOCN[x.k]}),h('em',{text:x.handle})]);sc.appendChild(a)})}
$('mLast').textContent=st.last[id]?t.lastVisit+fmt(st.last[id]):t.noVisit;
var wa=st.idWd[id]||[0,0,0,0,0,0,0],tp=topDays(wa),wb=$('mWd');wb.textContent='';$('mWdBox').hidden=!tp;
if(tp){[1,2,3,4,5,6,0].forEach(function(i){wb.appendChild(h('div',{class:tp.days.indexOf(i)>=0?'top':''},[h('span',{text:String(wa[i])}),h('div',{class:'bar',style:'height:'+Math.max(4,Math.round(wa[i]/tp.max*52))+'px;background:'+WDC[i]}),h('span',{text:(S.lang==='th'?WDTH:WDEN)[i]})]))});
var pc=Math.round(tp.max/tp.sum*100);$('mWdTxt').textContent=S.lang==='th'?'ส่วนใหญ่มาวัน'+tp.days.map(wdName).join(' และวัน')+(tp.days.length>1?' (เท่ากัน ':' (')+tp.max+' จาก '+tp.sum+' ครั้ง · '+pc+'%)':'Mostly visits on '+tp.days.map(wdName).join(' & ')+' ('+tp.max+' of '+tp.sum+' · '+pc+'%)'}
var tl=$('mTl');tl.textContent='';var mine=S.visits.filter(function(v){return v.ids.indexOf(id)>=0}).sort(function(a,b){return b.date.localeCompare(a.date)||(b.at||0)-(a.at||0)});
mine.forEach(function(v,i){var mates=v.ids.filter(function(x){return x!==id}),n=mine.length-i;
tl.appendChild(h('div',{class:'tli',style:'border-color:'+cl(id)+'55'},[h('span',{class:'dot',style:'background:'+cl(id)+';box-shadow:0 0 0 2px '+cl(id)+'55'}),
h('div',{class:'top'},[h('b',{text:fmt(v.date)}),h('span',{class:'wdbadge',style:'background:'+WDC[wday(v.date)],text:wdName(wday(v.date))}),h('span',{text:S.lang==='th'?'ครั้งที่ '+n:'Visit #'+n})]),
h('div',{class:'with'},[h('span',{text:mates.length?t.withTxt:t.solo})].concat(mates.map(function(x){return im(x,30)})))]))})}
var canShareFiles=!!(navigator.canShare&&navigator.share);
// links look like  https://site/rexxa  (needs the rewrite in vercel.json); old ones like #lhan=20 and #lhan=rexxa keep working
var WEB=/^https?:$/.test(location.protocol);
var BASE=(function(){var p=location.pathname,seg=p.split('/'),last='';try{last=decodeURIComponent(seg[seg.length-1]||'')}catch(e){}if(last&&/^[a-z0-9\u0e00-\u0e7f-]+$/i.test(last))return seg.slice(0,-1).join('/')+'/';return p.replace(/[^\/]*$/,'')})();
function lhanFromUrl(){var k='',m=location.hash.match(/^#lhan=(.+)$/);try{if(m)k=decodeURIComponent(m[1]);else if(WEB){var p=decodeURIComponent(location.pathname);if(p.indexOf(BASE)===0)k=p.slice(BASE.length).replace(/\/$/,'')}}catch(e){k=''}
if(!k||k.indexOf('/')>=0)return 0;if(/^\d+$/.test(k))return R[+k]?+k:0;k=k.toLowerCase();return BYSLUG[k]||NIDX[norm(k)]||0}
function profileUrl(id){var k=SLUG[id]||id;return WEB?location.origin+BASE+encodeURIComponent(k):location.href.split('#')[0]+'#lhan='+encodeURIComponent(k)}
// ---- history: the phone/browser Back button closes popups. Every popup we open adds one history entry; its depth lives in history.state ----
function hdepth(){var s=history.state;return s&&s.lgc?s.lgc:0}
function hpush(url){try{history.pushState({lgc:hdepth()+1},'',url);return true}catch(e){return false}}
function hrepl(url){try{history.replaceState(history.state,'',url)}catch(e){}}
function homeUrl(){return (WEB?BASE:location.pathname)+location.search}
function profileHref(id){var k=SLUG[id]||id;return WEB?BASE+encodeURIComponent(k)+location.search:'#lhan='+encodeURIComponent(k)}
function bdHref(){return homeUrl()+'#birthdays'}
// close everything and step back to the page we started from (no stray entries left behind)
function leaveAll(){var d=hdepth();if(d>0){S.leaving=true;setTimeout(function(){S.leaving=false},700);try{history.go(-d);return}catch(e){}}hrepl(homeUrl())}
function drawQr(id){var box=$('mQr');box.textContent='';if(!window.qrcode)return;try{var q=window.qrcode(0,'L');q.addData(profileUrl(id));q.make();box.innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){}}
// chain=true: opened from inside another profile (a companion's avatar) -> remember where we came from so Back/‹ returns to it
function openProfile(id,quiet,list,chain){var wasOpen=!$('overlay').hidden,pushIt=false;if(list)S.navList=list;else if(!wasOpen)S.navList=null;
if(!S.trail||!wasOpen&&!quiet)S.trail=[];
if(quiet&&S.trail.length&&S.trail[S.trail.length-1]===id)S.trail.pop();
else if(chain&&wasOpen&&S.profile&&S.profile!==id){S.trail.push(S.profile);pushIt=true}
S.profile=id;renderModal(true);drawQr(id);$('shareBtn').hidden=!canShareFiles;
if(!quiet){if(wasOpen&&!pushIt)hrepl(profileHref(id));else if(!hpush(profileHref(id)))hrepl(profileHref(id))}
$('overlay').hidden=false;$('mBody').scrollTop=0;$('mClose').focus()}
function hideProfile(){S.profile=0;S.fromBd=false;S.trail=[];$('overlay').hidden=true}
function closeProfile(){var was=S.profile;hideProfile();if(was)leaveAll()}
// previous / next lhan in the same order as the grid
// opened from the ranking -> ranking order, from the birthday page -> birthday order, otherwise the grid order; no wrap-around, so #1 has no "previous"
function navIds(){return S.navList&&S.navList.indexOf(S.profile)>=0?S.navList:gridIds()}
function stepProfile(dir){var l=navIds(),i=l.indexOf(S.profile),n=i+dir;if(i<0||n<0||n>=l.length)return;openProfile(l[n]);swapAnim(dir)}
// the new profile slides in from the side you swiped toward
function swapAnim(dir){var c=document.querySelector('#modal .cardin');if(!c)return;c.classList.remove('swr','swl');void c.offsetWidth;c.classList.add(dir>0?'swr':'swl');setTimeout(function(){c.classList.remove('swr','swl')},320)}
function navArrows(){var l=navIds(),i=l.indexOf(S.profile);$('mPrev').hidden=i<=0;$('mNext').hidden=i<0||i>=l.length-1}
// ---- birthday page: next birthday up top, then the whole year by month ----
function bdList(){var n=new Date(),t0=new Date(n.getFullYear(),n.getMonth(),n.getDate()),out=[];
IDS.forEach(function(id){var b=fixDate((S.info[id]||{}).birthday||'');if(!b)return;var y=+b.slice(0,4),m=+b.slice(5,7),d=+b.slice(8,10),nx=new Date(t0.getFullYear(),m-1,d);if(nx<t0)nx=new Date(t0.getFullYear()+1,m-1,d);
out.push({id:id,y:y,m:m,d:d,days:Math.round((nx-t0)/864e5),age:nx.getFullYear()-y})});
return out.sort(function(a,b){return a.days-b.days||IDS.indexOf(a.id)-IDS.indexOf(b.id)})}
function bdDate(it){return S.lang==='th'?it.d+' '+MS()[it.m-1]:MS()[it.m-1]+' '+it.d}
function bdWhen(it,t){return it.days===0?t.bdToday:it.days===1?t.bdTomorrow:t.bdIn.replace('{n}',it.days)}
// opened a profile from the birthday page: remember where we were so the profile can step back to it
function bdOpen(id){S.bdScroll=$('bdBody').scrollTop;hideBd();openProfile(id,false,bdList().map(function(x){return x.id}));S.fromBd=true;renderModal(false)}
function bdBack(){if(S.trail&&S.trail.length){if(hdepth()>=1)history.back();else{var p=S.trail.pop();openProfile(p,true)}return}if(hdepth()>=2){S.bdKeep=true;history.back()}else{hideProfile();showBd(true);hrepl(bdHref())}}
function bdRow(it,t){return h('button',{type:'button',class:'bdrow'+(it.days===0?' now':''),style:'border-left-color:'+cl(it.id),onclick:function(){bdOpen(it.id)}},[im(it.id,44),h('div',{class:'bdmid'},[h('b',{text:nm(it.id)}),h('small',{text:bdDate(it)+' · '+t.bdBorn+' '+it.y+(it.age>0?' · '+t.bdAge.replace('{n}',it.age):'')})]),h('span',{class:'bdwhen'+(it.days<=7?' near':''),text:bdWhen(it,t)})])}
function renderBd(){var t=T(),box=$('bdBody');box.textContent='';$('bdTitle').textContent=t.bdTitle;$('bdClose').setAttribute('aria-label',t.bdClose);
$('bdTabSoon').textContent=t.bdSoon;$('bdTabYear').textContent=t.bdYear;var tab=S.bdTab||'soon';$('bdTabSoon').classList.toggle('on',tab==='soon');$('bdTabYear').classList.toggle('on',tab==='year');$('bdTabSoon').setAttribute('aria-selected',String(tab==='soon'));$('bdTabYear').setAttribute('aria-selected',String(tab==='year'));
var L=bdList();if(!L.length){box.appendChild(h('div',{class:'empty',text:t.bdNone}));return}
if(tab==='year'){bdYear(box,L,t);return}
// B: everyone sharing the nearest birthday go in the big card
var g=L.filter(function(x){return x.days===L[0].days}),rest=L.filter(function(x){return x.days!==L[0].days}),first=g[0];
var hero=h('div',{class:'bdhero'+(first.days===0?' now':'')},[
h('div',{class:'bdu',text:first.days===0?t.bdToday:t.bdNext}),
first.days===0?h('div',{class:'bdbig',text:'🎂'}):h('div',{class:'bdbig'},[h('span',{text:String(first.days)}),h('small',{text:t.bdUnit})]),
h('div',{class:'bdav'},g.slice(0,4).map(function(it){return h('button',{type:'button','aria-label':nm(it.id),onclick:function(){bdOpen(it.id)}},[im(it.id,64)])})),
h('div',{class:'bdnm',text:g.map(function(it){return nm(it.id)}).join(' · ')}),
h('div',{class:'bddt',text:bdDate(first)+(first.age>0?' · '+t.bdAge.replace('{n}',first.age):'')})]);
box.appendChild(hero);
if(rest.length){box.appendChild(h('div',{class:'bdsec',text:t.bdThen}));
var sc=h('div',{class:'bdscroll'},rest.map(function(it){return h('button',{type:'button',class:'bdchip',style:'border-bottom-color:'+cl(it.id),onclick:function(){bdOpen(it.id)}},[im(it.id,48),h('b',{text:nm(it.id)}),h('span',{text:bdDate(it)}),h('div',{class:'bdn'},[h('span',{text:String(it.days)}),h('small',{text:t.bdUnit})])])})),
pv=h('button',{type:'button',class:'bdarr l','aria-label':t.bdArrL,text:'‹',onclick:function(){sc.scrollBy({left:-240,behavior:'smooth'})}}),nx=h('button',{type:'button',class:'bdarr r','aria-label':t.bdArrR,text:'›',onclick:function(){sc.scrollBy({left:240,behavior:'smooth'})}});
box.appendChild(h('div',{class:'bdscrollw'},[pv,sc,nx]));bdScroller(sc,pv,nx)}
}
// the "coming up" row: arrow buttons at the ends + mouse drag (touch scrolls natively)
function bdScroller(sc,pv,nx){function u(){pv.hidden=sc.scrollLeft<4;nx.hidden=sc.scrollLeft+sc.clientWidth>=sc.scrollWidth-4}sc.addEventListener('scroll',u);setTimeout(u,0);
// mouse wheel over the row scrolls it sideways (until it hits an end, then the page scrolls as usual)
sc.addEventListener('wheel',function(e){var dx=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(!dx||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;var max=sc.scrollWidth-sc.clientWidth;if(max<=0)return;if((dx<0&&sc.scrollLeft<=0)||(dx>0&&sc.scrollLeft>=max-1))return;e.preventDefault();sc.scrollLeft+=dx},{passive:false});
var down=false,moved=false,sx=0,sl=0;sc.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;moved=false;sx=e.clientX;sl=sc.scrollLeft});
sc.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>5){moved=true;sc.classList.add('drag')}if(moved)sc.scrollLeft=sl-dx});
function end(){down=false;sc.classList.remove('drag')}sc.addEventListener('pointerup',end);sc.addEventListener('pointerleave',end);
sc.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false}},true)}
function bdYear(box,L,t){var cur=new Date().getMonth()+1;if(S.bdMon==null)S.bdMon=cur;
var grid=h('div',{class:'bdmg'});
for(var m=1;m<=12;m++){(function(m){var gm=L.filter(function(x){return x.m===m}).sort(function(a,b){return a.d-b.d});
grid.appendChild(h('button',{type:'button',class:'bdmt'+(m===cur?' cur':'')+(S.bdMon===m?' sel':'')+(gm.length?'':' none'),'aria-pressed':String(S.bdMon===m),onclick:function(){S.bdMon=S.bdMon===m?0:m;renderBd();var p=$('bdPanel');if(p&&S.bdMon)p.scrollIntoView({block:'nearest',behavior:'smooth'})}},[
h('div',{class:'bdmh'},[h('span',{text:(S.lang==='th'?MLTH:MLEN)[m-1]}),h('i',{text:String(gm.length)})]),
h('div',{class:'bdma'},gm.slice(0,5).map(function(it){return im(it.id,30)}).concat(gm.length>5?[h('em',{text:'+'+(gm.length-5)})]:[])),
h('div',{class:'bdmd',text:gm.map(function(x){return x.d}).join(' · ')||'—'})]))})(m)}
box.appendChild(grid);
if(S.bdMon){var pm=L.filter(function(x){return x.m===S.bdMon}).sort(function(a,b){return a.d-b.d}),panel=h('div',{class:'bdpanel',id:'bdPanel'},[h('div',{class:'bdph',text:(S.lang==='th'?MLTH:MLEN)[S.bdMon-1]})]);
if(pm.length)pm.forEach(function(it){panel.appendChild(bdRow(it,t))});else panel.appendChild(h('div',{class:'empty',text:t.bdEmptyMon}));box.appendChild(panel)}}
function showBd(keep){if(!keep){S.bdMon=null;S.bdTab='soon';S.bdScroll=0}renderBd();$('bdOverlay').hidden=false;$('bdBody').scrollTop=keep?(S.bdScroll||0):0;$('bdOverlay').firstElementChild.focus()}
function hideBd(){$('bdOverlay').hidden=true}
function openBd(keep){showBd(keep);if(!hpush(bdHref()))hrepl(bdHref())}
function closeBd(){var was=!$('bdOverlay').hidden;hideBd();if(was)leaveAll()}
// make the screen match the address (deep link, Back/Forward, typed #)
function openFromHash(fromPop){if(S.leaving&&!fromPop)return;var wantBd=location.hash==='#birthdays',id=wantBd?0:lhanFromUrl();
if(wantBd){if(S.profile)hideProfile();if($('bdOverlay').hidden){showBd(S.bdKeep);S.bdKeep=false}}
else if(id){if(!$('bdOverlay').hidden)hideBd();if(S.profile!==id||$('overlay').hidden)openProfile(id,true)}
else{if(S.profile)hideProfile();if(!$('bdOverlay').hidden)hideBd()}}
async function copyProfileLink(){var id=S.profile;if(!id)return;var url=profileUrl(id);
try{await navigator.clipboard.writeText(url);toast(T().copied)}catch(e){window.prompt('Link',url)}}
function loadPhoto(id){return new Promise(function(res){var i=new Image(),t=setTimeout(function(){res(null)},4000);i.onload=function(){clearTimeout(t);res(i)};i.onerror=function(){clearTimeout(t);res(null)};i.src=img(id)})}
async function makeShareCard(id){var st=stats(),t=T(),inf=S.info[id]||{},c=st.count[id]||0,url=profileUrl(id);
try{if(document.fonts&&document.fonts.load){await Promise.all([document.fonts.load('700 40px Anuphan'),document.fonts.load('600 40px Fredoka')])}}catch(e){}
var photo=await loadPhoto(id),q=null;
if(window.qrcode){try{var g=window.qrcode(0,'L');g.addData(url);g.make();q={n:g.getModuleCount(),dark:function(r,k){return g.isDark(r,k)}}}catch(e){}}
function dv(v){return v?(/^\d{4}-\d{1,2}-\d{1,2}$/.test(v)?fmt(fixDate(v)):v):t.unset}
var socs=socList(id),so={socials:socs,socLayout:'tall'},sz=window.drawShareCard.size(so),cv=document.createElement('canvas');var K=1.5;cv.width=Math.round(sz[0]*K);cv.height=Math.round(sz[1]*K);var cx=cv.getContext('2d');cx.scale(K,K);
window.drawShareCard(cx,{rank:c?st.rank[id]:0,name:nm(id),color:cl(id),initial:initial(nm(id)),photo:photo,
fields:[{label:t.birthday,value:dv(inf.birthday)},{label:t.debut,value:dv(inf.debut),hide:!inf.debut},{label:t.guardian,value:inf.guardian||t.unset},{label:t.firstJob,value:fst(inf)||t.unset}],
socials:socs,socLayout:'tall',visits:(S.lang==='th'?c+' ครั้ง':c+(c===1?' visit':' visits'))+(c?' · #'+st.rank[id]:''),host:location.host,qr:q});
return new Promise(function(res,rej){cv.toBlob(function(b){b?res(b):rej(new Error('blob'))},'image/png')})}
async function cardFile(){var id=S.profile,t=T(),blob;if(!id)return null;
try{blob=await busy(t.making,function(){return makeShareCard(id)})}catch(e){toast(t.imgFail);return null}
var name=nm(id).replace(/[^A-Za-z0-9ก-๙]+/g,'-')+'.png',file=null;try{file=new File([blob],name,{type:'image/png'})}catch(e){}
return {id:id,blob:blob,name:name,file:file}}
async function downloadCard(){var r=await cardFile();if(!r)return;
var a=document.createElement('a');a.href=URL.createObjectURL(r.blob);a.download=r.name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},4000);toast(T().imgSaved)}
async function shareProfile(){var r=await cardFile();if(!r)return;var url=profileUrl(r.id),title=nm(r.id)+' · Lhan Gemm Café Log';
try{if(r.file&&navigator.canShare&&navigator.canShare({files:[r.file]})){await navigator.share({files:[r.file],title:title,text:title+'\n'+url});return}}catch(e){if(e&&e.name==='AbortError')return}
var a=document.createElement('a');a.href=URL.createObjectURL(r.blob);a.download=r.name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},4000);toast(T().imgSaved)}

function guard(){if(!db||!S.owner){toast(T().failed);return false}return true}
async function saveVisit(){var t=T();if(!guard())return;if(!S.picked.length){toast(t.needPick);return}if(!S.date)return;
var btn=$('saveBtn');btn.disabled=true;
try{await db.collection('visits').add({date:S.date,ids:S.picked.slice(),at:Date.now()});
if(S.editId){var old=S.editId;S.editId='';await db.doc('visits/'+old).delete()};
var p=S.date.split('-');S.calY=+p[0];S.calM=+p[1]-1;S.picked=[];toast(t.saved);renderAll()}catch(e){toast(t.failed)}
renderPicked();renderEditNote()}
async function delVisit(id){if(!guard())return;
try{await db.doc('visits/'+id).delete();if(S.editId===id){S.editId='';S.picked=[];renderGrid();renderPicked()}toast(T().deleted)}catch(e){toast(T().failed)}}
var armT;function armDel(key,fn){if(S.delArm===key){clearTimeout(armT);S.delArm='';fn();refreshArm();return}
S.delArm=key;toast(T().confirmDel);clearTimeout(armT);armT=setTimeout(function(){S.delArm='';refreshArm()},4000);refreshArm()}
function refreshArm(){renderManage();renderRecent();updateFDel()}
function updateFDel(){var b=$('fDel');b.textContent=S.delArm==='l'+S.profile?T().confirmShort:T().delLhan}
function startEdit(v){S.editId=v.id;S.picked=v.ids.slice();S.date=v.date;$('visitDate').value=v.date;S.pick=true;renderAll();$('toolbar').scrollIntoView({block:'start',behavior:'smooth'})}
function renderEditNote(){var n=$('editNote'),v=S.editId&&S.visits.filter(function(x){return x.id===S.editId})[0];
if(S.editId&&!v){S.editId='';}
n.hidden=!S.editId;$('cancelEdit').hidden=!S.editId;if(S.editId)n.textContent=T().editing+fmt(v.date)}
function renderManage(){var box=$('manage'),t=T();if(!box||!S.owner)return;box.textContent='';
var rows=S.visits.slice().sort(function(a,b){return b.date.localeCompare(a.date)||(b.at||0)-(a.at||0)});
if(!rows.length){box.appendChild(h('div',{class:'empty',text:t.noManage}));return}
rows.forEach(function(v){var kids=[h('span',{class:'d',text:fmt(v.date)}),h('div',{class:'av'},v.ids.map(function(x){return im(x,28)}))];
if(v.csv)kids.push(h('span',{class:'tagcsv',text:t.csvTag}));
else{kids.push(h('button',{type:'button',class:'mini',text:t.edit,onclick:function(){startEdit(v)}}));
kids.push(h('button',{type:'button',class:'mini red',text:S.delArm==='v'+v.id?t.confirmShort:t.del,onclick:function(){armDel('v'+v.id,function(){delVisit(v.id)})}}))}
box.appendChild(h('div',{class:'mrow'},kids))})}
async function addLhan(){if(!guard())return;var t=T(),name=$('newName').value.trim().slice(0,40);if(!name){toast(t.needName);return}
if(NIDX[norm(name)]){toast(t.dupName);return}
var id=Math.max.apply(null,[BUILTIN_N].concat(IDS))+1,btn=$('addLhanBtn');btn.disabled=true;
try{await db.collection('roster').add({id:id,name:name,color:$('newColor').value});$('newName').value='';toast(t.saved)}catch(e){toast(t.failed)}btn.disabled=false}
function delLhan(){var id=S.profile,r=R[id];if(!r||r.builtin||r.csv||!guard())return;
armDel('l'+id,async function(){try{await db.doc('roster/'+id).delete();toast(T().deleted);closeProfile()}catch(e){toast(T().failed)}})}
async function saveInfo(){if(!guard()||!S.profile)return;var b=$('fSave');b.disabled=true;
try{var pid=S.profile,pv={birthday:$('fBirth').value.trim(),guardian:$('fGuard').value.trim(),debut:$('fDebut').value.trim(),first:$('fFirst').value.trim()};await db.doc('lhans/'+pid).set(pv);toast(T().saved)}catch(e){toast(T().failed)}b.disabled=false}

// tapping any lhan picture (ranking, calendar, recent, timeline...) opens that lhan's profile
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-lid]');if(!t||t.closest('#grid,#chosen,#toast'))return;var id=+t.getAttribute('data-lid');if(R[id]&&id!==S.profile)openProfile(id,false,t.closest('#top')?rankIds(stats()):null,!!t.closest('#overlay'))});
// pull down from the top of the page to refresh the data (touch screens)
(function(){var el=$('ptr'),y0=0,pull=0,on=false,busyR=false,TH=70;
function openAny(){return !$('bdOverlay').hidden||!$('overlay').hidden||!$('loginOverlay').hidden}
function setP(d){pull=d;el.style.transform='translateY('+(Math.min(d,90)-50)+'px) rotate('+(d*4)+'deg)';el.style.opacity=Math.min(1,d/TH)}
function reset(){el.classList.add('anim');el.classList.remove('go');el.style.transform='';el.style.opacity='';setTimeout(function(){el.classList.remove('anim')},250)}
document.addEventListener('touchstart',function(e){on=false;if(busyR||openAny()||e.touches.length!==1)return;if((window.scrollY||document.documentElement.scrollTop)>0)return;y0=e.touches[0].clientY;on=true;el.classList.remove('anim')},{passive:true});
document.addEventListener('touchmove',function(e){if(!on)return;var d=(e.touches[0].clientY-y0)*0.5;if(d<=0){setP(0);return}if((window.scrollY||0)>0){on=false;reset();return}setP(d)},{passive:true});
document.addEventListener('touchend',async function(){if(!on)return;on=false;if(pull<TH){reset();return}
busyR=true;el.classList.add('anim','go');el.style.transform='translateY(14px)';el.style.opacity='1';
try{await loadCsvData();if(api&&api.refresh)await api.refresh();renderAll()}catch(e){toast(T().refreshFail)}
busyR=false;pull=0;reset()},{passive:true});
document.addEventListener('touchcancel',function(){if(on){on=false;reset()}},{passive:true})})();
$('topUnborn').addEventListener('click',function(){S.showUnborn=!S.showUnborn;renderTop();renderGrid()});
$('topMore').addEventListener('click',function(){S.topAll=!S.topAll;renderTop();if(!S.topAll){$('top').scrollTop=0;$('topCard').scrollIntoView({behavior:'smooth',block:'start'})}});
$('top').addEventListener('scroll',topFade,{passive:true});
$('shareBtn').addEventListener('click',shareProfile);
$('dlBtn').addEventListener('click',downloadCard);
$('copyBtn').addEventListener('click',copyProfileLink);
window.addEventListener('popstate',function(){S.leaving=false;openFromHash(true)});
window.addEventListener('hashchange',function(){openFromHash(true)});
// swipe sideways on the profile (phones): left = next, right = previous; ignores mostly-vertical drags and form fields
(function(){var x0=0,y0=0,t0=0,on=false,box=$('modal');
box.addEventListener('touchstart',function(e){var t=e.touches[0];if(!t||e.touches.length>1){on=false;return}var tg=e.target;on=!(tg.closest&&tg.closest('input,textarea,select,.qr'));x0=t.clientX;y0=t.clientY;t0=Date.now()},{passive:true});
box.addEventListener('touchend',function(e){if(!on)return;on=false;var t=e.changedTouches[0];if(!t||Date.now()-t0>700)return;var dx=t.clientX-x0,dy=t.clientY-y0;if(Math.abs(dx)>=60&&Math.abs(dx)>Math.abs(dy)*1.6)stepProfile(dx<0?1:-1)},{passive:true});
box.addEventListener('touchcancel',function(){on=false},{passive:true})})();
// desktop: wheel anywhere on the card (incl. the title bar) scrolls the profile, and a mouse can drag it like a touch screen
(function(){var box=$('modal'),bd=$('mBody');
box.addEventListener('wheel',function(e){if(bd.contains(e.target)||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;bd.scrollTop+=e.deltaY;e.preventDefault()},{passive:false});
var dn=false,moved=false,sy=0,st0=0;
bd.addEventListener('mousedown',function(e){if(e.button!==0||e.target.closest('input,textarea,select,.qr'))return;dn=true;moved=false;sy=e.clientY;st0=bd.scrollTop});
window.addEventListener('mousemove',function(e){if(!dn)return;var dy=e.clientY-sy;if(!moved&&Math.abs(dy)<6)return;moved=true;bd.classList.add('drag');bd.scrollTop=st0-dy;e.preventDefault()});
window.addEventListener('mouseup',function(){if(!dn)return;dn=false;bd.classList.remove('drag')});
bd.addEventListener('dragstart',function(e){e.preventDefault()});
bd.addEventListener('click',function(e){if(moved){e.stopPropagation();e.preventDefault();moved=false}},true)})();
$('mPrev').addEventListener('click',function(){stepProfile(-1)});$('mNext').addEventListener('click',function(){stepProfile(1)});
$('bdBtn').addEventListener('click',function(){openBd()});$('mBack').addEventListener('click',bdBack);$('bdClose').addEventListener('click',closeBd);
$('bdTabSoon').addEventListener('click',function(){S.bdTab='soon';renderBd();$('bdBody').scrollTop=0});$('bdTabYear').addEventListener('click',function(){S.bdTab='year';renderBd();$('bdBody').scrollTop=0});
$('bdOverlay').addEventListener('click',function(e){if(e.target===$('bdOverlay'))closeBd()});$('bdOverlay').addEventListener('keydown',function(e){if(e.key==='Escape')closeBd()});
$('themeBtn').addEventListener('click',function(){var d=document.documentElement.getAttribute('data-theme')!=='dark';setTheme(d?'dark':'light',true)});
try{if(window.matchMedia)matchMedia('(prefers-color-scheme:dark)').addEventListener('change',function(e){var sv=null;try{sv=localStorage.getItem('lgc-theme')}catch(x){}if(sv!=='dark'&&sv!=='light')setTheme(e.matches?'dark':'light',false)})}catch(e){}
$('langBtn').addEventListener('click',function(){S.lang=S.lang==='th'?'en':'th';try{localStorage.setItem('lgc-lang',S.lang)}catch(e){}renderAll()});
$('adminBtn').addEventListener('click',function(){if(!S.owner&&S.canTry){openLogin();return}if(S.pick&&S.owner&&window.LGC_API_URL&&!window.claude){adminKey='';S.owner=false;S.pick=false;S.picked=[];S.editId='';S.canTry=location.hash==='#admin';try{localStorage.removeItem('lgc-key')}catch(e){}renderAll();return}S.pick=!S.pick;S.picked=[];S.editId='';renderAll();if(S.profile)renderModal(true);if(S.pick&&!S.profile)$('toolbar').scrollIntoView({block:'start',behavior:'smooth'})});
$('visitDate').value=S.date;$('visitDate').addEventListener('change',function(e){S.date=e.target.value});
$('saveBtn').addEventListener('click',saveVisit);
$('clearBtn').addEventListener('click',function(){S.picked=[];renderGrid();renderPicked()});
$('prevM').addEventListener('click',function(){if(S.calM===0){S.calM=11;S.calY--}else S.calM--;renderCal()});
$('todayBtn').addEventListener('click',function(){var n=new Date();S.calY=n.getFullYear();S.calM=n.getMonth();renderCal()});
$('nextM').addEventListener('click',function(){if(S.calM===11){S.calM=0;S.calY++}else S.calM++;renderCal()});
$('mClose').addEventListener('click',closeProfile);
$('overlay').addEventListener('click',function(e){if(e.target===$('overlay'))closeProfile()});
$('overlay').addEventListener('keydown',function(e){if(e.key==='Escape')closeProfile();else if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&!/^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName||'')))stepProfile(e.key==='ArrowLeft'?-1:1)});
$('fSave').addEventListener('click',saveInfo);
$('fDel').addEventListener('click',delLhan);
$('addLhanBtn').addEventListener('click',addLhan);
$('cancelEdit').addEventListener('click',function(){S.editId='';S.picked=[];renderGrid();renderPicked();renderEditNote()});
function openLogin(){$('loginOverlay').hidden=false;$('adminKey').value='';setTimeout(function(){$('adminKey').focus()},30)}
function closeLogin(){$('loginOverlay').hidden=true;$('adminKey').value=''}
async function unlock(e){if(e)e.preventDefault();var k=$('adminKey').value;if(!k||!api)return;adminKey=k;
var ok=await busy(T().checking,async function(){try{return await api.check()}catch(e){return null}});
if(ok===null){adminKey='';toast(T().noConn);return}
if(ok){try{localStorage.setItem('lgc-key',k)}catch(e){}S.owner=true;S.pick=true;closeLogin();renderAll()}else{adminKey='';toast(T().wrongKey);$('adminKey').select()}}
$('loginForm').addEventListener('submit',unlock);
$('loginCancel').addEventListener('click',closeLogin);
$('loginOverlay').addEventListener('click',function(e){if(e.target===$('loginOverlay'))closeLogin()});
$('loginOverlay').addEventListener('keydown',function(e){if(e.key==='Escape')closeLogin()});
var searchT;$('search').addEventListener('input',function(){clearTimeout(searchT);searchT=setTimeout(applySearch,80)});

renderAll();

function validVisit(d){var x=d.data();if(!x||typeof x.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(x.date)||!Array.isArray(x.ids))return null;
var ids=x.ids.filter(function(n){return Number.isInteger(n)&&n>=1&&n<=9999});if(!ids.length)return null;return {id:d.id,date:x.date,ids:ids,at:+x.at||0}}
var slowT=setTimeout(function(){if(!S.loaded){S.slow=true;renderStatus()}},10000);
function localDb(){var K='lgc-db';function load(){try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return {}}}function save(d){localStorage.setItem(K,JSON.stringify(d))}var subs={};
function snap(col){var d=load()[col]||{};return {docs:Object.keys(d).map(function(id){return {id:id,exists:true,data:function(){return d[id]}}}),metadata:{fromCache:false}}}
function notify(col){(subs[col]||[]).forEach(function(f){f(snap(col))})}
return {collection:function(col){return {add:async function(x){var all=load();all[col]=all[col]||{};all[col][(col==='roster'&&x.id)?String(x.id):'v'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)]=x;save(all);notify(col)},
onSnapshot:function(next){(subs[col]=subs[col]||[]).push(next);setTimeout(function(){next(snap(col))},0);return function(){}}}},
doc:function(path){var p=path.split('/');return {delete:async function(){var all=load();if(all[p[0]])delete all[p[0]][p[1]];save(all);notify(p[0])},set:async function(x){var all=load();all[p[0]]=all[p[0]]||{};all[p[0]][p[1]]=x;save(all);notify(p[0])}}}}}
function sheetDb(url){var cache={visits:[],lhans:[],roster:[]},subs={visits:[],lhans:[],roster:[]},timer=null,okOnce=false,sig='',CK='lgc-cache',inflight=0,chain=Promise.resolve(),self={};
try{var cd=JSON.parse(localStorage.getItem(CK));if(cd&&cd.visits){cache.visits=cd.visits;cache.lhans=cd.lhans||[];cache.roster=cd.roster||[];okOnce=true;sig=JSON.stringify(cd)}}catch(e){}
function apply(d){var s=JSON.stringify({visits:d.visits||[],lhans:d.lhans||[],roster:d.roster||[]});okOnce=true;if(s===sig)return;sig=s;cache.visits=d.visits||[];cache.lhans=d.lhans||[];cache.roster=d.roster||[];try{localStorage.setItem(CK,s)}catch(e){}notify()}
function snapOf(col){return {docs:cache[col].map(function(x){return {id:String(x.id),exists:true,data:function(){return x}}}),metadata:{fromCache:false}}}
function notify(){['visits','lhans','roster'].forEach(function(c){subs[c].forEach(function(f){f.next(snapOf(c))})})}
async function refresh(){if(inflight)return;try{var r=await fetch(url+(url.indexOf('?')<0?'?':'&')+'t='+Date.now());var d=await r.json();apply(d)}catch(e){if(!okOnce)['visits','lhans','roster'].forEach(function(c){subs[c].forEach(function(f){f.error&&f.error(e)})})}}
function poll(){if(timer)return;refresh();timer=setInterval(function(){if(!document.hidden)refresh()},30000)}
function snapshot(){return JSON.parse(JSON.stringify({visits:cache.visits,lhans:cache.lhans,roster:cache.roster}))}
async function send(body){var r=await fetch(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({key:adminKey},body))});var d=await r.json();if(!d.ok)throw new Error(d.error||'failed');return d}
async function post(body){var d=await send(body);if(d.data)apply(d.data);else await refresh();return d}
// optimistic write: change the local copy now, send in the background, one at a time
function write(mutate,body){var d=snapshot();mutate(d);apply(d);inflight++;
chain=chain.then(function(){return send(body)}).then(function(r){inflight--;if(!inflight){if(r.data)apply(r.data);else refresh()}}).catch(function(){inflight--;if(!inflight)refresh();if(self.onError)self.onError()});return Promise.resolve()}
function nextRosterId(d){var m=BUILTIN_N;d.roster.forEach(function(r){m=Math.max(m,+r.id||0)});return m+1}
Object.assign(self,{refresh:async function(){await refresh()},check:async function(){try{var d=await send({action:'check'});return d.ok?true:false}catch(e){return e&&e.message==='forbidden'?false:null}},
collection:function(col){return {add:function(x){return col==='roster'?write(function(d){d.roster.push({id:nextRosterId(d),name:x.name,color:x.color})},{action:'addLhan',name:x.name,color:x.color}):write(function(d){d.visits.push({id:'tmp'+Date.now(),date:x.date,ids:x.ids.slice(),at:Date.now()})},{action:'add',date:x.date,ids:x.ids})},
onSnapshot:function(next,error){subs[col].push({next:next,error:error});if(okOnce)setTimeout(function(){next(snapOf(col))},0);poll();return function(){}}}},
doc:function(path){var p=path.split('/');return {delete:function(){return p[0]==='roster'?write(function(d){d.roster=d.roster.filter(function(r){return String(r.id)!==p[1]})},{action:'deleteLhan',id:+p[1]}):write(function(d){d.visits=d.visits.filter(function(v){return String(v.id)!==p[1]})},{action:'delete',id:p[1]})},set:function(x){return write(function(d){d.lhans=d.lhans.filter(function(l){return String(l.id)!==p[1]}).concat({id:+p[1],birthday:x.birthday,guardian:x.guardian,debut:x.debut,first:x.first})},{action:'setInfo',id:+p[1],birthday:x.birthday,guardian:x.guardian,debut:x.debut,first:x.first})}}}});return self}
function subscribe(){
db.collection('visits').onSnapshot(function(snap){S.apiVisits=snap.docs.map(validVisit).filter(Boolean);mergeData();if(!snap.metadata.fromCache){S.loaded=true;S.slow=false;clearTimeout(slowT)}
renderStatus();renderTop();renderCal();renderRecent();renderGrid();renderManage();renderEditNote();if(S.profile)renderModal(false)},function(){S.slow=true;renderStatus()});
db.collection('roster').onSnapshot(function(snap){S.apiRoster=snap.docs.map(function(d){var x=d.data()||{},id=+(x.id||d.id),name=String(x.name||'').trim().slice(0,40);return (id>BUILTIN_N&&id<=9999&&name)?{id:id,name:name,color:okColor(x.color)||PALETTE[id%PALETTE.length]}:null}).filter(Boolean);mergeData();renderAll();openFromHash()},function(){});
db.collection('lhans').onSnapshot(function(snap){var m={};snap.docs.forEach(function(d){var x=d.data()||{},id=+d.id;if(id>=1&&id<=9999)m[id]={birthday:String(x.birthday||'').slice(0,60),guardian:String(x.guardian||'').slice(0,80),debut:String(x.debut||'').slice(0,60),first:String(x.first||'').slice(0,120)}});
S.dbInfo=m;mergeData();if(S.profile)renderModal(false)},function(){})}
async function start(){
if(!window.claude||!window.claude.use){
await loadCsvData();renderAll();openFromHash();
if(window.LGC_API_URL){db=api=sheetDb(window.LGC_API_URL);api.onError=function(){toast(T().failedBg)};S.dbOk=true;
var kept='';try{kept=localStorage.getItem('lgc-key')||''}catch(e){}
S.canTry=!!kept||location.hash==='#admin';renderStatus();renderAdminUi();subscribe();
if(kept){adminKey=kept;S.owner=true;S.pick=false;renderAdminUi();renderAll();api.check().then(function(ok){if(ok===false){adminKey='';S.owner=false;S.pick=false;try{localStorage.removeItem('lgc-key')}catch(e){}renderAll()}}).catch(function(){})}
return}
var local=location.protocol==='file:'||/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
if(local){db=localDb();S.owner=true;S.dbOk=true;renderStatus();renderAdminUi();subscribe();return}
S.dbOk=true;S.loaded=true;clearTimeout(slowT);renderAll();return}
try{db=await window.claude.use('db')}catch(e){db=null}
if(!db){S.dbOk=false;clearTimeout(slowT);renderStatus();return}
S.dbOk=true;renderStatus();
try{var user=await window.claude.use('user');if(user){S.owner=!!(await user.isOwner());renderAdminUi()}}catch(e){}
subscribe()}
start();
})();
