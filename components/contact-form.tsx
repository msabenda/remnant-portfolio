'use client';

import { Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { profile } from '@/lib/content';

const intents = {
  security: 'API security engagement',
  research: 'Agentic AI research',
  devrel: 'DevRel collaboration',
  speaking: 'Speaking or workshop',
  apicon: 'APICon Tanzania partnership',
  general: 'General inquiry',
} as const;

// The static GitHub Pages build has no server route. With a Google Apps Script endpoint set, messages go
// straight to a Google Sheet (see integrations/google-sheets). Without one, the form opens the visitor's email app.
const staticSite = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';
const sheetEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() || '';
const emailOnly = staticSite && !sheetEndpoint;

function mailtoFor(data: Record<string, string>) {
  const subject = `${intents[data.intent as keyof typeof intents] ?? 'Inquiry'} · ${data.name}`;
  const body = [data.message, '', `— ${data.name}`, data.organization, data.email].filter(line => line !== undefined && line !== '').join('\n');
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'mail' | 'error'>('idle');
  const [fallback, setFallback] = useState('');
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    if (data.website) return; // honeypot
    const mailto = mailtoFor(data);
    setFallback(mailto);

    if (emailOnly) {
      window.location.href = mailto;
      setState('mail');
      return;
    }

    const form = event.currentTarget;
    setState('sending');
    setError('');
    try {
      let ok = false;
      if (sheetEndpoint) {
        // text/plain keeps this a "simple" request, so the browser skips the CORS preflight Apps Script can't answer.
        const response = await fetch(sheetEndpoint, {
          method: 'POST',
          headers: { 'content-type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ ...data, intent: intents[data.intent as keyof typeof intents] ?? data.intent, page: window.location.href }),
          redirect: 'follow',
        });
        const result = await response.json().catch(() => ({})) as { ok?: boolean; error?: string };
        ok = response.ok && result.ok === true;
        if (!ok && result.error) setError(result.error);
      } else {
        const response = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) });
        ok = response.ok;
      }
      if (ok) form.reset();
      setState(ok ? 'sent' : 'error');
    } catch {
      setState('error');
    }
  }

  return <form className="contact-form" onSubmit={submit} action={`mailto:${profile.email}`} method="post" encType="text/plain">
    <div className="field-row">
      <label>Name<input name="name" required minLength={2} maxLength={80} autoComplete="name"/></label>
      <label>Email<input name="email" type="email" required maxLength={160} autoComplete="email"/></label>
    </div>
    <label>Organization <span>(optional)</span><input name="organization" maxLength={120} autoComplete="organization"/></label>
    <label>What brings you here?
      <select name="intent" defaultValue="security">{Object.entries(intents).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
    </label>
    <label>Message<textarea name="message" required minLength={20} maxLength={3000} rows={6} placeholder="Share the problem, audience, or outcome you have in mind."/></label>
    <input className="honeypot" name="website" aria-hidden="true" tabIndex={-1} autoComplete="off"/>
    <button className="btn btn-primary" disabled={state === 'sending'}><Send size={16}/>{state === 'sending' ? 'Sending…' : emailOnly ? 'Send via email' : 'Send message'}</button>
    {emailOnly && state === 'idle' && <p className="form-hint">This opens your email app with the message filled in.</p>}
    <p role="status" className="form-status">
      {state === 'sent' && 'Message received. I’ll reply soon.'}
      {state === 'mail' && <>Your email app should open now. If it doesn’t, <a className="text-link" href={fallback}>open the message manually</a> or write to {profile.email}.</>}
      {state === 'error' && <>{error || 'The message couldn’t be sent from here.'} <a className="text-link" href={fallback}>Send it by email instead</a>.</>}
    </p>
  </form>;
}
