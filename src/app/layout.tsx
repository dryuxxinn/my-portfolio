import type { Metadata } from "next";
import Script from "next/script";
import { getProfileSettings } from "@/modules/profile/repository";
import "@/styles/home.css";
import "@/styles/project.css";
import "@/styles/contact.css";
import "@/styles/project-details.css";
import "@/styles/terminal.css";
import "@/styles/footer.css";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfileSettings();
  const title =
    profile.seo_title?.trim() ||
    `${profile.full_name} - ${profile.typed_roles[0] ?? "Cyber Security Network Engineer"}`;
  const description = profile.seo_description?.trim() || profile.hero_bio;

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
        "https://bgasrdy.my.id"
    ),
    title,
    description,
    keywords: [
      "Portfolio Network Administrator",
      "Cyber Security Engineer",
      "Network Engineer",
      profile.full_name,
    ],
    icons: {
      icon: "/assets/img/favicon-16x16.png",
      apple: "/assets/img/apple-touch-icon.png",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com" rel="preconnect" />
        <link
          href="https://fonts.gstatic.com"
          rel="preconnect"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=Poppins:wght@400;500;600;700;800&family=Raleway:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="/assets/vendor/bootstrap/css/bootstrap.min.css"
          rel="stylesheet"
        />
        <link
          href="/assets/vendor/bootstrap-icons/bootstrap-icons.css"
          rel="stylesheet"
        />
        <link href="/assets/vendor/aos/aos.css" rel="stylesheet" />
        <link
          href="/assets/vendor/swiper/swiper-bundle.min.css"
          rel="stylesheet"
        />
        <link
          href="/assets/vendor/glightbox/css/glightbox.min.css"
          rel="stylesheet"
        />
        <link href="/assets/css/main.css" rel="stylesheet" />
      </head>
      <body className="index-page" suppressHydrationWarning>
        {children}

        <Script src="/assets/vendor/aos/aos.js" strategy="afterInteractive" />
        <Script
          src="/assets/vendor/glightbox/js/glightbox.min.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
