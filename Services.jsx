const services = [
  { icon: '💅', title: 'Маникюр',  desc: 'Классический или аппаратный маникюр с покрытием гель-лаком.', price: 'от 1500 ₽' },
  { icon: '🦶', title: 'Педикюр',  desc: 'Аккуратный педикюр с уходом и стойким покрытием.',           price: 'от 2000 ₽' },
  { icon: '✨', title: 'Комплекс', desc: 'Маникюр + педикюр по выгодной цене с уходом за кожей.',        price: 'от 3200 ₽' },
  { icon: '🎨', title: 'Дизайн',   desc: 'Индивидуальный дизайн, роспись и стразы на ваш выбор.',       price: 'от 500 ₽'  },
];

export default function Services() {
  return (
    <section
      id="services"
      style={{
        background: 'var(--bg-2)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="container">
        <h2>Наши услуги</h2>
        <p className="section-sub">Выберите то, что подходит именно вам.</p>
        <div className="services-grid">
          {services.map((s) => (
            <div className="service-card" key={s.title}>
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="service-price">{s.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}