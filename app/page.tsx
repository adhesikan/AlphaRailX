"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/section";
import { CTASection } from "@/components/cta-section";
import {
  CheckCircle2,
  CircleCheck,
  ClipboardCheck,
  FileSearch,
  Handshake,
  ListChecks,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  Workflow,
  Zap
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true, amount: 0.2 }
};

const riaOutcomes = [
  {
    title: "Scale advisor productivity",
    description: "Move from scattered research tasks to guided opportunity queues.",
    example: "Example: AI prioritizes opportunities instead of manual research triage.",
    outcome: "Outcome: More advisor time spent on decisions and client relationships.",
    icon: Target
  },
  {
    title: "Improve client communication",
    description: "Generate structured, review-ready narratives for recurring updates.",
    example: "Example: Weekly ETF/model portfolio updates prepared for advisor review.",
    outcome: "Outcome: Faster, clearer communication with consistent quality.",
    icon: Handshake
  },
  {
    title: "Controlled automation",
    description: "Automate preparation steps while preserving advisor authority.",
    example: "Example: Options workflows drafted automatically but require advisor approval.",
    outcome: "Outcome: Higher throughput without surrendering execution control.",
    icon: Workflow
  },
  {
    title: "Standardize workflows",
    description: "Use consistent structures across ETF, options, and discretionary tasks.",
    example: "Example: Trade rationale and compliance checks follow a common template.",
    outcome: "Outcome: Reduced process drift and better team-level consistency.",
    icon: ListChecks
  },
  {
    title: "Reduce operational overhead",
    description: "Streamline operational loops with repeatable AI-assisted steps.",
    example: "Example: Alerts flow into tracking and reporting with less manual work.",
    outcome: "Outcome: Leaner operations and lower administrative burden.",
    icon: Timer
  },
  {
    title: "Maintain auditability",
    description: "Keep every workflow action traceable and reviewable.",
    example: "Example: Full audit logs capture prompts, approvals, and timestamps.",
    outcome: "Outcome: Stronger compliance posture and easier internal oversight.",
    icon: ClipboardCheck
  }
];

const advisoryUseCases = [
  {
    title: "ETF Workflows",
    problem: "Portfolio teams need frequent updates and rebalancing commentary without increasing prep burden.",
    workflow: "AI drafts portfolio updates, rebalancing summaries, and risk commentary from approved data sources.",
    control: "Advisors review language, edit narrative emphasis, and approve final communication before release.",
    outcome: "Clients receive timely, consistent ETF communication while advisors stay fully accountable."
  },
  {
    title: "Options Workflows",
    problem: "Covered call and protective put programs require careful review and repeatable controls.",
    workflow: "AI prepares trade candidates, rationale, and policy checks for approval-gated trade preparation.",
    control: "Advisors and supervisors approve or reject each recommendation before any downstream action.",
    outcome: "More consistent options execution support with decision support, not decision making."
  },
  {
    title: "Discretionary Workflows",
    problem: "Teams need to sift through market signals quickly while documenting rationale for oversight.",
    workflow: "AI ranks opportunities, drafts market summaries, and structures trade rationale in a standard format.",
    control: "Advisors decide which opportunities move forward and finalize client/account suitability checks.",
    outcome: "Faster discretionary workflow throughput with human-in-the-loop governance."
  }
];

const impactMetrics = [
  "30–50% reduction in research time",
  "40–60% reduction in client update preparation time",
  "5–10 hours saved per advisor per week",
  "Improved consistency and documentation quality",
  "Ability to scale client coverage without adding headcount"
];

