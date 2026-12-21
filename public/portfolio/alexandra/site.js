'use strict';

const cases = {
  artlife: {
    title: 'Отель Art Life', category: 'Отель · контент и стратегия', period: 'Результаты за 30 дней',
    description: 'Регулярный визуальный контент, который знакомит аудиторию с отелем, его атмосферой и предложениями для отдыха.',
    metrics: [['486,3 тыс.', 'просмотров контента'], ['+1 668', 'чистый прирост подписчиков'], ['2 104', 'перехода по ссылке в профиле']],
    goals: ['Повысить узнаваемость отеля и сформировать его образ как места для отдыха и впечатлений.', 'Увеличить охваты и вовлечённость через регулярный визуальный контент.', 'Показать номера, территорию, атмосферу и предложения отеля.', 'Стимулировать переходы в профиль и интерес к бронированию.'],
    work: ['Разработана и реализована контентная стратегия для Instagram.', 'Регулярно публиковались Reels, Stories и посты.', 'Сочетались имиджевые, атмосферные, развлекательные и продающие форматы.', 'Отдельное внимание уделялось специальным предложениям и преимуществам отдыха.'],
    additional: 'Также за период: 42 184 зрителя, 12 128 посещений профиля; 246 тыс. просмотров Stories, 131 тыс. — Reels, 109 тыс. — публикаций. Лучшие материалы набрали 42,1 тыс., 37,3 тыс. и 19,1 тыс. просмотров.',
    images: [['artlife', 'Reels и публикации Art Life'], [8, 'Просмотры и прирост аудитории'], [9, 'Посещения профиля и переходы'], [6, 'Лучшие материалы'], [7, 'Статистика по форматам']],
    note: 'В скриншоте общего обзора показан период с 3 сентября по 2 октября; год в интерфейсе не указан. Переходы по ссылке — действия в Instagram, а не подтверждённые бронирования.'
  },
  volna: {
    title: 'Volna Sea Village', category: 'Отель · блогеры и визуальный образ', period: 'Общий период работы в исходном портфолио не указан',
    description: 'Формирование образа «Pinterest-отеля» на побережье Чёрного моря через визуальный контент, коллаборации и работу с аудиторией.',
    metrics: [['32', 'коллаборации по бартеру'], ['32,5 → 111 тыс.', 'подписчиков — по данным портфолио'], ['19 млн', 'охват — по данным портфолио']],
    goals: ['Повысить узнаваемость и популярность отеля в социальных сетях.', 'Сформировать образ места, которым хочется делиться и которое хочется сохранять.', 'Расширить охват за счёт блогеров, визуального контента и коллабораций.', 'Привлечь аудиторию и увеличить переходы из Instagram на сайт.'],
    work: ['Проведено 32 коллаборации с блогерами, включая миллионников и медийных лиц; все — по бартеру.', 'Организованы промосъёмки и создан визуальный контент.', 'Выстроено позиционирование «Pinterest-отеля».', 'Налажено сотрудничество с туроператорами для дополнительных рекомендаций.', 'Проведена работа с Instagram-профилем и контентом.'],
    additional: 'В портфолио также заявлены 5,3 млн просмотров и +6 834 чистого прироста подписчиков за 30 дней, а также 2-е место Instagram среди источников переходов на сайт отеля. Все 32 коллаборации проведены без денежных гонораров блогерам.',
    images: [['volna', 'Reels и публикации Volna Sea Village']], note: 'Цифры перенесены из текстового описания кейса. Добавлены примеры контента; подтверждающих скриншотов общей статистики, точных дат и распределения задач между участниками проекта пока нет. Бартер означает обмен услугами, поэтому не равнозначен отсутствию затрат у отеля.'
  },
  priboy: {
    title: 'База отдыха «Прибой»', category: 'Широкая Балка · регулярный контент', period: 'Результаты за 30 дней',
    description: 'Знакомство с территорией, домиками и атмосферой базы отдыха через регулярные Reels, публикации и Stories.',
    metrics: [['95,5 тыс.', 'просмотров контента'], ['+205', 'чистый прирост подписчиков'], ['40,6%', 'просмотров от неподписчиков']],
    goals: ['Повысить узнаваемость базы отдыха и привлечь новую аудиторию через Instagram.', 'Увеличить охваты и вовлечённость.', 'Показать территорию, домики и возможности отдыха.', 'Стимулировать переходы в профиль.'],
    work: ['Создавался регулярный контент: Reels, публикации и Stories.', 'Сделан акцент на визуальной презентации территории и атмосферы базы.', 'Использовались развлекательный, атмосферный, информационный контент и материалы о проживании.', 'Проводилась работа с визуальной подачей под единый образ базы.'],
    additional: '58 тыс. просмотров Reels и 14 533 зрителя контента. Лучший материал набрал 19 тыс. просмотров, другой Reels — 8,8 тыс. На приложенном скриншоте также показаны 1 576 посещений профиля и 224 нажатия на ссылку.',
    images: [['priboy', 'Reels и публикации Прибоя'], [5, 'Обзор результатов'], [2, 'Действия в профиле'], [1, 'Статистика контента'], [4, 'Лучшие публикации']],
    note: 'В скриншоте общего обзора показан период с 3 сентября по 2 октября; год не указан. Просмотры учитывают повторные показы и отличаются от числа зрителей.'
  },
  clinic: {
    title: 'Клиника', category: 'Экспертный и визуальный контент', period: 'Результаты за 30 дней',
    description: 'Работа с экспертностью клиники, услугами и визуальной подачей, чтобы создавать больше точек контакта с потенциальными пациентами.',
    metrics: [['50,4 тыс.', 'просмотров контента'], ['590', 'посещений профиля'], ['51', 'переход по ссылке в профиле']],
    goals: ['Повысить узнаваемость клиники в Instagram.', 'Привлечь новую аудиторию и повысить интерес к контенту.', 'Стимулировать переходы в профиль и по ссылке.'],
    work: ['Выстроена регулярная работа с Reels, публикациями и Stories.', 'Сделан акцент на экспертности клиники, услугах и визуальной подаче.', 'Контент адаптировался под форматы, которые позволяют получать дополнительные охваты и взаимодействия.'],
    additional: '29,3% просмотров — от неподписчиков. 23 тыс. просмотров Stories, 18 тыс. — Reels, 9,2 тыс. — публикаций. 461 взаимодействие с Reels, 116 — с публикациями, 97 — со Stories; 126 репостов контента.',
    images: [['clinic', 'Reels и публикации клиники'], [13, 'Обзор результатов'], [11, 'Взаимодействия и переходы']],
    note: 'На скриншотах показан период с 23 августа по 21 сентября; год не указан. Чистый прирост подписчиков в обзоре — +1. Кейс демонстрирует работу с контентом и переходами; данные о записях на процедуры в файле отсутствуют.'
  }
};

