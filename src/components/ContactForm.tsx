import { useState } from 'react';
import { site } from '@/data/site';
import { Button } from './Button';
import { focusFirstError, SelectField, TextArea, TextField } from './Form';
import { Notice } from './Notices';

export function ContactForm({ topics }: { topics: string[] }) {
  const [errors, setErrors] = useState<{ email?: string; message?: string }>({});
  const [done, setDone] = useState(false);

  if (site.contactEmail) {
    return (
      <p className="text-lg leading-relaxed">
        Write to <a href={`mailto:${site.contactEmail}`} className="font-medium underline underline-offset-4">{site.contactEmail}</a>.
      </p>
    );
  }

  return (
    <form
      noValidate
      onChange={() => setDone(false)}
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const next: typeof errors = {};
        if (!/^\S+@\S+\.\S+$/.test(String(data.get('email')))) next.email = 'Enter an email address, such as name@example.com.';
        if (String(data.get('message')).trim().length < 10) next.message = 'Tell us a little more, at least 10 characters.';
        setErrors(next);
        focusFirstError(e.currentTarget);
        setDone(Object.keys(next).length === 0);
      }}
      className="space-y-5"
    >
      <Notice>Messages can’t be sent yet. The form shows how it will work, and nothing you type leaves this page.</Notice>
      <TextField name="email" type="email" label="Your email" autoComplete="off" error={errors.email} />
      <SelectField name="topic" label="Topic">{topics.map((t) => <option key={t}>{t}</option>)}</SelectField>
      <TextArea name="message" label="Message" rows={5} error={errors.message} />
      <Button type="submit">Check message</Button>
      <p role="status" className="text-[15px] text-g600">{done && 'Looks complete. It was not sent, because the support inbox isn’t connected yet.'}</p>
    </form>
  );
}
