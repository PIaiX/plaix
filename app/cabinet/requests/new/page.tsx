import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { NewRequestForm } from "@/components/forms/NewRequestForm";
import { requireUser } from "@/lib/auth";

export default async function NewCabinetRequestPage() {
  const user = await requireUser();

  return (
    <>
      <div className="dashboard-heading">
        <div>
          <Link className="text-link dashboard-back" href="/cabinet/requests">
            <ArrowLeft aria-hidden="true" />
            К заявкам
          </Link>
          <p className="eyebrow">Обращение</p>
          <h1>Новая заявка</h1>
          <p>Опишите задачу — она попадёт менеджеру и сохранится в истории вашего кабинета.</p>
        </div>
      </div>
      <div className="dashboard-form-wrap">
        <NewRequestForm defaultContact={user.email} />
      </div>
    </>
  );
}
