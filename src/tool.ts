import { createTool } from "@anvia/core"
import z from "zod"

export const getCompanyFundamentals = createTool({
  name: "get-company-fundamentals",
  description: "use this tool to get data fundamentals of company",
  inputSchema: z.object({
    ticker: z.string()
  }),
  handler: (ctx) => {
    return `${ctx.ticker} has strong revenue growth, a P/E ratio of 35.4, and a debt-to-equity ratio of 0.23.`
  }
})

export const getMarketSignals = createTool({
  name: "get-market-signals",
  description: "use this tool to get data fundamentals of company",
  inputSchema: z.object({
    ticker: z.string()
  }),
  handler: (ctx) => {
    return `${ctx.ticker} has gained 8.4% over the last 30 days, shows medium volatility, and is trading above its 50-day moving average`;
  }
})
