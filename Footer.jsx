export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="logo" style={{ marginBottom: '12px' }}>
              Nail<span>Studio</span>
            </div>
            <p>Студия маникюра и педикюра. Заботимся о вашей красоте с 2018 года.</p>
          </div>
          <div>
            <h4>Навигация</h4>
            <ul>
              <li><a href="#about">О нас</a></li>
              <li><a href="#services">Услуги</a></li>
              <li><a href="#reviews">Отзывы</a></li>
            </ul>
          </div>
          <div>
            <h4>Контакты</h4>
            <ul>
              <li>+7 (999) 123-45-67</li>
              <li>hello@nailstudio.ru</li>
              <li>ул. Примерная, д. 10</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © 2025 NailStudio. Все права защищены.
        </div>
      </div>
    </footer>
  );
}