import { PayLinkClient } from '@/components/pay-link-client';

export default function PayPage({ searchParams }: { searchParams: { amount?: string; asset?: string; to?: string } }) {
  return <PayLinkClient amount={searchParams.amount || ''} asset={searchParams.asset || 'POL'} to={searchParams.to || ''} />;
}
