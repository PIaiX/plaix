import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FolderKanban, Plus } from "lucide-react";
import { Notice } from "@/components/admin/Notice";
import { ResetLinkForm } from "@/components/admin/ResetLinkForm";
import { requireAdmin } from "@/lib/auth";
import {
  findUserById,
  listProjectsForClient,
} from "@/lib/db";
import {
  formatDate,
  PROJECT_STATUS_LABELS,
  STAGE_OPTIONS,
} from "@/lib/format";
import { createProjectAction } from "@/app/admin/actions";

export default async function AdminClientPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ ok?: string | string[]; error?: string | string[] }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const clientId = Number(id);
  if (!Number.isInteger(clientId) || clientId <= 0) notFound();
  const client = findUserById(clientId);
  if (!client || client.role !== "client") notFound();

  const projects = listProjectsForClient(clientId);
  const query = await searchParams;
  const ok = typeof query.ok === "string" ? query.ok : undefined;
  const error = typeof query.error === "string" ? query.error : undefined;

  return (
    <>
      <Link href="/admin/clients" className="text-link dashboard-back">
        <ArrowLeft aria-hidden="true" />
        Ко всем клиентам
      </Link>

      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">Клиент</p>
          <h1>{client.name}</h1>
          <p>{client.email} · в базе с {formatDate(client.created_at, { short: true })}</p>
        </div>
      </div>

      <Notice ok={ok} error={error} />

      <div className="dashboard-columns">
        <section className="panel" aria-labelledby="client-projects-title">
          <div className="panel__head">
            <h2 id="client-projects-title">Проекты клиента</h2>
            <span className="panel__count">{projects.length}</span>
          </div>
          {projects.length === 0 ? (
            <div className="empty-state empty-state--small">
              <FolderKanban aria-hidden="true" />
              <h3>Проектов пока нет</h3>
              <p>Создайте первый проект в форме ниже — он сразу появится в кабинете клиента.</p>
            </div>
          ) : (
            <ul className="admin-lead-list">
              {projects.map((project) => (
                <li key={project.id}>
                  <div>
                    <Link href={`/admin/projects/${project.id}`}>{project.name}</Link>
                    <span>{project.stage} · обновлён {formatDate(project.updated_at, { short: true })}</span>
                  </div>
                  <span className={`status-badge status-badge--${project.status}`}>
                    {PROJECT_STATUS_LABELS[project.status] ?? project.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <aside className="panel">
          <h2>Доступ в кабинет</h2>
          <p className="panel__lead">
            Если клиент забыл пароль, сгенерируйте одноразовую ссылку и отправьте её
            удобным способом. Ссылка действует 2 часа.
          </p>
          <ResetLinkForm userId={client.id} />
          <div className="profile-facts profile-facts--spaced">
            <div><dt>Логин</dt><dd>{client.email}</dd></div>
            <div><dt>Роль</dt><dd>Клиент</dd></div>
          </div>
        </aside>
      </div>

      <section className="panel" aria-labelledby="new-project-title">
        <div className="panel__head">
          <h2 id="new-project-title">Новый проект для клиента</h2>
          <Plus aria-hidden="true" />
        </div>
        <form className="admin-form-grid" action={createProjectAction}>
          <input type="hidden" name="userId" value={client.id} />
          <label className="field field--wide">
            <span>Название проекта <i>*</i></span>
            <input type="text" name="name" placeholder="Например, Новый корпоративный сайт" required />
          </label>
          <label className="field field--wide">
            <span>Краткое описание</span>
            <textarea name="summary" rows={2} placeholder="Что делаем и зачем" />
          </label>
          <label className="field">
            <span>Этап</span>
            <select name="stage" defaultValue={STAGE_OPTIONS[0]}>
              {STAGE_OPTIONS.map((stage) => <option key={stage} value={stage}>{stage}</option>)}
            </select>
          </label>
          <label className="field">
            <span>Готовность, %</span>
            <input type="number" name="progress" min={0} max={100} defaultValue={0} />
          </label>
          <label className="field">
            <span>Менеджер</span>
            <input type="text" name="managerName" placeholder="Имя менеджера" />
          </label>
          <label className="field">
            <span>Контакт менеджера</span>
            <input type="text" name="managerContact" placeholder="Email, телефон или Telegram" />
          </label>
          <label className="field field--wide">
            <span>Следующий шаг</span>
            <input type="text" name="nextStep" placeholder="Например: согласовать структуру сайта" />
          </label>
          <div className="field--wide">
            <button type="submit" className="btn btn--blue">
              <Plus aria-hidden="true" />
              Создать проект
            </button>
          </div>
        </form>
      </section>
    </>
  );
}
