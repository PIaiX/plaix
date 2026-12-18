import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Circle,
  ExternalLink,
  FileText,
  Flag,
  Plus,
  Trash2,
} from "lucide-react";
import { Notice } from "@/components/admin/Notice";
import { requireAdmin } from "@/lib/auth";
import {
  getProject,
  listDocuments,
  listMilestones,
} from "@/lib/db";
import {
  formatDate,
  formatDateInput,
  PROJECT_STATUS_LABELS,
  STAGE_OPTIONS,
} from "@/lib/format";
import {
  addDocumentAction,
  addMilestoneAction,
  removeDocumentAction,
  removeMilestoneAction,
  toggleMilestoneAction,
  updateProjectAction,
} from "@/app/admin/actions";

export default async function AdminProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ ok?: string | string[]; error?: string | string[] }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const projectId = Number(id);
  if (!Number.isInteger(projectId) || projectId <= 0) notFound();
  const project = getProject(projectId);
  if (!project) notFound();

  const milestones = listMilestones(projectId);
  const documents = listDocuments(projectId);
  const query = await searchParams;
  const ok = typeof query.ok === "string" ? query.ok : undefined;
  const error = typeof query.error === "string" ? query.error : undefined;
  const stageOptions = STAGE_OPTIONS.includes(project.stage) ? STAGE_OPTIONS : [project.stage, ...STAGE_OPTIONS];

  return (
    <>
      <Link href="/admin/projects" className="text-link dashboard-back">
        <ArrowLeft aria-hidden="true" />
        Ко всем проектам
      </Link>

      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">Проект · {project.user_name}</p>
          <h1>{project.name}</h1>
          <p>
            Клиент: <Link className="text-link" href={`/admin/clients/${project.user_id}`}>{project.user_name} · {project.user_email}</Link>
          </p>
        </div>
        <span className={`status-badge status-badge--${project.status}`}>
          {PROJECT_STATUS_LABELS[project.status] ?? project.status}
        </span>
      </div>

      <Notice ok={ok} error={error} />

      <section className="panel" aria-labelledby="edit-project-title">
        <div className="panel__head">
          <h2 id="edit-project-title">Параметры проекта</h2>
          <span className="panel__count">{project.progress}%</span>
        </div>
        <form className="admin-form-grid" action={updateProjectAction}>
          <input type="hidden" name="projectId" value={project.id} />
          <label className="field field--wide">
            <span>Название проекта</span>
            <input type="text" name="name" defaultValue={project.name} required />
          </label>
          <label className="field field--wide">
            <span>Краткое описание</span>
            <textarea name="summary" rows={2} defaultValue={project.summary ?? ""} />
          </label>
          <label className="field">
            <span>Статус</span>
            <select name="status" defaultValue={project.status}>
              <option value="active">В работе</option>
              <option value="paused">На паузе</option>
              <option value="done">Завершён</option>
            </select>
          </label>
          <label className="field">
            <span>Этап</span>
            <select name="stage" defaultValue={project.stage}>
              {stageOptions.map((stage) => <option key={stage} value={stage}>{stage}</option>)}
            </select>
          </label>
          <label className="field">
            <span>Готовность, %</span>
            <input type="number" name="progress" min={0} max={100} defaultValue={project.progress} />
          </label>
          <label className="field">
            <span>Менеджер</span>
            <input type="text" name="managerName" defaultValue={project.manager_name ?? ""} />
          </label>
          <label className="field">
            <span>Контакт менеджера</span>
            <input type="text" name="managerContact" defaultValue={project.manager_contact ?? ""} />
          </label>
          <label className="field field--wide">
            <span>Следующий шаг</span>
            <input type="text" name="nextStep" defaultValue={project.next_step ?? ""} />
          </label>
          <div className="field--wide">
            <button type="submit" className="btn btn--blue">Сохранить проект</button>
          </div>
        </form>
      </section>

      <div className="dashboard-columns">
        <section className="panel" aria-labelledby="admin-milestones-title">
          <div className="panel__head">
            <h2 id="admin-milestones-title">Этапы проекта</h2>
            <span className="panel__count">{milestones.filter((item) => item.status === "done").length} / {milestones.length}</span>
          </div>
          {milestones.length === 0 ? (
            <p className="panel__lead">Добавьте первый этап, чтобы клиент увидел план работ в кабинете.</p>
          ) : (
            <ul className="admin-milestone-list">
              {milestones.map((milestone) => (
                <li key={milestone.id} className={milestone.status === "done" ? "is-done" : ""}>
                  <form action={toggleMilestoneAction}>
                    <input type="hidden" name="projectId" value={project.id} />
                    <input type="hidden" name="milestoneId" value={milestone.id} />
                    <button
                      type="submit"
                      className="icon-button"
                      aria-label={milestone.status === "done" ? "Вернуть этап в план" : "Отметить этап выполненным"}
                    >
                      {milestone.status === "done" ? <CheckCircle2 aria-hidden="true" /> : <Circle aria-hidden="true" />}
                    </button>
                  </form>
                  <div>
                    <strong>{milestone.title}</strong>
                    {milestone.due_date && (
                      <small><CalendarDays aria-hidden="true" />до {formatDate(formatDateInput(milestone.due_date))}</small>
                    )}
                  </div>
                  <form action={removeMilestoneAction}>
                    <input type="hidden" name="projectId" value={project.id} />
                    <input type="hidden" name="milestoneId" value={milestone.id} />
                    <button type="submit" className="icon-button icon-button--danger" aria-label="Удалить этап">
                      <Trash2 aria-hidden="true" />
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          )}

          <form className="admin-add-form" action={addMilestoneAction}>
            <input type="hidden" name="projectId" value={project.id} />
            <label className="field">
              <span>Новый этап</span>
              <input type="text" name="title" placeholder="Например, согласовать прототип" required />
            </label>
            <label className="field field--date">
              <span>Срок</span>
              <input type="date" name="dueDate" />
            </label>
            <button type="submit" className="btn btn--ghost"><Plus aria-hidden="true" />Добавить</button>
          </form>
        </section>

        <section className="panel" aria-labelledby="admin-documents-title">
          <div className="panel__head">
            <h2 id="admin-documents-title">Документы</h2>
            <span className="panel__count">{documents.length}</span>
          </div>
          {documents.length === 0 ? (
            <p className="panel__lead">Добавьте ссылку на договор, презентацию или макеты — клиент увидит её в кабинете.</p>
          ) : (
            <ul className="admin-document-list">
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
                  <form action={removeDocumentAction}>
                    <input type="hidden" name="projectId" value={project.id} />
                    <input type="hidden" name="documentId" value={document.id} />
                    <button type="submit" className="icon-button icon-button--danger" aria-label="Удалить документ">
                      <Trash2 aria-hidden="true" />
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          )}

          <form className="admin-add-form admin-add-form--stack" action={addDocumentAction}>
            <input type="hidden" name="projectId" value={project.id} />
            <label className="field">
              <span>Название документа</span>
              <input type="text" name="title" placeholder="Например, Договор №12" required />
            </label>
            <label className="field">
              <span>Ссылка <em>— https://…</em></span>
              <input type="url" name="url" placeholder="https://" />
            </label>
            <label className="field">
              <span>Комментарий</span>
              <input type="text" name="note" placeholder="Необязательно" />
            </label>
            <button type="submit" className="btn btn--ghost"><Plus aria-hidden="true" />Добавить документ</button>
          </form>
        </section>
      </div>

      <section className="panel project-admin-note">
        <Flag aria-hidden="true" />
        <p>Все изменения сразу видны клиенту в личном кабинете после обновления страницы.</p>
      </section>
    </>
  );
}
