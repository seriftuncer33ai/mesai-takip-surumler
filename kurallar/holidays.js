// Ulusal bayram ve genel tatiller (TİS Md. 62: yasada tespit edilen günler, 2429 sayılı Kanun).
// kind: 'resmi' = resmî tatil, 'bayram' = dini bayram, 'arife' = yarım gün (13.00'ten sonra tatil).
(function(root){'use strict';
const FIXED=[['01-01','Yılbaşı','resmi'],['04-23','Ulusal Egemenlik ve Çocuk Bayramı','resmi'],['05-01','Emek ve Dayanışma Günü','resmi'],['05-19','Atatürk’ü Anma, Gençlik ve Spor Bayramı','resmi'],['07-15','Demokrasi ve Millî Birlik Günü','resmi'],['08-30','Zafer Bayramı','resmi'],['10-28','Cumhuriyet Bayramı arifesi (yarım gün)','arife'],['10-29','Cumhuriyet Bayramı','resmi']];
// Dini bayramlar: [arife, bayram 1. gün, gün sayısı, ad]
const RELIGIOUS={2025:[['2025-03-29','2025-03-30',3,'Ramazan Bayramı'],['2025-06-05','2025-06-06',4,'Kurban Bayramı']],2026:[['2026-03-19','2026-03-20',3,'Ramazan Bayramı'],['2026-05-26','2026-05-27',4,'Kurban Bayramı']],2027:[['2027-03-08','2027-03-09',3,'Ramazan Bayramı'],['2027-05-15','2027-05-16',4,'Kurban Bayramı']]};
const pad=n=>String(n).padStart(2,'0'),addDays=(dt,n)=>{const d=new Date(dt+'T12:00:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());};
const cache={};
function year(y){if(cache[y])return cache[y];const out={};if(RELIGIOUS[y]){for(const [md,name,kind]of FIXED)out[y+'-'+md]={name,kind};for(const [arife,first,count,name]of RELIGIOUS[y]){out[arife]={name:name+' arifesi (yarım gün)',kind:'arife'};for(let i=0;i<count;i++)out[addDays(first,i)]={name:name+' '+(i+1)+'. gün',kind:'bayram'};}}return cache[y]=out;}
function get(dt){if(!/^\d{4}-\d{2}-\d{2}$/.test(dt||''))return null;return year(+dt.slice(0,4))[dt]||null;}
// Yeni kayıtta önerilen gün özelliği. Arife yarım gün çalışma günü olduğu için önerilmez.
function special(dt){const h=get(dt);return h?.kind==='bayram'?'Bayram mesaisi':h?.kind==='resmi'?'Resmî tatil mesaisi':'';}
function isFullHoliday(dt){const k=get(dt)?.kind;return k==='bayram'||k==='resmi';}
root.Holidays={get,special,isFullHoliday,years:Object.keys(RELIGIOUS).map(Number)};if(typeof module!=='undefined')module.exports=root.Holidays;
if(typeof window==='undefined'||typeof document==='undefined')return;
window.addEventListener('DOMContentLoaded',function(){
 const style=document.createElement('style');style.textContent='.calendar-day.cal-holiday{box-shadow:inset 0 0 0 2px #d1495b}.calendar-day.cal-holiday-half{box-shadow:inset 0 0 0 2px #e5a44d}.holiday-label{display:block;font-size:.6rem;line-height:1.1;color:#b3364a;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cal-holiday-half .holiday-label{color:#a8671a}.holiday-hint{margin:.4rem 0;padding:.45rem .6rem;border-radius:8px;background:#fdecef;color:#8f2236;font-weight:600}';document.head.append(style);
 if(typeof calendar==='function'){const prior=calendar;calendar=function(){prior();for(const day of document.querySelectorAll('.calendar-day[data-date]')){const h=get(day.dataset.date);if(!h)continue;day.classList.add(h.kind==='arife'?'cal-holiday-half':'cal-holiday');day.title=h.name;const label=document.createElement('small');label.className='holiday-label';label.textContent=h.name;day.querySelector('b')?.after(label);day.setAttribute('aria-label',(day.getAttribute('aria-label')||'')+' · '+h.name);}const legend=document.querySelector('.calendar-legend');if(legend)legend.insertAdjacentHTML('beforeend','<span><i class="legend-dot" style="background:#d1495b"></i>Bayram / resmî tatil</span><span><i class="legend-dot" style="background:#e5a44d"></i>Arife (yarım gün)</span>');};}
 if(typeof home==='function'){const prior=home;home=function(){prior();const h=get(typeof date==='string'?date:'');const card=document.querySelector('#app .card');if(h&&card&&!document.querySelector('.holiday-hint'))card.insertAdjacentHTML('afterbegin','<p class="holiday-hint">'+(h.kind==='arife'?'◐ ':'★ ')+h.name+(h.kind==='arife'?' · 13.00 sonrası tatil. Çalıştıysanız Gün özelliğinden Arife seçin.':' · Gün özelliği tatil olarak önerildi.')+'</p>');};}
 if(typeof render==='function')render();
});
})(typeof window==='undefined'?globalThis:window);
