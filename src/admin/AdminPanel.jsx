import { useEffect, useState } from 'react';
import { adminApi } from './adminApi';
import styles from '../../../../Downloads/Src Admin Minimal V2/AdminPanel.module.css';

const TABS = [
  { id: 'profile', label: 'Profile' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact Info' },
  { id: 'messages', label: 'Messages' },
  { id: 'footer', label: 'Footer' },
];

export default function AdminPanel() {
  const [tab, setTab] = useState('profile');
  const [status, setStatus] = useState('');
  const [profile, setProfile] = useState(null);
  const [contact, setContact] = useState(null);
  const [footer, setFooter] = useState(null);
  const [categories, setCategories] = useState([]);
  const [messages, setMessages] = useState([]);

  useEffect(() => { loadAll(); }, []);

  async function loadAll() {
    setStatus('Loading...');
    try {
      const [p, c, f, cats, msgs] = await Promise.all([
        adminApi.get('/profile/'),
        adminApi.get('/contact-info/'),
        adminApi.get('/footer/'),
        adminApi.get('/skills/'),
        adminApi.get('/admin/messages/'),
      ]);
      setProfile(p); setContact(c); setFooter(f);
      setCategories(cats); setMessages(msgs);
      setStatus('');
    } catch (e) {
      console.log(e);
      setStatus('Backend is not reachable. Run: python3 manage.py runserver');
    }
  }

  async function saveProfile(e) {
    e.preventDefault();
    setStatus('Saving...');
    try { await adminApi.put('/profile/', profile); setStatus('Profile saved ✓'); }
    catch (e) { setStatus(String(e.message)); }
  }
  async function saveContact(e) {
    e.preventDefault();
    setStatus('Saving...');
    try { await adminApi.put('/contact-info/', contact); setStatus('Contact info saved ✓'); }
    catch (e) { setStatus(String(e.message)); }
  }
  async function saveFooter(e) {
    e.preventDefault();
    setStatus('Saving...');
    try { await adminApi.put('/footer/', footer); setStatus('Footer saved ✓'); }
    catch (e) { setStatus(String(e.message)); }
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.top}>
        <div>
          <span className={styles.tag}>Admin</span>
          <h1 className={styles.title}>Content Manager</h1>
          <p className={styles.sub}>Minimal Liquid Glass — same data as your site. Edit, save, done.</p>
        </div>
        <div className={styles.topActions}>
          <button className={styles.btnGhost} onClick={loadAll}>Reload</button>
          <a className={styles.btnDark} href="http://127.0.0.1:8000/admin/" target="_blank" rel="noreferrer">Django admin</a>
        </div>
      </div>

      {status && <div className={styles.status}>{status}</div>}

      <div className={styles.tabs}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`${styles.tab} ${tab === t.id ? styles.tabActive : ''}`}>{t.label}</button>
        ))}
      </div>

      {tab === 'profile' && profile && (
        <form className={styles.card} onSubmit={saveProfile}>
          <h2>HeroHeader + Navbar — Profile</h2>
          <label>Name<input value={profile.name || ''} onChange={e => setProfile({ ...profile, name: e.target.value })} /></label>
          <label>Status badge<input value={profile.status_text || ''} onChange={e => setProfile({ ...profile, status_text: e.target.value })} /></label>
          <label>Title<textarea value={profile.title || ''} onChange={e => setProfile({ ...profile, title: e.target.value })} rows={2} /></label>
          <label>Bio<textarea value={profile.bio || ''} onChange={e => setProfile({ ...profile, bio: e.target.value })} rows={4} /></label>
          <div className={styles.row}>
            <label>Tag 1<input value={profile.floating_tag1 || ''} onChange={e => setProfile({ ...profile, floating_tag1: e.target.value })} /></label>
            <label>Tag 2<input value={profile.floating_tag2 || ''} onChange={e => setProfile({ ...profile, floating_tag2: e.target.value })} /></label>
          </div>
          <p className={styles.hint}>Avatar image is uploaded from Django admin (Pillow). React shows it automatically.</p>
          <button className={styles.btnDark} type="submit">Save profile</button>
        </form>
      )}

      {tab === 'skills' && (
        <SkillsEditor categories={categories} setCategories={setCategories} setStatus={setStatus} />
      )}

      {tab === 'contact' && contact && (
        <form className={styles.card} onSubmit={saveContact}>
          <h2>ContactSection — left side texts</h2>
          <label>Tag<input value={contact.tag || ''} onChange={e => setContact({ ...contact, tag: e.target.value })} /></label>
          <label>Heading<input value={contact.heading || ''} onChange={e => setContact({ ...contact, heading: e.target.value })} /></label>
          <label>Description<textarea value={contact.description || ''} onChange={e => setContact({ ...contact, description: e.target.value })} rows={3} /></label>
          <div className={styles.row}>
            <label>Email<input value={contact.email || ''} onChange={e => setContact({ ...contact, email: e.target.value })} /></label>
          </div>
          <div className={styles.row}>
            <label>GitHub URL<input value={contact.github_url || ''} onChange={e => setContact({ ...contact, github_url: e.target.value })} /></label>
            <label>GitHub label<input value={contact.github_label || ''} onChange={e => setContact({ ...contact, github_label: e.target.value })} /></label>
          </div>
          <div className={styles.row}>
            <label>LinkedIn URL<input value={contact.linkedin_url || ''} onChange={e => setContact({ ...contact, linkedin_url: e.target.value })} /></label>
            <label>LinkedIn label<input value={contact.linkedin_label || ''} onChange={e => setContact({ ...contact, linkedin_label: e.target.value })} /></label>
          </div>
          <button className={styles.btnDark} type="submit">Save contact info</button>
        </form>
      )}

      {tab === 'messages' && (
        <div className={styles.card}>
          <h2>Messages from Contact form ({messages.length})</h2>
          {messages.length === 0 && <p className={styles.hint}>No messages yet. Send one from #contact form to test.</p>}
          {messages.map(m => (
            <div key={m.id} className={styles.msg}>
              <div className={styles.msgHead}>
                <strong>{m.name}</strong><span>{m.email}</span>
                <span className={styles.date}>{(m.created_at || '').slice(0, 16).replace('T', ' ')}</span>
              </div>
              <p>{m.message}</p>
              <div className={styles.msgActions}>
                <button className={styles.btnGhost} onClick={async () => {
                  await adminApi.patch(`/admin/messages/${m.id}/`, { is_read: !m.is_read });
                  const fresh = await adminApi.get('/admin/messages/'); setMessages(fresh);
                }}>{m.is_read ? 'Mark unread' : 'Mark read'}</button>
                <button className={styles.btnDanger} onClick={async () => {
                  if (!confirm('Delete this message?')) return;
                  await adminApi.del(`/admin/messages/${m.id}/`);
                  setMessages(messages.filter(x => x.id !== m.id));
                }}>Delete</button>
                {m.is_read && <span className={styles.read}>read</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'footer' && footer && (
        <form className={styles.card} onSubmit={saveFooter}>
          <h2>Footer</h2>
          <div className={styles.row}>
            <label>Name<input value={footer.name || ''} onChange={e => setFooter({ ...footer, name: e.target.value })} /></label>
            <label>Year<input type="number" value={footer.year || 2026} onChange={e => setFooter({ ...footer, year: Number(e.target.value) })} /></label>
          </div>
          <label>Suffix<input value={footer.suffix || ''} onChange={e => setFooter({ ...footer, suffix: e.target.value })} /></label>
          <button className={styles.btnDark} type="submit">Save footer</button>
        </form>
      )}
    </div>
  );
}

function SkillsEditor({ categories, setCategories, setStatus }) {
  const [newSkill, setNewSkill] = useState({ category: '', name: '', level: 'Advanced', percent: 80 });

  async function refresh() {
    const cats = await adminApi.get('/skills/');
    setCategories(cats);
  }

  return (
    <div className={styles.card}>
      <h2>Skills — tabs + percent</h2>
      {categories.map(cat => (
        <div key={cat.slug || cat.id} className={styles.cat}>
          <div className={styles.catHead}><strong>{cat.label}</strong><span>{cat.slug}</span></div>
          {(cat.skills || []).map(s => (
            <SkillRow key={s.id} skill={s} onSaved={refresh} setStatus={setStatus} />
          ))}
        </div>
      ))}
      <div className={styles.addBox}>
        <h3>Add skill</h3>
        <div className={styles.row}>
          <label>Category
            <select value={newSkill.category} onChange={e => setNewSkill({ ...newSkill, category: e.target.value })}>
              <option value="">— choose —</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </label>
          <label>Name<input value={newSkill.name} onChange={e => setNewSkill({ ...newSkill, name: e.target.value })} placeholder="React.js" /></label>
        </div>
        <div className={styles.row}>
          <label>Level
            <select value={newSkill.level} onChange={e => setNewSkill({ ...newSkill, level: e.target.value })}>
              <option>Expert</option><option>Advanced</option><option>Intermediate</option><option>Beginner</option>
            </select>
          </label>
          <label>Percent (0-100)<input type="number" min="0" max="100" value={newSkill.percent} onChange={e => setNewSkill({ ...newSkill, percent: Number(e.target.value) })} /></label>
        </div>
        <button className={styles.btnDark} onClick={async () => {
          if (!newSkill.category || !newSkill.name) { setStatus('Choose category + name'); return; }
          await adminApi.post('/admin/skills/', newSkill);
          setNewSkill({ category: '', name: '', level: 'Advanced', percent: 80 });
          await refresh(); setStatus('Skill added ✓');
        }}>Add skill</button>
      </div>
    </div>
  );
}

function SkillRow({ skill, onSaved, setStatus }) {
  const [v, setV] = useState({ name: skill.name, level: skill.level, percent: skill.percent });
  return (
    <div className={styles.skillRow}>
      <input className={styles.grow} value={v.name} onChange={e => setV({ ...v, name: e.target.value })} />
      <select value={v.level} onChange={e => setV({ ...v, level: e.target.value })}>
        <option>Expert</option><option>Advanced</option><option>Intermediate</option><option>Beginner</option>
      </select>
      <input type="number" min="0" max="100" value={v.percent} onChange={e => setV({ ...v, percent: Number(e.target.value) })} style={{ width: 80 }} />
      <button className={styles.btnGhost} onClick={async () => {
        await adminApi.patch(`/admin/skills/${skill.id}/`, v);
        setStatus('Saved ✓'); onSaved();
      }}>Save</button>
      <button className={styles.btnDanger} onClick={async () => {
        if (!confirm(`Delete ${skill.name}?`)) return;
        await adminApi.del(`/admin/skills/${skill.id}/`); onSaved();
      }}>×</button>
    </div>
  );
}
