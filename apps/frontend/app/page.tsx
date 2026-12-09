import Link from 'next/link';
import styles from './page.module.css';

const features = [
  {
    number: '01',
    title: 'Visual Builder',
    description: 'Create workflows by connecting nodes in a visual editor.',
    icon: '◈',
  },
  {
    number: '02',
    title: 'Execution Engine',
    description: 'Run workflows with conditional branching and structured execution.',
    icon: '⌘',
  },
  {
    number: '03',
    title: 'External Connections',
    description: 'Connect external services through HTTP requests and webhooks.',
    icon: '↗',
  },
];

const executions = [
  { name: 'Customer Data Sync', time: '2 minutes ago', status: 'Success' },
  { name: 'API Response Handler', time: '18 minutes ago', status: 'Success' },
  { name: 'Webhook Processing', time: '1 hour ago', status: 'Success' },
  { name: 'Data Validation', time: '3 hours ago', status: 'Failed' },
];

const stats = [
  { label: 'Workflows', value: '12' },
  { label: 'Executions', value: '284' },
  { label: 'Success rate', value: '98.6%' },
];

export default function HomePage() {
  return (
    <main className={styles.page}>
      <nav className={styles.navigation}>
        <div className={styles.navInner}>
          <Link href="/" className={styles.logo}>
            nevora<span>.</span>
          </Link>

          <div className={styles.navLinks}>
            <a href="#features">Features</a>
            <a href="#platform">Platform</a>
          </div>

          <div className={styles.navActions}>
            <Link href="/login" className={styles.signIn}>
              Sign in
            </Link>

            <Link href="/register" className={styles.navButton}>
              Get started <span>↗</span>
            </Link>
          </div>
        </div>
      </nav>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <div className={styles.eyebrow}>
              <span />
              WORKFLOW AUTOMATION PLATFORM
            </div>

            <h1>
              Workflows that
              <br />
              <span>move work</span>
              <br />
              forward.
            </h1>

            <p className={styles.heroDescription}>
              Build powerful automations without complicated processes.
              Connect services, define logic and execute everything
              from one visual workspace.
            </p>

            <div className={styles.heroActions}>
              <Link href="/register" className={styles.primaryButton}>
                Build your first workflow <span>→</span>
              </Link>

              <Link href="/login" className={styles.secondaryButton}>
                Sign in
              </Link>
            </div>

            <div className={styles.qualities}>
              <div>
                <p>Visual</p>
                <span>Node-based editor</span>
              </div>

              <div>
                <p>Flexible</p>
                <span>Conditional logic</span>
              </div>

              <div>
                <p>Connected</p>
                <span>HTTP & webhooks</span>
              </div>
            </div>
          </div>

          <div id="platform" className={styles.showcase}>
            <div className={`${styles.orbit} ${styles.orbitOuter}`} />
            <div className={`${styles.orbit} ${styles.orbitMiddle}`} />
            <div className={`${styles.orbit} ${styles.orbitInner}`} />

            <div className={styles.symbol}>
              <svg viewBox="0 0 300 300" fill="none">
                <path
                  d="M150 18 L282 94 V206 L150 282 L18 206 V94 Z"
                  stroke="#719bd0"
                  strokeOpacity=".18"
                  strokeWidth="1.5"
                />
                <path
                  d="M150 55 L245 110 V190 L150 245 L55 190 V110 Z"
                  stroke="#719bd0"
                  strokeOpacity=".25"
                  strokeWidth="1.5"
                />
                <path
                  d="M150 88 L205 120 V180 L150 212 L95 180 V120 Z"
                  stroke="#719bd0"
                  strokeOpacity=".35"
                  strokeWidth="2"
                />
                <path
                  d="M150 88 V150 L205 180 M150 150 L95 180"
                  stroke="#91b8ed"
                  strokeOpacity=".4"
                  strokeWidth="2"
                />
                <circle cx="150" cy="150" r="12" fill="#719bd0" fillOpacity=".3" />
                <circle cx="150" cy="150" r="5" fill="#a5c9f5" />
              </svg>
            </div>

            <div className={`${styles.floatingLabel} ${styles.systemLabel}`}>
              <span>SYSTEM</span>
              <p>AUTOMATION ENGINE</p>
            </div>

            <div className={`${styles.floatingLabel} ${styles.architectureLabel}`}>
              <span>ARCHITECTURE</span>
              <p>MODULAR · SCALABLE</p>
            </div>

            <div className={styles.previewCard}>
              <div className={styles.previewHeader}>
                <div className={styles.workspaceIdentity}>
                  <div className={styles.workspaceIcon}>◈</div>
                  <div>
                    <p>Workspace</p>
                    <span>Overview</span>
                  </div>
                </div>

                <span className={styles.operational}>
                  <i /> Systems operational
                </span>
              </div>

              <div className={styles.previewBody}>
                <div className={styles.previewIntro}>
                  <span>WORKSPACE OVERVIEW</span>
                  <h3>Your workflows</h3>
                  <p>Monitor and manage your automations.</p>
                </div>

                <div className={styles.stats}>
                  {stats.map((stat) => (
                    <div key={stat.label} className={styles.statCard}>
                      <span>{stat.label}</span>
                      <strong>{stat.value}</strong>
                    </div>
                  ))}
                </div>

                <div className={styles.executions}>
                  <div className={styles.executionsHeading}>
                    <h4>Recent executions</h4>
                    <span>View history →</span>
                  </div>

                  <div className={styles.executionList}>
                    {executions.map((run) => (
                      <div key={run.name} className={styles.executionRow}>
                        <div className={styles.executionIdentity}>
                          <div className={styles.executionIcon}>↗</div>
                          <div>
                            <p>{run.name}</p>
                            <span>{run.time}</span>
                          </div>
                        </div>

                        <span
                          className={
                            run.status === 'Success'
                              ? styles.success
                              : styles.failed
                          }
                        >
                          <i /> {run.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.previewFooter}>
                  <span>Workspace activity</span>
                  <span>Overview ↗</span>
                </div>
              </div>
            </div>

            <p className={styles.showcaseCaption}>
              NEVORA — AUTOMATION, REIMAGINED.
            </p>
          </div>
        </div>
      </section>

      <section id="features" className={styles.featuresSection}>
        <div className={styles.featuresInner}>
          <div className={styles.sectionIntro}>
            <span>THE PLATFORM</span>
            <h2>Everything flows from one workspace.</h2>
            <p>
              Create workflows visually and control how every step executes.
            </p>
          </div>

          <div className={styles.featureGrid}>
            {features.map((feature) => (
              <article key={feature.number} className={styles.featureCard}>
                <div className={styles.featureTop}>
                  <span>/ {feature.number}</span>
                  <span>{feature.icon}</span>
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Link href="/" className={styles.logo}>
            nevora<span>.</span>
          </Link>

          <p>
            © {new Date().getFullYear()} Nevora. Built to simplify automation.
          </p>
        </div>
      </footer>
    </main>
  );
}