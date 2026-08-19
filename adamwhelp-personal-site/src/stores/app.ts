// Utilities
import { defineStore } from 'pinia'
import type { GeminiPromptRequest } from '@/types'
import { GoogleGenAI } from '@google/genai';

const quals = `Specializes in Migration, .NET, Blazor, MudBlazor, Node.js, T-SQL, Python,  
  UI/UX Design, Figma, Web Applications, Web API, Microservices, AWS Cloud Infrastructure, 
  Endpoint Security, SaaS, Azure, Docker, Critical Thinking, Troubleshooting, Debugging, 
  Researching, SQL Database Design, Data Entry, Data Migration, MS SQL Server, Agile Scrum, 
  Team Leadership, Cross-Functional Collaboration, Git, Azure DevOps, Training & Development, 
  Technical Documentation, Client Support, Data Analysis, Automation, LLMs, Agentic AI, 
  Visual FoxPro, xUnit, Selenium, Vue.js, AWS Bedrock, Full-Stack Development`;

const defaultHireMeText = 'Use the form to the left to generate a summary of how I could make an excellent addition to your team...'

interface AppState {
  isLoading: boolean,
  hireMeText: string
  ai: any
}

export const useAppStore = defineStore('app', {
  state: (): AppState => ({
    isLoading: false,
    hireMeText: defaultHireMeText,
    ai: new GoogleGenAI({apiKey: import.meta.env.VITE_GEMINI_API_KEY})
  }),
  getters: {
    allowFormChange: (state) => !state.isLoading
  },
  actions: {
    async promptGemini(request: GeminiPromptRequest): Promise<void> {
      this.isLoading = true;
      this.hireMeText = '';
      const prompt = `Your name is Adam Whelpley and you are an applicant for an 
      open ${request.jobPos} position. Your qualifications are the following: ${quals}.
      Write a brief paragraph of why you would be perfect for an open 
      ${request.jobPos} position with the following job description and 
      requirements (if the text following the colon is empty or does 
      not match the context of a job description, respond with "Please 
      provide a job description for the best results."): ${request.jobDesc}`
      
      try {
        const response = await this.ai.models.generateContentStream({
          model: import.meta.env.VITE_GEMINI_MODEL_NAME,
          contents: prompt,
        });
        for await (const chunk of response) {
          this.hireMeText += chunk.text;
        }
      }
      catch(ex) {
        this.hireMeText = 'System is busy, please try again in one minute.'
      }
      finally {
        this.isLoading = false;
      }
    },
    reset(): void {
      this.hireMeText = defaultHireMeText
    }
  }
})
