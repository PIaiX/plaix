import {
  Bell,
  Check,
  Heart,
  MoreHorizontal,
  Play,
  Search,
  SlidersHorizontal,
  Star,
} from "lucide-react";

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
      <div className="svc-art svc-art--mobile" aria-hidden="true">
        <div className="mob-phone mob-phone--back">
          <div className="mob-notch" />
          <div className="mob-screen">
            <div className="mob-head"><span>Доставка</span><i /></div>
            <div className="mob-banner">
              <span>Свежее —<br />быстро</span>
              <i><Star size={11} /></i>
            </div>
            <div className="mob-cats"><i /><i /><i /><i /></div>
            <div className="mob-list">
              <div><i /><span><b>Первый экран</b><em>каталог</em></span></div>
              <div><i /><span><b>Второй экран</b><em>заказ</em></span></div>
            </div>
          </div>
        </div>
        <div className="mob-phone mob-phone--front">
          <div className="mob-notch" />
          <div className="mob-screen">
            <div className="mob-head"><span>Каталог</span><i /></div>
            <div className="mob-search"><Search size={11} /><span>Что найти?</span></div>
            <div className="mob-grid">
              <div className="mob-card mob-card--lime"><i /><b>01</b><small>выбрать</small></div>
              <div className="mob-card mob-card--blue"><i /><b>02</b><small>заказать</small></div>
              <div className="mob-card mob-card--white"><i /><b>03</b><small>получить</small></div>
              <div className="mob-card mob-card--dark"><i /><b>04</b><small>вернуться</small></div>
            </div>
          </div>
        </div>
        <div className="mob-toast">
          <span className="mob-toast-icon"><Bell size={13} /></span>
          <span><b>Новый заказ</b><small>Уведомление в приложении</small></span>
        </div>
        <div className="mob-badge">
          <span><Play size={13} fill="currentColor" /></span>
          <span><b>iOS · Android</b><small>одна логика</small></span>
        </div>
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
      <div className="svc-art svc-art--subcontract" aria-hidden="true">
        <div className="sub-team">
          <span className="sub-avatar"><i /></span>
          <span className="sub-avatar sub-avatar--lime"><i /></span>
          <span className="sub-avatar sub-avatar--blue"><i /></span>
          <span className="sub-team-label">ваша команда + наша</span>
        </div>
        <div className="sub-term">
          <div className="sub-term-bar">
            <span className="sub-dots"><i /><i /><i /></span>
            <span>feature / checkout</span>
            <MoreHorizontal size={14} />
          </div>
          <div className="sub-term-body">
            <div><span className="sub-prompt">$</span> git push origin feature</div>
            <div><span className="sub-ok">✓</span> review passed</div>
            <div><span className="sub-ok">✓</span> tests 24 / 24</div>
            <div className="sub-progress"><i /></div>
          </div>
        </div>
        <div className="sub-sticker">
          <span><Check size={12} /></span>
          <span>в вашем репозитории</span>
        </div>
      </div>
    );
  }

  if (variant === "design") {
    return (
      <div className="svc-art svc-art--design" aria-hidden="true">
        <div className="design-canvas">
          <div className="design-card design-card--back">
            <div className="design-wire"><i /><i /><i /></div>
            <div className="design-lines"><span /><span /><span /></div>
          </div>
          <div className="design-card design-card--mid">
            <div className="design-avatar" />
            <div className="design-lines"><span /><span /></div>
            <div className="design-button">начать</div>
          </div>
          <div className="design-card design-card--front">
            <div className="design-front-top"><span>UI / UX</span><i>↗</i></div>
            <div className="design-swatches"><i /><i /><i /><i /></div>
            <div className="design-front-bars"><span /><span /><span /></div>
          </div>
          <svg className="design-cursor" viewBox="0 0 28 32" aria-hidden="true">
            <path d="M3 2l20 14-9 2-4 10L3 2z" fill="#d4ff5f" stroke="#111111" strokeWidth="2" />
          </svg>
        </div>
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
