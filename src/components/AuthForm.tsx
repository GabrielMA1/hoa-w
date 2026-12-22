import { useState, type ReactNode, type SubmitEvent } from 'react';
import { ButtonLink, Button } from './Button';
import { focusFirstError, TextField } from './Form';
import { LogoMark } from './Logo';
import { Notice } from './Notices';

interface Props {
  mode: 'login' | 'register';
  title: string;
  footer: ReactNode;
}

/** Validates input and stops there. No request is made until an authentication service exists. */
export function AuthForm({ mode, title, footer }: Props) {
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [checked, setChecked] = useState(false);

  const submit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: typeof errors = {};
    if (!/^\S+@\S+\.\S+$/.test(String(data.get('email')))) next.email = 'Enter an email address, such as name@example.com.';
    const password = String(data.get('password'));
    if (!password) next.password = 'Enter a password.';
    else if (mode === 'register' && password.length < 10) next.password = 'Use at least 10 characters.';
    setErrors(next);
    const ok = Object.keys(next).length === 0;
    setChecked(ok);
    if (ok) e.currentTarget.reset();
    else focusFirstError(e.currentTarget);
  };

  return (
    <div className="wrap flex justify-center py-12 md:py-20">
      <div className="w-full max-w-[400px]">
        <LogoMark className="h-9 w-9" />
        <h1 className="mt-6 text-[32px] leading-tight">{title}</h1>
        <p className="mt-2 leading-relaxed text-g600">Accounts aren’t open yet. You can try the form, but please don’t use a real password.</p>
        <form noValidate onSubmit={submit} onChange={() => setChecked(false)} className="mt-8 space-y-5">
          <TextField name="email" label="Email" type="email" autoComplete="off" error={errors.email} />
          <TextField
            name="password"
            label="Password"
            type="password"
            autoComplete="off"
            error={errors.password}
            hint={mode === 'register' ? 'At least 10 characters' : undefined}
          />
          <Button type="submit" className="w-full">{mode === 'login' ? 'Sign in' : 'Create account'}</Button>
        </form>
        <div role="status">
          {checked && (
            <Notice className="mt-5">
              {mode === 'login' ? 'You haven’t been signed in.' : 'No account was created.'} The form works, but there’s no account service behind it yet. Nothing was sent or saved.
            </Notice>
          )}
        </div>
        <p className="mt-6 text-[15px] text-g600">{footer}</p>
        <div className="mt-10 border-t border-g200 pt-6">
          <p className="text-[15px] text-g600">Want to see what an account looks like?</p>
          <ButtonLink to="/account" variant="secondary" className="mt-3 w-full">Open the sample account</ButtonLink>
        </div>
      </div>
    </div>
  );
}
