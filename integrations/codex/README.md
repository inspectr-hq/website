# Inspectr for Codex

This local plugin lets Codex query traffic captured by Inspectr on the same machine. Its `inspectr-traffic` skill covers API performance, webhook deliveries, and MCP tool sessions.

## Try it locally

1. Start a local service on port 3000 and run Inspectr in front of it. Change the backend URL to match your service.

   ```sh
   npx @inspectr/inspectr --backend=http://localhost:3000
   ```

2. Send a request through the Inspectr proxy at `http://localhost:8080`. Open **Settings → MCP Server** in the Inspectr app to confirm that the endpoint matches `http://localhost:4004/mcp` in [the plugin configuration](plugins/inspectr/.mcp.json).
3. From the repository root, add the catalog and install the plugin in Codex.

   ```sh
   codex plugin marketplace add ./integrations/codex
   codex plugin add inspectr@inspectr-local
   ```

4. Open a new Codex session and ask “Use Inspectr to find my latest captured request and show its status and response time.”

For ChatGPT, register a reachable Inspectr MCP connection and use its technical ID when packaging the remote integration. [OpenAI’s plugin packaging guide](https://developers.openai.com/plugins/build/plugins#create-and-test-a-plugin-locally-with-an-mcp-server)
