import Link from "next/link";
import { FolderKanban } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { listAllProjects } from "@/lib/db";
import {
  formatDate,
  PROJECT_STATUS_LABELS,
} from "@/lib/format";

export default async function AdminProjectsPage() {
  await requireAdmin();
  const projects = listAllProjects();

  return (
    <>
      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">Работа студии</p>
          <h1>Проекты</h1>
          <p>Все активные и завершённые проекты клиентов. Статус, этапы и документы обновляются в карточке проекта.</p>
        </div>
      </div>

      <section className="panel" aria-label="Список проектов">
        {projects.length === 0 ? (
          <div className="empty-state">
            <FolderKanban aria-hidden="true" />
            <h2>Проектов пока нет</h2>
            <p>Откройте клиента и создайте для него первый проект.</p>
            <Link href="/admin/clients" className="btn btn--blue">Перейти к клиентам</Link>
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Проект</th>
                  <th>Клиент</th>
                  <th>Этап</th>
                  <th>Готовность</th>
                  <th>Статус</th>
                  <th>Обновлён</th>
                  <th><span className="sr-only">Действия</span></th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id}>
                    <td><strong>{project.name}</strong></td>
                    <td>
                      <Link className="text-link" href={`/admin/clients/${project.user_id}`}>{project.user_name}</Link>
                    </td>
                    <td>{project.stage}</td>
                    <td>{project.progress}%</td>
                    <td><span className={`status-badge status-badge--${project.status}`}>{PROJECT_STATUS_LABELS[project.status] ?? project.status}</span></td>
                    <td>{formatDate(project.updated_at, { short: true })}</td>
                    <td><Link className="text-link" href={`/admin/projects/${project.id}`}>Открыть</Link></td>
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
