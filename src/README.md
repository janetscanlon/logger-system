# hopae-logger

`hopae-logger` is a Typescript logging system module created for Hopae's Technical Assignment by Janet Scanlon.

Design Document

## Installation

`npm install hopae-logger`

## Environment Variables

`LOG_LEVEL` variable should be set in the .env file. `LOG_LEVEL` defults to `info`.

## Log Level Convention

This module is based off the log level as follows:

`error`: Something broke, needs immediate attention

`warn`: Unexpected but recovered

`info`: Key business events

`debug`: Development only, never in production

## Important

Never log passwords, tokens, Personally identifiable information (PII), or user's payment details.

## Basic Usage (recommended)

### 1. create logger instance

Create one logger instance per service and export it.

```typescript
// src/logger.ts
import { createLogger } from "@hopae/logger";

export const logger = createLogger("payments-service");
```

### 2. Register the middleware

the `traceMiddleware` must be registered before your routes. This generates a unique `traceId` for every incoming request.

```typescript
import { traceMiddleware } from "@hopae/logger";
import express from "express";

const app = express();

app.use(traceMiddleware);
```

### 3. Import and use throughout the service

```typescript
import { logger } from "./logger";

// log a business event
logger.info("Payment successful", { userId });

// log a warning
logger.warn("Retry attempt 2 of 3", { userId });

// log an error with full context
logger.error("Payment failed", { error, userId });
```

### 4. Expected log output

```json
{
  "timestamp": "2026-03-19T09:23:11Z",
  "level": "error",
  "service": "payments-service",
  "traceId": "abc-123-xyz",
  "message": "Payment failed",
  "error": "Card declined",
  "userId": "u_8821"
}
​
```
