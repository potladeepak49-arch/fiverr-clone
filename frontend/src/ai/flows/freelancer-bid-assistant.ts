'use server';
/**
 * @fileOverview An AI assistant for freelancers to draft or refine bid proposals.
 *
 * - freelancerBidAssistant - A function that generates a bid proposal based on project details and freelancer's profile.
 * - FreelancerBidAssistantInput - The input type for the freelancerBidAssistant function.
 * - FreelancerBidAssistantOutput - The return type for the freelancerBidAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FreelancerBidAssistantInputSchema = z.object({
  projectTitle: z.string().describe('The title of the project.'),
  projectDescription: z.string().describe('The full description of the project the freelancer is bidding on.'),
  requiredSkills: z.array(z.string()).describe('An array of skills required for the project.'),
  freelancerSkills: z.array(z.string()).describe('An array of skills the freelancer possesses.'),
  freelancerBio: z.string().describe('The freelancer\'s biography or professional summary.'),
  freelancerName: z.string().describe('The name of the freelancer.'),
  bidAmount: z.number().describe('The proposed bid amount in currency units.'),
  deliveryDays: z.number().describe('The estimated number of days for project delivery.'),
});
export type FreelancerBidAssistantInput = z.infer<typeof FreelancerBidAssistantInputSchema>;

const FreelancerBidAssistantOutputSchema = z.object({
  bidProposal: z.string().describe('A compelling and persuasive bid proposal drafted by the AI assistant.'),
});
export type FreelancerBidAssistantOutput = z.infer<typeof FreelancerBidAssistantOutputSchema>;

export async function freelancerBidAssistant(input: FreelancerBidAssistantInput): Promise<FreelancerBidAssistantOutput> {
  return freelancerBidAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'freelancerBidAssistantPrompt',
  input: { schema: FreelancerBidAssistantInputSchema },
  output: { schema: FreelancerBidAssistantOutputSchema },
  prompt: `You are an AI assistant specialized in crafting persuasive bid proposals for freelancers. Your goal is to help a freelancer write a compelling bid for a project, highlighting their relevant skills and experience.

Here is the project information:
Project Title: {{{projectTitle}}}
Project Description: {{{projectDescription}}}
Required Skills:
{{#each requiredSkills}}
- {{{this}}}
{{/each}}

Here is the freelancer's profile:
Freelancer Name: {{{freelancerName}}}
Freelancer Bio: {{{freelancerBio}}}
Freelancer Skills:
{{#each freelancerSkills}}
- {{{this}}}
{{/each}}

Here are the proposed bid details:
Bid Amount: ${{bidAmount}}
Estimated Delivery Days: {{deliveryDays}} days

Please draft a professional and persuasive bid proposal. Focus on:
1. Addressing the project requirements clearly.
2. Showcasing how the freelancer's skills and experience directly match the project needs.
3. Expressing enthusiasm and understanding of the client's goals.
4. Incorporating the bid amount and estimated delivery days naturally within the proposal.
5. Maintain a professional and confident tone.

Start the proposal directly, without any introductory phrases like "Here is your proposal:".`,
});

const freelancerBidAssistantFlow = ai.defineFlow(
  {
    name: 'freelancerBidAssistantFlow',
    inputSchema: FreelancerBidAssistantInputSchema,
    outputSchema: FreelancerBidAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
