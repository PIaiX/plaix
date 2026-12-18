import Link from "next/link";
import { FileText, ExternalLink } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { listDocumentsForUser } from "@/lib/db";
import { formatDate } from "@/lib/format";

export default async function CabinetDocumentsPage() {
  const user = await requireUser();
  const documents = listDocumentsForUser(user.id);

  return (
    <>
      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">Материалы</p>
          <h1>Документы</h1>
          <p>Ссылки на договоры, презентации, макеты и другие материалы по вашим проектам.</p>
        </div>
      </div>

      <section className="panel" aria-label="Документы">
        {documents.length === 0 ? (
          <div className="empty-state">
            <FileText aria-hidden="true" />
            <h2>Документов пока нет</h2>
            <p>Когда менеджер добавит материалы по проекту, они появятся здесь.</p>
          </div>
        ) : (
          <ul className="document-list">
            {documents.map((document) => (
              <li key={document.id}>
                <span className="document-icon"><FileText aria-hidden="true" /></span>
                <div className="document-main">
                  <h2>{document.title}</h2>
                  {document.note && <p>{document.note}</p>}
                  <small>{document.project_name} · {formatDate(document.created_at, { short: true })}</small>
                </div>
                {document.url ? (
                  <a
                    className="btn btn--ghost document-link"
                    href={document.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Открыть
                    <ExternalLink aria-hidden="true" />
                  </a>
                ) : (
                  <span className="document-note">Выдано менеджером</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="dashboard-note">
        Нужен документ, которого нет в списке? <Link href="/cabinet/requests/new">Создайте заявку</Link> — менеджер добавит его.
      </p>
    </>
  );
}
