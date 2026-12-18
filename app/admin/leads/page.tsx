import Link from "next/link";
import { Inbox } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { listLeads } from "@/lib/db";
import {
  formatDate,
  isLeadStatus,
  LEAD_STATUS_LABELS,
  LEAD_STATUS_OPTIONS,
  serviceLabel,
} from "@/lib/format";
import type { LeadStatus } from "@/lib/db";

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const raw = typeof params.status === "string" ? params.status : "";
  const status = isLeadStatus(raw) ? raw : "";
  const leads = listLeads(status as LeadStatus | "");
  const allLeads = status ? listLeads("") : leads;
  const counts = LEAD_STATUS_OPTIONS.map((option) => ({
    ...option,
    count: allLeads.filter((lead) => lead.status === option.value).length,
  }));

  return (
    <>
      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">Обращения</p>
          <h1>Заявки</h1>
          <p>Все входящие обращения с сайта, из брифа и из личных кабинетов клиентов.</p>
        </div>
      </div>

      <nav className="admin-tabs" aria-label="Фильтр заявок по статусу">
        <Link href="/admin/leads" className={!status ? "is-active" : ""}>Все <span>{allLeads.length}</span></Link>
        {counts.map((option) => (
          <Link
            key={option.value}
            href={`/admin/leads?status=${option.value}`}
            className={status === option.value ? "is-active" : ""}
          >
            {option.label} <span>{option.count}</span>
          </Link>
        ))}
      </nav>

      <section className="panel" aria-label="Список заявок">
        {leads.length === 0 ? (
          <div className="empty-state">
            <Inbox aria-hidden="true" />
            <h2>В этой выборке заявок нет</h2>
            <p>Попробуйте выбрать другой статус или откройте все заявки.</p>
            <Link href="/admin/leads" className="btn btn--ghost">Все заявки</Link>
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Клиент</th>
                  <th>Контакт</th>
                  <th>Направление</th>
                  <th>Статус</th>
                  <th>Создана</th>
                  <th><span className="sr-only">Действия</span></th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id}>
                    <td>
                      <strong>{lead.name}</strong>
                      <small>{lead.public_id}</small>
                    </td>
                    <td>{lead.contact}</td>
                    <td>{serviceLabel(lead.service)}</td>
                    <td><span className={`status-badge status-badge--${lead.status}`}>{LEAD_STATUS_LABELS[lead.status]}</span></td>
                    <td>{formatDate(lead.created_at, { short: true })}</td>
                    <td>
                      <Link className="text-link" href={`/admin/leads/${lead.id}`}>Открыть</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
