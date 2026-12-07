import MessagesManager from "@/modules/messages/components/MessagesManager";
import { getMessagesAdmin } from "@/modules/messages/repository";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const messages = await getMessagesAdmin();

  return (
    <div>
      <div className="mb-4">
        <h2 className="fw-bold text-white mb-1">Inbox Pesan Kontak</h2>
        <p className="text-secondary mb-0">
          Pesan yang dikirim pengunjung melalui form di halaman /contact.
        </p>
      </div>
      <MessagesManager messages={messages} />
    </div>
  );
}
