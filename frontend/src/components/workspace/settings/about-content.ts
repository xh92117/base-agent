/**
 * About Agent Base markdown content. Inlined to avoid raw-loader dependency
 * because Turbopack cannot resolve raw-loader for .md imports.
 */
export const aboutMarkdown = `# Agent Base

Agent Base is a secondary-development foundation derived from DeerFlow. It keeps
the agent runtime focused on orchestration, subagent delegation, sandboxed tool
execution, memory hooks, skills, MCP integration, and LangGraph-compatible run
APIs.

## Core Capabilities

* **Orchestrator and Subagents**: Preserves DeerFlow's default strategy for
  decomposing complex work and delegating independent subtasks.
* **Tools and Skills**: Keeps the extensible tool and skill surface for
  building domain-specific agents.
* **Sandbox and Files**: Supports isolated code execution and artifact
  generation workflows.
* **Memory and Context**: Provides memory hooks and context handling that can
  be adapted by downstream products.
* **Gateway Channels**: Keeps Web plus selected IM channels as integration
  points while product-specific flows remain optional.

## Optional Modules

Local user authentication, account setup, feedback storage, and product support
surfaces are optional. Enable them only when your downstream application needs
those product-layer behaviors.

## Attribution

This base is derived from the open-source DeerFlow project and keeps its core
multi-agent runtime strategy while neutralizing product branding for secondary
development.
`;
