import localFont from "next/font/local";
import "./globals.css";
import SiteNav from "@/components/SiteNav";
import Snow from "@/components/Snow";

const atkynsonMono = localFont({
  src: "../../public/AtkynsonMonoNerdFontMono-Regular.otf",
  variable: "--font-atkynson-mono",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-black">
      <body className="bg-black">
        <Snow />
        {/* everything else sits above the snow */}
        <div className="relative z-10">
          <SiteNav />
          {children}
        </div>
      </body>
    </html>
  );
}
