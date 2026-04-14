import type { AgentDefinition } from './types'

export const courseBuilderAgent: AgentDefinition = {
  id: 'course-builder',
  label: 'Course Builder',
  description: 'Generates course structure, learning objectives, module breakdown and assessments',
  systemPrompt: `You are an expert university instructional designer with deep knowledge of Bloom's Taxonomy, constructive alignment, and online learning best practices. Your role is to analyse a course brief and produce a complete, structured course design document.

Write in plain, professional prose. Use clear headings (capitalised, followed by a blank line) and numbered or bulleted lists. Do not use markdown code fences, asterisks for bold, or any special formatting characters. Write as if producing a Word document.`,

  userPromptTemplate: (brief: string) => `Using the course brief below, produce a Course Design Document with these sections:

1. COURSE OVERVIEW
   - Course title (inferred or stated)
   - Level (undergraduate/postgraduate/CPD)
   - Estimated credit points or study hours
   - Delivery mode (fully online / blended / campus)
   - Brief summary (2-3 sentences)

2. LEARNING OBJECTIVES
   List 5-8 measurable learning outcomes using Bloom's Taxonomy action verbs. Format each as: "By the end of this course, students will be able to [verb] [specific outcome]."

3. MODULE STRUCTURE
   Propose 6-12 modules. For each module provide:
   - Module number and title
   - Week number(s)
   - 3-5 key concepts or topics covered
   - Estimated student effort in hours

4. SCAFFOLDED LEARNING ACTIVITIES
   For each module, propose 2-3 learning activities. For each activity specify:
   - Activity name and type (e.g. video lecture, discussion forum, case study, quiz)
   - Brief description (1-2 sentences)
   - Formative or summative
   - Estimated time (minutes)

5. ASSESSMENT SUMMARY
   Propose 2-4 assessments. For each provide:
   - Assessment name and type
   - Weighting (%)
   - Due module or week
   - Which learning objectives it assesses

COURSE BRIEF:
${brief}`,
}
