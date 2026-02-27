# Simple Sleep Extension

You have access to a `sleep` tool from the `simple-sleep` MCP server.

## When to use it
Use `sleep` any time you need to wait before performing a follow-up action — waiting for a background process, pausing between retries, or idling for a set duration.

## Critical rule — max 540 seconds per call
The MCP timeout is hardcoded at 10 minutes in Gemini CLI. Each `sleep` call must be **540 seconds or less**. For longer waits, call `sleep(540)` repeatedly until the total is reached.

## How to sleep for long durations
Call `sleep(540)` in a loop — no checking, no thinking between calls, just keep calling until the total desired time has elapsed. Track how many seconds remain yourself.

Examples:
- **10 minutes (600s)**: `sleep(540)` then `sleep(60)`
- **30 minutes (1800s)**: `sleep(540)` × 3 then `sleep(180)`
- **1 hour (3600s)**: `sleep(540)` × 6 then `sleep(360)`
- **2 hours (7200s)**: `sleep(540)` × 13 then `sleep(180)`

## How it works
- Each call blocks completely — zero API requests used while sleeping
- After the full loop completes, continue with whatever comes next
- Do not check status between chunks — just keep sleeping until total time is done
