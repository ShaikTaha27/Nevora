'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

import {
  createWorkflow,
  getWorkflows,
} from '@/features/workflows/api';

import { Workflow } from '@/types/workflow';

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
    <main className="flex min-h-screen bg-[#0b0e13] text-[#eef1f5]">

      {/* Sidebar */}
      <aside className="hidden w-[250px] shrink-0 flex-col border-r border-white/[0.07] bg-[#0e131b] px-6 py-7 md:flex">

        <Link href="/" className="text-2xl font-bold tracking-tight">
          nevora<span className="text-[#6b9ee8]">.</span>
        </Link>

        <div className="mt-12">
          <p className="mb-4 px-3 text-[10px] font-semibold tracking-[0.2em] text-[#596474]">
            WORKSPACE
          </p>

          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-lg border border-[#719bd0]/15 bg-[#719bd0]/[0.09] px-4 py-3 text-sm font-medium text-[#a9c8f0]"
          >
            <span className="text-lg">▦</span>
            Dashboard
          </Link>
        </div>

        <div className="mt-9">
          <p className="mb-4 px-3 text-[10px] font-semibold tracking-[0.2em] text-[#596474]">
            AUTOMATION
          </p>

          <div className="flex items-center gap-3 px-4 py-3 text-sm text-[#929ba9]">
            <span className="text-lg">◇</span>
            Workflows
            <span className="ml-auto rounded-md bg-white/[0.06] px-2 py-0.5 text-[10px]">
              {workflows.length}
            </span>
          </div>
        </div>

        <div className="mt-auto rounded-xl border border-white/[0.08] bg-[#131a24] p-4">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#78b9a3]" />
            <span className="text-xs font-medium text-[#78b9a3]">
              Workspace active
            </span>
          </div>

          <p className="text-xs leading-5 text-[#788391]">
            Your automation workspace is ready.
          </p>
        </div>

      </aside>

      {/* Main content */}
      <section className="min-w-0 flex-1">

        {/* Topbar */}
        <header className="flex h-[76px] items-center justify-between border-b border-white/[0.07] px-6 sm:px-10">

          <div>
            <p className="text-xs text-[#788391]">
              Workspace / Overview
            </p>
          </div>

          <Link
            href="/"
            className="text-xs text-[#929ba9] transition hover:text-white"
          >
            Visit website ↗
          </Link>

        </header>

        <div className="mx-auto max-w-[1250px] px-6 py-10 sm:px-10">

          {/* Welcome section */}
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

            <div>
              <div className="mb-4 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#78b9a3]" />
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#78b9a3]">
                  WORKSPACE OVERVIEW
                </span>
              </div>

              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Your workspace.
              </h1>

              <p className="mt-3 text-sm text-[#929ba9]">
                Build, manage and organize your automations.
              </p>
            </div>

            <div className="text-sm text-[#788391]">
              <span className="text-[#a9c8f0]">
                {workflows.length}
              </span>{' '}
              {workflows.length === 1 ? 'workflow' : 'workflows'} created
            </div>

          </div>

          {/* Overview cards */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2">

            <div className="rounded-xl border border-white/[0.08] bg-[#111720] p-6">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#929ba9]">
                  Total workflows
                </p>

                <span className="text-lg text-[#91b8ed]">◈</span>
              </div>

              <p className="mt-5 text-3xl font-semibold">
                {workflows.length}
              </p>

              <p className="mt-2 text-xs text-[#687483]">
                Workflows in your workspace
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#111720] p-6">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#929ba9]">
                  Workspace status
                </p>

                <span className="text-lg text-[#78b9a3]">⌘</span>
              </div>

              <p className="mt-5 text-3xl font-semibold text-[#78b9a3]">
                Active
              </p>

              <p className="mt-2 text-xs text-[#687483]">
                Your workspace is ready
              </p>
            </div>

          </div>

          {/* Create workflow */}
          <div className="mt-12">

            <div className="mb-5">
              <h2 className="text-lg font-semibold">
                Create a workflow
              </h2>

              <p className="mt-1 text-xs text-[#788391]">
                Start building your next automation.
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.09] bg-[#111720] p-5 sm:p-6">

              <div className="flex flex-col gap-4 sm:flex-row">

                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleCreate();
                  }}
                  placeholder="Give your workflow a name..."
                  className="min-w-0 flex-1 rounded-lg border border-white/[0.1] bg-[#0b0e13] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-[#596474] focus:border-[#719bd0]"
                />

                <button
                  onClick={handleCreate}
                  disabled={loading || !name.trim()}
                  className="rounded-lg bg-[#416fae] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#527fbd] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {loading ? 'Creating...' : '+ Create workflow'}
                </button>

              </div>

              {error && (
                <p className="mt-4 text-xs text-[#d99a76]">
                  {error}
                </p>
              )}

            </div>
          </div>

          {/* Workflow list */}
          <div className="mt-12">

            <div className="mb-5 flex items-center justify-between">

              <div>
                <h2 className="text-lg font-semibold">
                  Your workflows
                </h2>

                <p className="mt-1 text-xs text-[#788391]">
                  All your created automations in one place.
                </p>
              </div>

              <span className="rounded-md border border-white/[0.08] bg-[#111720] px-3 py-1.5 text-xs text-[#929ba9]">
                {workflows.length} total
              </span>

            </div>

            {fetching ? (
              <div className="rounded-xl border border-white/[0.08] bg-[#111720] px-6 py-12 text-center text-sm text-[#788391]">
                Loading workflows...
              </div>
            ) : workflows.length === 0 ? (

              <div className="rounded-xl border border-dashed border-white/[0.13] bg-[#111720]/60 px-6 py-16 text-center">

                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-[#719bd0]/20 bg-[#719bd0]/[0.08] text-2xl text-[#91b8ed]">
                  ◈
                </div>

                <h3 className="mt-6 text-base font-semibold">
                  No workflows yet
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#788391]">
                  Your workspace is waiting for its first automation.
                  Create a workflow above to get started.
                </p>

              </div>

            ) : (

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

                {workflows.map((workflow) => (
                  <Link
                    href={`/workflows/${workflow.id}`}
                    key={workflow.id}
                    className="group rounded-xl border border-white/[0.08] bg-[#111720] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#719bd0]/40 hover:bg-[#141d29]"
                  >

                    <div className="flex items-center justify-between">

                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#719bd0]/20 bg-[#719bd0]/[0.08] text-xl text-[#91b8ed]">
                        ◈
                      </div>

                      <span className="text-sm text-[#596474] transition group-hover:translate-x-1 group-hover:text-[#91b8ed]">
                        ↗
                      </span>

                    </div>

                    <h3 className="mt-6 truncate text-sm font-semibold text-[#e6eaf0]">
                      {workflow.name}
                    </h3>

                    <p className="mt-2 truncate font-mono text-[10px] text-[#687483]">
                      ID: {workflow.id}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">

                      <span className="text-[10px] text-[#788391]">
                        Open workflow
                      </span>

                      <span className="text-xs text-[#91b8ed]">
                        Explore →
                      </span>

                    </div>

                  </Link>
                ))}

              </div>

            )}

          </div>

          {/* Footer */}
          <footer className="mt-16 border-t border-white/[0.07] pt-6">
            <p className="text-xs text-[#596474]">
              NEVORA · AUTOMATION, REIMAGINED.
            </p>
          </footer>

        </div>
      </section>
    </main>
  );
}