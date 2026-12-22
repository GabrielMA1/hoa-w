import { NavLink } from 'react-router-dom';
import { Notice } from '@/components/Notices';
import { formatDate } from '@/data/format';
import { policies, type PolicyId } from '@/data/policies';
import { site } from '@/data/site';

export default function PolicyPage({ id }: { id: PolicyId }) {
  const policy = policies[id];
  return (
    <div className="wrap grid gap-x-20 gap-y-8 pt-8 pb-20 md:pt-12 md:pb-28 lg:grid-cols-[220px_1fr]">
      <nav aria-label="Policies" className="no-scrollbar flex gap-5 overflow-x-auto lg:sticky lg:top-24 lg:flex-col lg:gap-0 lg:self-start">
        {(Object.keys(policies) as PolicyId[]).map((p) => (
          <NavLink key={p} to={`/${p}`} className={({ isActive }) => `py-2 text-[15px] whitespace-nowrap ${isActive ? 'font-semibold' : 'text-g600 hover:text-ink'}`}>
            {policies[p].title}
          </NavLink>
        ))}
      </nav>
      <article className="max-w-[68ch]">
        <h1 className="text-[32px] leading-tight md:text-[44px]">{policy.title}</h1>
        <p className="mt-3 text-lg leading-relaxed text-g600">{policy.intro}</p>
        <Notice className="mt-6"><strong className="font-semibold">Draft, {formatDate(site.policyDraftDate)}.</strong> This text is a working draft. It has not been reviewed by a lawyer and is not legally binding.</Notice>
        {policy.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="text-[22px]">{s.heading}</h2>
            <div className="mt-3 space-y-3 text-[17px] leading-relaxed text-g600">
              {s.body.map((b) => <p key={b}>{b}</p>)}
              {s.list && <ul className="list-disc space-y-1.5 pl-5 marker:text-g400">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </div>
          </section>
        ))}
      </article>
    </div>
  );
}
