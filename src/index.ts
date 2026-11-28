import { Agent } from "@anvia/core";
import { model } from "./models";
import { createLoggerObserver } from "@anvia/logger";
import { fileLogger } from "./logger";
import { lens, tracing } from "./lens";
import { getCompanyFundamentals, getMarketSignals } from "./tool";

const SESSION_ID = "123"
const USER_ID = "012"

const agent = new Agent({
  id: "investment-researcher",
  model: model,
  instructions: [
    "You are an investment research assistant.",
    "For every ticker the user gives:",
    "1. Call get_company_fundamentals and get_market_signals for that ticker.",
    "2. Base your analysis ONLY on the tool results; never invent data.",
    "3. Summarize fundamentals, market signals, strengths, and risks.",
    "4. End with a neutral conclusion, not a buy/sell recommendation.",
    "5. Always state that the data is simulated and this is not financial advice."
    ].join("\n"),
  tools: [getCompanyFundamentals, getMarketSignals],
  // controls: {
  //   reasoningEffort: "low"
  // },
  observability: {
    observers: {
      lens: tracing
    }
  }
})

try {
  const response = await agent.generate({
    prompt: "Research the ticker NVDA. summarize its fundamentals, market signals main strengths, and risks",
    toolConcurrency: 2,
    // run tool call is parallel
    trace: {
      name: "investment-research",
      sessionId: SESSION_ID,
      userId: USER_ID,
    }
  })
  console.log(response.text)
  await lens.flush();
} finally {
  await lens.close();
}
