const services=[
['Диагностика','Первичная консультация','1 500 ₽','Осмотр, обсуждение ваших пожеланий и составление плана лечения. Снимки оплачиваются отдельно.'],
['Гигиена','Профессиональная гигиена','от 5 500 ₽','Удаление зубных отложений, полировка и подбор средств для домашнего ухода. Цена за обе челюсти.'],
['Лечение','Лечение кариеса','от 6 000 ₽','Обработка зуба и восстановление его формы световой пломбой. Стоимость указана за один зуб.'],
['Лечение','Лечение каналов','от 9 000 ₽','Обработка и пломбирование каналов одного зуба. Финальная реставрация рассчитывается отдельно.'],
['Эстетика','Художественная реставрация','от 8 500 ₽','Восстановление формы и оттенка одного зуба композитным материалом.'],
['Эстетика','Кабинетное отбеливание','от 19 000 ₽','Консультация, определение исходного оттенка и один сеанс отбеливания.'],
['Протезирование','Керамическая коронка','от 28 000 ₽','Изготовление и фиксация коронки на один зуб. Подготовительное лечение оплачивается отдельно.'],
['Диагностика','Прицельный снимок','700 ₽','Снимок области одного зуба и разбор результата с врачом.']]
const $=q=>document.querySelector(q),dialog=$('dialog'),form=$('form'),service=$('#service'),result=$('#result')
function filter(category){
document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===category))
$('#list').innerHTML=services.map(([c,n,p,d],i)=>category==='Все услуги'||category===c?'<details><summary>'+n+'<span class="price">'+p+'</span></summary><p>'+d+'</p><button data-book="'+i+'">Записаться на услугу</button></details>':'').join('')
}
for(const c of new Set(['Все услуги',...services.map(s=>s[0])])){
let b=document.createElement('button');b.textContent=c;b.onclick=()=>filter(c);$('.tabs').append(b)}
filter('Все услуги')
services.forEach((s,i)=>service.add(new Option(s[1],i)))
const today=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Moscow'}))
for(let i=1;i<=14;i++){today.setDate(today.getDate()+1);$('#day').add(new Option(today.toLocaleDateString('ru',{weekday:'long',day:'numeric',month:'long'})))}
function slots(){$('#time').replaceChildren();for(const t of ($('#day').selectedIndex%2?['10:30','13:00','18:30']:['09:30','14:30','17:00','19:30']))$('#time').add(new Option(t))}
$('#day').onchange=slots;slots()
service.onchange=()=>$('#cost').textContent=services[service.value][2]
function edit(){form.hidden=false;result.hidden=true}
document.addEventListener('click',e=>{
const book=e.target.closest('[data-book]')
if(book){edit();service.value=book.dataset.book||'0';service.onchange();dialog.showModal()}
let open=e.target.closest('#menu')&&!$('#nav').classList.contains('open')
$('#nav').classList.toggle('open',!!open);$('#menu').setAttribute('aria-expanded',!!open)
})
$('#close').onclick=()=>dialog.close()
form.onsubmit=e=>{e.preventDefault();form.hidden=true;result.hidden=false;result.textContent=services[service.value][1]+' · '+services[service.value][2]+'\n'+$('#day').value+', '+$('#time').value+'\n\nЭто пример записи. Время не забронировано.'
for(const [title,fn] of [['Изменить выбор',edit],['Закрыть',()=>dialog.close()]]){const b=document.createElement('button');b.textContent=title;b.className='btn'+(title==='Закрыть'?' outline':'');b.onclick=fn;result.append(b)}}
