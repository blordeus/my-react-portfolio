'use client';

import { useState } from 'react';
import { contact, site } from '@/content/site';

const fieldClass =
  'mt-2 block w-full border-2 border-olive-light bg-transparent px-4 py-3 text-cream focus:border-cream';

export default function Contact() {
  const [opened, setOpened] = useState(false);

  // There is no server behind this form. It opens the visitor's email app
  // with the message already filled in.
  const handleSubmit = (event) => {
    event.preventDefault();
    const { name, email, message } = Object.fromEntries(new FormData(event.currentTarget));
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
      <div className="wrap grid gap-12 md:grid-cols-2">
        <div>
          <h2 id="contact-title" className="section-title">
            {contact.title}
          </h2>
          <p className="mt-5 max-w-[45ch] text-lg">{contact.text}</p>
          <p className="mt-5 text-lg">
            <a href={`mailto:${site.email}`} className="text-link inline-block py-2">
              {site.email}
            </a>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" autoComplete="name" required className={fieldClass} />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" required className={fieldClass} />
          </div>
          <div>
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={5} required className={fieldClass} />
          </div>
          <button type="submit" className="button border-cream bg-cream text-graphite hover:border-white hover:bg-white">
            Write email
          </button>
          <p role="status">
            {opened && `Your email app should open with the message. If it doesn't, write to ${site.email}.`}
          </p>
        </form>
      </div>
    </section>
  );
}
