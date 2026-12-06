import { notFound, redirect } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";

export default function JourneyPage({ params }: { params: { lang: string } }) {
  if (!isLocale(params.lang)) notFound();
  redirect(`/${params.lang}/dimension/0d?journey=1`);
}
