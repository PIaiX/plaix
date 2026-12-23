import { Check, Search, SlidersHorizontal } from "lucide-react";

type Props = { variant: "web" | "mobile" | "b2b" | "subcontract" | "design" | "growth" };

export function ServiceArt({ variant }: Props) {
  if (variant === "web") {
    return (
      <div className="svc-art svc-art--web" aria-hidden="true">
        <div className="web-window">
          <div className="web-window-bar">
            <span className="web-dots"><i /><i /><i /></span>
            <span className="web-url">plaix.ru / project</span>
            <span className="web-live">● online</span>
          </div>
          <div className="web-window-body">
            <div className="web-code">
              <div><span className="code-no">01</span><span><b>const</b> product = <em>await</em> createProduct({`{`}</span></div>
              <div><span className="code-no">02</span><span>&nbsp;&nbsp;idea: <i>&quot;ваша задача&quot;</i>,</span></div>
              <div><span className="code-no">03</span><span>&nbsp;&nbsp;team: <i>&quot;plaix&quot;</i>,</span></div>
              <div><span className="code-no">04</span><span>&nbsp;&nbsp;launch: <b>true</b>,</span></div>
              <div><span className="code-no">05</span><span>{`})`}</span></div>
            </div>
            <div className="web-preview">
              <div className="web-preview-band" />
              <div className="web-preview-row"><i /><i /><i /></div>
              <div className="web-preview-row web-preview-row--short"><i /><i /></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "mobile") {
    return (
      <div className="svc-art svc-art--mobile svc-art--mobile-original" aria-hidden="true">
        <img
          className="mobile-anim"
          src="/images/services/mobile-app.webp"
          alt=""
          width={360}
          height={662}
          loading="lazy"
          decoding="async"
        />
        <img
          className="mobile-billet mobile-billet--green"
          src="/images/services/billet-green.svg"
          alt=""
          width={100}
          height={100}
          loading="lazy"
        />
        <img
          className="mobile-billet mobile-billet--white"
          src="/images/services/billet-white.svg"
          alt=""
          width={188}
          height={85}
          loading="lazy"
        />
      </div>
    );
  }

  if (variant === "b2b") {
    return (
      <div className="svc-art svc-art--b2b" aria-hidden="true">
        <div className="b2b-shell">
          <div className="b2b-main">
            <div className="b2b-kpi-top">
              <span className="b2b-kpi-label">Рабочий контур</span>
              <span className="b2b-kpi-tag">CRM</span>
            </div>
            <div className="b2b-tags">
              <span>Автоматизация</span>
              <span>Управление</span>
              <span>Аналитика</span>
            </div>
            <div className="b2b-chart">
              <i style={{ height: "38%" }} />
              <i style={{ height: "62%" }} />
              <i style={{ height: "46%" }} />
              <i style={{ height: "82%" }} />
              <i style={{ height: "68%" }} />
              <i style={{ height: "92%" }} />
              <i style={{ height: "58%" }} />
            </div>
          </div>
          <div className="b2b-side">
            <div className="b2b-tile b2b-tile--soft">
              <div className="b2b-ring"><span>100%</span></div>
              <div className="b2b-dots"><i /><i /><i /></div>
            </div>
            <div className="b2b-tile b2b-tile--light">
              <div className="b2b-row"><Check size={11} /><span>Заявки</span></div>
              <div className="b2b-row"><Check size={11} /><span>Сделки</span></div>
              <div className="b2b-row"><Check size={11} /><span>Задачи</span></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "subcontract") {
    return (
      <div className="svc-art svc-art--subcontract svc-art--subcontract-original" aria-hidden="true">
        <img
          src="/images/services/subcontract.webp"
          alt=""
          width={470}
          height={367}
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  if (variant === "design") {
    return (
      <div className="svc-art svc-art--design svc-art--design-original" aria-hidden="true">
        <img
          src="/images/services/design-form.webp"
          alt=""
          width={239}
          height={273}
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  return (
    <div className="svc-art svc-art--growth" aria-hidden="true">
      <div className="growth-art">
        <div className="growth-search">
          <Search size={15} />
          <span>как привести клиентов</span>
          <SlidersHorizontal size={13} />
        </div>
        <div className="growth-chart">
          <svg viewBox="0 0 360 130" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="growth-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#4b7cff" stopOpacity="0.35" />
                <stop offset="1" stopColor="#4b7cff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M2 118C40 110 48 84 86 92s54-40 94-32 58-30 92-34 46-12 86-24V130H2z" fill="url(#growth-fill)" />
            <path d="M2 118C40 110 48 84 86 92s54-40 94-32 58-30 92-34 46-12 86-24" fill="none" stroke="#d4ff5f" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="272" cy="26" r="5" fill="#d4ff5f" stroke="#111" strokeWidth="2" />
          </svg>
        </div>
        <div className="growth-results">
          <div><span>SEO</span><b>структура и смыслы</b><em>01</em></div>
          <div><span>Контекст</span><b>быстрый трафик</b><em>02</em></div>
          <div><span>Соцсети</span><b>живой бренд</b><em>03</em></div>
        </div>
      </div>
    </div>
  );
}
