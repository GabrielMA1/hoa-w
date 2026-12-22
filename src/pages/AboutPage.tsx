import { ButtonLink } from '@/components/Button';
import { asset } from '@/data/site';

export default function AboutPage() {
  return (
    <>
      <div className="wrap pt-8 md:pt-16">
        <h1 className="max-w-[17ch] text-[40px] leading-[1.04] tracking-[-0.04em] md:text-[68px]">A marketplace that checks the rules first</h1>
      </div>
      <img src={asset('assets/brand/hall-wide.webp')} alt="A pale hall of arched alcoves, each holding a product" width={2400} height={1000} className="mt-10 h-64 w-full object-cover object-right md:mt-14 md:h-[440px]" />
      <div className="wrap grid gap-10 pt-14 pb-20 md:pt-20 md:pb-28 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <h2 className="text-[26px] leading-tight md:text-[34px]">What HallOfAccs is</h2>
        <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed text-g600">
          <p>HallOfAccs is an online marketplace for digital gaming products: keys, gift cards, top-ups, in-game items, passes and coaching.</p>
          <p>Publishers set the terms for what can be resold, and those terms differ from game to game. We read them before a game opens for listings. Where a publisher says no, the game page says so and stays empty.</p>
          <p>Right now the store is a preview. The games with listings are made up, the products are samples, and checkout is off. You can still use search, filters and the cart to see how it will work.</p>
          <p>HallOfAccs is independent. It is not affiliated with, endorsed by or partnered with any game publisher.</p>
          <div className="flex flex-wrap gap-2.5 pt-3">
            <ButtonLink to="/browse">Browse the marketplace</ButtonLink>
            <ButtonLink to="/rules" variant="secondary">Marketplace rules</ButtonLink>
          </div>
        </div>
      </div>
    </>
  );
}
