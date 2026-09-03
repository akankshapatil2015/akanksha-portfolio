import { useState } from 'react';
import upiQr from '../assets/upi.jpeg';

function Contact() {
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    setStatus('Sending...');

    try {
      const response = await fetch('https://formspree.io/f/mkjnbpgd', {
        method: 'POST',
        body: new FormData(form),
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        form.reset();
        setStatus('Thanks! Your message has been sent.');
      } else {
        setStatus('Something went wrong. Please try again.');
      }
    } catch {
      setStatus('Unable to send message. Please try again.');
    }
  };

  return (
    <section id='contact' className='section contact reveal-right'>
      <div className='contact-grid'>
        {/* LEFT — CONTACT */}
        <div className='contact-main'>
          <div className='section-label'>
            <span>7</span>
            <h2>CONTACT</h2>
          </div>

          <p className='contact-description'>
            Looking for a frontend engineer? Let's talk about your product,
            team, or next build.
          </p>

          <form className='contact-form' onSubmit={handleSubmit}>
            <div className='form-group'>
              <label htmlFor='name'>Name</label>

              <input
                id='name'
                name='name'
                type='text'
                placeholder='Your name'
                required
              />
            </div>

            <div className='form-group'>
              <label htmlFor='email'>Email</label>

              <input
                id='email'
                name='email'
                type='email'
                placeholder='you@example.com'
                required
              />
            </div>

            <div className='form-group'>
              <label htmlFor='message'>Message</label>

              <textarea
                id='message'
                name='message'
                rows='5'
                placeholder='Tell me about your project...'
                required
              />
            </div>

            <button type='submit' className='primary-button'>
              Send Message
            </button>

            {status && <p className='form-status'>{status}</p>}
          </form>
        </div>

        {/* RIGHT — SUPPORT MY WORK */}
        <div className='support-work'>
          <p className='section-label'>SUPPORT MY WORK</p>

          <h3>
            Like what I <span>build?</span>
          </h3>

          <p className='support-description'>
            If you find my projects useful or simply want to support my work,
            you can contribute via UPI.
          </p>

          <div className='support-content'>
            {/* QR CODE */}
            <div className='qr-wrapper'>
              <img
                src={upiQr}
                alt="UPI QR code for supporting Akanksha's work"
              />
            </div>

            {/* UPI DETAILS */}
            <div className='upi-details'>
              <span className='upi-label'>UPI ID</span>

              <strong>akankshapatil20154@ybl</strong>

              <p>Scan the QR code or use the UPI ID above.</p>
            </div>
          </div>
          <div className='contact-info'>
            <a href='tel:7840967248'>7840967248</a>

            <span>Pune, India</span>
          </div>

          <div className='contact-links'>
            <a
              href='https://www.linkedin.com/in/akankshapatil2015/'
              target='_blank'
              rel='noreferrer'
            >
              LinkedIn ↗
            </a>

            <a
              href='https://github.com/akankshapatil2015'
              target='_blank'
              rel='noreferrer'
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
