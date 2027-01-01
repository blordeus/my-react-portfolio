import { useState } from "react";
import { email as emailAddress } from "../../data/studio-content";
import Arrow from "./Arrow";

export default function Contact() {
  const [draft, setDraft] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  function send(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Project inquiry from ${name.trim()}`);
    const body = encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`);
    setDraft(true);
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  }
  return <section className="section contact shell" id="contact" aria-labelledby="contact-title">
    <div className="contact-intro">
      <h2 id="contact-title">Let&apos;s talk<span className="period">.</span></h2>
      <p>Freelance work, full-time roles, or a question about something I built. I respond within a day.</p>
      <a href={`mailto:${emailAddress}`} className="email-link">{emailAddress} <Arrow diagonal /></a>
    </div>
    <form className="contact-form" onSubmit={send}>
      <label htmlFor="name">Name</label>
      <input id="name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Your name" maxLength={120} />
      <label htmlFor="email">Email</label>
      <input id="email" type="email" name="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="your@email.com" maxLength={250} />
      <label htmlFor="message">Message</label>
      <textarea id="message" name="message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell me about your project" required rows={4} maxLength={1500}/>
      <div className="form-bottom">
        <span className="form-note">Opens your email app.</span>
        <button type="submit">Send message <Arrow /></button>
      </div>
      {draft && <p className="form-feedback" role="status">Your email draft is ready. Send it from your email app, or email me directly using the address above.</p>}
    </form>
  </section>;
}
