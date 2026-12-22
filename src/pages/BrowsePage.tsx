import { useSearchParams } from 'react-router-dom';
import { Listing } from '@/components/Listing';

export default function BrowsePage() {
  const [params] = useSearchParams();
  const q = params.get('q');
  return (
    <div className="wrap pt-8 pb-20 md:pt-12 md:pb-28">
      <h1 className="mb-7 text-[32px] leading-tight break-words md:mb-10 md:text-[44px]">{q ? `Results for “${q}”` : 'Browse the marketplace'}</h1>
      <Listing />
    </div>
  );
}
