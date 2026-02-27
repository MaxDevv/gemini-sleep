# gemini-sleep

A minimal [Gemini CLI](https://github.com/google-gemini/gemini-cli) extension that lets Gemini **sleep, wait, pause, or delay** for a specified number of seconds — using **zero API requests** while idle.

No tmux. No polling loops. No wasted quota.

## How it works

Gemini CLI MCP tool calls are blocking — the model simply waits for the tool to return. This extension exploits that to make a true, request-free sleep: `setTimeout` runs server-side, and Gemini sits completely idle until it resolves.

## Install

```bash
gemini extensions install https://github.com/MaxDevv/gemini-sleep
```

Then restart Gemini CLI.

## Usage

Just tell Gemini naturally:

> "Sleep for 5 minutes, then check if the script is done."

> "Wait 30 seconds and retry."

> "Pause for an hour while the training run finishes."

Gemini will call the `sleep` tool with an appropriate duration and resume automatically when time is up.

## License

MIT

---

*Made with ❤️ by [MaxDevv](https://github.com/MaxDevv) · Built with AI assistance (Claude by Anthropic)*
