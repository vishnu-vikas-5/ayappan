import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import TiltedCard, { TiltedCardLayer } from './TiltedCard';
import { PhoneIcon, MapPinIcon } from './Icons';
import ayyappanCardBg from './assets/ayyappan-card-bg.jpg';
import ayyappanPortrait from './assets/ayyappan-portrait.jpg';
import './VisitingCard.css';

/* ─── எளிதாக மாற்றக்கூடிய அழைப்பிதழ் விவரங்கள் (Easy-to-edit Card Config) ─── */
const CARD = {
  mantra: 'சுவாமியே சரணம் ஐயப்பா !!',
  title: 'ஐயப்பன் பூஜை',
  name: 'TVS மணிகுருசாமி',
  gurusamyLabel: 'குருசாமி',
  company: 'ஸ்ரீ தேவநாயகி இன்ஜினியரிங்',
  date: '19-12-2026',
  day: 'சனிக்கிழமை',
  time: 'மாலை 6.00 மணி',
  phone: '+91 98422 06689',
  phoneDisplay: '98422 06689',
  phoneRaw: '+919842206689',
  addressTamil:
    'ஸ்ரீ தேவநாயகி இன்ஜினியரிங், எண் : 3/369/G1, காளப்பட்டி மெயின் ரோடு, மேற்கு அரசூர், கோவை - 641407',
  address:
    'Sri Devanayagi Engineering, No. 3/369/G1, Kalapatti Main Road, West Arasur, Coimbatore, Tamil Nadu 641407',
  mapsUrl: 'https://maps.app.goo.gl/thYCbNYQY9gMFovx5',
  photo: ayyappanCardBg,
  portrait: ayyappanPortrait,
};

export default function VisitingCard() {
  const [flipped, setFlipped] = useState(false);

  const mapsUrl =
    CARD.mapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CARD.address)}`;

  const stopFlip = (e) => {
    e.stopPropagation();
  };

  const backFace = (
    <div className="vc-back">
      <div className="vc-back__top">
        <div className="vc-back__brand">
          <img
            src={CARD.portrait}
            alt="ஸ்ரீ ஐயப்ப சுவாமி"
            className="vc-back__avatar"
          />
          <div>
            <p className="vc-back__eyebrow">
              {CARD.title} • {CARD.date}
            </p>
            <h2 className="vc-back__heading">நிகழ்விடம் &amp; Location</h2>
          </div>
        </div>
        <span className="vc-back__badge">{CARD.day}</span>
      </div>

      <div className="vc-back__body">
        <div className="vc-back__qr-wrap">
          <QRCodeSVG
            value={mapsUrl}
            size={136}
            bgColor="#fffdf7"
            fgColor="#2c1810"
            level="M"
          />
        </div>

        <div className="vc-back__info">
          <p className="vc-back__address">{CARD.addressTamil}</p>

          <div className="vc-back__actions">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="vc-btn vc-btn--maps"
              tabIndex={flipped ? 0 : -1}
              onClick={stopFlip}
              onPointerDown={stopFlip}
              aria-label="Open in Google Maps"
            >
              <MapPinIcon size={13} />
              <span>Open in Google Maps</span>
            </a>

            <a
              href={`tel:${CARD.phoneRaw}`}
              className="vc-btn vc-btn--call"
              tabIndex={flipped ? 0 : -1}
              onClick={stopFlip}
              onPointerDown={stopFlip}
              aria-label={`தொலைபேசியில் அழைக்க ${CARD.phoneDisplay}`}
            >
              <PhoneIcon size={13} />
              <span>{CARD.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section className="vc-stage" aria-label="ஸ்ரீ ஐயப்பன் பூஜை டிஜிட்டல் அழைப்பிதழ்">
      <TiltedCard
        imageSrc={CARD.photo}
        altText="ஸ்ரீ ஐயப்ப சுவாமி ஐயப்பன் பூஜை அழைப்பிதழ்"
        captionText="ஐயப்பன் பூஜை அழைப்பிதழ் - திருப்ப தொடவும்"
        containerWidth="100%"
        containerHeight="var(--card-stage-h)"
        imageWidth="var(--card-w)"
        imageHeight="var(--card-h)"
        rotateAmplitude={10}
        scaleOnHover={1.04}
        glare={0.4}
        glareColor="#fff7d6"
        shadow={0.52}
        showTooltip={false}
        gyroscope={true}
        radius={16}
        flipOnClick={true}
        onFlip={setFlipped}
        backContent={backFace}
      >
        <div className="vc-front__scrim" aria-hidden="true" />
        <div className="vc-front__border-ornament" aria-hidden="true" />

        {/* Layer 1: Primary title, mantra & Gurusamy centered in 2nd half at depth 30 */}
        <TiltedCardLayer depth={30} className="vc-layer vc-layer--primary">
          <div className="vc-front__header">
            <p className="vc-front__mantra">{CARD.mantra}</p>
            <h2 className="vc-front__title">{CARD.title}</h2>
            <p className="vc-front__gurusamy">
              <span className="vc-front__label">{CARD.gurusamyLabel}:</span> {CARD.name}
            </p>
            <p className="vc-front__company">{CARD.company}</p>
          </div>
        </TiltedCardLayer>

        {/* Layer 2: Date, Day, Time & Contact evenly spaced in 2nd half at depth 18 */}
        <TiltedCardLayer depth={18} className="vc-layer vc-layer--meta">
          <div className="vc-front__footer">
            <span className="vc-pill vc-pill--date">
              {CARD.date} • {CARD.day}
            </span>
            <span className="vc-pill vc-pill--time">{CARD.time}</span>
            <span className="vc-front__contact-item">
              <PhoneIcon size={11} />
              <span>{CARD.phone}</span>
            </span>
            <span className="vc-front__contact-item">
              <MapPinIcon size={11} />
              <span>மேற்கு அரசூர், கோவை</span>
            </span>
          </div>
        </TiltedCardLayer>
      </TiltedCard>

      <p className="vc-hint" aria-live="polite">
        <span className="vc-hint__dot" aria-hidden="true" />
        {flipped
          ? 'முன்பக்கம் காண கார்டை தொடவும் • Tap the card to flip back'
          : 'Location & QR காண கார்டை தொடவும் • Tap the card to flip'}
      </p>
    </section>
  );
}
