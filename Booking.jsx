import { useState } from 'react';
import { supabase } from '../lib/supabase.js';

export default function Booking() {
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    age: '',
  });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const showMessage = (text, type) => setStatus({ type, text });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '' });

    const firstName = form.first_name.trim();
    const email = form.email.trim();
    const phone = form.phone_number.trim();

    if (!firstName || !email || !phone) {
      showMessage('Пожалуйста, заполните обязательные поля: имя, email и телефон.', 'error');
      return;
    }

    setLoading(true);

    const payload = {
      first_name: firstName,
      last_name: form.last_name.trim() || null,
      email,
      phone_number: phone || null,
      age: form.age ? parseInt(form.age, 10) : null,
    };

    const { error } = await supabase.from('users').insert([payload]);

    if (error) {
      console.error('Ошибка Supabase:', error);
      let msg = 'Не удалось отправить заявку. Попробуйте позже.';
      if (error.code === '23505') msg = 'Такой email или телефон уже зарегистрирован.';
      else if (error.message) msg = 'Ошибка: ' + error.message;
      showMessage(msg, 'error');
    } else {
      showMessage('Спасибо! Заявка отправлена. Мы свяжемся с вами в течение 15 минут.', 'success');
      setForm({ first_name: '', last_name: '', email: '', phone_number: '', age: '' });
    }

    setLoading(false);
  };

  return (
    <section id="booking" className="booking">
      <div className="container booking-grid">
        <div className="booking-info">
          <h2>Записаться онлайн</h2>
          <p>Оставьте заявку — мы перезвоним в течение 15 минут и подберём удобное время.</p>
          <div className="contact-line"><b>Телефон:</b> +7 (999) 123-45-67</div>
          <div className="contact-line"><b>Адрес:</b> г. Москва, ул. Примерная, д. 10</div>
          <div className="contact-line"><b>Часы работы:</b> Пн–Вс, 10:00–21:00</div>
        </div>

        <form className="booking-form" onSubmit={handleSubmit} noValidate>
          <h3>Форма записи</h3>

          <div className="field-row">
            <div className="field">
              <label htmlFor="first_name">Имя *</label>
              <input
                type="text" id="first_name" name="first_name"
                value={form.first_name} onChange={handleChange}
                required placeholder="Иван"
              />
            </div>
            <div className="field">
              <label htmlFor="last_name">Фамилия</label>
              <input
                type="text" id="last_name" name="last_name"
                value={form.last_name} onChange={handleChange}
                placeholder="Петров"
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="email">Email *</label>
            <input
              type="email" id="email" name="email"
              value={form.email} onChange={handleChange}
              required placeholder="ivan@example.com"
            />
          </div>

          <div className="field">
            <label htmlFor="phone_number">Телефон *</label>
            <input
              type="tel" id="phone_number" name="phone_number"
              value={form.phone_number} onChange={handleChange}
              required placeholder="+79991234567"
            />
          </div>

          <div className="field">
            <label htmlFor="age">Возраст</label>
            <input
              type="number" id="age" name="age"
              value={form.age} onChange={handleChange}
              min="0" max="150" placeholder="28"
            />
          </div>

          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Отправка...' : 'Записаться'}
          </button>

          {status.text && (
            <div className={`form-message ${status.type}`}>{status.text}</div>
          )}
        </form>
      </div>
    </section>
  );
}