import { Minus, Plus } from 'lucide-react';

interface Props {
  value: number;
  max: number;
  onChange: (value: number) => void;
  label: string;
}

const button = 'flex h-11 w-11 items-center justify-center rounded-control hover:bg-g100 disabled:text-g300 disabled:hover:bg-transparent';

export function QuantityStepper({ value, max, onChange, label }: Props) {
  return (
    <div role="group" aria-label={label} className="inline-flex items-center rounded-control ring-1 ring-g300 ring-inset">
      <button type="button" className={button} aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <Minus size={16} />
      </button>
      <span className="w-7 text-center text-[15px] font-medium tabular-nums" aria-live="polite">{value}</span>
      <button type="button" className={button} aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange(value + 1)}>
        <Plus size={16} />
      </button>
    </div>
  );
}
