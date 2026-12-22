import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';

/** Call after setting errors: moves focus to the first field that needs attention. */
export function focusFirstError(form: HTMLFormElement) {
  requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
}

const control =
  'w-full rounded-control bg-white px-3.5 text-base md:text-[15px] ring-1 ring-inset ring-g300 outline-none transition-shadow placeholder:text-g500 hover:ring-g400 focus:ring-2 focus:ring-accent aria-invalid:ring-bad';

interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
}

function Shell({ id, label, hint, error, children }: FieldProps & { id: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      {children}
      {error ? (
        <p id={`${id}-note`} className="mt-1.5 text-sm text-bad">{error}</p>
      ) : (
        hint && <p id={`${id}-note`} className="mt-1.5 text-sm text-g500">{hint}</p>
      )}
    </div>
  );
}

const described = (id: string, p: FieldProps) => ({
  id,
  'aria-invalid': p.error ? true : undefined,
  'aria-describedby': p.error || p.hint ? `${id}-note` : undefined,
});

export function TextField({ label, hint, error, className = '', ...rest }: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <Shell id={id} label={label} hint={hint} error={error}>
      <input {...described(id, { label, hint, error })} className={`${control} h-11 ${className}`} {...rest} />
    </Shell>
  );
}

export function TextArea({ label, hint, error, ...rest }: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <Shell id={id} label={label} hint={hint} error={error}>
      <textarea {...described(id, { label, hint, error })} rows={4} className={`${control} py-2.5 leading-relaxed`} {...rest} />
    </Shell>
  );
}

export function SelectField({ label, hint, error, children, ...rest }: FieldProps & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId();
  return (
    <Shell id={id} label={label} hint={hint} error={error}>
      <select {...described(id, { label, hint, error })} className={`${control} select h-11`} {...rest}>{children}</select>
    </Shell>
  );
}

export function Checkbox({ label, count, ...rest }: { label: ReactNode; count?: number } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex min-h-10 cursor-pointer items-center gap-3 text-[15px] hover:text-ink has-disabled:cursor-default has-disabled:text-g400">
      <input type="checkbox" className="h-[18px] w-[18px] shrink-0 accent-ink" {...rest} />
      <span className="flex-1">{label}</span>
      {count !== undefined && <span className="text-sm text-g500 tabular-nums">{count}</span>}
    </label>
  );
}
