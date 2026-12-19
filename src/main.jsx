import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const courses = [
  { id: 'english', name: 'Английский язык', price: 500, image: '/images/english.webp', gallery: ['/images/english-practice.webp','/images/english-illustration.webp'], description: 'Интенсивный онлайн-курс для взрослых любого возраста, желающих говорить бегло на самом популярном языке мира.' },
  { id: 'chinese', name: 'Китайский язык', price: 700, image: '/images/chinese.webp', gallery: ['/images/chinese-board.webp'], description: 'Интенсивный онлайн-курс для людей любого возраста, желающих свободно общаться на одном из самых перспективных языков мира.' },
  { id: 'italian', name: 'Итальянский язык', price: 650, image: '/images/italian.webp', gallery: ['/images/italian-teacher.webp','/images/italian-books.webp','/images/italian-travel.webp'], description: 'Курс для людей, отправляющихся в путешествие по Италии, Швейцарии, Сан-Марино или Ватикану. Владея итальянским языком, Вы всегда сможете сориентироваться в сложных ситуациях во время туристической поездки и будете чувствовать себя уверенно.' },
  { id: 'spanish', name: 'Испанский язык', price: 600, image: '/images/spanish.jpg', gallery: ['/images/spanish-book.webp','/images/spanish-teacher.jpg'], description: 'Интенсивный курс онлайн обучения для тех, кто желает разговаривать на иностранном языке свободно и без акцента.' }
];
const tariffPrices = {
  'Английский язык': { 'Выгодный': 500, 'Комфортный': 550, 'Усиленный': 650 },
  'Китайский язык': { 'Выгодный': 700, 'Комфортный': 760, 'Усиленный': 820 },
  'Итальянский язык': { 'Выгодный': 650, 'Комфортный': 720, 'Усиленный': 800 },
  'Испанский язык': { 'Выгодный': 600, 'Комфортный': 700, 'Усиленный': 780 }
};
const testimonials = [
  { text: 'Занятия проходят интересно, а преподаватель помогает преодолеть языковой барьер.', author: 'Анна, изучает английский' },
  { text: 'Удобный формат занятий и понятные объяснения. Уже увереннее говорю по-итальянски.', author: 'Мария, изучает итальянский' },
  { text: 'Начал с нуля и постепенно освоил базовые фразы для общения.', author: 'Илья, изучает китайский' }
];

