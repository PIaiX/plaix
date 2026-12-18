import Link from "next/link";
import { ArrowUpRight, FolderKanban, Inbox, UserRound, Users } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import {
  getDashboardCounts,
  latestLeads,
  listAllProjects,
} from "@/lib/db";
import {
  formatDate,
  LEAD_STATUS_LABELS,
  PROJECT_STATUS_LABELS,
} from "@/lib/format";

export default async function AdminHomePage() {
  await requireAdmin();
  const counts = getDashboardCounts();
  const leads = latestLeads(6);
  const projects = listAllProjects().slice(0, 5);

  return (
    <>
      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">Админ-панель</p>
          <h1>Обзор работы студии</h1>
          <p>Новые обращения, клиенты и проекты — всё, что требует внимания команды.</p>
        </div>
        <Link href="/admin/leads" className="btn btn--lime">
          Все заявки
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>

      <div className="stat-grid stat-grid--four">
        <Link href="/admin/leads?status=new" className="stat-card stat-card--link">
          <span><Inbox aria-hidden="true" />Новые заявки</span>
          <strong>{counts.newLeads}</strong>
          <small>всего {counts.allLeads}</small>
        </Link>
        <Link href="/admin/clients" className="stat-card stat-card--link">
          <span><Users aria-hidden="true" />Клиенты</span>
          <strong>{counts.clients}</strong>
          <small>учётных записей</small>
        </Link>
        <Link href="/admin/projects" className="stat-card stat-card--link">
          <span><FolderKanban aria-hidden="true" />Проекты</span>
          <strong>{counts.projects}</strong>
          <small>{counts.activeProjects} в работе</small>
        </Link>
        <Link href="/admin/clients" className="stat-card stat-card--link">
          <span><UserRound aria-hidden="true" />Команда</span>
          <strong>1</strong>
          <small>администратор</small>
        </Link>
      </div>

      <div className="dashboard-columns">
        <section className="panel" aria-labelledby="admin-latest-leads-title">
          <div className="panel__head">
            <h2 id="admin-latest-leads-title">Последние заявки</h2>
            <Link href="/admin/leads" className="text-link">Все заявки</Link>
          </div>
          {leads.length === 0 ? (
            <div className="empty-state empty-state--small">
              <Inbox aria-hidden="true" />
              <h3>Заявок пока нет</h3>
              <p>Когда посетитель отправит форму на сайте, заявка появится здесь.</p>
            </div>
          ) : (
            <ul className="admin-lead-list">
              {leads.map((lead) => (
                <li key={lead.id}>
                  <div>
                    <Link href={`/admin/leads/${lead.id}`}>{lead.name}</Link>
                    <span>{lead.contact}</span>
                    <small>{formatDate(lead.created_at)} · {lead.public_id}</small>
                  </div>
                  <span className={`status-badge status-badge--${lead.status}`}>{LEAD_STATUS_LABELS[lead.status]}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="panel" aria-labelledby="admin-projects-title">
          <div className="panel__head">
            <h2 id="admin-projects-title">Проекты</h2>
            <Link href="/admin/projects" className="text-link">Все проекты</Link>
          </div>
          {projects.length === 0 ? (
            <div className="empty-state empty-state--small">
              <FolderKanban aria-hidden="true" />
              <h3>Проектов пока нет</h3>
              <p>Создайте клиента, затем добавьте ему проект — он появится в кабинете клиента.</p>
              <Link href="/admin/clients" className="btn btn--ghost">К клиентам</Link>
            </div>
          ) : (
            <ul className="admin-project-list">
              {projects.map((project) => (
                <li key={project.id}>
                  <div>
                    <Link href={`/admin/projects/${project.id}`}>{project.name}</Link>
                    <span>{project.user_name} · {project.stage}</span>
                    <div className="progress-line"><i style={{ width: `${project.progress}%` }} /></div>
                  </div>
                  <div>
                    <strong>{project.progress}%</strong>
                    <span className={`status-badge status-badge--${project.status}`}>
                      {PROJECT_STATUS_LABELS[project.status] ?? project.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
