import { Tool } from "@modelcontextprotocol/sdk/types.js";
import { BasecampClient } from "../basecamp-client.js";

export const cardTableTools: Tool[] = [
  {
    name: "basecamp_get_card_table",
    description:
      "Get a card table (Kanban board) with its columns and card counts. Find the card_table ID in the project's dock array (name: 'kanban_board') from basecamp_get_project.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        card_table_id: {
          type: "number",
          description:
            "The ID of the card table. Find this in the project's dock array where name is 'kanban_board'.",
        },
      },
      required: ["project_id", "card_table_id"],
    },
  },
  {
    name: "basecamp_get_card_table_column",
    description: "Get details of a specific card table column.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        column_id: {
          type: "number",
          description: "The ID of the column.",
        },
      },
      required: ["project_id", "column_id"],
    },
  },
  {
    name: "basecamp_create_card_table_column",
    description: "Create a new column in a card table.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        card_table_id: {
          type: "number",
          description: "The ID of the card table.",
        },
        title: {
          type: "string",
          description: "The title of the column.",
        },
        description: {
          type: "string",
          description: "A description for the column.",
        },
      },
      required: ["project_id", "card_table_id", "title"],
    },
  },
  {
    name: "basecamp_update_card_table_column",
    description: "Update an existing card table column.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        column_id: {
          type: "number",
          description: "The ID of the column to update.",
        },
        title: {
          type: "string",
          description: "The new title of the column.",
        },
        description: {
          type: "string",
          description: "The new description of the column.",
        },
      },
      required: ["project_id", "column_id", "title"],
    },
  },
  {
    name: "basecamp_list_cards",
    description: "List all cards in a card table column.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        column_id: {
          type: "number",
          description:
            "The ID of the column. Get column IDs from basecamp_get_card_table.",
        },
      },
      required: ["project_id", "column_id"],
    },
  },
  {
    name: "basecamp_get_card",
    description:
      "Get details of a specific card, including its steps (subtasks) and assignees.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        card_id: {
          type: "number",
          description: "The ID of the card.",
        },
      },
      required: ["project_id", "card_id"],
    },
  },
  {
    name: "basecamp_create_card",
    description: "Create a new card in a card table column.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        column_id: {
          type: "number",
          description: "The ID of the column to create the card in.",
        },
        title: {
          type: "string",
          description: "The title of the card.",
        },
        content: {
          type: "string",
          description: "The card description/body (supports HTML).",
        },
        due_on: {
          type: "string",
          description: "Due date in ISO 8601 format (YYYY-MM-DD).",
        },
        notify: {
          type: "boolean",
          description: "Whether to notify assignees. Defaults to false.",
        },
      },
      required: ["project_id", "column_id", "title"],
    },
  },
  {
    name: "basecamp_update_card",
    description: "Update an existing card's title, content, due date, or assignees.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        card_id: {
          type: "number",
          description: "The ID of the card to update.",
        },
        title: {
          type: "string",
          description: "The new title of the card.",
        },
        content: {
          type: "string",
          description: "The new description/body (supports HTML).",
        },
        due_on: {
          type: "string",
          description: "Due date in ISO 8601 format (YYYY-MM-DD).",
        },
        assignee_ids: {
          type: "array",
          items: { type: "number" },
          description: "Array of person IDs to assign the card to.",
        },
      },
      required: ["project_id", "card_id"],
    },
  },
  {
    name: "basecamp_move_card",
    description: "Move a card to a different column, optionally setting its position.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        card_id: {
          type: "number",
          description: "The ID of the card to move.",
        },
        column_id: {
          type: "number",
          description: "The ID of the destination column.",
        },
        position: {
          type: "number",
          description: "Position within the column (1-based). Defaults to 1 (top).",
        },
      },
      required: ["project_id", "card_id", "column_id"],
    },
  },
];

export async function handleCardTableTool(
  client: BasecampClient,
  name: string,
  args: Record<string, unknown>
): Promise<unknown> {
  switch (name) {
    case "basecamp_get_card_table":
      return client.getCardTable(
        args.project_id as number,
        args.card_table_id as number
      );

    case "basecamp_get_card_table_column":
      return client.getCardTableColumn(
        args.project_id as number,
        args.column_id as number
      );

    case "basecamp_create_card_table_column":
      return client.createCardTableColumn(
        args.project_id as number,
        args.card_table_id as number,
        args.title as string,
        args.description as string | undefined
      );

    case "basecamp_update_card_table_column":
      return client.updateCardTableColumn(
        args.project_id as number,
        args.column_id as number,
        args.title as string,
        args.description as string | undefined
      );

    case "basecamp_list_cards":
      return client.listCards(
        args.project_id as number,
        args.column_id as number
      );

    case "basecamp_get_card":
      return client.getCard(
        args.project_id as number,
        args.card_id as number
      );

    case "basecamp_create_card":
      return client.createCard(
        args.project_id as number,
        args.column_id as number,
        args.title as string,
        {
          content: args.content as string | undefined,
          due_on: args.due_on as string | undefined,
          notify: args.notify as boolean | undefined,
        }
      );

    case "basecamp_update_card":
      return client.updateCard(
        args.project_id as number,
        args.card_id as number,
        {
          title: args.title as string | undefined,
          content: args.content as string | undefined,
          due_on: args.due_on as string | undefined,
          assignee_ids: args.assignee_ids as number[] | undefined,
        }
      );

    case "basecamp_move_card":
      await client.moveCard(
        args.project_id as number,
        args.card_id as number,
        args.column_id as number,
        args.position as number | undefined
      );
      return { success: true, message: "Card moved successfully" };

    default:
      throw new Error(`Unknown card table tool: ${name}`);
  }
}
