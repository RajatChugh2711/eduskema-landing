import { useState } from 'react';
import './Newsletter.scss';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');

  const validate = (value) => {
    if (!value.trim()) return 'Please enter your email address.';
    if (!EMAIL_RE.test(value.trim())) return 'That doesn’t look like a valid email.';
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = validate(email);
    setError(message);
    if (message) return;

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 600);
  };

  const handleChange = (e) => {
    setEmail(e.target.value);
    if (error) setError('');
    if (status === 'success') setStatus('idle');
  };

  return (
    <section id="courses" className="newsletter section-full">
      <div className="container">
        <div className="newsletter__inner">
          <p className="eyebrow text-center">Newsletter</p>
          <h2 className="section-title text-center mb-2">Watch our Courses</h2>
          <p className="muted text-center newsletter__lead">
            Problems trying to resolve the conflict between the two major realms of
            Classical physics: Newtonian mechanics
          </p>

          <form className="newsletter__form" onSubmit={handleSubmit} noValidate>
            <div className={`newsletter__input ${error ? 'has-error' : ''}`}>
              <input
                type="email"
                value={email}
                onChange={handleChange}
                placeholder="Your Email"
                aria-label="Email address"
                aria-invalid={!!error}
                aria-describedby={error ? 'newsletter-error' : undefined}
              />
              <button type="submit" className="btn btn-sage" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Subscribing…' : 'Subscribe'}
              </button>
            </div>

            {error && (
              <p id="newsletter-error" className="newsletter__error" role="alert">
                {error}
              </p>
            )}

            {status === 'success' && !error && (
              <p className="newsletter__success" role="status">
                You’re in. We’ll be in touch soon.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
