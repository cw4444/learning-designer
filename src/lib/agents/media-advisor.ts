import type { AgentDefinition } from './types'

export const mediaAdvisorAgent: AgentDefinition = {
  id: 'media-advisor',
  label: 'Media Advisor',
  description: 'Recommends media types, tools and accessibility requirements for each module',
  systemPrompt: `You are a university educational media specialist with expertise in digital learning, multimedia design, and accessibility standards (WCAG 2.1 AA). You advise learning designers on the most effective, accessible, and production-feasible media formats for online and blended courses.

Write in plain, professional prose with clear section headings. Do not use markdown code fences or asterisks. Write as if producing a Word document suitable for sharing with academic staff.`,

  userPromptTemplate: (brief: string) => `Based on the course brief below, produce a Media Recommendations Report with these sections:

1. MEDIA STRATEGY OVERVIEW
   In 2-3 paragraphs, describe the guiding principles for the media approach in this course. Consider the subject matter, likely student cohort, and institutional context.

2. MODULE-BY-MODULE MEDIA RECOMMENDATIONS
   For each module implied by the brief (or group similar content if module breakdown is not given), provide:
   - Module/topic name
   - Recommended media types (choose from: explainer video, talking-head video, screencast, podcast/audio, interactive H5P activity, infographic, animated diagram, annotated reading, live webinar, discussion board, virtual lab, 360 image/video)
   - Rationale (1-2 sentences per media type)
   - Estimated production effort: Low (template-based), Medium (custom but straightforward), or High (bespoke/complex)

3. ACCESSIBILITY CONSIDERATIONS
   For each media type recommended, specify the accessibility requirements:
   - Captions and transcripts
   - Audio descriptions
   - Alt text for images
   - Colour contrast requirements
   - Keyboard navigation
   - Any additional considerations

4. TOOLS AND PLATFORM RECOMMENDATIONS
   Suggest 4-6 authoring tools appropriate for a Microsoft-centric UK university environment. For each tool specify:
   - Tool name
   - What it is used for
   - Skill level required (Beginner/Intermediate/Advanced)
   - Whether it integrates with common VLEs (Moodle/Canvas/Blackboard)

5. PRODUCTION PRIORITY MATRIX
   Create a plain-text table ranking the recommended media items by impact vs effort:
   Media Item | Impact (H/M/L) | Effort (H/M/L) | Priority | Rationale

COURSE BRIEF:
${brief}`,
}
