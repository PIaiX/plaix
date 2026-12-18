import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Circle,
  ExternalLink,
  FileText,
  Flag,
  UserRound,
} from "lucide-react";
import { requireUser } from "@/lib/auth";
import {
  getProjectForUser,
  listDocuments,
  listMilestones,
} from "@/lib/db";
import {
  formatDate,
  formatDateInput,
  PROJECT_STATUS_LABELS,
} from "@/lib/format";

export default async function CabinetProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const projectId = Number(id);
  if (!Number.isInteger(projectId) || projectId <= 0) notFound();

  const user = await requireUser();
  const project = getProjectForUser(projectId, user.id);
  if (!project) notFound();

  const milestones = listMilestones(project.id);
  const documents = listDocuments(project.id);
  const doneCount = milestones.filter((item) => item.status === "done").length;

  return (
    <>
      <Link className="text-link dashboard-back" href="/cabinet">
        <ArrowLeft aria-hidden="true" />
        В личный кабинет
      </Link>

      <div className="dashboard-heading dashboard-heading--project">
        <div>
          <p className="eyebrow">Проект</p>
          <h1>{project.name}</h1>
          {project.summary && <p>{project.summary}</p>}
        </div>
        <span className={`status-badge status-badge--${project.status}`}>
          {PROJECT_STATUS_LABELS[project.status] ?? project.status}
        </span>
      </div>

      <div className="project-hero-panel">
        <div className="project-hero-panel__progress">
          <div className="panel__head">
            <h2>Готовность</h2>
            <strong>{project.progress}%</strong>
          </div>
          <div className="progress-line progress-line--large">
            <i style={{ width: `${project.progress}%` }} />
          </div>
          <p>Текущий этап: <strong>{project.stage}</strong></p>
        </div>
        <div className="project-next-step">
          <span><Flag aria-hidden="true" />Следующий шаг</span>
          <p>{project.next_step || "Менеджер уточнит следующий шаг и обновит проект."}</p>
        </div>
      </div>

      <div className="dashboard-columns">
        <section className="panel" aria-labelledby="project-milestones-title">
          <div className="panel__head">
            <h2 id="project-milestones-title">Этапы проекта</h2>
            {milestones.length > 0 && <span className="panel__count">{doneCount} / {milestones.length}</span>}
          </div>
          {milestones.length === 0 ? (
            <div className="empty-state empty-state--small">
              <CalendarDays aria-hidden="true" />
              <h3>Этапы ещё не добавлены</h3>
              <p>Менеджер добавит контрольные точки, и здесь появится план работ.</p>
            </div>
          ) : (
            <ol className="milestone-list">
              {milestones.map((milestone) => (
                <li key={milestone.id} className={milestone.status === "done" ? "is-done" : ""}>
                  {milestone.status === "done"
                    ? <CheckCircle2 aria-hidden="true" />
                    : <Circle aria-hidden="true" />}
                  <div>
                    <h3>{milestone.title}</h3>
                    {milestone.due_date && (
                      <small><CalendarDays aria-hidden="true" />до {formatDate(formatDateInput(milestone.due_date))}</small>
                    )}
                  </div>
                  <span>{milestone.status === "done" ? "Готово" : "В плане"}</span>
                </li>
              ))}
            </ol>
          )}
        </section>

        <aside className="project-side-columns">
          <section className="panel" aria-labelledby="project-manager-title">
            <div className="panel__head">
              <h2 id="project-manager-title">Ваш менеджер</h2>
              <UserRound aria-hidden="true" />
            </div>
            {project.manager_name ? (
              <>
                <p className="manager-name">{project.manager_name}</p>
                {project.manager_contact && <p className="manager-contact">{project.manager_contact}</p>}
              </>
            ) : (
              <p className="panel__lead">Менеджер будет назначен и появится здесь.</p>
            )}
          </section>

          <section className="panel" aria-labelledby="project-documents-title">
            <div className="panel__head">
              <h2 id="project-documents-title">Документы</h2>
              <span className="panel__count">{documents.length}</span>
            </div>
            {documents.length === 0 ? (
              <p className="panel__lead">Материалы по проекту ещё не загружены.</p>
            ) : (
              <ul className="project-doc-list">
                {documents.map((document) => (
                  <li key={document.id}>
                    <FileText aria-hidden="true" />
                    <div>
                      {document.url ? (
                        <a href={document.url} target="_blank" rel="noopener noreferrer">
                          {document.title}
                          <ExternalLink aria-hidden="true" />
                        </a>
                      ) : (
                        <strong>{document.title}</strong>
                      )}
                      {document.note && <small>{document.note}</small>}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </aside>
      </div>

      <div className="panel project-help">
        <div>
          <h2>Что-то нужно уточнить или изменить?</h2>
          <p>Создайте заявку в кабинете — она попадёт менеджеру и сохранится в истории проекта.</p>
        </div>
        <Link className="btn btn--lime" href="/cabinet/requests/new">
          Новая заявка
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}