function Header() {
  return <header className="header"><a className="brand" href="/">Языковой портал</a><nav><a href="/courses">Курсы</a><a href="/booking">Запись</a></nav></header>;
}
function Footer() {
  return <footer className="footer"><span>Адрес: г. Москва, ул. Языковая, 10</span><span>Тел: +7(495)-111-22-33</span><a href="mailto:info@langportal.ru">info@langportal.ru</a></footer>;
}
function Calculator() {
  const [course, setCourse] = useState('Английский язык');
  const [duration, setDuration] = useState('60');
  const [count, setCount] = useState(10);
  const [tariff, setTariff] = useState('Комфортный');
  const [calculated, setCalculated] = useState(false);
  const price = tariffPrices[course][tariff];
  const total = price * count;
  return <section className="calculator" aria-label="Калькулятор стоимости курса">
    <label>Курс<select value={course} onChange={e => {setCourse(e.target.value); setCalculated(false);}}>{courses.map(c => <option key={c.id}>{c.name}</option>)}</select></label>
    <label>Продолжительность занятия<select value={duration} onChange={e => {setDuration(e.target.value); setCalculated(false);}}><option value="45">45 мин</option><option value="60">60 мин</option><option value="90">90 мин</option></select></label>
    <label>Количество занятий <strong>{count}</strong><input type="range" min="8" max="15" value={count} onChange={e => {setCount(Number(e.target.value)); setCalculated(false);}}/><small>От 8 до 15 занятий в месяц</small></label>
    <label>Тариф<select value={tariff} onChange={e => {setTariff(e.target.value); setCalculated(false);}}><option>Выгодный</option><option>Комфортный</option><option>Усиленный</option></select></label>
    <button className="button" onClick={() => setCalculated(true)}>Рассчитать</button>
    <div className="total" aria-live="polite">Итог: {calculated ? total.toLocaleString('ru-RU') : '0'} руб.</div>
    {calculated && <p className="calc-note">{course}, {duration} мин, {tariff}, {count} занятий = {price} × {count} = {total.toLocaleString('ru-RU')} руб.</p>}
  </section>;
}
function BookingForm() {
  const [form, setForm] = useState({ course: 'Английский язык', fullName: '', phone: '', email: '', consent: false });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const update = (key, value) => { setForm(prev => ({...prev, [key]: value})); setErrors(prev => ({...prev, [key]: ''})); setStatus(''); };
  const validate = () => {
    const next = {};
    if (!/^[А-ЯЁа-яё]+(?: [А-ЯЁа-яё]+)*$/u.test(form.fullName.trim())) next.fullName = 'Введите ФИО кириллицей, используя буквы и пробелы.';
    if (!/^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/.test(form.phone.trim())) next.phone = 'Формат: +7(XXX)-XXX-XX-XX.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Введите корректный Email.';
    if (!form.consent) next.consent = 'Необходимо согласие на обработку персональных данных.';
    return next;
  };
  const submit = async e => {
    e.preventDefault();
    const next = validate(); setErrors(next);
    if (Object.keys(next).length) { setStatus('Пожалуйста, исправьте ошибки в форме.'); return; }
    setBusy(true);
    try {
      const response = await fetch('/api/applications', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) { setErrors(data.errors || {}); setStatus(data.message || 'Не удалось отправить заявку.'); }
      else { setStatus(`${data.message} Номер заявки: ${data.applicationId}.`); setForm({course:'Английский язык', fullName:'', phone:'', email:'', consent:false}); }
    } catch { setStatus('Сервер временно недоступен. Запустите сервер и повторите отправку.'); }
    finally { setBusy(false); }
  };
  return <form className="booking-form" onSubmit={submit} noValidate>
    <label>Выбор курса<select value={form.course} onChange={e => update('course', e.target.value)}>{courses.map(c => <option key={c.id}>{c.name}</option>)}</select>{errors.course && <small className="error">{errors.course}</small>}</label>
    <label>ФИО<input value={form.fullName} onChange={e => update('fullName', e.target.value)} placeholder="Кириллица и пробелы" autoComplete="name"/>{errors.fullName && <small className="error">{errors.fullName}</small>}</label>
    <label>Телефон<input value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+7(XXX)-XXX-XX-XX" inputMode="tel" autoComplete="tel"/>{errors.phone && <small className="error">{errors.phone}</small>}</label>
    <label>Email<input value={form.email} onChange={e => update('email', e.target.value)} placeholder="example@mail.ru" type="email" autoComplete="email"/>{errors.email && <small className="error">{errors.email}</small>}</label>
    <label className="consent"><input type="checkbox" checked={form.consent} onChange={e => update('consent', e.target.checked)}/>Согласен на обработку персональных данных</label>{errors.consent && <small className="error">{errors.consent}</small>}
    <button className="button" disabled={busy}>{busy ? 'Отправка…' : 'Записаться'}</button>
    {status && <p className={status.startsWith('Заявка') ? 'success' : 'form-status'} role="status">{status}</p>}
  </form>;
}
function HomePage() {
  const [review, setReview] = useState(0);
  const currentReview = testimonials[review];
  return <main>
    <section id="home" className="hero"><div className="hero-copy"><p className="eyebrow">Школа иностранных языков</p><h1>Открой мир через новый язык</h1><p>Изучайте иностранные языки с опытными преподавателями и применяйте знания в жизни, учебе и путешествиях.</p><a className="button" href="/booking">Записаться на бесплатный урок</a></div><img className="hero-image" src="/images/english.webp" alt="Изучение английского языка"/></section>
    <section className="section benefits"><h2>Преимущества школы</h2><div className="benefit-grid"><article><h3>Квалифицированные педагоги</h3><p>Опыт за рубежом и преподаватели — носители языка.</p></article><article><h3>Удобный график</h3><p>Мини-группы 6–8 человек или индивидуальные занятия.</p></article><article><h3>Прозрачная стоимость</h3><p>Без скрытых платежей, гибкая система скидок.</p></article></div></section>
    <section className="section review-section"><div><p className="eyebrow">Мнение учеников</p><h2>Отзывы о занятиях</h2><div className="review-card"><p>«{currentReview.text}»</p><strong>{currentReview.author}</strong><div className="review-controls"><button aria-label="Предыдущий отзыв" onClick={() => setReview((review + testimonials.length - 1) % testimonials.length)}>←</button><span>{review + 1} / {testimonials.length}</span><button aria-label="Следующий отзыв" onClick={() => setReview((review + 1) % testimonials.length)}>→</button></div></div></div><img src="/images/japanese-class.webp" alt="Ученики языковой школы на занятии"/></section>
    <section className="section home-courses"><div className="section-heading"><div><p className="eyebrow">Выберите направление</p><h2>Изучайте языки вместе с нами</h2></div><a className="text-link" href="/courses">Перейти на страницу Курсы →</a></div><div className="language-strip">{courses.map(course => <a href="/courses" key={course.id}><img src={course.image} alt=""/><span>{course.name}</span></a>)}</div></section>
  </main>;
}
function CoursesPage() {
  return <main><section className="section page-title"><p className="eyebrow">Направления обучения</p><h1>Актуальные курсы</h1><p>Выберите иностранный язык и подходящий формат обучения.</p></section>
    <section className="section courses-section"><div className="course-grid">{courses.map(course => <article className="course-card" key={course.id}><img src={course.image} alt={course.name}/><div className="course-body"><h3>{course.name}</h3><p>{course.description}</p><div className="course-thumbs">{course.gallery.map((src, index) => <img src={src} alt={`${course.name}: дополнительное изображение ${index + 1}`} key={src}/>)}</div><strong>от {course.price} ₽/занятие</strong><a href="/booking">Записаться на урок →</a></div></article>)}</div></section>
    <section className="section calculator-section"><div className="section-heading"><div><p className="eyebrow">Планируйте обучение</p><h2>Калькулятор стоимости курса</h2></div><p className="heading-note">Выберите язык, тариф и число занятий на месяц.</p></div><Calculator/><p className="tariff-info"><b>Выгодный:</b> дешевле, но без отмен и переносов. <b>Комфортный:</b> дороже, но можно отменять уроки. <b>Усиленный:</b> избранные преподаватели и сопровождение методиста.</p><p className="example-note">Пример: Китайский язык, тариф «Комфортный», 10 занятий = 760 × 10 = 7600 руб.</p><a className="button" href="/booking">Записаться на бесплатный урок →</a></section>
  </main>;
}
function BookingPage() {
  return <main className="booking-page"><section className="section booking-section"><div className="booking-intro"><p className="eyebrow">Первый шаг к новой цели</p><h1>Запись на бесплатный урок</h1><p>Оставьте контактные данные и выберите язык. Мы свяжемся с вами, чтобы уточнить удобное время.</p><img src="/images/spanish.jpg" alt="Изучение испанского языка"/></div><BookingForm/></section></main>;
}
function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  return <><Header/>{path === '/booking' ? <BookingPage/> : path === '/courses' ? <CoursesPage/> : <HomePage/>}<Footer/></>;
}

createRoot(document.getElementById('root')).render(<App/>);
