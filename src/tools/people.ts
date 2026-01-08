import { Tool } from "@modelcontextprotocol/sdk/types.js";
import { BasecampClient } from "../basecamp-client.js";

export const peopleTools: Tool[] = [
  {
    name: "basecamp_list_people",
    description: "List all people in the Basecamp account.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "basecamp_get_person",
    description: "Get details of a specific person.",
    inputSchema: {
      type: "object",
      properties: {
        person_id: {
          type: "number",
          description: "The ID of the person to retrieve.",
        },
      },
      required: ["person_id"],
    },
  },
  {
    name: "basecamp_get_me",
    description: "Get the profile of the currently authenticated user.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "basecamp_list_project_people",
    description: "List all people who have access to a specific project.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project.",
        },
      },
      required: ["project_id"],
    },
  },
];

export async function handlePeopleTool(
  client: BasecampClient,
  name: string,
  args: Record<string, unknown>
): Promise<unknown> {
  switch (name) {
    case "basecamp_list_people":
      return client.listPeople();

    case "basecamp_get_person":
      return client.getPerson(args.person_id as number);

    case "basecamp_get_me":
      return client.getMe();

    case "basecamp_list_project_people":
      return client.listProjectPeople(args.project_id as number);

    default:
      throw new Error(`Unknown people tool: ${name}`);
  }
}
