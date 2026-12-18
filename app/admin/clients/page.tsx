import Link from "next/link";
import { Users } from "lucide-react";
import { CreateClientForm } from "@/components/admin/CreateClientForm";
import { requireAdmin } from "@/lib/auth";
import { listClients, listProjectsForClient } from "@/lib/db";
import { formatDate } from "@/lib/format";

export default async function AdminClientsPage() {
  await requireAdmin();
  const clients = listClients();
  const rows = clients.map((client) => ({
    ...client,
    projectCount: listProjectsForClient(client.id).length,
  }));

  return (
    <>
      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">Люди</p>
          <h1>Клиенты</h1>
          <p>Учётные записи для доступа к личному кабинету. Клиент видит только свои проекты, заявки и документы.</p>
        </div>
      </div>

      <CreateClientForm />

      <section className="panel" aria-labelledby="clients-list-title">
        <div className="panel__head">
          <h2 id="clients-list-title">Список клиентов</h2>
          <span className="panel__count">{clients.length}</span>
        </div>
        {rows.length === 0 ? (
          <div className="empty-state">
            <Users aria-hidden="true" />
            <h2>Клиентов пока нет</h2>
            <p>Создайте первую учётную запись в форме выше — после этого можно будет добавить клиенту проект.</p>
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Клиент</th>
                  <th>Email</th>
                  <th>Проектов</th>
                  <th>Создан</th>
                  <th><span className="sr-only">Действия</span></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((client) => (
                  <tr key={client.id}>
                    <td><strong>{client.name}</strong></td>
                    <td>{client.email}</td>
                    <td>{client.projectCount}</td>
                    <td>{formatDate(client.created_at, { short: true })}</td>
                    <td><Link className="text-link" href={`/admin/clients/${client.id}`}>Открыть</Link></td>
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
