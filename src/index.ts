#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { BasecampClient } from "./basecamp-client.js";
import { projectTools, handleProjectTool } from "./tools/projects.js";
import { todoTools, handleTodoTool } from "./tools/todos.js";
import { messageTools, handleMessageTool } from "./tools/messages.js";
import { commentTools, handleCommentTool } from "./tools/comments.js";
import { peopleTools, handlePeopleTool } from "./tools/people.js";
import { scheduleTools, handleScheduleTool } from "./tools/schedules.js";
import { documentTools, handleDocumentTool } from "./tools/documents.js";
import { cardTableTools, handleCardTableTool } from "./tools/card_tables.js";

const SERVER_NAME = "basecamp-mcp";
const SERVER_VERSION = "1.0.0";

// Combine all tools
const allTools = [
  ...projectTools,
  ...todoTools,
  ...messageTools,
  ...commentTools,
  ...peopleTools,
  ...scheduleTools,
  ...documentTools,
  ...cardTableTools,
];

// Create tool name to handler mapping
const projectToolNames = new Set(projectTools.map((t) => t.name));
const todoToolNames = new Set(todoTools.map((t) => t.name));
const messageToolNames = new Set(messageTools.map((t) => t.name));
const commentToolNames = new Set(commentTools.map((t) => t.name));
const peopleToolNames = new Set(peopleTools.map((t) => t.name));
const scheduleToolNames = new Set(scheduleTools.map((t) => t.name));
const documentToolNames = new Set(documentTools.map((t) => t.name));
const cardTableToolNames = new Set(cardTableTools.map((t) => t.name));

async function main() {
  // Initialize Basecamp client (validates environment variables)
  let client: BasecampClient;
  try {
    client = new BasecampClient();
  } catch (error) {
    console.error(`Failed to initialize Basecamp client: ${error}`);
    process.exit(1);
  }

  // Create MCP server
  const server = new Server(
    {
      name: SERVER_NAME,
      version: SERVER_VERSION,
    },
    {
      capabilities: {
        tools: {},
      },
    }
  );

  // Handle tool listing
  server.setRequestHandler(ListToolsRequestSchema, async () => {
    return { tools: allTools };
  });

  // Handle tool execution
  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;

    try {
      let result: unknown;

      if (projectToolNames.has(name)) {
        result = await handleProjectTool(client, name, args as Record<string, unknown>);
      } else if (todoToolNames.has(name)) {
        result = await handleTodoTool(client, name, args as Record<string, unknown>);
      } else if (messageToolNames.has(name)) {
        result = await handleMessageTool(client, name, args as Record<string, unknown>);
      } else if (commentToolNames.has(name)) {
        result = await handleCommentTool(client, name, args as Record<string, unknown>);
      } else if (peopleToolNames.has(name)) {
        result = await handlePeopleTool(client, name, args as Record<string, unknown>);
      } else if (scheduleToolNames.has(name)) {
        result = await handleScheduleTool(client, name, args as Record<string, unknown>);
      } else if (documentToolNames.has(name)) {
        result = await handleDocumentTool(client, name, args as Record<string, unknown>);
      } else if (cardTableToolNames.has(name)) {
        result = await handleCardTableTool(client, name, args as Record<string, unknown>);
      } else {
        throw new Error(`Unknown tool: ${name}`);
      }

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      return {
        content: [
          {
            type: "text",
            text: `Error: ${errorMessage}`,
          },
        ],
        isError: true,
      };
    }
  });

  // Connect to stdio transport
  const transport = new StdioServerTransport();
  await server.connect(transport);

  console.error(`Basecamp MCP server v${SERVER_VERSION} started`);
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
