import { ImageUp, Plus } from 'lucide-react';
import { useState, type SubmitEvent } from 'react';
import { AdminHead, DataTable, slugify, StateTag, TableSearch, Tabs, uniqueKey } from '@/components/AdminKit';
import { Button } from '@/components/Button';
import { focusFirstError, SelectField, TextArea, TextField } from '@/components/Form';
import { Picture } from '@/components/Picture';
import { Sheet } from '@/components/Sheet';
import { bestOffer } from '@/data/catalog';
import { formatMoney } from '@/data/format';
import type { CategoryId } from '@/data/types';
import { useAdmin, type AdminProduct } from '@/hooks/useAdmin';

type View = 'active' | 'archived';

function ProductForm({ product, onDone }: { product: AdminProduct | null; onDone: () => void }) {
  const { products, categories, games, save, remove } = useAdmin();
  const [image, setImage] = useState(product?.images[0]?.src ?? '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirming, setConfirming] = useState(false);
  const offer = product && bestOffer(product);

  const submit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (k: string) => String(data.get(k) ?? '').trim();
    const price = Number(text('price'));
    const stock = Number(text('stock'));
    const next: Record<string, string> = {};
    if (!text('name')) next.name = 'Enter a name.';
    if (!text('price') || !(price > 0)) next.price = 'Enter a price above 0.';
    if (!text('stock') || !Number.isInteger(stock) || stock < 0) next.stock = 'Enter a whole number, 0 or more.';
    setErrors(next);
    if (Object.keys(next).length) return focusFirstError(e.currentTarget);

    const slug = product?.slug ?? uniqueKey(slugify(`${text('game')} ${text('name')}`), products.map((p) => p.slug));
    save(
      'products',
      {
        slug,
        name: text('name'),
        gameSlug: text('game'),
        categoryId: text('category') as CategoryId,
        summary: text('summary'),
        description: product?.description ?? [text('summary')],
        images: image ? [{ src: image, alt: '' }, ...(product?.images.slice(1) ?? [])] : [],
        specs: product?.specs ?? [],
        offers: [{ id: offer?.id ?? `${slug}:store`, sellerId: offer?.sellerId ?? 'store', price: Math.round(price * 100), stock }],
        maxPerOrder: product?.maxPerOrder ?? 1,
        featured: data.get('featured') === 'on',
        addedAt: product?.addedAt ?? new Date().toISOString().slice(0, 10),
        archived: product?.archived ?? false,
      },
      product?.slug,
    );
    onDone();
  };

  return (
    <form noValidate onSubmit={submit} className="space-y-5">
      <div className="flex items-center gap-4">
        <Picture key={image} src={image} alt="" className="h-24 w-24 rounded-control object-cover" />
        <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-control px-4 text-[15px] font-medium ring-1 ring-g300 ring-inset focus-within:ring-2 focus-within:ring-accent hover:bg-g50">
          <ImageUp size={17} aria-hidden="true" />
          Choose image
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) setImage(URL.createObjectURL(file));
            }}
          />
        </label>
      </div>
      <TextField name="name" label="Name" defaultValue={product?.name} error={errors.name} />
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField name="game" label="Game" defaultValue={product?.gameSlug}>
          {games.filter((g) => g.status === 'open' || g.slug === product?.gameSlug).map((g) => <option key={g.slug} value={g.slug}>{g.name}</option>)}
        </SelectField>
        <SelectField name="category" label="Category" defaultValue={product?.categoryId}>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </SelectField>
        <TextField name="price" label="Price (USD)" type="number" min="0" step="0.01" inputMode="decimal" defaultValue={offer ? (offer.price / 100).toFixed(2) : ''} error={errors.price} />
        <TextField name="stock" label="Stock" type="number" min="0" step="1" inputMode="numeric" defaultValue={offer?.stock ?? ''} error={errors.stock} />
      </div>
      <TextArea name="summary" label="Short description" rows={3} defaultValue={product?.summary} />
      <label className="flex min-h-10 cursor-pointer items-center gap-3 text-[15px]">
        <input type="checkbox" name="featured" defaultChecked={product?.featured} className="h-[18px] w-[18px] accent-ink" />
        Feature on the homepage
      </label>
      <div className="flex flex-wrap gap-2.5 border-t border-g200 pt-5">
        <Button type="submit">{product ? 'Save changes' : 'Create product'}</Button>
        {product && (
          <>
            <Button
              variant="secondary"
              onClick={() => {
                save('products', { ...product, archived: !product.archived }, product.slug);
                onDone();
              }}
            >
              {product.archived ? 'Restore' : 'Archive'}
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (!confirming) return setConfirming(true);
                remove('products', product.slug);
                onDone();
              }}
            >
              {confirming ? 'Confirm delete' : 'Delete'}
            </Button>
          </>
        )}
      </div>
    </form>
  );
}

export default function ProductsPage() {
  const { products, games, categories } = useAdmin();
  const [q, setQ] = useState('');
  const [view, setView] = useState<View>('active');
  const [editing, setEditing] = useState<AdminProduct | 'new' | null>(null);
  const gameName = (slug: string) => games.find((g) => g.slug === slug)?.name ?? slug;
  const rows = products.filter((p) => p.archived === (view === 'archived') && `${p.name} ${gameName(p.gameSlug)}`.toLowerCase().includes(q.trim().toLowerCase()));
  const close = () => setEditing(null);

  return (
    <>
      <AdminHead title="Products" action={<Button onClick={() => setEditing('new')}><Plus size={17} aria-hidden="true" />Add product</Button>} />
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <TableSearch value={q} onChange={setQ} label="Search products" />
        <Tabs label="Show" value={view} onChange={setView} options={[['active', 'Active'], ['archived', 'Archived']]} />
      </div>
      <DataTable
        label="Products"
        rows={rows}
        rowKey={(p) => p.slug}
        onOpen={setEditing}
        openLabel={(p) => `Edit ${p.name}, ${gameName(p.gameSlug)}`}
        empty={view === 'archived' ? 'No archived products.' : 'No products match.'}
        columns={[
          {
            head: 'Product',
            cell: (p) => (
              <span className="flex items-center gap-3">
                <Picture key={p.images[0]?.src} src={p.images[0]?.src ?? ''} alt="" className="h-11 w-11 shrink-0 rounded-lg object-cover" />
                <span className="min-w-0"><span className="block font-medium">{p.name}</span><span className="block text-sm text-g500">{gameName(p.gameSlug)}</span></span>
              </span>
            ),
          },
          { head: 'Category', cell: (p) => categories.find((c) => c.id === p.categoryId)?.name, minor: true },
          { head: 'Featured', cell: (p) => (p.featured ? <StateTag on>Yes</StateTag> : <span className="text-g500">No</span>), minor: true },
          { head: 'Stock', cell: (p) => <span className={bestOffer(p).stock === 0 ? 'text-bad' : ''}>{bestOffer(p).stock}</span>, align: 'right' },
          { head: 'Price', cell: (p) => formatMoney(bestOffer(p).price), align: 'right' },
        ]}
      />
      <Sheet open={editing !== null} onClose={close} title={editing === 'new' ? 'Add product' : 'Edit product'} wide>
        {editing !== null && <ProductForm product={editing === 'new' ? null : editing} onDone={close} />}
      </Sheet>
    </>
  );
}
