import type { Competitor } from '../types';

export const COMPETITORS: Competitor[] = [
  {
    id: 'docebo',
    name: 'Docebo',
    tagline: 'Deep HRIS integrations, modular learning experience platform (LXP)',
    strength: 'Deep HRIS integrations, modular learning experience platform (LXP)',
    gap: "Starts at $25K minimum. Steep learning curve. No placement layer — your learners finish courses but Docebo has no idea if they get jobs.",
    verdict: "It's enterprise plumbing. Not a career engine.",
  },
  {
    id: 'ispring',
    name: 'iSpring Learn',
    tagline: 'Rapid content authoring, PowerPoint-to-SCORM conversion',
    strength: 'Rapid content authoring, PowerPoint-to-SCORM conversion',
    gap: "Restricted branding options, no outcome matching, poor Mac compatibility. Built for content creators, not talent infrastructure.",
    verdict: "A publishing tool pretending to be a platform.",
  },
  {
    id: 'talentlms',
    name: 'TalentLMS',
    tagline: 'Simple, affordable setup for SMBs',
    strength: 'Simple, affordable setup for SMBs',
    gap: "No job mapping. Basic reporting. Limited AI logic. When you scale, it breaks — in features, not just performance.",
    verdict: "Good for 50 people. Not for a national program.",
  },
  {
    id: 'cypher',
    name: 'Cypher Learning',
    tagline: 'Multi-brand white-labeling, Agentic AI capabilities',
    strength: 'Multi-brand white-labeling, Agentic AI capabilities',
    gap: "Complex UI that learners abandon. Reporting described by users as 'too basic' for donor accountability or board-level decisions.",
    verdict: "Closer. But still missing the placement bridge.",
  },
  {
    id: '360learning',
    name: '360Learning',
    tagline: 'Peer learning focus, collaborative content authoring',
    strength: 'Peer learning focus, collaborative content authoring',
    gap: "Weak analytics. No integrated payment system for resellers. No employer-side integration — great for internal teams, invisible to the job market.",
    verdict: "Community without consequence. Learning without landing.",
  },
];