function AdvisorProductivityMockup() {
  return (
    <Card className="border-slate-200 shadow-subtle">
      <CardHeader className="space-y-2 pb-3">
        <CardTitle className="text-base">Advisor Productivity Panel</CardTitle>
        <p className="text-xs text-muted-foreground">Prioritized opportunities (static mockup)</p>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        {[
          {
            name: "Tax-loss harvest candidate · Mid Cap Growth",
            rationale: "Drawdown + wash-sale window clears in 3 days.",
            confidence: "High confidence"
          },
          {
            name: "Covered call scan · Large Cap Income Sleeve",
            rationale: "Elevated implied volatility with policy-aligned strike range.",
            confidence: "Medium confidence"
          },
          {
            name: "Risk rebalance flag · Municipal ETF model",
            rationale: "Duration drift exceeds internal threshold by 80 bps.",
            confidence: "High confidence"
          }
        ].map((item) => (
          <div key={item.name} className="rounded-xl border bg-slate-50 p-3">
            <div className="flex items-start justify-between gap-3">
              <p className="font-medium text-slate-900">{item.name}</p>
              <Badge variant="secondary" className="text-[11px]">{item.confidence}</Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{item.rationale}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function ClientUpdateMockup() {
  return (
    <Card className="border-slate-200 shadow-subtle">
      <CardHeader className="space-y-2 pb-3">
        <CardTitle className="text-base">Client Update Preview</CardTitle>
        <p className="text-xs text-muted-foreground">Advisor-reviewed weekly ETF update (static mockup)</p>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="rounded-xl border bg-slate-50 p-3">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">ETF portfolio update</p>
          <p className="mt-1 text-sm">Model allocation held within policy bands; small rebalance completed in international equity sleeve.</p>
        </div>
        <div className="rounded-xl border bg-slate-50 p-3">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Market summary</p>
          <p className="mt-1 text-sm">Rates volatility remained elevated this week; equity breadth improved modestly across large-cap sectors.</p>
        </div>
        <div className="rounded-xl border bg-slate-50 p-3">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Risk section</p>
          <p className="mt-1 text-sm">No concentration threshold breaches. Duration and liquidity checks passed governance controls.</p>
        </div>
        <div className="rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
          Advisor-reviewed content: Approved for distribution with one wording edit.
        </div>
      </CardContent>
    </Card>
  );
}

function ApprovalAuditMockup() {
  return (
    <Card className="border-slate-200 shadow-subtle">
      <CardHeader className="space-y-2 pb-3">
        <CardTitle className="text-base">Approval + Audit Panel</CardTitle>
        <p className="text-xs text-muted-foreground">Approval-based execution and traceability (static mockup)</p>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="rounded-xl border bg-slate-50 p-3">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Pending approvals</p>
          <ul className="mt-2 space-y-2 text-xs text-slate-700">
            <li className="flex items-center justify-between"><span>Protective put roll · 2 accounts</span><span className="font-medium">Pending</span></li>
            <li className="flex items-center justify-between"><span>ETF rebalance summary send</span><span className="font-medium">Ready</span></li>
          </ul>
        </div>
        <div className="rounded-xl border bg-slate-50 p-3">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Approval status</p>
          <p className="mt-1 text-xs text-slate-700">3 approved · 1 escalated · 0 auto-executed</p>
        </div>
        <div className="rounded-xl border bg-slate-50 p-3">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Audit log</p>
          <ul className="mt-2 space-y-1 text-xs text-slate-700">
            <li>09:14 ET · Advisor approved ETF commentary package.</li>
            <li>09:11 ET · Policy check passed (client suitability + risk band).</li>
            <li>09:06 ET · AI draft generated for discretionary opportunity queue.</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

export default function HomePage() {
  return (
    <div>
      <Section className="pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <motion.div {...fadeIn}>
            <Badge variant="secondary">RIA-focused AI consulting</Badge>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Governed AI Workflows for RIAs and Financial Firms
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              We design compliance-aware AI workflows that improve advisor productivity, streamline client
              communication, enable approval-based execution, and reduce operational overhead.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              {[
                "Decision support, not decision making",
                "Human-in-the-loop workflows with advisor review points",
                "Approval-based execution with policy enforcement",
                "Audit trails and traceability across workflow actions",
                "No black-box automation"
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/contact">Book a Strategy Call</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">Talk to an Architect</Link>
              </Button>
            </div>
          </motion.div>
          <motion.div {...fadeIn} className="rounded-3xl border bg-gradient-to-br from-slate-900 to-slate-700 p-8 text-white shadow-subtle">
            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-widest text-slate-300">Compliance-aware systems</p>
                <h2 className="mt-3 text-2xl font-semibold">Governed. Auditable. Human-controlled.</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { icon: ShieldCheck, text: "Approval-based execution with embedded policy checks." },
                  { icon: FileSearch, text: "Traceable audit records for compliance and supervision." },
                  { icon: CircleCheck, text: "Advisor sign-off before trade prep or distribution steps." },
                  { icon: Sparkles, text: "AI-assisted workflow speed without autonomous trading behavior." }
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="rounded-2xl bg-white/10 p-4">
                    <Icon className="h-6 w-6 text-primary" />
                    <p className="mt-3 text-sm text-slate-200">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      <Section className="pt-0">
        <motion.div {...fadeIn} className="rounded-2xl border bg-white p-6 shadow-subtle">
          <p className="text-sm font-medium text-muted-foreground">Trusted by teams across finance</p>
          <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-5">
            {[
              "/logos/logo-1.svg",
              "/logos/logo-2.svg",
              "/logos/logo-3.svg",
              "/logos/logo-4.svg",
              "/logos/logo-5.svg"
            ].map((src) => (
              <div key={src} className="flex items-center justify-center">
                <img src={src} alt="Logo placeholder" width={120} height={32} className="h-8 w-auto" />
              </div>
            ))}
          </div>
        </motion.div>
      </Section>

      <Section className="bg-slate-50">
        <motion.div {...fadeIn} className="space-y-8">
          <div>
            <h2 className="text-3xl font-semibold">What AlphaRailX helps advisory firms do</h2>
            <p className="mt-3 text-muted-foreground">
              Practical workflow outcomes for RIAs and advisory firms using governed AI systems.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {riaOutcomes.map(({ title, description, example, outcome, icon: Icon }) => (
              <Card key={title} className="border-slate-200">
                <CardHeader>
                  <Icon className="h-5 w-5 text-primary" />
                  <CardTitle className="mt-3 text-base">{title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  <p>{description}</p>
                  <p className="text-slate-700">{example}</p>
                  <p className="font-medium text-slate-900">{outcome}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </Section>

      <Section>
        <motion.div {...fadeIn} className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-semibold">Advisory Use Cases</h2>
              <p className="mt-3 text-muted-foreground">
                Built for advisor workflows where compliance-safe execution and oversight are mandatory.
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/services">See consulting offerings</Link>
            </Button>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {advisoryUseCases.map((item) => (
              <Card key={item.title}>
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Problem</p>
                    <p className="mt-1 text-muted-foreground">{item.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">AI-assisted workflow</p>
                    <p className="mt-1 text-muted-foreground">{item.workflow}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Advisor control point</p>
                    <p className="mt-1 text-muted-foreground">{item.control}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Outcome</p>
                    <p className="mt-1 text-slate-900">{item.outcome}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </Section>

      <Section className="bg-slate-50">
        <motion.div {...fadeIn} className="space-y-8">
          <div>
            <h2 className="text-3xl font-semibold">Business Impact</h2>
            <p className="mt-3 text-muted-foreground">
              Representative outcomes from governed workflow programs (illustrative, not guarantees).
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {impactMetrics.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-2xl border bg-white p-4">
                <Zap className="mt-0.5 h-5 w-5 text-primary" />
                <p className="text-sm text-muted-foreground">{item}</p>
              </div>
            ))}
          </div>
          <p className="text-xs uppercase tracking-wide text-slate-500">
            Representative outcomes are directional benchmarks and not performance guarantees.
          </p>
        </motion.div>
      </Section>

      <Section>
        <motion.div {...fadeIn} className="space-y-8">
          <div>
            <h2 className="text-3xl font-semibold">Workflow mockups</h2>
            <p className="mt-3 text-muted-foreground">
              Static visuals to illustrate consulting design patterns. These are not product commitments.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <AdvisorProductivityMockup />
            <ClientUpdateMockup />
            <ApprovalAuditMockup />
          </div>
        </motion.div>
      </Section>

      <CTASection
        title="Bring governed AI into advisory workflows."
        description="Partner with AlphaRailX to scale advisor capacity while maintaining compliance-safe, human-in-the-loop control."
        secondaryLabel="Download Capability Brief"
      />
    </div>
  );
}
