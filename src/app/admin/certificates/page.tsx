import CertificatesManager from "@/modules/certificates/components/CertificatesManager";
import { getCertificates } from "@/modules/certificates/repository";

export const dynamic = "force-dynamic";

export default async function AdminCertificatesPage() {
  const certificates = await getCertificates();

  return (
    <div>
      <div className="mb-4">
        <h2 className="fw-bold text-white mb-1">Certificates</h2>
        <p className="text-secondary mb-0">
          Kelola sertifikat kategori Course, Workshop, dan Volunteer di halaman
          About.
        </p>
      </div>
      <CertificatesManager certificates={certificates} />
    </div>
  );
}
