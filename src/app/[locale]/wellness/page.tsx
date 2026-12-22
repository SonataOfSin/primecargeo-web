import { ServiceRoute, serviceMetadata } from "@/components/ServiceRoute";
import { LOCALES } from "@/lib/i18n";

export const revalidate = 3600;

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: Props) {
  return serviceMetadata("wellness", params);
}

export default function WellnessPage({ params }: Props) {
  return <ServiceRoute slug="wellness" params={params} />;
}
