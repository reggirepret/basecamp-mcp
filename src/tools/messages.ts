import { Tool } from "@modelcontextprotocol/sdk/types.js";
import { BasecampClient } from "../basecamp-client.js";

export const messageTools: Tool[] = [
  {
    name: "basecamp_list_messages",
    description: "List all messages on a project's message board.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        message_board_id: {
          type: "number",
          description:
            "The ID of the message board. Find this in the project's dock array from basecamp_get_project.",
        },
      },
      required: ["project_id", "message_board_id"],
    },
  },
  {
    name: "basecamp_get_message",
    description: "Get details of a specific message.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        message_id: {
          type: "number",
          description: "The ID of the message.",
        },
      },
      required: ["project_id", "message_id"],
    },
  },
  {
    name: "basecamp_create_message",
    description: "Post a new message to a project's message board.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        message_board_id: {
          type: "number",
          description: "The ID of the message board.",
        },
        subject: {
          type: "string",
          description: "The subject/title of the message.",
        },
        content: {
          type: "string",
          description: "The body content of the message (supports HTML).",
        },
        status: {
          type: "string",
          description: "The visibility status of the message.",
        },
        category_id: {
          type: "number",
          description: "Optional message category/type ID.",
        },
      },
      required: ["project_id", "message_board_id", "subject"],
    },
  },
  {
    name: "basecamp_update_message",
    description: "Update an existing message.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        message_id: {
          type: "number",
          description: "The ID of the message to update.",
        },
        subject: {
          type: "string",
          description: "The new subject/title of the message.",
        },
        content: {
          type: "string",
          description: "The new body content (supports HTML).",
        },
      },
      required: ["project_id", "message_id", "subject"],
    },
  },
];

export async function handleMessageTool(
  client: BasecampClient,
  name: string,
  args: Record<string, unknown>
): Promise<unknown> {
  switch (name) {
    case "basecamp_list_messages":
      return client.listMessages(args.project_id as number, args.message_board_id as number);

    case "basecamp_get_message":
      return client.getMessage(args.project_id as number, args.message_id as number);

    case "basecamp_create_message":
      return client.createMessage(
        args.project_id as number,
        args.message_board_id as number,
        args.subject as string,
        args.content as string | undefined,
        {
          status: args.status as string | undefined,
          category_id: args.category_id as number | undefined,
        }
      );

    case "basecamp_update_message":
      return client.updateMessage(
        args.project_id as number,
        args.message_id as number,
        args.subject as string,
        args.content as string | undefined
      );

    default:
      throw new Error(`Unknown message tool: ${name}`);
  }
}
