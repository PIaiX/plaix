import Link from "next/link";
import { ArrowUpRight, FileText, FolderKanban, Inbox, Plus } from "lucide-react";
import { requireUser } from "@/lib/auth";
import {
  listDocumentsForUser,
  listLeadsForUser,
  listProjectsForUser,
} from "@/lib/db";
import {
  formatDate,
  LEAD_STATUS_LABELS,
  PROJECT_STATUS_LABELS,
  serviceLabel,
} from "@/lib/format";

export default async function CabinetHomePage() {
  const user = await requireUser();
  const projects = listProjectsForUser(user.id);
  const leads = listLeadsForUser(user.id);
  const documents = listDocumentsForUser(user.id);
  const activeProjects = projects.filter((project) => project.status === "active");
  const firstName = user.name.split(/\s+/)[0] || user.name;

  return (
    <>
      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">Личный кабинет</p>
          <h1>Здравствуйте, {firstName}</h1>
          <p>Здесь собрано всё, что происходит с вашими проектами и обращениями в Plaix.</p>
        </div>
        <Link href="/cabinet/requests/new" className="btn btn--lime">
          <Plus aria-hidden="true" />
          Новая заявка
        </Link>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <span><FolderKanban aria-hidden="true" />Проекты</span>
          <strong>{projects.length}</strong>
          <small>{activeProjects.length} в работе</small>
        </div>
        <div className="stat-card">
          <span><Inbox aria-hidden="true" />Заявки</span>
          <strong>{leads.length}</strong>
          <small>{leads.filter((lead) => lead.status === "new").length} новых</small>
        </div>
        <div className="stat-card">
          <span><FileText aria-hidden="true" />Документы</span>
          <strong>{documents.length}</strong>
          <small>по вашим проектам</small>
        </div>
      </div>

      <div className="dashboard-columns">
        <section className="panel" aria-labelledby="cabinet-projects-title">
          <div className="panel__head">
            <h2 id="cabinet-projects-title">Проекты</h2>
            {projects.length > 0 && <span className="panel__count">{projects.length}</span>}
          </div>

          {projects.length === 0 ? (
            <div className="empty-state">
              <FolderKanban aria-hidden="true" />
              <h3>Пока нет активных проектов</h3>
              <p>Когда менеджер заведёт проект в кабинете, здесь появится его статус, этапы и ближайшие шаги.</p>
              <Link href="/brief" className="text-link">Обсудить задачу</Link>
            </div>
          ) : (
            <div className="project-list">
              {projects.map((project) => (
                <Link href={`/cabinet/projects/${project.id}`} className="project-row" key={project.id}>
                  <div className="project-row__head">
                    <h3>{project.name}</h3>
                    <span className={`status-badge status-badge--${project.status}`}>
                      {PROJECT_STATUS_LABELS[project.status] ?? project.status}
                    </span>
                  </div>
                  {project.summary && <p>{project.summary}</p>}
                  <div className="progress-line" aria-label={`Готовность проекта: ${project.progress}%`}>
                    <i style={{ width: `${project.progress}%` }} />
                  </div>
                  <div className="project-row__meta">
                    <span>Этап: {project.stage}</span>
                    <span>{project.progress}%</span>
                    <span>Обновлён {formatDate(project.updated_at, { short: true })}</span>
                  </div>
                  {project.next_step && (
                    <p className="project-row__next"><strong>Следующий шаг:</strong> {project.next_step}</p>
                  )}
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="panel" aria-labelledby="cabinet-requests-title">
          <div className="panel__head">
            <h2 id="cabinet-requests-title">Последние заявки</h2>
            <Link href="/cabinet/requests" className="text-link">Все заявки</Link>
          </div>
          {leads.length === 0 ? (
            <div className="empty-state empty-state--small">
              <Inbox aria-hidden="true" />
              <h3>Заявок пока нет</h3>
              <p>Если появится новая задача или вопрос — создайте заявку прямо в кабинете.</p>
              <Link href="/cabinet/requests/new" className="btn btn--ghost">Создать заявку</Link>
            </div>
          ) : (
            <ul className="request-list">
              {leads.slice(0, 4).map((lead) => (
                <li key={lead.id}>
                  <div>
                    <span className="request-service">{serviceLabel(lead.service)}</span>
                    <p>{lead.message || "Заявка без описания"}</p>
                    <small>{formatDate(lead.created_at, { short: true })} · {lead.public_id}</small>
                  </div>
                  <span className={`status-badge status-badge--${lead.status}`}>{LEAD_STATUS_LABELS[lead.status]}</span>
                </li>
              ))}
            </ul>
          )}
          {leads.length > 0 && (
            <Link href="/cabinet/requests/new" className="text-link panel__link">
              Новая заявка
              <ArrowUpRight aria-hidden="true" />
            </Link>
          )}
        </section>
      </div>
    </>
  );
}
