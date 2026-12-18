import { Heart, MessageCircle, ShoppingBag, Sparkles } from "lucide-react";

export function ArticleArt({ variant }: { variant: "dating" | "platform" | "online" }) {
  if (variant === "dating") {
    return (
      <div className="article-art article-art--dating" aria-hidden="true">
        <div className="dating-glow dating-glow--one" />
        <div className="dating-glow dating-glow--two" />
        <div className="dating-face dating-face--left"><i /></div>
        <div className="dating-face dating-face--right"><i /></div>
        <div className="dating-line"><span /></div>
        <div className="dating-bubble dating-bubble--heart">
          <Heart size={18} fill="currentColor" />
        </div>
        <div className="dating-bubble dating-bubble--msg">
          <MessageCircle size={17} />
          <span><i /><i /><i /></span>
        </div>
        <span className="dating-pill">рядом — в один тап</span>
      </div>
    );
  }

  if (variant === "platform") {
    return (
      <div className="article-art article-art--platform" aria-hidden="true">
        <div className="platform-grid" />
        <div className="platform-shop">
          <div className="platform-bar"><span><i /><i /><i /></span><em>shop / витрина</em></div>
          <div className="platform-hero"><span>онлайн-магазин</span><i /></div>
          <div className="platform-products">
            <div><i /><b>01</b></div>
            <div><i /><b>02</b></div>
            <div><i /><b>03</b></div>
          </div>
        </div>
        <div className="platform-bag">
          <ShoppingBag size={22} />
        </div>
        <div className="platform-float">
          <span className="platform-float-icon"><Sparkles size={14} /></span>
          <span><b>каталог</b><small>заказ · оплата · доставка</small></span>
        </div>
      </div>
    );
  }

  return (
    <div className="article-art article-art--online" aria-hidden="true">
      <div className="online-glow" />
      <div className="online-ring online-ring--outer" />
      <div className="online-ring online-ring--inner" />
      <div className="online-orbit online-orbit--one"><i /></div>
      <div className="online-orbit online-orbit--two"><i /></div>
      <div className="online-mark">
        <strong>ON</strong>
        <span>снова вместе</span>
      </div>
      <div className="online-note">
        <i />
        <span>платформа, которую делаем для себя</span>
      </div>
    </div>
  );
}
