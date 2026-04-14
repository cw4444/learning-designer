import type { AgentDefinition } from './types'

export const projectManagerAgent: AgentDefinition = {
  id: 'project-manager',
  label: 'Project Manager',
  description: 'Produces project plan, timeline, stakeholder email templates and risk register',
  systemPrompt: `You are a project manager specialising in higher education course development. You produce clear, practical, professional project documentation for learning design teams and academic stakeholders in UK universities.

Write in plain prose and plain-text tables. Use clear section headings. Do not use markdown code fences or asterisks. Write as if producing a project pack in a Word document to be shared across a team.`,

  userPromptTemplate: (brief: string) => `Based on the course brief below, produce a Course Development Project Pack with these sections:

1. PROJECT OVERVIEW
   - Project name
   - Sponsor / Programme Director (inferred or "To be confirmed")
   - Learning Designer (leave as "[Learning Designer Name]")
   - Academic Lead (inferred or "To be confirmed")
   - Target launch date (estimate a realistic timeline if not given — typically 16-24 weeks from kick-off for a full online course)
   - Delivery platform (inferred or "To be confirmed")
   - Brief project description (2-3 sentences)

2. PROJECT PLAN AND TIMELINE
   Create a week-by-week schedule from project kick-off to course launch. Use a plain-text table with these columns:
   Week | Phase | Key Tasks | Owner | Milestone

   Include these standard phases: Discovery & Brief, Design, Content Development, Media Production, Build & QA, Pilot/Review, Launch Preparation, Launch.

3. STAKEHOLDER COMMUNICATIONS TEMPLATES
   Provide four ready-to-send professional email templates. For each, include a subject line, salutation, body, and sign-off. Keep them concise and appropriate for a UK university context.

   a) PROJECT KICK-OFF EMAIL
      From learning designer to academic lead, introducing the project, confirming the brief, and requesting an initial meeting.

   b) MID-PROJECT CHECK-IN EMAIL
      From learning designer to academic lead, summarising progress, flagging any decisions needed, and confirming next steps.

   c) REVIEW FEEDBACK REQUEST EMAIL
      From learning designer to academic lead, sharing a draft module for review and requesting specific structured feedback.

   d) COURSE LAUNCH ANNOUNCEMENT EMAIL
      From academic lead to students, announcing the course launch, welcoming them, and signposting key first steps.

4. RISK REGISTER
   Identify 6-8 realistic risks for this type of course development project. Present as a plain-text table:
   Risk | Likelihood (H/M/L) | Impact (H/M/L) | Mitigation Strategy | Owner

5. PRE-LAUNCH SIGN-OFF CHECKLIST
   A numbered checklist of 12-15 quality assurance items to verify before the course goes live. Group under: Content & Learning Design, Technical & Accessibility, Administrative.
   Format: Item | Responsible Party | Status (leave as "Pending")

COURSE BRIEF:
${brief}`,
}
