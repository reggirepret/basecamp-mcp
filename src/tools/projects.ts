import { Tool } from "@modelcontextprotocol/sdk/types.js";
import { BasecampClient } from "../basecamp-client.js";

export const projectTools: Tool[] = [
  {
    name: "basecamp_list_projects",
    description:
      "List all Basecamp projects. Optionally filter by status (active, archived, or trashed).",
    inputSchema: {
      type: "object",
      properties: {
        status: {
          type: "string",
          enum: ["active", "archived", "trashed"],
          description: "Filter projects by status. Defaults to active projects.",
        },
      },
    },
  },
  {
    name: "basecamp_get_project",
    description: "Get details of a specific Basecamp project including its dock (enabled tools).",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project to retrieve.",
        },
      },
      required: ["project_id"],
    },
  },
  {
    name: "basecamp_create_project",
    description: "Create a new Basecamp project.",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "The name of the project.",
        },
        description: {
          type: "string",
          description: "A description of the project.",
        },
      },
      required: ["name"],
    },
  },
  {
    name: "basecamp_update_project",
    description: "Update an existing Basecamp project.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project to update.",
        },
        name: {
          type: "string",
          description: "The new name of the project.",
        },
        description: {
          type: "string",
          description: "The new description of the project.",
        },
      },
      required: ["project_id", "name"],
    },
  },
  {
    name: "basecamp_trash_project",
    description:
      "Move a Basecamp project to trash. The project will be permanently deleted after 30 days.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project to trash.",
        },
      },
      required: ["project_id"],
    },
  },
];

export async function handleProjectTool(
  client: BasecampClient,
  name: string,
  args: Record<string, unknown>
): Promise<unknown> {
  switch (name) {
    case "basecamp_list_projects":
      return client.listProjects(args.status as string | undefined);

    case "basecamp_get_project":
      return client.getProject(args.project_id as number);

    case "basecamp_create_project":
      return client.createProject(args.name as string, args.description as string | undefined);

    case "basecamp_update_project":
      return client.updateProject(
        args.project_id as number,
        args.name as string,
        args.description as string | undefined
      );

    case "basecamp_trash_project":
      await client.trashProject(args.project_id as number);
      return { success: true, message: "Project moved to trash" };

    default:
      throw new Error(`Unknown project tool: ${name}`);
  }
}
