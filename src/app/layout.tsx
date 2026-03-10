import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import Script from "next/script";
import { Poppins } from 'next/font/google';

// Configure Poppins font
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
});


export const metadata: Metadata = {
  title: "Managed Office Spaces for Rent in India",
  description: "Join Gurgaon's most inspiring coworking community. Modern workspaces, flexible plans, and a thriving community of innovators, creators, and game-changers.",
  icons: {
    icon: "/favicon.ico"
  },
  keywords: "coworking space, Gurgaon, office space, virtual office, business center, startup workspace",
  authors: [{ name: "Launchwise" }],
  openGraph: {
    title: "Managed Office Spaces for Rent in India",
    description: "Join Gurgaon's most inspiring coworking community. Modern workspaces, flexible plans, and a thriving community.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0], j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src= 'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f); })(window,document,'script','dataLayer','GTM-KHT9SW32');`}</Script>
     
        {/* Zoho SalesIQ Snippet (widget loader) */}
        <Script id="zsiq-init" strategy="beforeInteractive">
        {`
          window.$zoho = window.$zoho || {};
          $zoho.salesiq = $zoho.salesiq || { ready: function(){} };
        `}
      </Script>

      {/* External Zoho widget */}
      <Script
        id="zsiqscript"
        src="https://salesiq.zohopublic.in/widget?wc=siq2c6884f2da0ea6c8bd5aaf40f3e04228fd606596d1d93c6afd5894cd9f577934"
        strategy="afterInteractive"
        defer
      />

      </head>
      <body
        className={`${poppins.variable} antialiased min-h-screen flex flex-col`}
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KHT9SW32"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
