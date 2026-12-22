import { Plus } from 'lucide-react';
import { useState, type SubmitEvent } from 'react';
import { AdminHead, DataTable, slugify, Switch, uniqueKey } from '@/components/AdminKit';
import { Button } from '@/components/Button';
import { TextField } from '@/components/Form';
import { Picture } from '@/components/Picture';
import { Sheet } from '@/components/Sheet';
import { useAdmin, type AdminCategory } from '@/hooks/useAdmin';

export default function CategoriesPage() {
  const { categories, products, save, remove } = useAdmin();
  const [editing, setEditing] = useState<AdminCategory | 'new' | null>(null);
  const [error, setError] = useState('');
  const current = editing === 'new' ? null : editing;
  const count = (id: string) => products.filter((p) => p.categoryId === id && !p.archived).length;
  const open = (c: AdminCategory | 'new' | null) => {
    setError('');
    setEditing(c);
  };

  const submit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name')).trim();
    if (!name) return setError('Enter a name.');
    save(
      'categories',
      {
        id: current?.id ?? uniqueKey(slugify(name), categories.map((c) => c.id)),
        name,
        summary: String(data.get('summary')).trim(),
        image: current?.image ?? '',
        visible: current?.visible ?? true,
      },
      current?.id,
    );
    open(null);
  };

  return (
    <>
      <AdminHead title="Categories" action={<Button onClick={() => open('new')}><Plus size={17} aria-hidden="true" />Add category</Button>} />
      <DataTable
        label="Categories"
        rows={categories}
        rowKey={(c) => c.id}
        onOpen={open}
        openLabel={(c) => `Edit ${c.name}`}
        columns={[
          {
            head: 'Category',
            cell: (c) => (
              <span className="flex items-center gap-3">
                <Picture src={c.image} alt="" className="h-11 w-11 shrink-0 rounded-lg object-cover" />
                <span><span className="block font-medium">{c.name}</span><span className="block text-sm text-g500 max-md:hidden">{c.summary}</span></span>
              </span>
            ),
          },
          { head: 'Products', cell: (c) => count(c.id), align: 'right' },
          { head: 'Visible', cell: (c) => <span onClick={(e) => e.stopPropagation()}><Switch label={`Show ${c.name} in the store`} checked={c.visible} onChange={(visible) => save('categories', { ...c, visible }, c.id)} /></span> },
        ]}
      />
      <Sheet open={editing !== null} onClose={() => open(null)} title={current ? 'Edit category' : 'Add category'}>
        <form noValidate onSubmit={submit} className="space-y-5">
          <TextField name="name" label="Name" defaultValue={current?.name} error={error} />
          <TextField name="summary" label="Short description" defaultValue={current?.summary} />
          <div className="flex gap-2.5 pt-2">
            <Button type="submit">{current ? 'Save changes' : 'Create category'}</Button>
            {current && (
              <Button variant="ghost" className="text-bad" disabled={count(current.id) > 0} onClick={() => { remove('categories', current.id); open(null); }}>Delete</Button>
            )}
          </div>
          {current && count(current.id) > 0 && <p className="text-sm text-g500">Move or archive its products before deleting this category.</p>}
        </form>
      </Sheet>
    </>
  );
}
