import 'dotenv/config';
import { OpenRouter } from '@openrouter/sdk';
import { zodResponseFormat } from "openai/helpers/zod";
import { z } from "zod";
import OpenAI from 'openai';
import { stream } from '@openrouter/sdk/lib/matchers.js';
// 1. Define the exact allowed categories
const CATEGORIES = [
    "Space and planets NASA",
    "Science",
    "Animals National Geographic",
    "Psychology Psychology Today",
    "History Smithsonian",
    "Global statistics Our World in Data",
    "Historical records",
] as const;

// 2. Define the strict output schema using Zod
const InstagramPostSchema = z.object({
    category: z
        .enum(CATEGORIES)
        .describe("The exact category selected for this post."),
    hook: z
        .string()
        .describe(
            "A punchy, scroll-stopping opening line for the image cover or first line of the caption."
        ),
    body: z
        .string()
        .describe(
            "The core verified daily fact, quote, or statistic explained clearly and engagingly in 2-4 short sentences."
        ),
    footer: z
        .string()
        .describe(
            "A closing call-to-action question to boost comments along with the verified source attribution and URL."
        ),
    hashtags: z
        .array(z.string())
        .describe(
            "A list of 8-12 relevant, high-performing Instagram hashtags including the # symbol."
        ),
});
type InstagramPost = z.infer<typeof InstagramPostSchema>;
export class GenerateContent {
    // private openai: OpenAI;
    private client: OpenRouter;
    constructor() {
        this.client = new OpenRouter({
            apiKey: process.env.OPENROUTER_API_KEY,
            //httpReferer: '<YOUR_SITE_URL>', // Optional. Site URL for rankings on openrouter.ai.
            appTitle: 'The Curious Mind', // Optional. Site title for rankings on openrouter.ai.
        });
        /*this.openai = new OpenAI({
            baseURL: "https://openrouter.ai",
            apiKey: process.env.OPENROUTER_API_KEY,
        });*/
    }
    /*
        public async getDailyInstagramPost(): Promise<InstagramPost | null> {
            // Pick a random category on each run to keep your feed varied
            const selectedCategory =
                CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
    
            const today = new Date().toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
            });
    
            const prompt = `Today is ${today}. Search the web for a fascinating, verified daily fact, statistic, or notable historical quote within the category: '${selectedCategory}'. Prioritize authoritative sources matching the category (such as NASA, National Geographic, Psychology Today, Smithsonian, or Our World in Data). Format the output cleanly for an Instagram post with a strong hook, informative body, engaging footer with source credit, and relevant hashtags.`;
    
            console.log(`Searching the web for category: ${selectedCategory}...\n`);
     
            // Using ':online' enables OpenRouter's built-in live web search plugin
            const completion = await this.openai.chat.completions.parse({
                model: "google/gemini-2.5-flash:online",
                messages: [
                    {
                        role: "system",
                        content:
                            "You are an expert Instagram content creator for an educational curiosity page. Always verify information via live web search and cite the real source in the footer.",
                    },
                    {
                        role: "user",
                        content: prompt,
                    },
                ],
                response_format: zodResponseFormat(InstagramPostSchema, "instagram_post"),
                temperature: 0.7,
            });
    
            return completion.choices[0]?.message?.parsed ?? null;
    */
    public async generateContent() {
        console.log("Calling...")
        const stream = await this.client.chat.send({
            chatRequest: {
                model: "openrouter/free",
                messages: [
                    {
                        role: "user",
                        content: "How many r's are in the word 'strawberry'?"
                    }
                ],
                stream: true
            }
        });

        let response = "";
        for await (const chunk of stream) {
            const content = chunk.choices[0]?.delta?.content;
            if (content) {
                response += content;
                process.stdout.write(content);
            }

            // Usage information comes in the final chunk
            if (chunk.usage) {
                console.log("\nReasoning tokens:", chunk.usage.completionTokensDetails?.reasoningTokens);
            }
        }
        console.log(response);
        /*
                const response = await fetch('https://openrouter.ai/api/v1/responses', {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        model: 'openrouter/free',
                        input: 'How much 2+2?',
                        stream: true
                    }),
                });
        
                /*let responseTxt = "";
                for await (const chunk of response) {
                    const content = chunk.choices[0]?.delta?.content;
                    if (content) {
                        responseTxt += content;
                        //process.stdout.write(content);
                    }
        
                    // Usage information comes in the final chunk
                    if (chunk.usage) {
                        console.log("\nReasoning tokens:", chunk.usage.completionTokensDetails?.reasoningTokens);
                    }*/
        //console.log(await response.json());


    }
    // }
}
let GC = new GenerateContent()
GC.generateContent();