import ProfileForm from "@/modules/profile/components/ProfileForm";
import { getProfileSettings } from "@/modules/profile/repository";

export const dynamic = "force-dynamic";

export default async function AdminProfilePage() {
  const profile = await getProfileSettings();

  return (
    <div>
      <div className="mb-4">
        <h2 className="fw-bold text-white mb-1">Profile, CV, &amp; Kontak</h2>
        <p className="text-secondary mb-0">
          Mengatur identitas utama di Home, Header, Footer, dan halaman Contact.
        </p>
      </div>
      <ProfileForm initialData={profile} />
    </div>
  );
}
