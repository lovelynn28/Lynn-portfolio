import { ArrowRight, Briefcase, ExternalLink, Mail, MapPin, Sparkles } from "lucide-react";

export default function LynnPortfolio() {
  const metrics = [
    { value: '600+', label: 'applications tracked across enterprise reporting workflows' },
    { value: '700+', label: 'distribution lists rationalized for cleaner governance' },
    { value: '35%', label: 'reduction in manual tracking time through process improvement' },
    { value: '3+ years', label: 'experience across consulting, technology, and operations' },
  ];

  const expertise = [
    'Program & Project Management',
    'Business Analysis',
    'Governance, Risk & Compliance',
    'Operational Excellence',
    'Process Improvement',
    'Executive Reporting',
    'Stakeholder Management',
    'Jira, Confluence & Smartsheet',
  ];

  const experience = [
    {
      company: 'AArete',
      role: 'Technology Business Associate',
      period: 'Recent',
      summary:
        'Delivered structure, visibility, and coordination across complex enterprise technology initiatives involving application tracking, readiness reporting, documentation, and stakeholder alignment.',
    },
    {
      company: 'KPMG',
      role: 'Financial Services Solutions Consultant',
      period: 'Prior',
      summary:
        'Supported compliance-focused and process optimization initiatives in regulated environments, contributing to control-aligned analysis, documentation, and operational improvements.',
    },
    {
      company: 'JPMorgan Chase',
      role: 'Leadership Development Program Intern',
      period: 'Earlier',
      summary:
        'Built strong foundations in enterprise operations, finance, and cross-functional collaboration within a fast-paced corporate setting.',
    },
  ];

  const caseStudies = [
    {
      title: 'Enterprise Application Status Tracker',
      subtitle: 'Operational visibility at scale',
      challenge:
        'Large initiatives often suffer from fragmented status reporting, inconsistent updates, and limited executive visibility across teams and applications.',
      action:
        'Designed and maintained a centralized tracking approach spanning 600+ applications, aligning stakeholders around readiness, dependencies, and status reporting.',
      result:
        'Improved reporting discipline, created clearer leadership visibility, and reduced friction in cross-functional coordination.',
    },
    {
      title: 'Distribution List Rationalization',
      subtitle: 'Governance and communication clean-up',
      challenge:
        'Overgrown distribution lists can create governance gaps, communication errors, and inefficiencies in enterprise environments.',
      action:
        'Supported the clean-up and rationalization of 700+ distribution lists, bringing more structure and sustainability to communications processes.',
      result:
        'Reduced communication inefficiencies, improved control, and supported a more reliable operating model.',
    },
    {
      title: 'Documentation & Knowledge Standardization',
      subtitle: 'Scalable execution through better artifacts',
      challenge:
        'Teams often lose time when processes are undocumented or knowledge transfer depends on individuals rather than reusable systems.',
      action:
        'Created templates, process documentation, and structured artifacts to support repeatable execution, onboarding, and collaboration.',
      result:
        'Enabled stronger knowledge transfer, improved team consistency, and made delivery workflows more scalable.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0b0b0d] text-[#f5f1e8]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.08),transparent_28%),linear-gradient(to_bottom,rgba(255,255,255,0.02),transparent_20%)]" />

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-2 text-sm text-[#e7d39a]">
                <Sparkles className="h-4 w-4" />
                Personal Brand Portfolio
              </div>
              <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Lynn Barber
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-[#d6d0c4]">
                I bring calm, structure, and strategic execution to complex business and technology environments. My work blends operations, program delivery, business analysis, and governance to help organizations move with more clarity and control.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#case-studies"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#f5f1e8] px-6 py-3 text-sm font-medium text-[#111113] transition hover:-translate-y-0.5"
                >
                  View Case Studies
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#experience"
                  className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-medium text-[#f5f1e8] transition hover:bg-white/5"
                >
                  Explore Experience
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.35em] text-[#b8b0a0]">Brand Positioning</p>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                  <p className="text-sm text-[#b8b0a0]">Best Fit Roles</p>
                  <p className="mt-2 text-base leading-7 text-white">
                    Project Management, Program Coordination, Implementation, Operations, Compliance, and Business Analysis.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                  <p className="text-sm text-[#b8b0a0]">Known For</p>
                  <p className="mt-2 text-base leading-7 text-white">
                    Bringing executive-ready reporting, process discipline, and cross-functional alignment to high-visibility work.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                  <p className="text-sm text-[#b8b0a0]">Differentiator</p>
                  <p className="mt-2 text-base leading-7 text-white">
                    A polished blend of consulting presence, operational rigor, and business-technology fluency.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-12">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((item) => (
            <div key={item.label} className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
              <div className="text-3xl font-semibold text-white">{item.value}</div>
              <div className="mt-2 text-sm leading-6 text-[#c9c2b4]">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[1fr_1fr] lg:px-12">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
          <p className="text-xs uppercase tracking-[0.35em] text-[#b8b0a0]">About</p>
          <h2 className="mt-4 text-3xl font-semibold text-white">A premium, polished professional narrative</h2>
          <p className="mt-5 text-base leading-8 text-[#d6d0c4]">
            My portfolio is designed to communicate more than job titles. It shows how I think, how I execute, and the level of structure I bring to teams working through complexity. I excel in environments where coordination, visibility, and disciplined follow-through matter.
          </p>
          <p className="mt-4 text-base leading-8 text-[#d6d0c4]">
            Whether supporting enterprise change, documenting risk-conscious processes, or building reporting systems that leadership can trust, I focus on making work clearer and more scalable.
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
          <p className="text-xs uppercase tracking-[0.35em] text-[#b8b0a0]">Areas of Expertise</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {expertise.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#d4af37]/25 bg-[#d4af37]/10 px-4 py-2 text-sm text-[#f1dfab]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="case-studies" className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.35em] text-[#b8b0a0]">Case Studies</p>
          <h2 className="mt-4 text-4xl font-semibold text-white">Selected work that demonstrates how I create value</h2>
          <p className="mt-5 text-base leading-8 text-[#d6d0c4]">
            These examples show the kind of problems I help solve: fragmented operations, inconsistent visibility, and processes that need stronger structure to scale.
          </p>
        </div>

        <div className="mt-10 grid gap-6">
          {caseStudies.map((study) => (
            <div key={study.title} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 lg:p-10">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-[#e7d39a]">{study.subtitle}</p>
                  <h3 className="mt-3 text-3xl font-semibold text-white">{study.title}</h3>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-[#c9c2b4]">
                  <Briefcase className="h-4 w-4" />
                  Professional Work Sample
                </div>
              </div>

              <div className="mt-8 grid gap-5 lg:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                  <p className="text-sm font-medium text-[#f1dfab]">Challenge</p>
                  <p className="mt-3 text-sm leading-7 text-[#d6d0c4]">{study.challenge}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                  <p className="text-sm font-medium text-[#f1dfab]">Action</p>
                  <p className="mt-3 text-sm leading-7 text-[#d6d0c4]">{study.action}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                  <p className="text-sm font-medium text-[#f1dfab]">Result</p>
                  <p className="mt-3 text-sm leading-7 text-[#d6d0c4]">{study.result}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-7xl px-6 py-8 lg:px-12">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.35em] text-[#b8b0a0]">Experience</p>
          <h2 className="mt-4 text-4xl font-semibold text-white">Career foundation</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {experience.map((item) => (
            <div key={item.company} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm uppercase tracking-[0.22em] text-[#e7d39a]">{item.period}</p>
                <ExternalLink className="h-4 w-4 text-[#8c8579]" />
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-white">{item.role}</h3>
              <p className="mt-2 text-base text-[#bdb5a7]">{item.company}</p>
              <p className="mt-5 text-sm leading-7 text-[#d6d0c4]">{item.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="rounded-[2.25rem] border border-[#d4af37]/20 bg-[linear-gradient(135deg,rgba(212,175,55,0.10),rgba(255,255,255,0.03))] p-8 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[#e7d39a]">Contact</p>
              <h2 className="mt-4 text-4xl font-semibold text-white">Build a stronger first impression</h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[#efe7d7]">
                This site is meant to help recruiters and hiring managers immediately understand your value. Add your headshot, resume link, LinkedIn profile, and email to turn it into a polished personal brand presence.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-[#f5f1e8]">
                <Mail className="h-4 w-4 text-[#e7d39a]" />
                lynnbarber28@gmail.com
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-[#f5f1e8]">
                <MapPin className="h-4 w-4 text-[#e7d39a]" />
                Atlanta, GA
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-[#f5f1e8]">
                <ExternalLink className="h-4 w-4 text-[#e7d39a]" />
                Add LinkedIn URL and resume download link
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
