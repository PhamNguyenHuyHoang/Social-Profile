import { ArrowUpRight, Music2 } from 'lucide-react';
import avatar from '../../social-profile/assets/huy-hoang-avatar.png';
import { socialLinks } from './links';
import './social-profile.css';

const platformIcons = {
  facebook: <span className="facebook-mark">f</span>,
  instagram: <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3.3" y="3.3" width="17.4" height="17.4" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.7" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>,
  discord: <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M19.55 5.15A18 18 0 0 0 15.1 3.8l-.58 1.18a16.6 16.6 0 0 0-5.04 0L8.9 3.8a18 18 0 0 0-4.45 1.35C1.64 9.31.88 13.4 1.26 17.43a18 18 0 0 0 5.45 2.76l1.18-1.92-1.86-.9.45-.34a12.9 12.9 0 0 0 11.04 0l.45.34-1.86.9 1.18 1.92a18 18 0 0 0 5.45-2.76c.46-4.66-.79-8.7-3.19-12.28ZM8.55 14.8c-1 0-1.82-.9-1.82-2s.8-2 1.82-2 1.84.9 1.82 2c0 1.1-.8 2-1.82 2Zm6.9 0c-1 0-1.82-.9-1.82-2s.8-2 1.82-2 1.83.9 1.82 2c0 1.1-.8 2-1.82 2Z"/></svg>,
  tiktok: <Music2 size={21} strokeWidth={2} />,
};

function SocialProfile() {
  return (
    <main className="social-page">
      <section className="social-card" aria-labelledby="social-title">
        <span className="card-index" aria-hidden="true">SOCIAL / 01</span>
        <div className="social-avatar-frame">
          <img src={avatar} alt="Ảnh đại diện của Huy Hoàng" />
        </div>
        <h1 id="social-title">Huy Hoàng</h1>

        <nav className="social-links" aria-label="Các nền tảng mạng xã hội">
          {socialLinks.map((link) => (
            <a className="social-link" href={link.href} target="_blank" rel="noreferrer" key={link.name} aria-label={`Mở ${link.name}: ${link.handle}`}>
              <span className="social-icon" aria-hidden="true">{platformIcons[link.icon]}</span>
              <span className="social-link-copy">
                <strong>{link.name}</strong>
                <small>{link.handle}</small>
              </span>
              <ArrowUpRight className="social-link-arrow" size={19} strokeWidth={1.7} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </section>
    </main>
  );
}

export default SocialProfile;
