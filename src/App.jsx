import VisitingCard from './VisitingCard';
import { CalendarIcon, TempleIcon, LampIcon, MapPinIcon } from './Icons';
import templeBackdrop from './assets/temple-backdrop.jpg';
import ayyappanPortrait from './assets/ayyappan-portrait.jpg';
import './App.css';

export default function App() {
  return (
    <div className="page">
      {/* Warm sunlit sandalwood & Sabarimala temple steps backdrop */}
      <div className="page__backdrop" aria-hidden="true">
        <img src={templeBackdrop} alt="" className="page__backdrop-img" />
        <div className="page__backdrop-overlay" />
        <div className="page__sanctum-glow" />
      </div>

      <div className="page__top-ribbon" aria-hidden="true" />

      <div className="page__layout">
        {/* Left Column on Desktop (Top on Mobile): Main Header & Interactive TiltedCard */}
        <div className="page__primary">
          <header className="page__header">
            <div className="page__crest">
              <img
                src={ayyappanPortrait}
                alt="ஸ்ரீ ஐயப்ப சுவாமி திருவுருவப் படம்"
                className="page__crest-img"
              />
            </div>

            <p className="page__mantra">சுவாமியே சரணம் ஐயப்பா !!</p>
            <h1 className="page__title">ஸ்ரீ ஐயப்பன் பூஜை அழைப்பிதழ்</h1>
            <p className="page__lead">
              குருசாமி திரு. <strong>TVS மணிகுருசாமி</strong> தலைமையில் நடைபெறும் புனித ஐயப்பன்
              பூஜையில் பக்தர்கள் அனைவரும் கலந்து கொண்டு சுவாமி அருள் பெற அன்புடன் அழைக்கிறோம்.
            </p>
          </header>

          <main className="page__main">
            <VisitingCard />
          </main>
        </div>

        {/* Right Column on Desktop (Stacked Below on Mobile): 3 Event Summary Cards */}
        <aside className="page__details" aria-label="நிகழ்வு விவரங்கள்">
          <article className="detail-card">
            <span className="detail-card__icon-box" aria-hidden="true">
              <CalendarIcon size={25} />
            </span>
            <div className="detail-card__body">
              <h2 className="detail-card__label">நாள் &amp; நேரம்</h2>
              <p className="detail-card__value">19-12-2026 • சனிக்கிழமை</p>
              <p className="detail-card__sub">மாலை 6.00 மணி</p>
            </div>
          </article>

          <article className="detail-card">
            <span className="detail-card__icon-box" aria-hidden="true">
              <TempleIcon size={25} />
            </span>
            <div className="detail-card__body">
              <h2 className="detail-card__label">நிகழ்விடம்</h2>
              <p className="detail-card__value">தேவநாயகி இண்டஸ்டிரீஸ்</p>
              <p className="detail-card__sub">
                எண் : 3/369/G1, காளப்பட்டி மெயின் ரோடு, மேற்கு அரசூர், கோவை - 407
              </p>
              <div className="detail-card__actions">
                <a
                  href="https://maps.app.goo.gl/thYCbNYQY9gMFovx5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="detail-card__action detail-card__action--location"
                >
                  <MapPinIcon size={15} />
                  <span>Location</span>
                </a>
              </div>
            </div>
          </article>

          <article className="detail-card">
            <span className="detail-card__icon-box" aria-hidden="true">
              <LampIcon size={25} />
            </span>
            <div className="detail-card__body">
              <h2 className="detail-card__label">குருசாமி</h2>
              <p className="detail-card__value">TVS மணிகுருசாமி</p>
            </div>
          </article>
        </aside>
      </div>
    </div>
  );
}
