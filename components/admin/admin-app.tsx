"use client";

import { useCallback, useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
import { LogOut } from "lucide-react";
import { InscritsTab } from "@/components/admin/inscrits-tab";
import { VisitesTab } from "@/components/admin/visites-tab";
import { RetraitsTab } from "@/components/admin/retraits-tab";
import { GroupeTab } from "@/components/admin/groupe-tab";
import { Chip, type AdminFetch } from "@/components/admin/ui";
import { clientAuth, firebaseReady, googleProvider } from "@/lib/firebase-client";
import { ADMIN_DEVICE_KEY } from "@/lib/analytics";

function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto mt-10 max-w-md rounded-[2rem] border border-line bg-white p-8 text-center">
      <h2 className="text-2xl font-bold">{title}</h2>
      <div className="mt-4 text-muted">{children}</div>
    </div>
  );
}

/** Keeps Firebase's error code in the message, so a failed sign-in can be diagnosed. */
function signInMessage(error: unknown) {
  const code = (error as { code?: string })?.code ?? "erreur inconnue";
  if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
    return `La fenêtre Google s'est fermée avant la fin. Réessayez dans Chrome ou Safari. (${code})`;
  }
  if (code === "auth/popup-blocked") {
    return `Le navigateur a bloqué la fenêtre Google. Ouvrez cette page dans Chrome ou Safari. (${code})`;
  }
  return `La connexion n'a pas abouti. Réessayez dans Chrome ou Safari. (${code})`;
}

/**
 * The admin space. The page only hides the tools: the real check is made by
 * every /api/admin/* route on the signed-in Google account.
 */
export function AdminApp() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [access, setAccess] = useState<{ uid: string; ok: boolean; error?: string } | null>(null);
  const [tab, setTab] = useState<"inscrits" | "visites" | "retraits" | "groupe">("inscrits");
  /** Withdrawal requests waiting, shown on the tab. */
  const [waiting, setWaiting] = useState(0);
  const [signInError, setSignInError] = useState("");

  useEffect(() => {
    if (!firebaseReady) return;
    return onAuthStateChanged(clientAuth(), setUser);
  }, []);

  const adminFetch = useCallback<AdminFetch>(async (path, init = {}) => {
    const token = await clientAuth().currentUser?.getIdToken();
    return fetch(path, { ...init, cache: "no-store", headers: { ...init.headers, Authorization: `Bearer ${token}` } });
  }, []);

  useEffect(() => {
    if (!user) return;
    let stopped = false;
    adminFetch("/api/admin/retraits")
      .then(async (res) => {
        const data = res.status === 401 ? null : await res.json().catch(() => null);
        if (stopped) return;
        if (res.ok) setWaiting(data?.withdrawals?.filter((w: { status: string }) => w.status === "pending").length ?? 0);
        setAccess({
          uid: user.uid,
          ok: res.ok,
          error: res.ok || res.status === 401 ? undefined : (data?.error ?? "Le serveur ne répond pas correctement."),
        });
        // Don't count the admin's own visits.
        if (res.ok) localStorage.setItem(ADMIN_DEVICE_KEY, "1");
      })
      .catch(() => !stopped && setAccess({ uid: user.uid, ok: false, error: "Connexion impossible." }));
    return () => {
      stopped = true;
    };
  }, [user, adminFetch]);

  if (!firebaseReady) {
    return (
      <Notice title="Pas encore configuré">
        <p>La connexion à la base de données n&apos;est pas encore en place.</p>
      </Notice>
    );
  }
  if (user === undefined) return <p className="text-muted">Chargement…</p>;

  if (!user) {
    return (
      <Notice title="Espace administrateur">
        <p>Connectez-vous avec un compte Google autorisé.</p>
        <button
          type="button"
          onClick={() => {
            setSignInError("");
            signInWithPopup(clientAuth(), googleProvider()).catch((error) => setSignInError(signInMessage(error)));
          }}
          className="mt-6 w-full rounded-full bg-ink px-6 py-3.5 font-bold text-white"
        >
          Se connecter avec Google
        </button>
        {signInError && <p role="alert" className="mt-4 text-sm text-red-800">{signInError}</p>}
      </Notice>
    );
  }

  const checked = access?.uid === user.uid ? access : null;
  const logout = (
    <button type="button" onClick={() => signOut(clientAuth())} className="inline-flex items-center gap-2 rounded-full border-2 border-line bg-white px-4 py-2 text-sm font-semibold">
      <LogOut className="h-4 w-4" />
      Se déconnecter
    </button>
  );

  if (!checked) return <p className="text-muted">Vérification de votre accès…</p>;
  if (!checked.ok) {
    return (
      <Notice title={checked.error ? "Un problème est survenu" : "Accès refusé"}>
        <p>{checked.error ?? `Le compte ${user.email} n'a pas accès à cet espace.`}</p>
        <div className="mt-6">{logout}</div>
      </Notice>
    );
  }

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <Chip active={tab === "inscrits"} onClick={() => setTab("inscrits")}>Inscrits</Chip>
        <Chip active={tab === "visites"} onClick={() => setTab("visites")}>Visites</Chip>
        <Chip active={tab === "retraits"} onClick={() => setTab("retraits")}>
          Retraits
          {waiting > 0 && <span className="ml-2 rounded-full bg-orange-light px-2 py-0.5 text-xs text-white">{waiting}</span>}
        </Chip>
        <Chip active={tab === "groupe"} onClick={() => setTab("groupe")}>Groupe</Chip>
        <span className="ml-auto">{logout}</span>
      </div>
      {tab === "inscrits" && <InscritsTab adminFetch={adminFetch} />}
      {tab === "visites" && <VisitesTab adminFetch={adminFetch} />}
      {tab === "retraits" && <RetraitsTab adminFetch={adminFetch} onPending={setWaiting} />}
      {tab === "groupe" && <GroupeTab adminFetch={adminFetch} />}
    </div>
  );
}
