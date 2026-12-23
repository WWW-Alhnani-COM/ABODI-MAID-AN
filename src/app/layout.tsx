import type { Metadata } from "next";
import "./globals.css";
const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: { default: "ميدان عبودي | ABODI MAIDAN", template: "%s | ميدان عبودي" },
  description: "أنشئ مواقع تجريبية، اختبر أفكارك، وعاين تجارب الويب في مساحة عمل واحدة.",
  applicationName: "ABODI MAIDAN",
  openGraph: { title: "ميدان عبودي | ABODI MAIDAN", description: "مساحة ذكية لبناء نماذج المواقع وتجربة أفكار الويب.", siteName: "ABODI MAIDAN", type: "website" }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
