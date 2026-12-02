import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import Icon from './Icon.jsx';

const photos = [11, 8, 9, 3, 4, 5, 6, 7, 10, 1, 2, 12, 13, 15, 16];
const copy = {
  uz: { title: 'Maktab hayoti — suratlarda', subtitle: 'Birga o‘rganamiz. Birga ulg‘ayamiz.', previous: 'Oldingi surat', next: 'Keyingi surat', photo: 'Surat', captions: ['Mahorat maktabi o‘quvchilari', 'Taqdirlash marosimi', 'O‘quvchilar chiqishi', 'Bayram ishtirokchilari', 'Maktab tadbiridan lavha', 'Maktab hovlisidagi sahna', 'Maktabdagi uchrashuv', 'Ijodiy ishlar ko‘rgazmasi', 'Tadbir ishtirokchilari', 'Maktab binosi', 'Maktabning kechki ko‘rinishi', 'Maktabdagi yig‘ilish', 'Bayramdagi o‘quvchilar', 'Maktabning qishki ko‘rinishi', 'Qishda maktab kirish qismi'] },
  ru: { title: 'Школьная жизнь в фотографиях', subtitle: 'Учимся вместе. Растём вместе.', previous: 'Предыдущее фото', next: 'Следующее фото', photo: 'Фото', captions: ['Ученики школы Mahorat', 'Церемония награждения', 'Выступление учеников', 'Участники праздника', 'Школьное мероприятие', 'Сцена во дворе школы', 'Встреча в школе', 'Выставка творческих работ', 'Участники мероприятия', 'Здание школы', 'Школа вечером', 'Встреча в школе', 'Ученики на празднике', 'Школа зимой', 'Вход в школу зимой'] },
  en: { title: 'A glimpse of school life', subtitle: 'Learning together. Growing together.', previous: 'Previous photo', next: 'Next photo', photo: 'Photo', captions: ['Mahorat School students', 'Award ceremony', 'Student performance', 'Celebration participants', 'A school event', 'The school courtyard stage', 'A meeting at school', 'Creative work exhibition', 'Event participants', 'Our school building', 'Our school in the evening', 'A gathering at school', 'Students at a celebration', 'Our school in winter', 'The school entrance in winter'] }
};

export default function SchoolGallery() {
  const [index, setIndex] = useState(0);
  const [language, setLanguage] = useState('uz');
  const image = useRef(null);
  const touchStart = useRef(null);
  const text = copy[language] || copy.uz;
  const move = delta => setIndex(current => (current + delta + photos.length) % photos.length);

  useEffect(() => {
    const update = () => setLanguage(document.documentElement.lang);
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animation = gsap.fromTo(image.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .45, ease: 'power2.out' });
    return () => animation.kill();
  }, [index]);

  return <section className="school-gallery" data-react-i18n="true" aria-labelledby="school-gallery-title">
    <div className="school-gallery-heading">
      <div><p>{text.subtitle}</p><h2 id="school-gallery-title">{text.title}</h2></div>
      <div className="school-gallery-controls">
        <button type="button" onClick={() => move(-1)} aria-label={text.previous}><Icon name="left"/></button>
        <button type="button" onClick={() => move(1)} aria-label={text.next}><Icon name="right"/></button>
      </div>
    </div>
    <div className="gallery-layout"><figure className="school-gallery-feature">
      <div className="school-gallery-image" data-landscape={[11, 12, 13].includes(photos[index])} onTouchStart={event => { touchStart.current = event.touches[0].clientX; }} onTouchEnd={event => {
        if (touchStart.current === null) return;
        const distance = event.changedTouches[0].clientX - touchStart.current;
        if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1);
        touchStart.current = null;
      }}>
        <img ref={image} src={`photos/school-${photos[index]}.webp`} alt={text.captions[index]} loading="lazy" decoding="async" />
      </div>
      <figcaption><span>{text.captions[index]}</span><span>{index + 1} / {photos.length}</span></figcaption>
    </figure>
    <div className="school-gallery-thumbnails" aria-label={text.title}>
      {photos.map((number, item) => <button key={number} type="button" aria-label={`${text.photo} ${item + 1}: ${text.captions[item]}`} aria-pressed={item === index} onClick={() => setIndex(item)}>
        <img src={`photos/school-${number}.webp`} alt="" loading="lazy" decoding="async" />
      </button>)}
    </div></div>
  </section>;
}
