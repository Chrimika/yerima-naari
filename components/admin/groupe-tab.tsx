"use client";

import { useCallback, useEffect, useState } from "react";
import type { AdminFetch } from "@/components/admin/ui";

/** The invite link that buyers receive. It is kept in the database, not on the site. */
export function GroupeTab({ adminFetch }: { adminFetch: AdminFetch }) {
  const [current, setCurrent] = useState<string | null | undefined>(undefined);
  const [link, setLink] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const res = await adminFetch("/api/admin/groupe").catch(() => null);
    const data = await res?.json().catch(() => null);
    if (!res?.ok || !data) return setMessage(data?.error ?? "Chargement impossible.");
    setCurrent(data.url);
  }, [adminFetch]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    const res = await adminFetch("/api/admin/groupe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: link }),
    }).catch(() => null);
    const data = await res?.json().catch(() => null);
    setBusy(false);
    if (!res?.ok || !data) return setMessage(data?.error ?? "Enregistrement impossible.");
    setCurrent(data.url);
    setLink("");
    setMessage("Nouveau lien enregistré. Les prochains acheteurs le recevront.");
  };

  return (
    <div className="grid max-w-2xl gap-5">
      <div className="rounded-3xl border border-line bg-white p-5 sm:p-7">
        <h2 className="text-xl font-bold">Le lien du groupe WhatsApp</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Seules les personnes qui ont payé le reçoivent. Lien actuel :
        </p>
        <p className="mt-2 break-all rounded-2xl bg-sand px-4 py-3 font-semibold">
          {current === undefined ? "Chargement…" : (current ?? "Aucun lien enregistré")}
        </p>

        <form onSubmit={save} className="mt-5 grid gap-3">
          <label htmlFor="group-link" className="text-sm font-bold">
            Nouveau lien
          </label>
          <input
            id="group-link"
            type="url"
            required
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://chat.whatsapp.com/…"
            className="w-full rounded-2xl border-2 border-line bg-white px-4 py-3 outline-none focus:border-teal"
          />
          <button type="submit" disabled={busy} className="justify-self-start rounded-full bg-ink px-6 py-3 font-bold text-white disabled:opacity-50">
            Enregistrer
          </button>
          {message && <p role="status" className="text-sm font-semibold text-teal-dark">{message}</p>}
        </form>
      </div>

      <div className="rounded-3xl border-2 border-orange-light bg-white p-5 sm:p-7">
        <h2 className="text-xl font-bold">Pour que le paiement filtre vraiment</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          L&apos;ancien lien a circulé librement : tant qu&apos;il marche, on peut entrer sans payer.
        </p>
        <ol className="mt-4 grid list-decimal gap-2 pl-5 text-sm leading-relaxed">
          <li>Dans WhatsApp : ouvrez le groupe, « Inviter via un lien », puis « Réinitialiser le lien ».</li>
          <li>Copiez le nouveau lien et collez-le ci-dessus.</li>
          <li>Retirez l&apos;ancien lien de la bio TikTok, et mettez à la place l&apos;adresse de la page du groupe.</li>
          <li>Conseillé : dans le groupe, activez « Approuver les nouveaux membres ».</li>
        </ol>
      </div>
    </div>
  );
}
