import { OpenAIClient } from "@anvia/openai";

const baseUrl = Bun.env.OPENAI_BASE_URL;
const apiKey = Bun.env.OPENAI_API_KEY;

if (!apiKey){
  throw new Error ("Api key is empty")
}

const client = new OpenAIClient({
  baseUrl,
  apiKey
})


export const model = client.completionModel(({
  modelId: "gpt-6-luna",
  api: "chat",
}))

console.log(model.controls?.reasoningEffort)
