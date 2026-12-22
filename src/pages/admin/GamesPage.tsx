import { Plus } from 'lucide-react';
import { useState, type SubmitEvent } from 'react';
import { AdminHead, DataTable, slugify, StateTag, uniqueKey } from '@/components/AdminKit';
import { Button } from '@/components/Button';
import { SelectField, TextArea, TextField } from '@/components/Form';
import { Picture } from '@/components/Picture';
import { Sheet } from '@/components/Sheet';
import type { Game } from '@/data/types';
import { useAdmin } from '@/hooks/useAdmin';

export default function GamesPage() {
  const { games, products, save } = useAdmin();
  const [editing, setEditing] = useState<Game | 'new' | null>(null);
  const [error, setError] = useState('');
  const current = editing === 'new' ? null : editing;
  const open = (g: Game | 'new' | null) => {
    setError('');
    setEditing(g);
  };

  const submit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (k: string) => String(data.get(k)).trim();
    if (!text('name')) return setError('Enter a name.');
    save(
      'games',
      {
        ...(current ?? { slug: uniqueKey(slugify(text('name')), games.map((g) => g.slug)), image: '', tagline: '', sample: true }),
        name: text('name'),
        genre: text('genre'),
        publisher: text('publisher') || undefined,
        description: text('description'),
        status: text('status') === 'open' ? 'open' : 'closed',
      },
      current?.slug,
    );
    open(null);
  };

  return (
    <>
      <AdminHead title="Games" action={<Button onClick={() => open('new')}><Plus size={17} aria-hidden="true" />Add game</Button>} />
      <DataTable
        label="Games"
        rows={games}
        rowKey={(g) => g.slug}
        onOpen={open}
        openLabel={(g) => `Edit ${g.name}`}
        columns={[
          {
            head: 'Game',
            cell: (g) => (
              <span className="flex items-center gap-3">
                <Picture src={g.image} alt="" sizes="70px" className="h-11 w-16 shrink-0 rounded-lg object-cover" />
                <span><span className="block font-medium">{g.name}</span><span className="block text-sm text-g500">{g.genre}</span></span>
              </span>
            ),
          },
          { head: 'Publisher', cell: (g) => g.publisher ?? 'Sample title', minor: true },
          { head: 'Products', cell: (g) => products.filter((p) => p.gameSlug === g.slug && !p.archived).length, align: 'right', minor: true },
          { head: 'Listings', cell: (g) => <StateTag on={g.status === 'open'}>{g.status === 'open' ? 'Open' : 'Closed'}</StateTag> },
        ]}
      />
      <Sheet open={editing !== null} onClose={() => open(null)} title={current ? 'Edit game' : 'Add game'} wide>
        <form noValidate onSubmit={submit} className="space-y-5">
          <TextField name="name" label="Name" defaultValue={current?.name} error={error} />
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField name="genre" label="Genre" defaultValue={current?.genre} />
            <TextField name="publisher" label="Publisher" defaultValue={current?.publisher} />
          </div>
          <TextArea name="description" label="Description" defaultValue={current?.description} />
          <SelectField name="status" label="Listings" defaultValue={current?.status ?? 'closed'} hint="Open a game only after its publisher’s terms, or a written agreement, allow resale.">
            <option value="closed">Closed</option>
            <option value="open">Open</option>
          </SelectField>
          <Button type="submit">{current ? 'Save changes' : 'Create game'}</Button>
        </form>
      </Sheet>
    </>
  );
}
