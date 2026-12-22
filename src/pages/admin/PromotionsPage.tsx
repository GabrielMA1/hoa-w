import { Plus } from 'lucide-react';
import { useState, type SubmitEvent } from 'react';
import { AdminHead, DataTable, Switch } from '@/components/AdminKit';
import { Button } from '@/components/Button';
import { SelectField, TextField } from '@/components/Form';
import { Sheet } from '@/components/Sheet';
import { formatDate, formatMoney } from '@/data/format';
import type { Promotion } from '@/data/types';
import { useAdmin } from '@/hooks/useAdmin';

export default function PromotionsPage() {
  const { promotions, save, remove } = useAdmin();
  const [editing, setEditing] = useState<Promotion | 'new' | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const current = editing === 'new' ? null : editing;
  const open = (p: Promotion | 'new' | null) => {
    setErrors({});
    setEditing(p);
  };

  const submit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (k: string) => String(data.get(k)).trim();
    const kind = text('kind') === 'percent' ? 'percent' : 'amount';
    const code = text('code').toUpperCase();
    const value = Number(text('value'));
    const next: Record<string, string> = {};
    if (!/^[A-Z0-9]{3,20}$/.test(code)) next.code = 'Use 3 to 20 letters and numbers.';
    else if (promotions.some((p) => p.code === code && p.id !== current?.id)) next.code = 'This code already exists.';
    if (!(value > 0) || (kind === 'percent' && value > 100)) next.value = kind === 'percent' ? 'Enter a number from 1 to 100.' : 'Enter an amount above 0.';
    if (!text('startsAt')) next.startsAt = 'Choose a start date.';
    if (!text('endsAt') || text('endsAt') < text('startsAt')) next.endsAt = 'Choose an end date after the start.';
    setErrors(next);
    if (Object.keys(next).length) return;
    save(
      'promotions',
      { id: current?.id ?? crypto.randomUUID(), code, kind, value: kind === 'percent' ? value : Math.round(value * 100), startsAt: text('startsAt'), endsAt: text('endsAt'), active: current?.active ?? true },
      current?.id,
    );
    open(null);
  };

  return (
    <>
      <AdminHead title="Promotions" action={<Button onClick={() => open('new')}><Plus size={17} aria-hidden="true" />Add promotion</Button>} />
      <DataTable
        label="Promotions"
        rows={promotions}
        rowKey={(p) => p.id}
        onOpen={open}
        openLabel={(p) => `Edit ${p.code}`}
        empty="No promotions yet."
        columns={[
          { head: 'Code', cell: (p) => <span className="font-medium">{p.code}</span> },
          { head: 'Discount', cell: (p) => (p.kind === 'percent' ? `${p.value}%` : formatMoney(p.value)) },
          { head: 'Dates', cell: (p) => `${formatDate(p.startsAt)} to ${formatDate(p.endsAt)}`, minor: true },
          { head: 'On', cell: (p) => <span onClick={(e) => e.stopPropagation()}><Switch label={`Turn ${p.code} on`} checked={p.active} onChange={(active) => save('promotions', { ...p, active }, p.id)} /></span> },
        ]}
      />
      <Sheet open={editing !== null} onClose={() => open(null)} title={current ? 'Edit promotion' : 'Add promotion'}>
        <form noValidate onSubmit={submit} className="space-y-5">
          <TextField name="code" label="Code" defaultValue={current?.code} error={errors.code} autoComplete="off" />
          <div className="grid grid-cols-2 gap-4">
            <SelectField name="kind" label="Type" defaultValue={current?.kind}>
              <option value="percent">Percent off</option>
              <option value="amount">Amount off (USD)</option>
            </SelectField>
            <TextField name="value" label="Value" type="number" min="0" step="any" defaultValue={current ? (current.kind === 'percent' ? current.value : current.value / 100) : ''} error={errors.value} />
            <TextField name="startsAt" label="Starts" type="date" defaultValue={current?.startsAt} error={errors.startsAt} />
            <TextField name="endsAt" label="Ends" type="date" defaultValue={current?.endsAt} error={errors.endsAt} />
          </div>
          <div className="flex gap-2.5 pt-2">
            <Button type="submit">{current ? 'Save changes' : 'Create promotion'}</Button>
            {current && <Button variant="ghost" className="text-bad" onClick={() => { remove('promotions', current.id); open(null); }}>Delete</Button>}
          </div>
        </form>
      </Sheet>
    </>
  );
}
