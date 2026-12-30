import { useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <header>
      <div className="container header-inner">
        <div className="logo">
          Nail<span>Studio</span>
        </div>

        <nav id="nav" className={menuOpen ? 'open' : ''}>
          <ul>
            <li><a href="#about" onClick={close}>О нас</a></li>
            <li><a href="#services" onClick={close}>Услуги</a></li>
            <li><a href="#reviews" onClick={close}>Отзывы</a></li>
            <li><a href="#booking" onClick={close}>Записаться</a></li>
          </ul>
        </nav>

        <a href="#booking" className="btn">Записаться</a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Меню"
        >
          ☰
        </button>
      </div>
    </header>
  );
}