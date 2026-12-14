import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/*<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">*/}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.6fr_0.4fr] gap-y-10 gap-x-14">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <img
                src="/brand/inspectr_brand_logo.png"
                alt="Inspectr Logo"
                className="h-8 w-auto"
              />
              <span className="font-bold text-xl">Inspectr</span>
            </div>
            <p className="text-gray-400">Simplifying API, MCP and Webhook debugging for developers.</p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Docs</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="/docs/concepts/performance-privacy/" className="hover:text-brand-primary">
                  Performance & Privacy Principles
                </a>
              </li>
              <li>
                <a href="/docs/concepts/api-lifecycle/" className="hover:text-brand-primary">
                  Accelerate API-first workflows
                </a>
              </li>
              <li>
                <a href="/docs/guides/exposing-publicly/" className="hover:text-brand-primary">
                  Exposing an API
                </a>
              </li>
              <li>
                <a href="/docs/guides/api-traffic-debugging/" className="hover:text-brand-primary">
                  Debugging an API
                </a>
              </li>
              <li>
                <a href="/docs/examples/expose-mcp-server/" className="hover:text-brand-primary">
                  Exposing a MCP Server
                </a>
              </li>
              <li>
                <a
                  href="https://mcplab.inspectr.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-primary"
                >
                  MCPLab - Test MCP Servers with LLMs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Product</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="/#features" className="hover:text-brand-primary">
                  Features
                </a>
              </li>
              <li>
                <a href="/mcp-insights/" className="hover:text-brand-primary">
                  MCP Insights
                </a>
              </li>
              <li>
                <a href="/for-agents/" className="hover:text-brand-primary">
                  Inspectr for Agents
                </a>
              </li>
              <li>
                <a href="/#solutions" className="hover:text-brand-primary">
                  Solutions
                </a>
              </li>
              <li>
                <a href="/use-cases/" className="hover:text-brand-primary">
                  Use Cases
                </a>
              </li>
              <li>
                <a href="/docs/" className="hover:text-brand-primary">
                  Documentation
                </a>
              </li>
              <li>
                <a href="/pricing/" className="hover:text-brand-primary">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Connect</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a
                  href="https://github.com/inspectr-hq/inspectr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-primary"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://discord.gg/AA5nRgwngs"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="hover:text-brand-primary">
                  Discord
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 pt-8 border-t text-sm border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400">© 2026 Inspectr. Built with ❤️. All rights reserved. ️</p>
          <div className="flex items-center gap-5 text-gray-400">
            <a href="/terms/" className="hover:text-brand-primary">
              Terms and Conditions
            </a>
            <a href="/privacy-policy/" className="hover:text-brand-primary">
              Privacy Policy
            </a>
            <a href="/data-privacy/" className="hover:text-brand-primary">
              Data Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
