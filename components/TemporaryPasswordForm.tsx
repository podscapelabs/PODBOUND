"use client";

import { useActionState, useState } from "react";
import {
  issueTemporaryPassword,
  type TemporaryPasswordState,
} from "@/app/admin/actions";
import styles from "./TemporaryPasswordForm.module.css";

const initialState: TemporaryPasswordState = { status: "idle", message: "" };

export function TemporaryPasswordForm({ targetId, email }: { targetId: string; email: string }) {
  const [state, formAction, pending] = useActionState(issueTemporaryPassword, initialState);
  const [copied, setCopied] = useState(false);

  async function copyPassword() {
    if (!state.password) return;
    await navigator.clipboard.writeText(state.password);
    setCopied(true);
  }

  return <div className={styles.control}>
    <div><span>Account recovery</span><p>Issue a one-time temporary password. The user must replace it immediately after signing in.</p></div>
    <form action={formAction} onSubmit={(event) => {
      setCopied(false);
      if (!window.confirm(`Issue a new temporary password for ${email}? Their current password will stop working immediately.`)) event.preventDefault();
    }}>
      <input type="hidden" name="targetId" value={targetId} />
      <button className="button secondary" disabled={pending}>{pending ? "Issuing…" : "Issue temporary password"}</button>
    </form>
    {state.message && <div className={`${styles.result} ${state.status === "error" ? styles.error : ""}`} role={state.status === "error" ? "alert" : "status"}>
      <p>{state.message}</p>
      {state.password && <div className={styles.passwordRow}><code>{state.password}</code><button type="button" className="button secondary" onClick={copyPassword}>{copied ? "Copied" : "Copy"}</button></div>}
    </div>}
  </div>;
}
