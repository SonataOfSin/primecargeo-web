import { ServiceRoute, serviceMetadata } from "@/components/ServiceRoute";
import { LOCALES } from "@/lib/i18n";

export const revalidate = 3600;

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: Props) {
  return serviceMetadata("delegations", params);
}

export default function DelegationsPage({ params }: Props) {
  return <ServiceRoute slug="delegations" params={params} />;
}
