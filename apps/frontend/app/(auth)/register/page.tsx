'use client';

import { useState } from 'react';
import Link from 'next/link';
import { registerUser } from '@/features/auth/api';
import {useRouter} from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';

export default function RegisterPage() {
  const router = useRouter();
  const setToken = useAuthStore((state)=> state.setToken);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    try {
      setLoading(true);

      const response = await registerUser(email, password);

      setToken(response.data.accessToken);

      alert('Account created sucessfully');

      router.push('/dashboard');

      
    } catch (error:any) {
      console.error(error);

      const message = error.response?.data?.message;

      alert(
        Array.isArray(message)
          ? message.join('\n')
          : message || 'Registration failed'
      )


    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen overflow-hidden bg-[#0b0e13] text-[#eef1f5]">

      {/* Background atmosphere */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#416fae]/10 blur-[130px]" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#416fae]/10 blur-[130px]" />

      {/* Left branding panel */}
      <section className="relative hidden w-1/2 flex-col justify-between border-r border-white/[0.07] p-12 lg:flex">

        <Link href="/" className="relative z-10 w-fit text-2xl font-bold tracking-tight">
          nevora<span className="text-[#6b9ee8]">.</span>
        </Link>

        <div className="relative z-10 max-w-lg">

          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#719bd0]" />
            <span className="text-xs tracking-[0.25em] text-[#91b8ed]">
              BUILD WITHOUT LIMITS
            </span>
          </div>

          <h1 className="text-5xl font-semibold leading-[1.15] tracking-tight">
            Turn your
            <br />
            ideas into
            <br />
            <span className="text-[#7da6d8]">workflows.</span>
          </h1>

          <p className="mt-7 max-w-md text-base leading-8 text-[#929ba9]">
            One workspace. Connected services. Powerful automation.
            Start building something meaningful with Nevora.
          </p>

        </div>

        {/* Geometric symbol */}
        <div className="pointer-events-none absolute right-[-100px] top-1/2 -translate-y-1/2 opacity-40">

          <svg viewBox="0 0 300 300" className="h-[420px] w-[420px]" fill="none">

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

            <circle cx="150" cy="150" r="12" fill="#719bd0" fillOpacity=".4" />
            <circle cx="150" cy="150" r="5" fill="#a5c9f5" />

          </svg>

        </div>

        <p className="relative z-10 text-xs text-[#66717f]">
          © {new Date().getFullYear()} Nevora. Automation, reimagined.
        </p>

      </section>

      {/* Registration panel */}
      <section className="relative flex min-h-screen w-full items-center justify-center px-6 py-16 lg:w-1/2">

        <div className="w-full max-w-md">

          {/* Mobile branding */}
          <Link href="/" className="mb-14 block text-2xl font-bold tracking-tight lg:hidden">
            nevora<span className="text-[#6b9ee8]">.</span>
          </Link>

          <div className="mb-10">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#719bd0]/20 bg-[#719bd0]/[0.07] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#78b9a3]" />
              <span className="text-[10px] tracking-widest text-[#91b8ed]">
                CREATE YOUR WORKSPACE
              </span>
            </div>

            <h2 className="text-3xl font-semibold tracking-tight">
              Create your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#929ba9]">
              Get started with Nevora and build your first workflow.
            </p>

          </div>

          {/* Form */}
          <div className="space-y-6">

            <div>
              <label className="mb-2 block text-sm font-medium text-[#c4cbd5]">
                Email address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-white/[0.1] bg-[#131a24] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-[#596474] focus:border-[#719bd0] focus:ring-2 focus:ring-[#719bd0]/10"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#c4cbd5]">
                Password
              </label>

              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-lg border border-white/[0.1] bg-[#131a24] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-[#596474] focus:border-[#719bd0] focus:ring-2 focus:ring-[#719bd0]/10"
              />

              <p className="mt-2 text-xs text-[#687483]">
                Choose a secure password for your account.
              </p>
            </div>

            <button
              onClick={handleRegister}
              disabled={loading || !email || !password}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#416fae] py-3.5 text-sm font-semibold text-white transition hover:bg-[#527fbd] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Creating account...' : 'Create Account'}

              {!loading && <span>→</span>}
            </button>

          </div>

          {/* Login link */}
          <div className="mt-8 border-t border-white/[0.08] pt-7 text-center">

            <p className="text-sm text-[#929ba9]">
              Already have an account?{' '}
              <Link
                href="/login"
                className="font-medium text-[#91b8ed] transition hover:text-white"
              >
                Sign in
              </Link>
            </p>

          </div>

          <p className="mt-12 text-center text-[10px] tracking-wider text-[#596474]">
            NEVORA · WORKFLOW AUTOMATION PLATFORM
          </p>

        </div>
      </section>

    </main>
  );
}