import Link from 'next/link';
import styles from './page.module.css';

const features = [
  {
    number: '01',
    title: 'Design visually.',
    description:
      'Build workflows by connecting nodes on an interactive canvas. Keep complex processes understandable.',
    tag: 'VISUAL WORKFLOW EDITOR',
  },
  {
    number: '02',
    title: 'Execute reliably.',
    description:
      'Run workflows through a queue-backed execution engine with conditional logic and execution tracking.',
    tag: 'EXECUTION ENGINE',
  },
  {
    number: '03',
    title: 'Connect everything.',
    description:
      'Integrate external services using HTTP requests, webhooks and scheduled workflows.',
    tag: 'INTEGRATIONS',
  },
];

const nodes = [
  { name: 'Trigger', detail: 'Workflow started', type: 'trigger' },
  { name: 'HTTP Request', detail: 'Fetch customer data', type: 'http' },
  { name: 'Condition', detail: 'Check response', type: 'condition' },
  { name: 'Transform', detail: 'Process result', type: 'transform' },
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
            <a href="#platform">Platform</a>
            <a href="#features">Features</a>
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
            <span className={styles.eyebrow}>
              A BETTER WAY TO AUTOMATE
            </span>

            <h1>
              Make work
              <br />
              <span>flow.</span>
            </h1>

            <p className={styles.heroDescription}>
              Design workflows. Connect services. Automate the
              repetitive. Nevora gives you one visual workspace
              to build and run your automations.
            </p>

            <div className={styles.heroActions}>
              <Link href="/register" className={styles.primaryButton}>
                Start building <span>→</span>
              </Link>

              <a href="#platform" className={styles.secondaryButton}>
                Explore the platform <span>↓</span>
              </a>
            </div>

            <div className={styles.heroNote}>
              <span className={styles.noteDot} />
              Visual automation. Complete control.
            </div>
          </div>

          <div id="platform" className={styles.productVisual}>
            <div className={styles.visualTopbar}>
              <div className={styles.windowControls}>
                <i />
                <i />
                <i />
              </div>
              <span>NEVORA / WORKFLOW EDITOR</span>
              <span className={styles.savedStatus}>● Saved</span>
            </div>

            <div className={styles.editor}>
              <aside className={styles.editorSidebar}>
                <div className={styles.sidebarBrand}>N</div>
                <div className={styles.sidebarItem}>⌂</div>
                <div className={`${styles.sidebarItem} ${styles.sidebarActive}`}>
                  ◈
                </div>
                <div className={styles.sidebarItem}>◷</div>
                <div className={styles.sidebarItem}>⚙</div>
              </aside>

              <div className={styles.canvas}>
                <div className={styles.canvasHeading}>
                  <div>
                    <span>WORKFLOW / 001</span>
                    <h3>Customer data pipeline</h3>
                  </div>
                  <div className={styles.canvasActions}>
                    <span>Draft</span>
                    <button type="button">Run workflow ↗</button>
                  </div>
                </div>

                <div className={styles.workflow}>
                  {nodes.map((node, index) => (
                    <div key={node.name} className={styles.nodeGroup}>
                      <div className={styles.workflowNode}>
                        <div className={`${styles.nodeIcon} ${styles[node.type]}`}>
                          {index === 0 ? '▶' : index === 1 ? '↗' : index === 2 ? '◇' : '⌘'}
                        </div>

                        <div className={styles.nodeText}>
                          <span>STEP {String(index + 1).padStart(2, '0')}</span>
                          <strong>{node.name}</strong>
                          <small>{node.detail}</small>
                        </div>

                        <div className={styles.nodeMenu}>···</div>
                      </div>

                      {index !== nodes.length - 1 && (
                        <div className={styles.connector}>
                          <span />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className={styles.canvasFooter}>
                  <span>4 nodes</span>
                  <span>● All changes saved</span>
                </div>
              </div>
            </div>

            <div className={styles.visualCaption}>
              <span>01 — THE WORKFLOW EDITOR</span>
              <span>Design · Connect · Execute</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.statement}>
        <div className={styles.statementInner}>
          <span>LESS REPETITION. MORE POSSIBILITY.</span>
          <h2>
            Your processes,
            <br />
            <span>working for you.</span>
          </h2>
          <p>
            From a simple HTTP request to a multi-step automated
            process, build it visually and let Nevora handle
            the execution.
          </p>
        </div>
      </section>

      <section id="features" className={styles.featuresSection}>
        <div className={styles.featuresInner}>
          <div className={styles.sectionHeading}>
            <span>THE PLATFORM</span>
            <h2>Everything you need.<br />Nothing in your way.</h2>
          </div>

          <div className={styles.featureList}>
            {features.map((feature) => (
              <article key={feature.number} className={styles.featureRow}>
                <span className={styles.featureNumber}>
                  {feature.number}
                </span>

                <div className={styles.featureMain}>
                  <span>{feature.tag}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>

                <span className={styles.featureArrow}>↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.closing}>
        <span>READY WHEN YOU ARE</span>
        <h2>Build something<br />that flows.</h2>
        <Link href="/register" className={styles.primaryButton}>
          Get started with Nevora <span>→</span>
        </Link>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Link href="/" className={styles.logo}>
            nevora<span>.</span>
          </Link>

          <p>© {new Date().getFullYear()} Nevora. Built to simplify automation.</p>

          <Link href="/login">Sign in ↗</Link>
        </div>
      </footer>
    </main>
  );
}