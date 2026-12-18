export function Notice({ ok, error }: { ok?: string; error?: string }) {
  if (!ok && !error) return null;
  return (
    <div className={error ? "notice notice--error" : "notice notice--ok"} role={error ? "alert" : "status"}>
      {error ?? ok}
    </div>
  );
}
