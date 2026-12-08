import Link from 'next/link';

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
    <main className="min-h-screen overflow-hidden bg-[#0b0e13] text-[#eef1f5]">

      {/* Navigation */}
      <nav className="relative z-20 border-b border-white/[0.07]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 lg:px-12">

          <Link href="/" className="text-2xl font-bold tracking-tight">
            nevora<span className="text-[#6b9ee8]">.</span>
          </Link>

          <div className="hidden items-center gap-9 text-sm text-[#929ba9] md:flex">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#platform" className="transition hover:text-white">
              Platform
            </a>
          </div>

          <div className="flex items-center gap-5">
            <Link
              href="/login"
              className="text-sm text-[#b2bac5] transition hover:text-white"
            >
              Sign in
            </Link>

            <Link
              href="/register"
              className="rounded-lg bg-[#416fae] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#527fbd]"
            >
              Get started ↗
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative">

        <div className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-[#416fae]/[0.055] blur-[130px]" />

        <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-8 lg:px-12 lg:py-24">

          {/* Hero Content */}
          <div className="relative z-10">

            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/[0.09] bg-white/[0.025] px-4 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#78b9a3]" />
              <span className="text-xs font-medium tracking-wide text-[#aeb8c5]">
                WORKFLOW AUTOMATION PLATFORM
              </span>
            </div>

            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.1] tracking-[-0.045em] sm:text-6xl lg:text-[72px]">
              Workflows that
              <br />
              <span className="text-[#7da6d8]">move work</span>
              <br />
              forward.
            </h1>

            <p className="mt-8 max-w-lg text-base leading-8 text-[#929ba9]">
              Build powerful automations without complicated processes.
              Connect services, define logic and execute everything
              from one visual workspace.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">

              <Link
                href="/register"
                className="rounded-lg bg-[#416fae] px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#527fbd]"
              >
                Build your first workflow →
              </Link>

              <Link
                href="/login"
                className="rounded-lg border border-white/[0.12] px-7 py-4 text-sm font-medium text-[#c0c7d1] transition hover:border-white/25 hover:bg-white/[0.04]"
              >
                Sign in
              </Link>

            </div>

            {/* Product qualities */}
            <div className="mt-16 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/[0.08] pt-8">

              <div>
                <p className="text-lg font-semibold">Visual</p>
                <p className="mt-1 text-xs text-[#788391]">
                  Node-based editor
                </p>
              </div>

              <div>
                <p className="text-lg font-semibold">Flexible</p>
                <p className="mt-1 text-xs text-[#788391]">
                  Conditional logic
                </p>
              </div>

              <div>
                <p className="text-lg font-semibold">Connected</p>
                <p className="mt-1 text-xs text-[#788391]">
                  HTTP & webhooks
                </p>
              </div>

            </div>
          </div>

          {/* Futuristic Product Showcase */}
          <div id="platform" className="relative isolate px-2 py-12 sm:px-6 sm:py-16">

            {/* Background lighting */}
            <div className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#416fae]/15 blur-[110px]" />

            {/* Orbital rings */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#719bd0]/10" />

            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#719bd0]/15" />

            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#719bd0]/20" />

            {/* Geometric Nevora symbol */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none">
              <svg
                viewBox="0 0 300 300"
                fill="none"
                className="h-[300px] w-[300px] sm:h-[390px] sm:w-[390px]"
              >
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

            {/* Floating labels */}
            <div className="absolute left-0 top-16 hidden rounded-lg border border-white/10 bg-[#111720]/90 px-4 py-3 backdrop-blur-md sm:block">
              <p className="font-mono text-[9px] tracking-widest text-gray-500">
                SYSTEM
              </p>
              <p className="mt-1 text-xs font-medium text-[#91b8ed]">
                AUTOMATION ENGINE
              </p>
            </div>

            <div className="absolute bottom-24 right-0 hidden rounded-lg border border-white/10 bg-[#111720]/90 px-4 py-3 backdrop-blur-md sm:block">
              <p className="font-mono text-[9px] tracking-widest text-gray-500">
                ARCHITECTURE
              </p>
              <p className="mt-1 text-xs font-medium text-[#91b8ed]">
                MODULAR · SCALABLE
              </p>
            </div>

            {/* Dashboard card */}
            <div className="relative z-10 overflow-hidden rounded-xl border border-white/[0.13] bg-[#111720]/95 shadow-[0_30px_100px_rgba(0,0,0,0.65)] backdrop-blur-xl">

              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">

                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#719bd0]/20 bg-[#719bd0]/10 text-xl text-[#91b8ed]">
                    ◈
                  </div>

                  <div>
                    <p className="text-sm font-semibold">Workspace</p>
                    <p className="text-[10px] text-gray-500">Overview</p>
                  </div>
                </div>

                <span className="rounded-md border border-[#78b9a3]/20 bg-[#78b9a3]/[0.08] px-3 py-1.5 text-[10px] text-[#78b9a3]">
                  ● Systems operational
                </span>

              </div>

              <div className="p-6">

                <div className="mb-7">
                  <p className="text-[10px] tracking-widest text-gray-500">
                    WORKSPACE OVERVIEW
                  </p>

                  <h3 className="mt-2 text-xl font-semibold">
                    Your workflows
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Monitor and manage your automations.
                  </p>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-3 gap-3">

                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-white/[0.08] bg-[#171f2a] p-4"
                    >
                      <p className="text-[10px] text-gray-500">
                        {stat.label}
                      </p>

                      <p className="mt-3 text-xl font-semibold">
                        {stat.value}
                      </p>
                    </div>
                  ))}

                </div>

                {/* Recent executions */}
                <div className="mt-8">

                  <div className="mb-4 flex justify-between">
                    <h4 className="text-sm font-semibold">
                      Recent executions
                    </h4>

                    <span className="text-[10px] text-[#91b8ed]">
                      View history →
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-lg border border-white/[0.08]">

                    {executions.map((run, index) => (
                      <div
                        key={run.name}
                        className={`flex items-center justify-between gap-3 px-4 py-4 ${
                          index !== executions.length - 1
                            ? 'border-b border-white/[0.06]'
                            : ''
                        }`}
                      >

                        <div className="flex min-w-0 items-center gap-3">

                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#719bd0]/10 text-[#91b8ed]">
                            ↗
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-xs font-medium">
                              {run.name}
                            </p>

                            <p className="mt-1 text-[10px] text-gray-500">
                              {run.time}
                            </p>
                          </div>

                        </div>

                        <span
                          className={`shrink-0 text-[10px] ${
                            run.status === 'Success'
                              ? 'text-[#78b9a3]'
                              : 'text-[#d99a76]'
                          }`}
                        >
                          ● {run.status}
                        </span>

                      </div>
                    ))}

                  </div>
                </div>

                <div className="mt-5 flex justify-between border-t border-white/[0.07] pt-4">
                  <span className="text-[10px] text-gray-500">
                    Workspace activity
                  </span>

                  <span className="text-[10px] text-[#91b8ed]">
                    Overview ↗
                  </span>
                </div>

              </div>
            </div>

            <p className="mt-8 text-center font-mono text-[10px] tracking-[0.3em] text-gray-500">
              NEVORA — AUTOMATION, REIMAGINED.
            </p>

          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="border-t border-white/[0.07] bg-[#0e131b]"
      >
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12">

          <div className="mb-14 max-w-xl">

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#83a9d8]">
              THE PLATFORM
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Everything flows from one workspace.
            </h2>

            <p className="mt-4 leading-7 text-[#929ba9]">
              Create workflows visually and control how every step executes.
            </p>

          </div>

          <div className="grid gap-5 md:grid-cols-3">

            {features.map((feature) => (
              <div
                key={feature.number}
                className="group rounded-xl border border-white/[0.08] bg-[#131a24] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#83a9d8]/40"
              >

                <div className="flex items-center justify-between">

                  <span className="font-mono text-xs text-[#83a9d8]">
                    / {feature.number}
                  </span>

                  <span className="text-xl text-[#a2b4ca]">
                    {feature.icon}
                  </span>

                </div>

                <h3 className="mt-8 text-lg font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#929ba9]">
                  {feature.description}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.07]">

        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center lg:px-12">

          <Link href="/" className="text-xl font-bold">
            nevora<span className="text-[#6b9ee8]">.</span>
          </Link>

          <p className="text-xs text-[#788391]">
            © {new Date().getFullYear()} Nevora. Built to simplify automation.
          </p>

        </div>
      </footer>

    </main>
  );
}