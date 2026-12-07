'use client';

import { useState, type FormEvent } from 'react';
import { siteConfig } from '@/data/site';
import SectionHeading from './SectionHeading';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mkjnbpgd';

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'done'; message: string };

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    setStatus({ kind: 'sending' });

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        form.reset();
        setStatus({ kind: 'done', message: 'Thanks! Your message has been sent.' });
      } else {
        setStatus({ kind: 'done', message: 'Something went wrong. Please try again.' });
      }
    } catch {
      setStatus({ kind: 'done', message: 'Unable to send message. Please try again.' });
    }
  };

  const statusMessage =
    status.kind === 'sending' ? 'Sending...' : status.kind === 'done' ? status.message : '';

  return (
    <section id='contact' className='section contact reveal-right'>
      <div className='contact-grid'>
        {/* LEFT — CONTACT FORM */}
        <div className='contact-main'>
          <SectionHeading section='contact'>
            Get in <strong>touch</strong>
          </SectionHeading>

          <p className='contact-description'>
            Looking for a frontend engineer? Let&apos;s talk about your product,
            team, or next build.
          </p>

          <form className='contact-form' onSubmit={handleSubmit}>
            <div className='form-group'>
              <label htmlFor='name'>Name</label>
              <input
                id='name'
                name='name'
                type='text'
                autoComplete='name'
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
                autoComplete='email'
                placeholder='you@example.com'
                required
              />
            </div>

            <div className='form-group'>
              <label htmlFor='message'>Message</label>
              <textarea
                id='message'
                name='message'
                rows={5}
                placeholder='Tell me about your project...'
                required
              />
            </div>

            <button
              type='submit'
              className='primary-button'
              disabled={status.kind === 'sending'}
            >
              Send Message
            </button>

            <p className='form-status' role='status' aria-live='polite'>
              {statusMessage}
            </p>
          </form>
        </div>

        {/* RIGHT — DIRECT CONTACT */}
        <div className='contact-card'>
          <p className='section-label'>Reach me directly</p>

          <h3>
            Prefer <span>email?</span>
          </h3>

          <p className='contact-card-description'>
            The fastest way to reach me is email. You can also find me on
            LinkedIn and GitHub.
          </p>

          <a className='contact-email' href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>

          <div className='contact-info'>
            <a href={`tel:${siteConfig.phone}`}>{siteConfig.phoneDisplay}</a>
            <span>{siteConfig.location}</span>
          </div>

          <div className='contact-links'>
            <a href={siteConfig.social.linkedin} target='_blank' rel='noreferrer'>
              LinkedIn <span aria-hidden='true'>↗</span>
            </a>
            <a href={siteConfig.social.github} target='_blank' rel='noreferrer'>
              GitHub <span aria-hidden='true'>↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