const menu = document.querySelector('#navigation');
const menuToggle = document.querySelector('.menu-toggle');
function closeMenu(){ menu.classList.remove('is-open'); menuToggle.setAttribute('aria-expanded','false'); menuToggle.setAttribute('aria-label','Открыть меню'); }
menuToggle.addEventListener('click',()=>{ const open = menuToggle.getAttribute('aria-expanded') !== 'true'; menu.classList.toggle('is-open',open); menuToggle.setAttribute('aria-expanded',String(open)); menuToggle.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню'); });
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{ if(event.key==='Escape' && menu.classList.contains('is-open')){closeMenu();menuToggle.focus();} });

const caseDialog = document.querySelector('#case-dialog');
const imageDialog = document.querySelector('#image-dialog');
const projectMedia = {
  artlife: {src:'assets/content-artlife.webp',width:1179,height:1573},
  volna: {src:'assets/content-volna.webp',width:1179,height:1554},
  priboy: {src:'assets/content-priboy.webp',width:1179,height:1552},
  clinic: {src:'assets/content-clinic.webp',width:1179,height:1573}
};
function imageMeta(index){return projectMedia[index] || {src:`assets/stat-${Number(index)}.webp`,width:1179,height:2556};}
function updateScrollLock(){ document.body.classList.toggle('dialog-open',Boolean(document.querySelector('dialog[open]'))); }
function showImage(index,caption){ const meta=imageMeta(index);const fullImage=document.querySelector('#full-image');fullImage.src=meta.src;fullImage.width=meta.width;fullImage.height=meta.height;fullImage.alt=caption; document.querySelector('#image-title').textContent=caption; imageDialog.showModal(); imageDialog.scrollTop=0; updateScrollLock(); }
document.querySelectorAll('[data-case]').forEach(button=>button.addEventListener('click',()=>{
  const item = cases[button.dataset.case];
  const list=items=>items.map(text=>`<li>${text}</li>`).join('');
  document.querySelector('#case-body').innerHTML=`<article class="case-content"><span class="project-category">${item.category}</span><h2 id="case-title">${item.title}</h2><p class="case-period">${item.period}</p><p class="case-description">${item.description}</p><div class="case-metrics">${item.metrics.map(([number,label])=>`<div><strong>${number}</strong><span>${label}</span></div>`).join('')}</div><div class="case-columns"><div><h3>Задача</h3><ul>${list(item.goals)}</ul></div><div><h3>Что было сделано</h3><ul>${list(item.work)}</ul></div></div><p class="case-description">${item.additional}</p>${item.images.length?`<h3 class="case-evidence-title" style="margin-top:30px">Материалы проекта</h3><div class="case-evidence">${item.images.map(([index,label])=>{const meta=imageMeta(index);return `<button type="button" data-evidence="${index}" data-caption="${label}" aria-label="Увеличить: ${label}"><img src="${meta.src}" alt="${label}" loading="lazy" width="${meta.width}" height="${meta.height}"><span>${label}</span></button>`;}).join('')}</div>`:''}<p class="case-note">${item.note}</p><a class="button button-dark" href="https://t.me/sssadchi" target="_blank" rel="noopener noreferrer">Обсудить похожую задачу <svg><use href="#arrow"/></svg></a></article>`;
  caseDialog.showModal();caseDialog.scrollTop=0;updateScrollLock();
}));
document.querySelector('#case-body').addEventListener('click',event=>{const button=event.target.closest('[data-evidence]');if(button)showImage(button.dataset.evidence,button.dataset.caption);});
document.querySelectorAll('[data-image]').forEach(button=>button.addEventListener('click',()=>showImage(button.dataset.image,button.dataset.caption)));
document.querySelectorAll('dialog').forEach(dialog=>{
  dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',updateScrollLock);
  dialog.addEventListener('click',event=>{ if(event.target!==dialog)return; const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close(); });
});

const slider = document.querySelector('#pricing-slider');
const plans = [...slider.querySelectorAll('.price-plan')];
const dots = [...document.querySelectorAll('[data-slide]')];
const previous = document.querySelector('.slider-prev');
const next = document.querySelector('.slider-next');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const mobile = window.matchMedia('(max-width:767px)');
let activeSlide=0, frame=0;
function syncSlider(){
  const left=slider.getBoundingClientRect().left + parseFloat(getComputedStyle(slider).paddingLeft);
  let distance=Infinity;
  plans.forEach((plan,index)=>{const delta=Math.abs(plan.getBoundingClientRect().left-left);if(delta<distance){distance=delta;activeSlide=index;}});
  previous.disabled=activeSlide===0;next.disabled=activeSlide===plans.length-1;
  document.querySelector('.slider-label').textContent=`${['START','GROW','PREMIUM'][activeSlide]} · ${activeSlide+1} / ${plans.length}`;
  dots.forEach((dot,index)=>{if(index===activeSlide)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');});
}
function goToSlide(index){
  index=Math.max(0,Math.min(plans.length-1,index));
  const position=plans[index].getBoundingClientRect().left-slider.getBoundingClientRect().left+slider.scrollLeft-parseFloat(getComputedStyle(slider).paddingLeft);
  slider.scrollTo({left:position,behavior:reducedMotion.matches?'instant':'smooth'});
}
previous.addEventListener('click',()=>goToSlide(activeSlide-1));
next.addEventListener('click',()=>goToSlide(activeSlide+1));
dots.forEach(dot=>dot.addEventListener('click',()=>goToSlide(Number(dot.dataset.slide))));
slider.addEventListener('scroll',()=>{if(frame)return;frame=requestAnimationFrame(()=>{syncSlider();frame=0;});},{passive:true});
slider.addEventListener('keydown',event=>{if(!mobile.matches||event.target!==slider)return;if(event.key==='ArrowRight'){event.preventDefault();goToSlide(activeSlide+1);}if(event.key==='ArrowLeft'){event.preventDefault();goToSlide(activeSlide-1);}if(event.key==='Home'){event.preventDefault();goToSlide(0);}if(event.key==='End'){event.preventDefault();goToSlide(plans.length-1);}});
function setSliderMode(){if(mobile.matches){slider.tabIndex=0;slider.setAttribute('aria-roledescription','карусель');plans.forEach((plan,index)=>{plan.setAttribute('role','group');plan.setAttribute('aria-label',`${['START','GROW','PREMIUM'][index]}, ${index+1} из 3`);});}else{slider.removeAttribute('tabindex');slider.removeAttribute('aria-roledescription');plans.forEach(plan=>{plan.removeAttribute('role');plan.removeAttribute('aria-label');});closeMenu();}syncSlider();}
mobile.addEventListener('change',setSliderMode);
window.addEventListener('resize',syncSlider,{passive:true});
setSliderMode();
