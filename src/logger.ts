import { createPinoLogger } from "@anvia/logger"

export const fileLogger = createPinoLogger({
  name: "assistant",
  filePath: ".logs/test.ndjson"
})
