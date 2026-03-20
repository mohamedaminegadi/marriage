import './index.css';

export default function App() {
  return (
    <div dir="rtl" className="page-bg">
      <div className="card-wrap">
        <div className="card-glow" />

        <div className="invite-card">
          <img src="/Floral.png" alt="زخرفة" className="corner-flower corner-top-left" />
          <img src="/Floral.png" alt="زخرفة" className="corner-flower corner-bottom-right" />

          <div className="card-content">
            <p className="save-date">Save The Date</p>
            <div className="small-divider" />
            <p className="invite-label">دعوة زفاف</p>

            <h1 className="names">
              Gadi Mohamed Amine
              <span className="ampersand">&amp;</span>
              Ikrame
            </h1>

            <p className="intro-text">
              بكل الحب والفرح، نتشرف بدعوتكم لمشاركتنا أجمل لحظات العمر
              والاحتفال معنا في يوم زفافنا المبارك.
            </p>
            <p className="welcome-text">
                <p>بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ</p>
                <p>﴿وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً﴾</p>
                <p>صدق الله العظيم</p>
            </p>

            <div className="rings-row">
              <div className="line" />
              <img src="/rings.png" alt="خاتما الزواج" className="rings-img" />
              <div className="line" />
            </div>

            <div className="section date-time-section">
              <p className="section-label">التاريخ والوقت</p>

              <div className="date-box">
                <div className="date-sep-row">
                  <div className="sep-line" />
                  <span className="sep-star">✦</span>
                  <div className="sep-line" />
                </div>

                <div dir="ltr" className="date-grid">
                  <div className="date-side">مارس</div>
                  <div className="date-number">28</div>
                  <div className="date-side">2026</div>
                </div>

                <div className="date-sep-row">
                  <div className="sep-line" />
                  <span className="sep-star">✦</span>
                  <div className="sep-line" />
                </div>

                <p className="time-text">الساعة 20 مساءً</p>
              </div>
            </div>

            <div className="section">
              <p className="section-label">مكان الحفل</p>
              <p className="venue-title">قاعة الحفل</p>

              <div className="hall-frame">
                <img src="/hall.webp" alt="قاعة الحفل" className="hall-img" />
              </div>

              <a
                href="https://maps.app.goo.gl/tKbjQqnm8Z5e7dYm7"
                target="_blank"
                rel="noreferrer"
                className="location-button"
              >
                عرض الموقع
              </a>
            </div>

            <div className="welcome-box">
              <h2 className="welcome-title">مرحباً بكم</h2>
              <p className="welcome-text">
                حضوركم يسعدنا ويزيد فرحتنا اكتمالاً، ووجودكم بيننا سيجعل هذا اليوم
                ذكرى جميلة لا تُنسى. نتطلع بكل محبة إلى مشاركتكم أفراحنا في هذه المناسبة السعيدة.
              </p>
            </div>

            <div className="couple-row">
              <div className="line" />
              <img src="/couple.png" alt="العروسان" className="couple-img" />
              <div className="line" />
            </div>

            <p className="footer-text">بانتظاركم بكل حب لنحتفل معاً بهذه المناسبة المباركة</p>
          </div>
        </div>
      </div>
    </div>
  );
}
