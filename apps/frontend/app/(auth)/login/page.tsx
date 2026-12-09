'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { loginUser } from '@/features/auth/api';
import { useAuthStore } from '@/store/auth-store';

import styles from './login.module.css';

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const setToken = useAuthStore((state) => state.setToken);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setLoading(true);

      const response = await loginUser(email, password);

      setToken(response.data.accessToken);

      alert('Login successful');
      router.push('/dashboard');
    } catch (error) {
      console.error(error);
      alert('Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.backgroundGlowLeft} />
      <div className={styles.backgroundGlowRight} />

      {/* Branding panel */}
      <section className={styles.brandPanel}>
        <Link href="/" className={styles.logo}>
          nevora<span>.</span>
        </Link>

        <div className={styles.brandContent}>
          <div className={styles.eyebrow}>
            <span />
            YOUR WORKSPACE AWAITS
          </div>

          <h1>
            Pick up
            <br />
            where your
            <br />
            <span>ideas flow.</span>
          </h1>

          <p>
            Your workflows, connections and automations.
            Everything you build, accessible from one workspace.
          </p>
        </div>

        {/* Geometric Nevora symbol */}
        <div className={styles.brandSymbol}>
          <svg
            viewBox="0 0 300 300"
            className={styles.symbolSvg}
            fill="none"
          >
            <path
              d="M150 18 L282 94 V206 L150 282 L18 206 V94 Z"
              stroke="#719bd0"
              strokeOpacity=".3"
              strokeWidth="1.5"
            />

            <path
              d="M150 55 L245 110 V190 L150 245 L55 190 V110 Z"
              stroke="#719bd0"
              strokeOpacity=".4"
              strokeWidth="1.5"
            />

            <path
              d="M150 88 L205 120 V180 L150 212 L95 180 V120 Z"
              stroke="#91b8ed"
              strokeOpacity=".6"
              strokeWidth="2"
            />

            <path
              d="M150 88 V150 L205 180 M150 150 L95 180"
              stroke="#91b8ed"
              strokeOpacity=".6"
              strokeWidth="2"
            />

            <circle
              cx="150"
              cy="150"
              r="12"
              fill="#719bd0"
              fillOpacity=".4"
            />

            <circle cx="150" cy="150" r="5" fill="#a5c9f5" />
          </svg>
        </div>

        <p className={styles.copyright}>
          © {new Date().getFullYear()} Nevora. Automation, reimagined.
        </p>
      </section>

      {/* Login panel */}
      <section className={styles.loginPanel}>
        <div className={styles.loginContainer}>
          <Link href="/" className={styles.mobileLogo}>
            nevora<span>.</span>
          </Link>

          <div className={styles.heading}>
            <div className={styles.welcomeBadge}>
              <span />
              WELCOME BACK
            </div>

            <h2>Sign in to Nevora</h2>

            <p>
              Enter your credentials to access your workspace.
            </p>
          </div>

          {/* Login form */}
          <form className={styles.form} onSubmit={handleLogin}>
            <div className={styles.field}>
              <label htmlFor="email">Email address</label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="password">Password</label>

              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading || !email || !password}
              className={styles.submitButton}
            >
              {loading ? 'Signing in...' : 'Sign In'}

              {!loading && <span>→</span>}
            </button>
          </form>

          {/* Register link */}
          <div className={styles.registerSection}>
            <p>
              Don't have an account?{' '}
              <Link href="/register">
                Create account
              </Link>
            </p>
          </div>

          <p className={styles.footer}>
            NEVORA · WORKFLOW AUTOMATION PLATFORM
          </p>
        </div>
      </section>
    </main>
  );
}