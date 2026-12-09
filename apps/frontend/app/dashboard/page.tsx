'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

import {
  createWorkflow,
  getWorkflows,
} from '@/features/workflows/api';

import { Workflow } from '@/types/workflow';

import styles from './dashboard.module.css';

export default function DashboardPage() {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');

  async function loadWorkflows() {
    try {
      const response = await getWorkflows();
      setWorkflows(response.data);
      setError('');
    } catch (error) {
      console.error('LOAD WORKFLOWS ERROR:', error);
      setError('Unable to load your workflows. Please try again.');
    } finally {
      setFetching(false);
    }
  }

  async function handleCreate() {
    if (!name.trim()) return;

    try {
      setLoading(true);
      setError('');

      await createWorkflow(name.trim());

      setName('');
      await loadWorkflows();
    } catch (error) {
      console.error('CREATE WORKFLOW ERROR:', error);
      setError('Unable to create workflow. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWorkflows();
  }, []);

  return (
    <main className={styles.dashboard}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <Link href="/" className={styles.logo}>
          nevora<span>.</span>
        </Link>

        <div className={styles.sidebarSection}>
          <p className={styles.sidebarLabel}>WORKSPACE</p>

          <Link href="/dashboard" className={styles.activeNav}>
            <span className={styles.navIcon}>▦</span>
            Dashboard
          </Link>
        </div>

        <div className={styles.sidebarSection}>
          <p className={styles.sidebarLabel}>AUTOMATION</p>

          <div className={styles.workflowsNav}>
            <span className={styles.navIcon}>◇</span>
            Workflows

            <span className={styles.navCount}>
              {workflows.length}
            </span>
          </div>
        </div>

        <div className={styles.workspaceStatus}>
          <div className={styles.statusHeading}>
            <span />
            Workspace active
          </div>

          <p>Your automation workspace is ready.</p>
        </div>
      </aside>

      {/* Main content */}
      <section className={styles.mainContent}>
        {/* Topbar */}
        <header className={styles.topbar}>
          <p>
            Workspace <span>/</span> Overview
          </p>

          <Link href="/" className={styles.websiteLink}>
            Visit website ↗
          </Link>
        </header>

        <div className={styles.contentContainer}>
          {/* Welcome section */}
          <section className={styles.welcomeSection}>
            <div>
              <div className={styles.sectionEyebrow}>
                <span />
                WORKSPACE OVERVIEW
              </div>

              <h1>Your workspace.</h1>

              <p>
                Build, manage and organize your automations.
              </p>
            </div>

            <div className={styles.workflowCount}>
              <span>{workflows.length}</span>{' '}
              {workflows.length === 1 ? 'workflow' : 'workflows'} created
            </div>
          </section>

          {/* Overview cards */}
          <section className={styles.overviewCards}>
            <div className={styles.overviewCard}>
              <div className={styles.cardHeading}>
                <p>Total workflows</p>
                <span className={styles.cardIcon}>◈</span>
              </div>

              <p className={styles.cardValue}>
                {workflows.length}
              </p>

              <p className={styles.cardDescription}>
                Workflows in your workspace
              </p>
            </div>

            <div className={styles.overviewCard}>
              <div className={styles.cardHeading}>
                <p>Workspace status</p>
                <span className={styles.activeIcon}>⌘</span>
              </div>

              <p className={styles.activeValue}>Active</p>

              <p className={styles.cardDescription}>
                Your workspace is ready
              </p>
            </div>
          </section>

          {/* Create workflow */}
          <section className={styles.createSection}>
            <div className={styles.sectionHeading}>
              <h2>Create a workflow</h2>
              <p>Start building your next automation.</p>
            </div>

            <div className={styles.createCard}>
              <div className={styles.createControls}>
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') handleCreate();
                  }}
                  placeholder="Give your workflow a name..."
                  className={styles.workflowInput}
                />

                <button
                  onClick={handleCreate}
                  disabled={loading || !name.trim()}
                  className={styles.createButton}
                >
                  {loading ? 'Creating...' : '+ Create workflow'}
                </button>
              </div>

              {error && (
                <p className={styles.errorMessage}>
                  {error}
                </p>
              )}
            </div>
          </section>

          {/* Workflow list */}
          <section className={styles.workflowSection}>
            <div className={styles.workflowSectionHeading}>
              <div>
                <h2>Your workflows</h2>
                <p>All your created automations in one place.</p>
              </div>

              <span className={styles.totalBadge}>
                {workflows.length} total
              </span>
            </div>

            {fetching ? (
              <div className={styles.loadingState}>
                Loading workflows...
              </div>
            ) : workflows.length === 0 ? (
              <div className={styles.emptyState}>
                <div className={styles.emptyIcon}>◈</div>

                <h3>No workflows yet</h3>

                <p>
                  Your workspace is waiting for its first automation.
                  Create a workflow above to get started.
                </p>
              </div>
            ) : (
              <div className={styles.workflowGrid}>
                {workflows.map((workflow) => (
                  <Link
                    href={`/workflows/${workflow.id}`}
                    key={workflow.id}
                    className={styles.workflowCard}
                  >
                    <div className={styles.workflowCardTop}>
                      <div className={styles.workflowIcon}>◈</div>

                      <span className={styles.workflowArrow}>↗</span>
                    </div>

                    <h3>{workflow.name}</h3>

                    <p className={styles.workflowId}>
                      ID: {workflow.id}
                    </p>

                    <div className={styles.workflowCardFooter}>
                      <span>Open workflow</span>
                      <span>Explore →</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* Footer */}
          <footer className={styles.footer}>
            <p>NEVORA · AUTOMATION, REIMAGINED.</p>
          </footer>
        </div>
      </section>
    </main>
  );
}