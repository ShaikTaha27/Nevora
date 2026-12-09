'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { registerUser } from '@/features/auth/api';
import { useAuthStore } from '@/store/auth-store';

import styles from './register.module.css';

export default function RegisterPage() {
  const router = useRouter();
  const setToken = useAuthStore((state) => state.setToken);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setLoading(true);

      const response = await registerUser(email, password);

      setToken(response.data.accessToken);

      alert('Account created successfully');
      router.push('/dashboard');
    } catch (error: unknown) {
      console.error(error);

      const message = (
        error as {
          response?: {
            data?: {
              message?: string | string[];
            };
          };
        }
      ).response?.data?.message;

      alert(
        Array.isArray(message)
          ? message.join('\n')
          : message || 'Registration failed'
      );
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
            BUILD WITHOUT LIMITS
          </div>

          <h1>
            Turn your
            <br />
            ideas into
            <br />
            <span>workflows.</span>
          </h1>

          <p>
            One workspace. Connected services. Powerful automation.
            Start building something meaningful with Nevora.
          </p>
        </div>

        {/* Geometric symbol */}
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

      {/* Registration panel */}
      <section className={styles.registerPanel}>
        <div className={styles.registerContainer}>
          <Link href="/" className={styles.mobileLogo}>
            nevora<span>.</span>
          </Link>

          <div className={styles.heading}>
            <div className={styles.welcomeBadge}>
              <span />
              CREATE YOUR WORKSPACE
            </div>

            <h2>Create your account</h2>

            <p>
              Get started with Nevora and build your first workflow.
            </p>
          </div>

          {/* Registration form */}
          <form className={styles.form} onSubmit={handleRegister}>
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
                placeholder="Create a password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="new-password"
                required
              />

              <p className={styles.passwordHint}>
                Choose a secure password for your account.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading || !email || !password}
              className={styles.submitButton}
            >
              {loading ? 'Creating account...' : 'Create Account'}

              {!loading && <span>→</span>}
            </button>
          </form>

          {/* Login link */}
          <div className={styles.loginSection}>
            <p>
              Already have an account?{' '}
              <Link href="/login">Sign in</Link>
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