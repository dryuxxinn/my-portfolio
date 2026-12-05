import type { Metadata } from "next";
import Script from "next/script";
import "@/styles/home.css";
import "@/styles/project.css";
import "@/styles/contact.css";
import "@/styles/project-details.css";

export const metadata: Metadata = {
  title: "Bergas Ardiansyah - Cyber Security Network Engineer",
  description:
    "Saya adalah Mahasiswa CEP CCIT Fakultas Teknik Universitas Indonesia Jurusan Cyber Security yang memiliki minat besar dalam keamanan jaringan dan sistem. Berpengalaman dalam konfigurasi router, membangun dan mengelola local server berbasis Linux dan Windows Server, serta merancang topologi jaringan sesuai kebutuhan. Saya juga memiliki dasar penetration testing dan mendalami network forensic untuk mendeteksi ancaman siber dan menjaga keamanan data. Dengan keterampilan tersebut, saya terus mengembangkan diri untuk berkontribusi dalam menciptakan sistem yang aman dan andal.",
  keywords: [
    "Portfolio Network Administrator",
    "Junior network administrator",
    "bgasrdy",
    "Bergas Ardiansyah",
  ],
  icons: {
    icon: "/assets/img/favicon-16x16.png",
    apple: "/assets/img/apple-touch-icon.png",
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
        <link href="https://fonts.googleapis.com" rel="preconnect" />
        <link
          href="https://fonts.gstatic.com"
          rel="preconnect"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Raleway:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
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

        <Script
          src="/assets/vendor/bootstrap/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
        />
        <Script src="/assets/vendor/aos/aos.js" strategy="afterInteractive" />
        <Script
          src="/assets/vendor/typed.js/typed.umd.js"
          strategy="afterInteractive"
        />
        <Script
          src="/assets/vendor/swiper/swiper-bundle.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="/assets/vendor/glightbox/js/glightbox.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
