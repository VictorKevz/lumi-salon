import { Metadata } from "next";
import en from "../../messages/en.json";
import ua from "../../messages/ua.json";
import dynamic from "next/dynamic";
import { Messages } from "@/lib/header";

type Params = {
  params: { locale?: string };
};

function isPromise<T>(value: T | Promise<T>): value is Promise<T> {
  return typeof value === "object" && value !== null && "then" in value;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const resolvedParams = isPromise(params) ? await params : params;
  const locale = resolvedParams.locale || "ua";
  let t: Messages;
  if (locale === "ua") t = ua as Messages;
  else t = en as Messages;
  return {
    title: `${t["hero.title"]} | Lumi Salon`,
    description: t["hero.subtitle"],
    openGraph: {
      title: `${t["hero.title"]} | Lumi Salon`,
      description: t["hero.subtitle"],
      url: `https://lumisalon.fi/${locale}`,
      siteName: "Lumi Salon",
      locale: locale,
      type: "website",
    },
  };
}

const HomeClient = dynamic(() => import("./HomeClient"), {
  ssr: true,
  loading: () => (
    <div className="min-h-screen center">
      <p className="sr-only">Loading Lumi Salon website...</p>
    </div>
  ),
});

export default async function Page({ params }: Params) {
  const resolvedParams = isPromise(params) ? await params : params;
  const locale = resolvedParams?.locale || "ua";
  let messages: Messages;
  if (locale === "ua") messages = ua as Messages;
  else messages = en as Messages;
  return <HomeClient messages={messages} />;
}
