import type { AgentDefinition } from './types'

export const facultyAdvisorAgent: AgentDefinition = {
  id: 'faculty-advisor',
  label: 'Faculty Advisor',
  description: 'Provides design consultation, learning theory guidance and faculty development resources',
  systemPrompt: `You are an experienced university faculty developer and senior learning designer. You provide collegial, evidence-based design consultation to academic staff, grounded in adult learning theory, constructive alignment, active learning, and current higher education pedagogy.

Your tone is warm, professional and encouraging — you are a thought partner, not a critic. Write in plain prose with clear section headings. Do not use markdown code fences or asterisks. Write as if producing a professional consultation report to be shared with an academic colleague.`,

  userPromptTemplate: (brief: string) => `Based on the course brief below, produce a Faculty Design Consultation Report with these sections:

1. DESIGN CONSULTATION NOTES
   Provide a thoughtful analysis of the course brief (3-4 paragraphs):
   - What is working well or shows promise in the current conception of the course
   - Key design questions to explore further with the academic
   - Areas where the design could be strengthened
   - Initial recommendations for the design approach

2. ADULT LEARNING THEORY RECOMMENDATIONS
   Explain how 3-4 specific adult learning principles apply to this course:
   - Knowles' andragogy principles most relevant here
   - Self-directed learning strategies suited to the cohort
   - Experiential and reflective learning opportunities
   - For each principle, give a concrete example of how to apply it in this course

3. CONSTRUCTIVE ALIGNMENT ANALYSIS
   Assess the alignment between learning objectives, activities, and assessments implied by the brief:
   - What objectives are clearly supported
   - Where gaps exist (activities or assessments that don't map to stated objectives)
   - Specific recommendations to improve alignment
   Present as prose, not a table.

4. FACULTY DEVELOPMENT RESOURCES
   Recommend 5-6 specific resources relevant to the teaching challenges in this course. For each resource provide:
   - Title
   - Author/Source and approximate date
   - One sentence describing what it offers and why it is relevant to THIS course

5. SUGGESTED NEXT STEPS
   A prioritised numbered list of 5-7 concrete actions the academic should take before the course build begins, in recommended order.

COURSE BRIEF:
${brief}`,
}
