'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing historical impact reports and weather forecasts to predict potential staffing shortages.
 *
 * - impactAnalysisTool - A function that orchestrates the impact analysis process.
 * - ImpactAnalysisInput - The input type for the impactAnalysisTool function.
 * - ImpactAnalysisOutput - The return type for the impactAnalysisTool function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WeatherForecastSchema = z.object({
  date: z.string().describe('The date of the weather forecast.'),
  temperature: z.number().describe('The temperature in Celsius.'),
  condition: z.string().describe('The weather condition (e.g., sunny, rainy, snowy).'),
  description: z.string().describe('A detailed description of the weather forecast.'),
});

const ImpactReportSchema = z.object({
  date: z.string().describe('The date of the impact report.'),
  employeeId: z.string().describe('The ID of the employee.'),
  reason: z.string().describe('The reason for the impact (e.g., sick, family emergency).'),
});

const ImpactAnalysisInputSchema = z.object({
  startDate: z.string().describe('The start date for the historical impact report analysis.'),
  endDate: z.string().describe('The end date for the historical impact report analysis.'),
  weatherForecast: WeatherForecastSchema.optional().describe('The weather forecast for the period.'),
  impactReports: z.array(ImpactReportSchema).describe('An array of historical impact reports.'),
});
export type ImpactAnalysisInput = z.infer<typeof ImpactAnalysisInputSchema>;

const StaffingShortagePredictionSchema = z.object({
  predictedShortage: z.boolean().describe('Whether a staffing shortage is predicted.'),
  severity: z.string().describe('The severity of the predicted staffing shortage (e.g., low, medium, high).'),
  reasons: z.array(z.string()).describe('The reasons for the predicted staffing shortage.'),
  recommendedActions: z.array(z.string()).describe('Recommended actions to mitigate the staffing shortage.'),
});

const ImpactAnalysisOutputSchema = z.object({
  analysisSummary: z.string().describe('A summary of the impact analysis.'),
  staffingShortagePrediction: StaffingShortagePredictionSchema.optional().describe('The staffing shortage prediction, if any.'),
});
export type ImpactAnalysisOutput = z.infer<typeof ImpactAnalysisOutputSchema>;

export async function impactAnalysisTool(input: ImpactAnalysisInput): Promise<ImpactAnalysisOutput> {
  return impactAnalysisFlow(input);
}

const analyzeImpactPrompt = ai.definePrompt({
  name: 'analyzeImpactPrompt',
  input: {schema: ImpactAnalysisInputSchema},
  output: {schema: ImpactAnalysisOutputSchema},
  prompt: `You are an AI assistant designed to analyze historical impact reports (call-outs) and weather forecasts to predict potential staffing shortages and recommend actions to mitigate them.

  Analyze the provided impact reports and weather forecast (if available) to determine if a staffing shortage is likely. Consider factors such as the number of employees who have called out, the reasons for their absences, and the severity of the weather conditions.

  Impact Reports:
  {{#each impactReports}}
  - Date: {{date}}, Employee ID: {{employeeId}}, Reason: {{reason}}
  {{/each}}

  Weather Forecast:
  {{#if weatherForecast}}
  - Date: {{weatherForecast.date}}, Temperature: {{weatherForecast.temperature}}°C, Condition: {{weatherForecast.condition}}, Description: {{weatherForecast.description}}
  {{else}}
  - No weather forecast provided.
  {{/if}}

  Based on your analysis, provide a summary of the potential impact on staffing levels and, if a staffing shortage is predicted, provide the severity (Low, Medium, High), reasons, and recommended actions.

  Output your response as a valid JSON object conforming to the ImpactAnalysisOutputSchema.
  `,
});

const impactAnalysisFlow = ai.defineFlow(
  {
    name: 'impactAnalysisFlow',
    inputSchema: ImpactAnalysisInputSchema,
    outputSchema: ImpactAnalysisOutputSchema,
  },
  async input => {
    const {output} = await analyzeImpactPrompt(input);
    return output!;
  }
);
