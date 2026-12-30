export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <h1>
            Маникюр и педикюр,{' '}
            <span className="accent">которым вы будете любоваться</span>
          </h1>
          <p>
            Уютная студия в центре города. Стерильные инструменты,
            премиальные материалы и мастера, которые любят своё дело.
          </p>
          <div className="hero-actions">
            <a href="#booking" className="btn">Записаться онлайн</a>
            <a href="#services" className="btn btn-outline">Смотреть услуги</a>
          </div>
          <div className="stats">
            <div className="stat"><b>7+</b><span>лет опыта</span></div>
            <div className="stat"><b>4.9</b><span>средняя оценка</span></div>
            <div className="stat"><b>3000+</b><span>довольных клиентов</span></div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://i.pinimg.com/originals/f0/24/79/f02479f5f4cc4655c8435a17eea096ff.jpg"
            alt="Маникюр в студии NailStudio"
          />
        </div>
      </div>
    </section>
  );
}