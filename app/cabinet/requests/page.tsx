import Link from "next/link";
import { Inbox, Plus } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { listLeadsForUser } from "@/lib/db";
import {
  formatDate,
  LEAD_STATUS_LABELS,
  serviceLabel,
} from "@/lib/format";

export default async function CabinetRequestsPage() {
  const user = await requireUser();
  const leads = listLeadsForUser(user.id);

  return (
    <>
      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">Обращения</p>
          <h1>Мои заявки</h1>
          <p>История задач, вопросов и запросов на доработку — с текущими статусами.</p>
        </div>
        <Link href="/cabinet/requests/new" className="btn btn--lime">
          <Plus aria-hidden="true" />
          Новая заявка
        </Link>
      </div>

      <section className="panel" aria-label="Список заявок">
        {leads.length === 0 ? (
          <div className="empty-state">
            <Inbox aria-hidden="true" />
            <h2>Заявок пока нет</h2>
            <p>Создайте первую заявку — она появится здесь и у вашего менеджера.</p>
            <Link href="/cabinet/requests/new" className="btn btn--blue">Создать заявку</Link>
          </div>
        ) : (
          <div className="requests-table">
            {leads.map((lead) => (
              <article className="request-card" key={lead.id}>
                <div className="request-card__head">
                  <div>
                    <span className="request-service">{serviceLabel(lead.service)}</span>
                    <h2>{lead.message ? lead.message.split("\n")[0].slice(0, 110) : "Заявка без описания"}</h2>
                  </div>
                  <span className={`status-badge status-badge--${lead.status}`}>
                    {LEAD_STATUS_LABELS[lead.status]}
                  </span>
                </div>
                {lead.message && lead.message.split("\n").length > 1 && (
                  <p className="request-card__message">{lead.message}</p>
                )}
                <div className="request-card__meta">
                  <span>Номер: {lead.public_id}</span>
                  <span>Создана: {formatDate(lead.created_at)}</span>
                  <span>Обновлена: {formatDate(lead.updated_at)}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
