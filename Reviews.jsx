const reviews = [
  {
    letter: 'А', name: 'Анна К.', date: '2 недели назад',
    text: 'Прекрасная студия! Мастер сделала именно то, что я хотела. Маникюр держится уже третью неделю.',
  },
  {
    letter: 'М', name: 'Мария С.', date: 'месяц назад',
    text: 'Очень чисто, уютно и профессионально. Педикюр — лучший, что я делала за последние годы.',
  },
  {
    letter: 'Е', name: 'Елена В.', date: 'месяц назад',
    text: 'Записываюсь онлайн за минуту, всегда принимают вовремя. Отдельное спасибо за атмосферу!',
  },
];

export default function Reviews() {
  return (
    <section id="reviews">
      <div className="container">
        <h2>Отзывы клиентов</h2>
        <p className="section-sub">Мы гордимся доверием наших клиентов.</p>
        <div className="reviews-grid">
          {reviews.map((r) => (
            <div className="review-card" key={r.name}>
              <div className="review-stars">★★★★★</div>
              <p className="review-text">{r.text}</p>
              <div className="review-author">
                <div className="review-avatar">{r.letter}</div>
                <div>
                  <b>{r.name}</b>
                  <span>{r.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}