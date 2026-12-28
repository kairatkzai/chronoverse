/* Restored and localized guided spotlight tour. */
(()=>{
'use strict';
const language=document.documentElement.lang;
const translations={"ru":{"button":"❓ Как пользоваться","title":"Интерактивный гид","step":"Шаг {n} из {total}","skip":"Закрыть ×","prev":"← Назад","next":"Далее →","done":"Готово ✓","guideNote":"Для пошагового знакомства с интерфейсом вернитесь в каталог и нажмите «❓ Как пользоваться». Интерактивный гид подсвечивает элементы сайта; отдельное руководство доступно в любое время.","steps":[["Вкладки и прогресс","Выбирайте любую тему. Число рядом показывает количество работ. Полоска под вкладками отражает ваш прогресс просмотров."],["Поиск и фильтры","Ищите по названию, актёру, режиссёру или сюжетной механике. Сузьте подборку по формату, годам и сложности; сортируйте, скрывайте просмотренное и выбирайте фильмы с саундтреком."],["Подобрать за 3 шага","Укажите тему, формат и сложность. Сайт предложит до двух подходящих вариантов и объяснит, почему их стоит посмотреть."],["Случайный выбор","Не знаете, что смотреть? Нажмите эту кнопку или R. Сайт случайно выберет фильм из текущей подборки (если она пуста, из всего каталога)."],["Таблица, карточки и карта связей","Переключайтесь между тремя представлениями. На карте связи между фильмами видны наглядно: наведите на узел или нажмите его."],["Подробности о фильме","Нажатие на название или карточку открывает описание, рейтинги, актёров, причины посмотреть, похожие работы и ссылки на трейлер и саундтрек. У отдельных фильмов есть интерактивный разбор сюжета."],["Отметьте «Хочу посмотреть»","Нажмите ☆ возле интересного фильма, чтобы добавить его в личный список. ★ означает, что он уже добавлен. Круглая отметка рядом отмечает просмотренное. В подробностях можно поставить свою оценку и оставить заметку."],["Ваш личный список","Вкладка «Хочу посмотреть» показывает все отмеченные работы. Вы можете вернуться к ним позже, снять отметку или скрыть уже просмотренное."],["Скопировать список себе","Нажмите «Списки и бэкап» → «Копировать „Хочу посмотреть“». Весь список названий и годов попадёт в буфер обмена. Вставьте его в заметки, WhatsApp или Telegram. Здесь также экспорт CSV и резервная копия JSON."],["Постеры","Каталог работает без API-ключа. При желании задайте ключ TMDB и загрузите постеры. В подробностях можно выбрать другой постер или вставить ссылку на изображение."],["Руководство и языки","Полное руководство с примерами откроется по кнопке «Руководство». Переключатель KZ / RU / EN меняет язык. Личные отметки сохраняются в том же браузере."]]},"kk":{"button":"❓ Қалай пайдалану керек","title":"Интерактивті гид","step":"{total} қадамның {n}-і","skip":"Жабу ×","prev":"← Артқа","next":"Келесі →","done":"Дайын ✓","guideNote":"Интерфейспен қадамдап танысу үшін каталогқа оралып, «❓ Қалай пайдалану керек» батырмасын басыңыз. Интерактивті гид сайт элементтерін ерекшелейді. Толық нұсқаулық әрқашан қолжетімді.","steps":[["Бөлімдер және прогресс","Қалаған тақырыпты таңдаңыз. Жанындағы сан туындылар санын көрсетеді, ал төмендегі жолақ көрілген фильмдер прогресін білдіреді."],["Іздеу және сүзгілер","Атауы, актері, режиссері немесе сюжет тәсілі бойынша іздеңіз. Формат, жыл және күрделілік сүзгілерін қолданыңыз; сұрыптаңыз, көрілгендерді жасырыңыз және саундтрегі бар фильмдерді таңдаңыз."],["3 қадамда таңдау","Тақырыпты, форматты және күрделілікті таңдаңыз. Сайт сәйкес екі туындыға дейін ұсынады және неге көруге тұрарлық екенін түсіндіреді."],["Кездейсоқ таңдау","Не көру керегін білмесеңіз, батырманы немесе R пернесін басыңыз. Сайт ағымдағы топтамадан, ол бос болса, бүкіл каталогтан кездейсоқ туынды таңдайды."],["Кесте, карточкалар және байланыстар картасы","Үш көру режимін қолдана аласыз. Картадағы түйінді бассаңыз немесе меңзерді апарсаңыз, байланысты фильмдер ерекшеленеді."],["Фильм туралы толық ақпарат","Атауын немесе карточканы басыңыз: сипаттамасы, рейтингтері, актерлері, көруге ұсынысы, ұқсас туындылары, трейлер және саундтрек сілтемелері ашылады. Кей фильмдерде интерактивті сюжет талдауы бар."],["«Көргім келеді» белгісін қойыңыз","Қызықты фильмнің жанындағы ☆ белгісін басыңыз. ★ тізімге қосылғанын білдіреді. Жанындағы дөңгелек белгі көрілгенін көрсетеді. Толық ақпаратта баға қойып, жазба қалдыра аласыз."],["Жеке тізіміңіз","«Көргім келеді» бөлімінде барлық белгіленген туындылар жиналады. Кейін оралып, белгіні алып тастауға немесе көрілгендерді жасыруға болады."],["Тізімді өзіңізге көшіріңіз","«Тізімдер және сақтық көшірме» → «Көргім келеді» тізімін көшіру пәрменін таңдаңыз. Атаулар мен жылдар алмасу буферіне көшіріледі. Оны жазбаларға, WhatsApp немесе Telegram-ға қойыңыз. Мұнда CSV экспорты мен JSON сақтық көшірмесі де бар."],["Постерлер","Каталог API кілтінсіз жұмыс істейді. Қаласаңыз, TMDB кілтін енгізіп, постерлерді жүктеңіз. Толық ақпаратта басқа постер таңдауға немесе сурет сілтемесін қоюға болады."],["Нұсқаулық және тілдер","Толық нұсқаулық «Нұсқаулық» батырмасы арқылы ашылады. KZ / RU / EN тілді өзгертеді. Жеке белгілер сол браузерде сақталады."]]},"en":{"button":"❓ How to use","title":"Interactive guide","step":"Step {n} of {total}","skip":"Close ×","prev":"← Back","next":"Next →","done":"Done ✓","guideNote":"To see a step-by-step walkthrough, return to the catalog and click «❓ How to use». The interactive guide highlights site controls; the full reference guide remains available at any time.","steps":[["Categories and progress","Choose a theme. The number beside it shows the number of titles, and the bar below tracks your viewing progress."],["Search and filters","Search by title, actor, director or trope. Narrow results by format, decade and complexity; sort, hide watched titles or choose soundtrack picks."],["Find a title in 3 steps","Choose a theme, format and complexity. The site suggests up to two matching titles and explains why they are worth watching."],["Random pick","Not sure what to watch? Click here or press R. The site randomly picks a title from the current filtered results, or the entire catalog if they are empty."],["Table, cards and connection map","Switch between three displays. On the map, hover over or tap a node to highlight related titles."],["Title details","Click a title or card to see its synopsis, ratings, cast, reason to watch, similar titles and trailer and soundtrack links. Selected films also have interactive story analysis."],["Mark titles for your watchlist","Click ☆ next to an interesting title. ★ means it is saved. The circle beside it marks a title as watched. Open details to assign a personal rating and write a note."],["Your personal watchlist","The Watchlist tab collects every saved title. Return here later, remove marks or hide watched titles."],["Copy your watchlist","Use Lists & backup → Copy watchlist. Titles and years are copied to your clipboard. Paste them into Notes, WhatsApp or Telegram. This menu also has CSV export and JSON backup."],["Posters","The catalog works without an API key. Optionally enter a TMDB key and load posters. In a title's details you can choose another poster or paste an image URL."],["User guide and languages","Open the full reference using User guide. KZ / RU / EN switches languages, and personal marks stay saved in the same browser."]]}};
const t=translations[language]||translations.ru;
const selectors=[
['#tabs-wrap'],
['#filters-bar'],
['#btn-quiz'],
['#btn-random'],
['.view-toggle','#btn-open-graph'],
['#content-area [data-open]','#content-area #graph-stage','#active-filters-bar'],
['#content-area [data-fav]','[data-tab="saved"]'],
['[data-tab="saved"]'],
['#btn-backup'],
['#btn-posters'],
['#btn-guide']
];
const launch=document.getElementById('btn-tour');
if(!launch)return;
const overlay=document.createElement('div');
overlay.id='tour-ov';overlay.className='cv-tour-overlay';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label',t.title);overlay.setAttribute('aria-hidden','true');
overlay.innerHTML='<div class="cv-tour-spotlight" id="tour-spot" aria-hidden="true"></div><div class="cv-tour-tooltip" id="tour-tip" role="document"><div class="cv-tour-arrow" id="tour-arrow" aria-hidden="true"></div><div class="cv-tour-head"><span id="tour-step-lbl"></span><button type="button" class="cv-tour-skip" id="tour-skip"></button></div><h2 class="cv-tour-title" id="tour-title"></h2><div class="cv-tour-desc" id="tour-desc" aria-live="polite"></div><div class="cv-tour-bar" role="progressbar" id="tour-progress" aria-valuemin="0" aria-valuemax="100"><div class="cv-tour-fill" id="tour-bar"></div></div><div class="cv-tour-actions"><button type="button" class="btn" id="tour-prev"></button><button type="button" class="btn btn-primary" id="tour-next"></button></div></div>';
document.body.appendChild(overlay);
const by=id=>document.getElementById(id);
const spot=by('tour-spot'),tip=by('tour-tip'),arrow=by('tour-arrow'),prev=by('tour-prev'),next=by('tour-next'),skip=by('tour-skip');
prev.textContent=t.prev;skip.textContent=t.skip;
let idx=0,active=false,target=null,raf=0,returnScroll={x:0,y:0},returnFocus=null,scrollStates=[];
const clamp=(n,a,b)=>Math.max(a,Math.min(Math.max(a,b),n));
function findTarget(){
 for(const sel of selectors[idx]){const item=[...document.querySelectorAll(sel)].find(el=>el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden');if(item)return item;}
 return document.querySelector('#btn-guide')||launch;
}
function arrange(){
 if(!active)return;
 const r=target?.getBoundingClientRect();if(!r)return;
 const W=document.documentElement.clientWidth,H=window.innerHeight;
 let l=clamp(r.left-5,5,W-12),top=clamp(r.top-5,5,H-12),right=clamp(r.right+5,l+5,W-5),bottom=clamp(r.bottom+5,top+5,H-5);
 spot.style.left=l+'px';spot.style.top=top+'px';spot.style.width=(right-l)+'px';spot.style.height=(bottom-top)+'px';
 const tw=tip.offsetWidth,th=tip.offsetHeight,gap=15;
 let left=clamp(r.left,12,W-tw-12),yp;
 const roomBelow=H-bottom-gap-12,roomAbove=top-gap-12;
 let side='';
 if(roomBelow>=th){yp=bottom+gap;side='top';}
 else if(roomAbove>=th){yp=top-th-gap;side='bottom';}
 else if(roomBelow>=roomAbove){yp=H-th-12;}
 else{yp=12;}
 tip.style.left=left+'px';tip.style.top=clamp(yp,12,H-th-12)+'px';
 arrow.hidden=!side;arrow.className='cv-tour-arrow '+side;arrow.style.left=clamp((l+right)/2-left-6,17,tw-24)+'px';
}
function positionSoon(){if(!active)return;cancelAnimationFrame(raf);raf=requestAnimationFrame(arrange);}
function showTourStep(){
 if(!active)return;
 target=findTarget();
 const step=t.steps[idx];
 by('tour-step-lbl').textContent=t.step.replace('{n}',String(idx+1)).replace('{total}',String(t.steps.length));
 by('tour-title').textContent=step[0];by('tour-desc').textContent=step[1];
 const pct=Math.round(100*(idx+1)/t.steps.length);by('tour-bar').style.width=pct+'%';by('tour-progress').setAttribute('aria-valuenow',String(pct));
 prev.disabled=idx===0;next.textContent=idx===t.steps.length-1?t.done:t.next;
 try{target.scrollIntoView({behavior:'instant',block:'center',inline:'center'});}catch(e){target.scrollIntoView({block:'center',inline:'center'});}
 arrange();positionSoon();
 if(document.activeElement===prev&&prev.disabled)next.focus({preventScroll:true});
}
function startTour(){
 if(active)return;
 returnScroll={x:window.scrollX,y:window.scrollY};returnFocus=document.activeElement;
 scrollStates=[...document.querySelectorAll('.tabs-bar,.table-wrap,.table-scroll,.graph-stage')].map(el=>({el,x:el.scrollLeft,y:el.scrollTop}));
 idx=0;active=true;overlay.classList.add('open');overlay.setAttribute('aria-hidden','false');launch.setAttribute('aria-expanded','true');
 showTourStep();next.focus({preventScroll:true});
}
function endTour(){
 if(!active)return;
 active=false;cancelAnimationFrame(raf);overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true');launch.setAttribute('aria-expanded','false');
 scrollStates.forEach(({el,x,y})=>{el.scrollLeft=x;el.scrollTop=y;});try{window.scrollTo({left:returnScroll.x,top:returnScroll.y,behavior:'instant'});}catch(e){window.scrollTo(returnScroll.x,returnScroll.y);}
 if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});target=null;
}
function forward(){if(idx<t.steps.length-1){idx++;showTourStep();}else endTour();}
launch.addEventListener('click',startTour);prev.addEventListener('click',()=>{if(idx>0){idx--;showTourStep();}});next.addEventListener('click',forward);skip.addEventListener('click',endTour);
overlay.addEventListener('click',e=>{if(e.target!==overlay)return;const r=spot.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)endTour();});
window.addEventListener('resize',positionSoon);window.addEventListener('scroll',positionSoon,{passive:true,capture:true});
document.addEventListener('keydown',e=>{
 if(!active)return;
 if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();endTour();return;}
 if(e.key==='ArrowRight'){e.preventDefault();e.stopImmediatePropagation();forward();return;}
 if(e.key==='ArrowLeft'){e.preventDefault();e.stopImmediatePropagation();if(idx>0){idx--;showTourStep();}return;}
 if(e.key==='Tab'){const focusable=[skip,prev,next].filter(b=>!b.disabled);const p=focusable.indexOf(document.activeElement);if(e.shiftKey&&(p<=0)||!e.shiftKey&&(p<0||p===focusable.length-1)){e.preventDefault();focusable[e.shiftKey?focusable.length-1:0].focus();}e.stopImmediatePropagation();return;}
 e.stopPropagation();
},true);
})();