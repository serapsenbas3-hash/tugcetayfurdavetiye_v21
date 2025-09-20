
import { useEffect, useState } from 'react';

export default function Home() {
  const [countdown, setCountdown] = useState('');

  useEffect(() => {
    const targetDate = new Date('2025-10-04T19:00:00');
    const interval = setInterval(() => {
      const now = new Date();
      const diff = targetDate - now;

      if (diff <= 0) {
        clearInterval(interval);
        setCountdown("Bugün Büyük Gün!");
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        setCountdown(`${days}g ${hours}s ${minutes}d ${seconds}sn`);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* 1. Sayfa */}
      <section className="section" style={{ 
        backgroundImage: "url('/ahlar köprüsü.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        filter: "blur(4px) brightness(0.7)",
        position: "relative",
        color: "black"
      }}>
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", backdropFilter: "blur(4px)" }}></div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <h1>Tuğçe & Tayfur</h1>
          <p>Bir ömür boyu sürecek mutluluğumuza ilk adımı atarken<br/> siz değerli dostlarımızı aramızda görmekten onur duyarız.</p>
          <p>Detaylar için aşağı kaydırınız.</p>
        </div>
      </section>

      {/* 2. Sayfa */}
      <section className="section" style={{ backgroundColor: "#d8f5d0" }}>
        <h2>Düğün Bilgileri</h2>
        <p>Adres: Ezo Davet 33, Denizköşkler, Dr. Sadık Ahmet Cd., 34315 Avcılar/İstanbul</p>
        <p>Tarih: 4 Ekim 2025 Cumartesi</p>
        <p>Saat: 19:00</p>
        <p>Nikah: 19:15</p>
        <a href="https://maps.google.com?q=Ezo+Davet+33+Avcılar+İstanbul" target="_blank" rel="noopener noreferrer">
          <button className="green">Yol Tarifi</button>
        </a>
        <h3 style={{ marginTop: "30px" }}>Geri Sayım</h3>
        <p>{countdown}</p>
      </section>

      {/* 3. Sayfa */}
      <section className="section" style={{ 
        backgroundImage: "url('/İSTEME.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        filter: "brightness(0.8)",
        position: "relative"
      }}>
        <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: "500px" }}>
          <h2>Katılım Formu</h2>
          <form action="https://formsubmit.co/tt16052025@gmail.com" method="POST">
            <input type="hidden" name="_next" value="https://your-site.vercel.app/tesekkurler" />
            <input type="hidden" name="_captcha" value="false" />
            <div style={{ marginBottom: "10px" }}>
              <input type="text" name="Ad Soyad" placeholder="Adınız Soyadınız" required style={{ width: "100%", padding: "10px" }} />
            </div>
            <div style={{ marginBottom: "10px" }}>
              <input type="number" name="Katılımcı Sayısı" placeholder="Katılımcı Sayısı" required style={{ width: "100%", padding: "10px" }} />
            </div>
            <button type="submit" className="green">Gönder</button>
          </form>
        </div>
      </section>
    </div>
  );
}
