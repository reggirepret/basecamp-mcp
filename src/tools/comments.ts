import { Tool } from "@modelcontextprotocol/sdk/types.js";
import { BasecampClient } from "../basecamp-client.js";

export const commentTools: Tool[] = [
  {
    name: "basecamp_list_comments",
    description:
      "List all comments on a recording (message, to-do, document, etc.). A recording is any commentable item in Basecamp.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        recording_id: {
          type: "number",
          description: "The ID of the recording (message, to-do, document, etc.) to get comments for.",
        },
      },
      required: ["project_id", "recording_id"],
    },
  },
  {
    name: "basecamp_create_comment",
    description: "Add a comment to a recording (message, to-do, document, etc.).",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        recording_id: {
          type: "number",
          description: "The ID of the recording to comment on.",
        },
        content: {
          type: "string",
          description: "The comment content (supports HTML).",
        },
      },
      required: ["project_id", "recording_id", "content"],
    },
  },
  {
    name: "basecamp_update_comment",
    description: "Update an existing comment.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        comment_id: {
          type: "number",
          description: "The ID of the comment to update.",
        },
        content: {
          type: "string",
          description: "The new comment content (supports HTML).",
        },
      },
      required: ["project_id", "comment_id", "content"],
    },
  },
];

export async function handleCommentTool(
  client: BasecampClient,
  name: string,
  args: Record<string, unknown>
): Promise<unknown> {
  switch (name) {
    case "basecamp_list_comments":
      return client.listComments(args.project_id as number, args.recording_id as number);

    case "basecamp_create_comment":
      return client.createComment(
        args.project_id as number,
        args.recording_id as number,
        args.content as string
      );

    case "basecamp_update_comment":
      return client.updateComment(
        args.project_id as number,
        args.comment_id as number,
        args.content as string
      );

    default:
      throw new Error(`Unknown comment tool: ${name}`);
  }
}
