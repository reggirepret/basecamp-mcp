import { Tool } from "@modelcontextprotocol/sdk/types.js";
import { BasecampClient } from "../basecamp-client.js";

export const documentTools: Tool[] = [
  {
    name: "basecamp_list_documents",
    description: "List all documents in a project's vault (docs & files area).",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        vault_id: {
          type: "number",
          description:
            "The ID of the vault. Find this in the project's dock array from basecamp_get_project.",
        },
      },
      required: ["project_id", "vault_id"],
    },
  },
  {
    name: "basecamp_get_document",
    description: "Get details and content of a specific document.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        document_id: {
          type: "number",
          description: "The ID of the document.",
        },
      },
      required: ["project_id", "document_id"],
    },
  },
  {
    name: "basecamp_create_document",
    description: "Create a new document in a project's vault.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        vault_id: {
          type: "number",
          description: "The ID of the vault.",
        },
        title: {
          type: "string",
          description: "The title of the document.",
        },
        content: {
          type: "string",
          description: "The document content (supports HTML/rich text).",
        },
        status: {
          type: "string",
          description: "The visibility status of the document.",
        },
      },
      required: ["project_id", "vault_id", "title"],
    },
  },
  {
    name: "basecamp_update_document",
    description: "Update an existing document.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "number",
          description: "The ID of the project (bucket).",
        },
        document_id: {
          type: "number",
          description: "The ID of the document to update.",
        },
        title: {
          type: "string",
          description: "The new title of the document.",
        },
        content: {
          type: "string",
          description: "The new document content (supports HTML/rich text).",
        },
      },
      required: ["project_id", "document_id", "title"],
    },
  },
];

export async function handleDocumentTool(
  client: BasecampClient,
  name: string,
  args: Record<string, unknown>
): Promise<unknown> {
  switch (name) {
    case "basecamp_list_documents":
      return client.listDocuments(args.project_id as number, args.vault_id as number);

    case "basecamp_get_document":
      return client.getDocument(args.project_id as number, args.document_id as number);

    case "basecamp_create_document":
      return client.createDocument(
        args.project_id as number,
        args.vault_id as number,
        args.title as string,
        args.content as string | undefined,
        args.status as string | undefined
      );

    case "basecamp_update_document":
      return client.updateDocument(
        args.project_id as number,
        args.document_id as number,
        args.title as string,
        args.content as string | undefined
      );

    default:
      throw new Error(`Unknown document tool: ${name}`);
  }
}
