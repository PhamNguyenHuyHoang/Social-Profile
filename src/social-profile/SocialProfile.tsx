import { Music2 } from 'lucide-react';
import avatar from './assets/huy-hoang-avatar.png';
import whale from './assets/blue-whale.png';
import oceanBackground from './assets/whale-night-ocean.png';
import { socialLinks } from './links';
import StarfieldBackground from './StarfieldBackground';
import './social-profile.css';

const platformIcons = {
  facebook: <span className="facebook-mark">f</span>,
  instagram: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3.3" y="3.3" width="17.4" height="17.4" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.7" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>,
  discord: <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M19.55 5.15A18 18 0 0 0 15.1 3.8l-.58 1.18a16.6 16.6 0 0 0-5.04 0L8.9 3.8a18 18 0 0 0-4.45 1.35C1.64 9.31.88 13.4 1.26 17.43a18 18 0 0 0 5.45 2.76l1.18-1.92-1.86-.9.45-.34a12.9 12.9 0 0 0 11.04 0l.45.34-1.86.9 1.18 1.92a18 18 0 0 0 5.45-2.76c.46-4.66-.79-8.7-3.19-12.28ZM8.55 14.8c-1 0-1.82-.9-1.82-2s.8-2 1.82-2 1.84.9 1.82 2c0 1.1-.8 2-1.82 2Zm6.9 0c-1 0-1.82-.9-1.82-2s.8-2 1.82-2 1.83.9 1.82 2c0 1.1-.8 2-1.82 2Z"/></svg>,
  tiktok: <Music2 size={20} strokeWidth={2} />,
};

function SocialProfile() {
  return (
    <main className="social-page">
      <div className="ocean-scene" aria-hidden="true">
        <div className="ocean-art" style={{ backgroundImage: `url(${oceanBackground})` }} />
        <div className="sky-whale-run sky-whale-primary"><img className="sky-whale" src={whale} alt="" /></div>
        <div className="sky-whale-run sky-whale-secondary"><img className="sky-whale" src={whale} alt="" /></div>
        <div className="ocean-current"><span className="sea-wave sea-wave-back" /><span className="sea-wave sea-wave-front" /></div>
      </div>
      <StarfieldBackground />
      <section className="social-card" aria-labelledby="social-title">
        <div className="social-avatar-frame">
          <img src={avatar} alt="Ảnh đại diện của Huy Hoàng" />
        </div>
        <h1 id="social-title">Huy Hoàng</h1>
        <nav className="social-links" aria-label="Các nền tảng mạng xã hội">
          {socialLinks.map((link) => (
            <a className="social-link" href={link.href} target="_blank" rel="noreferrer" key={link.name} aria-label={`Mở ${link.name}: ${link.handle}`} title={link.name}>
              <span className={`social-icon ${link.icon}`} aria-hidden="true">{platformIcons[link.icon]}</span>
            </a>
          ))}
        </nav>
      </section>
    </main>
  );
}

export default SocialProfile;
