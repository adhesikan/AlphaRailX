import Link from "next/link";
import { Metadata } from "next";
import { Section } from "@/components/section";
import { CTASection } from "@/components/cta-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Services",
  description: "Consulting services for governed, compliance-aware AI workflows in advisory firms."
};

const offerings = [
  {
    title: "AI Readiness Assessment",
    what: "A focused diagnostic of current workflows, governance posture, and data/process readiness for AI adoption.",
    who: "RIA leadership teams, COO/CTO stakeholders, and operations/compliance partners planning initial programs.",
    deliverables: [
      "Workflow opportunity map (ETF, options, discretionary)",
      "Governance and controls gap assessment",
      "Priority roadmap with phased implementation plan"
    ],
    outcome: "Clear go-forward priorities with risk-aware sequencing and realistic ROI targets."
  },
  {
    title: "Workflow Design",
    what: "Design of human-in-the-loop advisory workflows that use AI for decision support, not decision making.",
    who: "Advisory teams seeking repeatable process design before technical implementation.",
    deliverables: [
      "Workflow blueprints with advisor approval points",
      "Policy and guardrail requirements",
      "Audit trail and documentation framework"
    ],
    outcome: "A standardized operating model for compliance-safe, approval-based execution."
  },
  {
    title: "Pilot Deployment",
    what: "A controlled pilot for one to two high-value use cases with measurable outcomes and oversight.",
    who: "Firms ready to validate value quickly without broad platform commitments.",
    deliverables: [
      "Configured pilot workflow and operating procedures",
      "Control checkpoints and review routines",
      "Pilot scorecard for productivity, consistency, and risk"
    ],
    outcome: "Production-adjacent validation of value with governance evidence for scale decisions."
  },
  {
    title: "Governance & Auditability Design",
    what: "Implementation of policy enforcement patterns, approval logic, and traceability requirements.",
    who: "Compliance, risk, and operations stakeholders responsible for supervisory oversight.",
    deliverables: [
      "Approval-based execution framework",
      "Audit trails and traceability requirements",
      "Control evidence model for internal reviews"
    ],
    outcome: "Workflows that remain reviewable, accountable, and aligned with compliance obligations."
  },
  {
    title: "AI Ops & Monitoring",
    what: "Operational setup for reliability, quality, and policy adherence in ongoing workflow usage.",
    who: "Teams running governed AI workflows that need stable day-to-day operations.",
    deliverables: [
      "Monitoring and escalation design",
      "Quality/risk signal tracking",
      "Periodic policy and workflow health reviews"
    ],
    outcome: "Reliable workflow performance with early detection of drift, quality issues, and control gaps."
  },
  {
    title: "Ongoing Optimization",
    what: "Continuous improvement cadence to refine workflow output quality, speed, and governance fit.",
    who: "Firms moving from pilot success to scaled advisory coverage.",
    deliverables: [
      "Quarterly optimization backlog",
      "Updated workflow templates and guidance",
      "Outcome review with productivity and consistency metrics"
    ],
    outcome: "Sustained advisor productivity gains without introducing black-box automation risk."
  }
];

export default function ServicesPage() {
  return (
    <div>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <h1 className="text-4xl font-semibold">Consulting Services for RIAs and Advisory Firms</h1>
            <p className="mt-4 text-muted-foreground">
              AlphaRailX helps advisory organizations design and deploy compliance-aware AI workflows with
              human-in-the-loop controls, approval-based execution, and audit trails.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/contact">Book a Strategy Call</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/contact">Talk to an Architect</Link>
              </Button>
            </div>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Engagement model</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>Scoped consulting engagements aligned to advisory workflow priorities.</p>
              <p>Static, lightweight implementation patterns—no unnecessary platform complexity.</p>
              <p>Designed for decision support, not decision making.</p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section className="bg-slate-50">
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-semibold">Service Offerings</h2>
            <p className="mt-3 text-muted-foreground">
              Structured consulting services to move from readiness to scaled, governed operations.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {offerings.map((offering) => (
              <Card key={offering.title} className="border-slate-200">
                <CardHeader>
                  <CardTitle>{offering.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">What it is</p>
                    <p className="mt-1 text-muted-foreground">{offering.what}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Who it is for</p>
                    <p className="mt-1 text-muted-foreground">{offering.who}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Deliverables</p>
                    <ul className="mt-1 list-disc space-y-1 pl-5 text-muted-foreground">
                      {offering.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Outcome</p>
                    <p className="mt-1 text-slate-900">{offering.outcome}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="rounded-2xl border bg-white p-6">
          <h2 className="text-2xl font-semibold">Compliance and control principles in every engagement</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              "Human-in-the-loop workflows with explicit review checkpoints",
              "Approval-based execution before any sensitive step",
              "Audit trails and traceability for key actions",
              "No black-box automation or autonomous trading behavior"
            ].map((item) => (
              <div key={item} className="rounded-xl border bg-slate-50 p-4 text-sm text-muted-foreground">
                {item}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CTASection
        title="Need a governed AI roadmap for your advisory team?"
        description="We can define, pilot, and operationalize compliance-aware workflows without overbuilding software."
        secondaryLabel="Download Capability Brief"
      />
    </div>
  );
}
