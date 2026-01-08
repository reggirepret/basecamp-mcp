import { Tool } from "@modelcontextprotocol/sdk/types.js";
import { BasecampClient } from "../basecamp-client.js";

export const todoTools: Tool[] = [
  {
    name: "basecamp_list_todolists",
    description: "List all to-do lists in a project's todoset.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        todoset_id: {
          type: "number",
          description:
            "The ID of the todoset. Find this in the project's dock array from basecamp_get_project.",
        },
      },
      required: ["project_id", "todoset_id"],
    },
  },
  {
    name: "basecamp_get_todolist",
    description: "Get details of a specific to-do list.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        todolist_id: {
          type: "number",
          description: "The ID of the to-do list.",
        },
      },
      required: ["project_id", "todolist_id"],
    },
  },
  {
    name: "basecamp_create_todolist",
    description: "Create a new to-do list in a project.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        todoset_id: {
          type: "number",
          description: "The ID of the todoset.",
        },
        name: {
          type: "string",
          description: "The name of the to-do list.",
        },
        description: {
          type: "string",
          description: "A description for the to-do list (supports HTML).",
        },
      },
      required: ["project_id", "todoset_id", "name"],
    },
  },
  {
    name: "basecamp_list_todos",
    description: "List all to-dos in a to-do list.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        todolist_id: {
          type: "number",
          description: "The ID of the to-do list.",
        },
        completed: {
          type: "boolean",
          description: "If true, return only completed to-dos. If false, return only pending.",
        },
      },
      required: ["project_id", "todolist_id"],
    },
  },
  {
    name: "basecamp_get_todo",
    description: "Get details of a specific to-do item.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        todo_id: {
          type: "number",
          description: "The ID of the to-do.",
        },
      },
      required: ["project_id", "todo_id"],
    },
  },
  {
    name: "basecamp_create_todo",
    description: "Create a new to-do item in a to-do list.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        todolist_id: {
          type: "number",
          description: "The ID of the to-do list.",
        },
        content: {
          type: "string",
          description: "The content/title of the to-do.",
        },
        description: {
          type: "string",
          description: "Extended description (supports HTML).",
        },
        assignee_ids: {
          type: "array",
          items: { type: "number" },
          description: "Array of person IDs to assign the to-do to.",
        },
        due_on: {
          type: "string",
          description: "Due date in ISO 8601 format (YYYY-MM-DD).",
        },
        starts_on: {
          type: "string",
          description: "Start date in ISO 8601 format (YYYY-MM-DD).",
        },
        notify: {
          type: "boolean",
          description: "Whether to notify assignees. Defaults to false.",
        },
      },
      required: ["project_id", "todolist_id", "content"],
    },
  },
  {
    name: "basecamp_update_todo",
    description: "Update an existing to-do item.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        todo_id: {
          type: "number",
          description: "The ID of the to-do.",
        },
        content: {
          type: "string",
          description: "The new content/title of the to-do.",
        },
        description: {
          type: "string",
          description: "Extended description (supports HTML).",
        },
        assignee_ids: {
          type: "array",
          items: { type: "number" },
          description: "Array of person IDs to assign the to-do to.",
        },
        due_on: {
          type: "string",
          description: "Due date in ISO 8601 format (YYYY-MM-DD).",
        },
        starts_on: {
          type: "string",
          description: "Start date in ISO 8601 format (YYYY-MM-DD).",
        },
      },
      required: ["project_id", "todo_id", "content"],
    },
  },
  {
    name: "basecamp_complete_todo",
    description: "Mark a to-do item as completed.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        todo_id: {
          type: "number",
          description: "The ID of the to-do to complete.",
        },
      },
      required: ["project_id", "todo_id"],
    },
  },
  {
    name: "basecamp_uncomplete_todo",
    description: "Mark a completed to-do item as incomplete.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        todo_id: {
          type: "number",
          description: "The ID of the to-do to uncomplete.",
        },
      },
      required: ["project_id", "todo_id"],
    },
  },
];

export async function handleTodoTool(
  client: BasecampClient,
  name: string,
  args: Record<string, unknown>
): Promise<unknown> {
  switch (name) {
    case "basecamp_list_todolists":
      return client.listTodoLists(args.project_id as number, args.todoset_id as number);

    case "basecamp_get_todolist":
      return client.getTodoList(args.project_id as number, args.todolist_id as number);

    case "basecamp_create_todolist":
      return client.createTodoList(
        args.project_id as number,
        args.todoset_id as number,
        args.name as string,
        args.description as string | undefined
      );

    case "basecamp_list_todos":
      return client.listTodos(
        args.project_id as number,
        args.todolist_id as number,
        args.completed as boolean | undefined
      );

    case "basecamp_get_todo":
      return client.getTodo(args.project_id as number, args.todo_id as number);

    case "basecamp_create_todo":
      return client.createTodo(args.project_id as number, args.todolist_id as number, args.content as string, {
        description: args.description as string | undefined,
        assignee_ids: args.assignee_ids as number[] | undefined,
        due_on: args.due_on as string | undefined,
        starts_on: args.starts_on as string | undefined,
        notify: args.notify as boolean | undefined,
      });

    case "basecamp_update_todo":
      return client.updateTodo(args.project_id as number, args.todo_id as number, args.content as string, {
        description: args.description as string | undefined,
        assignee_ids: args.assignee_ids as number[] | undefined,
        due_on: args.due_on as string | undefined,
        starts_on: args.starts_on as string | undefined,
      });

    case "basecamp_complete_todo":
      await client.completeTodo(args.project_id as number, args.todo_id as number);
      return { success: true, message: "To-do marked as complete" };

    case "basecamp_uncomplete_todo":
      await client.uncompleteTodo(args.project_id as number, args.todo_id as number);
      return { success: true, message: "To-do marked as incomplete" };

    default:
      throw new Error(`Unknown todo tool: ${name}`);
  }
}
