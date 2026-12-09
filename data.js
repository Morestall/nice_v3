// Fictional assessment content and replaceable synthetic peer data for this concept.
const ANSWER_SCORES = [0, 35, 70, 100];

const PILLARS = [
  {
    id: "data", name: "Unified, real-time data", short: "Unified data",
    question: "How well can AI use current information across your organisation's core systems?",
    answers: [
      "Data sits in separate systems; AI tools mostly use manual uploads or static files.",
      "Some sources are connected, but access is partial, delayed or read-only.",
      "Key systems provide timely context and secure read/write access for selected workflows.",
      "AI can use continuous, cross-system context, including unstructured data, within clear controls."
    ],
    guidance: "Choose one high-value workflow and map the systems and data it needs. Connect the minimum sources required, then measure freshness, access and context gaps before expanding.",
    strength: "Use the connected data patterns behind this capability as a template for the next workflow. Document the reusable integrations and data-quality checks."
  },
  {
    id: "execution", name: "Autonomous end-to-end execution", short: "Autonomous execution",
    question: "How much of a multi-step business process can AI complete once it is triggered?",
    answers: [
      "AI mainly drafts or recommends; people carry out each step themselves.",
      "AI completes individual tasks, but people coordinate the steps and approve most actions.",
      "AI completes defined workflows end to end, with people handling exceptions or higher-risk actions.",
      "AI can proactively resolve routine cases across steps and systems, with outcomes monitored and exceptions routed."
    ],
    guidance: "Select a repeatable, bounded workflow. Define what the agent may do, where it must pause, and how completion and rework will be measured before widening its scope.",
    strength: "Capture the workflow boundaries, exception paths and outcome measures that make this capability reliable, then reuse the pattern in an adjacent process."
  },
  {
    id: "b2a", name: "B2A readiness", short: "B2A readiness",
    question: "How ready are your systems to exchange identity, permissions and context with AI agents?",
    answers: [
      "Systems are designed mainly for human users; agent access is handled manually or case by case.",
      "A few integrations support automated access, but identity and context do not travel consistently.",
      "Agents can authenticate and access approved tools, with contextual handoffs in selected journeys.",
      "Agents can securely coordinate across channels and services at machine speed, with traceable identity and context."
    ],
    guidance: "Define a standard agent identity and permission model. Pilot it on one cross-system journey and verify that context, consent and audit records survive every handoff.",
    strength: "Turn the existing identity and handoff approach into a documented standard that other teams and partners can adopt safely."
  },
  {
    id: "humans", name: "Humans as orchestrators", short: "Human orchestration",
    question: "How are people equipped to direct AI and take responsibility for its work?",
    answers: [
      "AI use is informal; roles, skills and escalation responsibilities are not clearly defined.",
      "Some teams have training and review steps, but practices vary across roles and functions.",
      "Key roles have clear oversight responsibilities, relevant training and measures for AI-supported work.",
      "People routinely orchestrate AI workflows, proficiency is developed continuously, and roles evolve with evidence."
    ],
    guidance: "For one priority workflow, name the human owner, escalation point and decision rights. Train the people in those roles and track proficiency alongside service outcomes.",
    strength: "Share the role design and learning practices that work here, and use them to support teams adopting AI in less mature workflows."
  },
  {
    id: "governance", name: "Embedded governance", short: "Embedded governance",
    question: "How are safeguards applied and reviewed when AI takes action?",
    answers: [
      "Controls rely mainly on manual review after or immediately before each action.",
      "Policies and approvals exist, but they are not consistently built into AI workflows.",
      "Automated guardrails, human approvals for higher-risk actions and audit trails are in place for selected workflows.",
      "Controls are embedded, traceable and regularly improved through feedback across functions."
    ],
    guidance: "Set risk tiers for one use case and translate them into in-workflow limits, approvals and logging. Give a named cross-functional group a regular review and feedback loop.",
    strength: "Use this governance pattern as a reusable control set, and keep testing whether guardrails and review speed remain appropriate as activity scales."
  },
  {
    id: "platform", name: "AI platform and infrastructure", short: "AI platform",
    question: "How easily can teams deploy, observe and scale AI-enabled workflows?",
    answers: [
      "Pilots are built separately, with limited shared tooling or visibility after launch.",
      "Teams share some services, but deployment, monitoring and support remain largely manual.",
      "Reusable platform services support deployment, access controls and monitoring for key workflows.",
      "A resilient platform supports scaled orchestration, observability and ongoing performance, cost and safety review."
    ],
    guidance: "Identify the platform capabilities needed by the next two priority workflows. Standardise deployment, monitoring and rollback before investing in broader scale.",
    strength: "Package the reusable services and operating standards behind this capability so teams can scale without creating separate technology stacks."
  }
];

const SCORE_BANDS = [
  { id: "foundation", name: "Foundation", min: 0, max: 39, summary: "Build the conditions for safe, repeatable AI work before expanding autonomy.", recommendation: "Start with one bounded workflow" },
  { id: "developing", name: "Developing", min: 40, max: 69, summary: "Connect promising capabilities into repeatable workflows and strengthen oversight as they grow.", recommendation: "Connect and standardise what works" },
  { id: "scaling", name: "Scaling", min: 70, max: 100, summary: "Extend proven patterns across workflows while maintaining measurable control and learning loops.", recommendation: "Scale with continuous measurement" }
];

const PEER_SAMPLE_SIZE = 200;

// Scores use the same four maturity levels as the questionnaire. IDs are fictional and anonymous.
const SYNTHETIC_PEERS = Array.from({ length: PEER_SAMPLE_SIZE }, (_, index) => {
  const scores = Object.fromEntries(PILLARS.map((pillar, pillarIndex) => {
    const stage = (index * 19 + pillarIndex * 11 + Math.floor(index / 9) * 7 + (index % 5) * 3) % ANSWER_SCORES.length;
    return [pillar.id, ANSWER_SCORES[stage]];
  }));
  return { id: `Synthetic peer ${String(index + 1).padStart(3, "0")}`, scores };
});
