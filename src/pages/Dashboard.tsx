import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from '../i18n';
import { useAuthStore } from '../stores/authStore';

export default function Dashboard() {
  const { t } = useTranslation();
  const { worldId } = useParams();
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);
  const user = useAuthStore((s) => s.user);

  const menuItems = [
    { key: 'armedForces', icon: '⚔️', sub: 'armyNavyAir' },
    { key: 'cyberWarfare', icon: '💻', sub: 'digitalOps' },
    { key: 'intelligence', icon: '🔍', sub: 'espionage' },
    { key: 'diplomacy', icon: '🤝', sub: 'alliancesTreaties' },
    { key: 'economy', icon: '💰', sub: 'resourcesTrade' },
    { key: 'research', icon: '🔬', sub: 'technologyDev' },
    { key: 'infrastructure', icon: '🏗️', sub: 'buildProd' },
  ];

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.logo}>FINAL STRIKE</h1>
        <div style={styles.headerRight}>
          <span style={styles.worldBadge}>WORLD {worldId}</span>
          <span style={styles.username}>{user?.username}</span>
          <button style={styles.logoutBtn} onClick={() => { logout(); navigate('/login'); }}>{t('auth', 'logout')}</button>
        </div>
      </header>

      <main style={styles.main}>
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
          <h2 style={styles.title}>{t('game', 'commandCenter')}</h2>
          <p style={styles.sub}>{t('game', 'strategicOverview')}</p>
          
          <div style={styles.grid}>
            {menuItems.map((item, i) => (
              <motion.div 
                key={item.key} 
                style={styles.card}
                initial={{opacity:0,y:20}} 
                animate={{opacity:1,y:0}} 
                transition={{delay:i*0.05}}
                whileHover={{scale:1.02,borderColor:'#22c55e'}}
              >
                <span style={styles.icon}>{item.icon}</span>
                <h3 style={styles.cardTitle}>{t('game', item.key)}</h3>
                <p style={styles.cardSub}>{t('game', item.sub)}</p>
                <span style={styles.badge}>{t('game', 'comingSoon')}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>

      <footer style={styles.footer}>
        <span style={styles.status}>● {t('game', 'connectionStable')}</span>
        <span style={styles.players}>142 {t('game', 'playersOnline')}</span>
      </footer>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { minHeight: '100vh', background: 'linear-gradient(135deg, #0a0a0a, #0d1a0d, #0a0a1a)', display: 'flex', flexDirection: 'column' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 32px', borderBottom: '1px solid rgba(34,197,94,0.2)' },
  logo: { fontFamily: 'Orbitron', fontSize: 20, fontWeight: 900, background: 'linear-gradient(180deg, #fff, #22c55e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  headerRight: { display: 'flex', alignItems: 'center', gap: 16 },
  worldBadge: { padding: '4px 12px', background: 'rgba(34,197,94,0.2)', borderRadius: 4, fontSize: 11, color: '#22c55e', letterSpacing: 1 },
  username: { color: 'rgba(255,255,255,0.7)', fontSize: 13 },
  logoutBtn: { padding: '6px 14px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 4, color: 'rgba(255,255,255,0.6)', fontSize: 11 },
  main: { flex: 1, padding: '40px 32px', maxWidth: 1200, margin: '0 auto', width: '100%' },
  title: { fontFamily: 'Orbitron', fontSize: 28, textAlign: 'center', letterSpacing: 4, marginBottom: 8 },
  sub: { textAlign: 'center', color: 'rgba(255,255,255,0.5)', marginBottom: 40, fontSize: 13, letterSpacing: 2 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 },
  card: { background: 'rgba(10,15,10,0.7)', border: '1px solid rgba(34,197,94,0.15)', borderRadius: 12, padding: 20, cursor: 'pointer', position: 'relative' },
  icon: { fontSize: 28, marginBottom: 12, display: 'block' },
  cardTitle: { fontFamily: 'Orbitron', fontSize: 13, letterSpacing: 1, marginBottom: 6 },
  cardSub: { fontSize: 11, color: 'rgba(255,255,255,0.4)' },
  badge: { position: 'absolute', top: 12, right: 12, padding: '3px 8px', background: 'rgba(245,158,11,0.2)', borderRadius: 4, fontSize: 9, color: '#f59e0b', letterSpacing: 1 },
  footer: { display: 'flex', justifyContent: 'space-between', padding: '12px 32px', borderTop: '1px solid rgba(34,197,94,0.15)', fontSize: 11, color: 'rgba(255,255,255,0.4)' },
  status: { color: '#22c55e' },
  players: {},
};
