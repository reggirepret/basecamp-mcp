import { Tool } from "@modelcontextprotocol/sdk/types.js";
import { BasecampClient } from "../basecamp-client.js";

export const scheduleTools: Tool[] = [
  {
    name: "basecamp_list_schedule_entries",
    description: "List all schedule entries (events) in a project's schedule.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        schedule_id: {
          type: "number",
          description:
            "The ID of the schedule. Find this in the project's dock array from basecamp_get_project.",
        },
      },
      required: ["project_id", "schedule_id"],
    },
  },
  {
    name: "basecamp_get_schedule_entry",
    description: "Get details of a specific schedule entry.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        entry_id: {
          type: "number",
          description: "The ID of the schedule entry.",
        },
      },
      required: ["project_id", "entry_id"],
    },
  },
  {
    name: "basecamp_create_schedule_entry",
    description: "Create a new schedule entry (event) in a project's schedule.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        schedule_id: {
          type: "number",
          description: "The ID of the schedule.",
        },
        summary: {
          type: "string",
          description: "The title/summary of the event.",
        },
        starts_at: {
          type: "string",
          description: "Start date/time in ISO 8601 format (e.g., 2024-01-15T09:00:00Z).",
        },
        ends_at: {
          type: "string",
          description: "End date/time in ISO 8601 format.",
        },
        description: {
          type: "string",
          description: "Event description (supports HTML).",
        },
        all_day: {
          type: "boolean",
          description: "Whether this is an all-day event.",
        },
        participant_ids: {
          type: "array",
          items: { type: "number" },
          description: "Array of person IDs to invite to the event.",
        },
        notify: {
          type: "boolean",
          description: "Whether to notify participants.",
        },
      },
      required: ["project_id", "schedule_id", "summary", "starts_at", "ends_at"],
    },
  },
  {
    name: "basecamp_update_schedule_entry",
    description: "Update an existing schedule entry.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        entry_id: {
          type: "number",
          description: "The ID of the schedule entry to update.",
        },
        summary: {
          type: "string",
          description: "The new title/summary of the event.",
        },
        starts_at: {
          type: "string",
          description: "New start date/time in ISO 8601 format.",
        },
        ends_at: {
          type: "string",
          description: "New end date/time in ISO 8601 format.",
        },
        description: {
          type: "string",
          description: "New event description (supports HTML).",
        },
        all_day: {
          type: "boolean",
          description: "Whether this is an all-day event.",
        },
        participant_ids: {
          type: "array",
          items: { type: "number" },
          description: "Array of person IDs to invite to the event.",
        },
      },
      required: ["project_id", "entry_id", "summary", "starts_at", "ends_at"],
    },
  },
];

export async function handleScheduleTool(
  client: BasecampClient,
  name: string,
  args: Record<string, unknown>
): Promise<unknown> {
  switch (name) {
    case "basecamp_list_schedule_entries":
      return client.listScheduleEntries(args.project_id as number, args.schedule_id as number);

    case "basecamp_get_schedule_entry":
      return client.getScheduleEntry(args.project_id as number, args.entry_id as number);

    case "basecamp_create_schedule_entry":
      return client.createScheduleEntry(
        args.project_id as number,
        args.schedule_id as number,
        args.summary as string,
        args.starts_at as string,
        args.ends_at as string,
        {
          description: args.description as string | undefined,
          all_day: args.all_day as boolean | undefined,
          participant_ids: args.participant_ids as number[] | undefined,
          notify: args.notify as boolean | undefined,
        }
      );

    case "basecamp_update_schedule_entry":
      return client.updateScheduleEntry(
        args.project_id as number,
        args.entry_id as number,
        args.summary as string,
        args.starts_at as string,
        args.ends_at as string,
        {
          description: args.description as string | undefined,
          all_day: args.all_day as boolean | undefined,
          participant_ids: args.participant_ids as number[] | undefined,
        }
      );

    default:
      throw new Error(`Unknown schedule tool: ${name}`);
  }
}
