import Header from "@/components/public/Header";
import VendorInit from "@/components/public/VendorInit";
import { profileSettings } from "@/data/portfolio";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div className="bg-glow orb-1"></div>
      <div className="bg-glow orb-2"></div>

      <Header profile={profileSettings} />

      {children}

      <a
        href="#"
        id="scroll-top"
        className="scroll-top d-flex align-items-center justify-content-center"
        aria-label="Scroll to top"
      >
        <i className="bi bi-arrow-up-short"></i>
      </a>

      <VendorInit />
    </>
  );
}
