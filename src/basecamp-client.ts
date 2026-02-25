import { BasecampOAuth } from "./auth/oauth.js";

const API_BASE = "https://3.basecampapi.com";
const USER_AGENT = "Basecamp MCP (https://github.com/Rwobbema/basecamp-mcp)";

export interface BasecampProject {
  id: number;
  status: string;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  purpose: string;
  clients_enabled: boolean;
  bookmark_url: string;
  url: string;
  app_url: string;
  dock: Array<{
    id: number;
    title: string;
    name: string;
    enabled: boolean;
    position: number;
    url: string;
    app_url: string;
  }>;
  bookmarked: boolean;
}

export interface BasecampTodoList {
  id: number;
  status: string;
  visible_to_clients: boolean;
  created_at: string;
  updated_at: string;
  title: string;
  inherits_status: boolean;
  type: string;
  url: string;
  app_url: string;
  bookmark_url: string;
  subscription_url: string;
  comments_count: number;
  comments_url: string;
  parent: { id: number; title: string; type: string; url: string; app_url: string };
  bucket: { id: number; name: string; type: string };
  creator: { id: number; attachable_sgid: string; name: string; email_address: string; personable_type: string; title: string; bio: string; location: string; created_at: string; updated_at: string; admin: boolean; owner: boolean; client: boolean; employee: boolean; time_zone: string; avatar_url: string; company: { id: number; name: string }; can_manage_projects: boolean; can_manage_people: boolean };
  description: string;
  completed: boolean;
  completed_ratio: string;
  name: string;
  todos_url: string;
  groups_url: string;
  app_todos_url: string;
}

export interface BasecampTodo {
  id: number;
  status: string;
  visible_to_clients: boolean;
  created_at: string;
  updated_at: string;
  title: string;
  inherits_status: boolean;
  type: string;
  url: string;
  app_url: string;
  bookmark_url: string;
  subscription_url: string;
  comments_count: number;
  comments_url: string;
  parent: { id: number; title: string; type: string; url: string; app_url: string };
  bucket: { id: number; name: string; type: string };
  creator: { id: number; name: string; email_address: string; avatar_url: string };
  content: string;
  description: string;
  starts_on: string | null;
  due_on: string | null;
  completed: boolean;
  completion?: {
    created_at: string;
    creator: { id: number; name: string };
  };
  assignees: Array<{ id: number; name: string; email_address: string; avatar_url: string }>;
  completion_subscribers: Array<{ id: number; name: string }>;
  position: number;
}

export interface BasecampMessage {
  id: number;
  status: string;
  visible_to_clients: boolean;
  created_at: string;
  updated_at: string;
  title: string;
  inherits_status: boolean;
  type: string;
  url: string;
  app_url: string;
  bookmark_url: string;
  subscription_url: string;
  comments_count: number;
  comments_url: string;
  parent: { id: number; title: string; type: string; url: string; app_url: string };
  bucket: { id: number; name: string; type: string };
  creator: { id: number; name: string; email_address: string; avatar_url: string };
  content: string;
  subject: string;
}

export interface BasecampComment {
  id: number;
  status: string;
  visible_to_clients: boolean;
  created_at: string;
  updated_at: string;
  title: string;
  inherits_status: boolean;
  type: string;
  url: string;
  app_url: string;
  parent: { id: number; title: string; type: string; url: string; app_url: string };
  bucket: { id: number; name: string; type: string };
  creator: { id: number; name: string; email_address: string; avatar_url: string };
  content: string;
}

export interface BasecampPerson {
  id: number;
  attachable_sgid: string;
  name: string;
  email_address: string;
  personable_type: string;
  title: string;
  bio: string;
  location: string;
  created_at: string;
  updated_at: string;
  admin: boolean;
  owner: boolean;
  client: boolean;
  employee: boolean;
  time_zone: string;
  avatar_url: string;
  can_manage_projects: boolean;
  can_manage_people: boolean;
}

export interface BasecampScheduleEntry {
  id: number;
  status: string;
  visible_to_clients: boolean;
  created_at: string;
  updated_at: string;
  title: string;
  inherits_status: boolean;
  type: string;
  url: string;
  app_url: string;
  bookmark_url: string;
  subscription_url: string;
  comments_count: number;
  comments_url: string;
  parent: { id: number; title: string; type: string; url: string; app_url: string };
  bucket: { id: number; name: string; type: string };
  creator: { id: number; name: string; email_address: string; avatar_url: string };
  description: string;
  summary: string;
  starts_at: string;
  ends_at: string;
  all_day: boolean;
  participants: Array<{ id: number; name: string; email_address: string; avatar_url: string }>;
}

export interface BasecampDocument {
  id: number;
  status: string;
  visible_to_clients: boolean;
  created_at: string;
  updated_at: string;
  title: string;
  inherits_status: boolean;
  type: string;
  url: string;
  app_url: string;
  bookmark_url: string;
  subscription_url: string;
  comments_count: number;
  comments_url: string;
  parent: { id: number; title: string; type: string; url: string; app_url: string };
  bucket: { id: number; name: string; type: string };
  creator: { id: number; name: string; email_address: string; avatar_url: string };
  content: string;
}

export interface BasecampCardTable {
  id: number;
  status: string;
  visible_to_clients: boolean;
  created_at: string;
  updated_at: string;
  title: string;
  inherits_status: boolean;
  type: string;
  url: string;
  app_url: string;
  bookmark_url: string;
  subscription_url: string;
  bucket: { id: number; name: string; type: string };
  creator: { id: number; name: string; email_address: string; avatar_url: string };
  lists: Array<{
    id: number;
    title: string;
    type: string;
    position: number;
    color: string | null;
    cards_count: number;
    cards_url: string;
  }>;
}

export interface BasecampCardTableColumn {
  id: number;
  status: string;
  visible_to_clients: boolean;
  created_at: string;
  updated_at: string;
  title: string;
  inherits_status: boolean;
  type: string;
  url: string;
  app_url: string;
  bucket: { id: number; name: string; type: string };
  creator: { id: number; name: string; email_address: string; avatar_url: string };
  description: string;
  color: string | null;
  cards_count: number;
  cards_url: string;
}

export interface BasecampCard {
  id: number;
  status: string;
  visible_to_clients: boolean;
  created_at: string;
  updated_at: string;
  title: string;
  inherits_status: boolean;
  type: string;
  url: string;
  app_url: string;
  bookmark_url: string;
  subscription_url: string;
  comments_count: number;
  comments_url: string;
  parent: { id: number; title: string; type: string; url: string; app_url: string };
  bucket: { id: number; name: string; type: string };
  creator: { id: number; name: string; email_address: string; avatar_url: string };
  content: string;
  due_on: string | null;
  assignees: Array<{ id: number; name: string; email_address: string; avatar_url: string }>;
  completion_subscribers: Array<{ id: number; name: string }>;
  completed: boolean;
  position: number;
  steps: Array<{
    id: number;
    title: string;
    completed: boolean;
    position: number;
  }>;
}

export class BasecampClient {
  private oauth: BasecampOAuth;
  private accountId: string;

  constructor() {
    this.oauth = new BasecampOAuth();
    const accountId = process.env.BASECAMP_ACCOUNT_ID;
    if (!accountId) {
      throw new Error(
        "Missing BASECAMP_ACCOUNT_ID environment variable. " +
          "Find your account ID in your Basecamp URL: https://3.basecamp.com/ACCOUNT_ID/"
      );
    }
    this.accountId = accountId;
  }

  private async request<T>(
    method: string,
    path: string,
    body?: Record<string, unknown>
  ): Promise<T> {
    const token = await this.oauth.getAccessToken();
    const url = `${API_BASE}/${this.accountId}${path}`;

    const headers: Record<string, string> = {
      Authorization: `Bearer ${token}`,
      "User-Agent": USER_AGENT,
      Accept: "application/json",
    };

    if (body) {
      headers["Content-Type"] = "application/json; charset=utf-8";
    }

    const response = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    if (response.status === 204) {
      return {} as T;
    }

    if (response.status === 429) {
      const retryAfter = response.headers.get("Retry-After") || "10";
      throw new Error(`Rate limited. Retry after ${retryAfter} seconds.`);
    }

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`API error ${response.status}: ${text}`);
    }

    return response.json() as Promise<T>;
  }

  // Projects
  async listProjects(status?: string): Promise<BasecampProject[]> {
    const path = status ? `/projects.json?status=${status}` : "/projects.json";
    return this.request<BasecampProject[]>("GET", path);
  }

  async getProject(projectId: number): Promise<BasecampProject> {
    return this.request<BasecampProject>("GET", `/projects/${projectId}.json`);
  }

  async createProject(name: string, description?: string): Promise<BasecampProject> {
    return this.request<BasecampProject>("POST", "/projects.json", {
      name,
      description,
    });
  }

  async updateProject(
    projectId: number,
    name: string,
    description?: string
  ): Promise<BasecampProject> {
    return this.request<BasecampProject>("PUT", `/projects/${projectId}.json`, {
      name,
      description,
    });
  }

  async trashProject(projectId: number): Promise<void> {
    await this.request<void>("DELETE", `/projects/${projectId}.json`);
  }

  // To-do Lists
  async listTodoLists(projectId: number, todosetId: number): Promise<BasecampTodoList[]> {
    return this.request<BasecampTodoList[]>(
      "GET",
      `/buckets/${projectId}/todosets/${todosetId}/todolists.json`
    );
  }

  async getTodoList(projectId: number, todoListId: number): Promise<BasecampTodoList> {
    return this.request<BasecampTodoList>(
      "GET",
      `/buckets/${projectId}/todolists/${todoListId}.json`
    );
  }

  async createTodoList(
    projectId: number,
    todosetId: number,
    name: string,
    description?: string
  ): Promise<BasecampTodoList> {
    return this.request<BasecampTodoList>(
      "POST",
      `/buckets/${projectId}/todosets/${todosetId}/todolists.json`,
      { name, description }
    );
  }

  // To-dos
  async listTodos(
    projectId: number,
    todoListId: number,
    completed?: boolean
  ): Promise<BasecampTodo[]> {
    let path = `/buckets/${projectId}/todolists/${todoListId}/todos.json`;
    if (completed !== undefined) {
      path += `?completed=${completed}`;
    }
    return this.request<BasecampTodo[]>("GET", path);
  }

  async getTodo(projectId: number, todoId: number): Promise<BasecampTodo> {
    return this.request<BasecampTodo>("GET", `/buckets/${projectId}/todos/${todoId}.json`);
  }

  async createTodo(
    projectId: number,
    todoListId: number,
    content: string,
    options?: {
      description?: string;
      assignee_ids?: number[];
      due_on?: string;
      starts_on?: string;
      notify?: boolean;
    }
  ): Promise<BasecampTodo> {
    return this.request<BasecampTodo>(
      "POST",
      `/buckets/${projectId}/todolists/${todoListId}/todos.json`,
      { content, ...options }
    );
  }

  async updateTodo(
    projectId: number,
    todoId: number,
    content: string,
    options?: {
      description?: string;
      assignee_ids?: number[];
      due_on?: string;
      starts_on?: string;
    }
  ): Promise<BasecampTodo> {
    return this.request<BasecampTodo>("PUT", `/buckets/${projectId}/todos/${todoId}.json`, {
      content,
      ...options,
    });
  }

  async completeTodo(projectId: number, todoId: number): Promise<void> {
    await this.request<void>("POST", `/buckets/${projectId}/todos/${todoId}/completion.json`);
  }

  async uncompleteTodo(projectId: number, todoId: number): Promise<void> {
    await this.request<void>("DELETE", `/buckets/${projectId}/todos/${todoId}/completion.json`);
  }

  // Messages
  async listMessages(projectId: number, messageBoardId: number): Promise<BasecampMessage[]> {
    return this.request<BasecampMessage[]>(
      "GET",
      `/buckets/${projectId}/message_boards/${messageBoardId}/messages.json`
    );
  }

  async getMessage(projectId: number, messageId: number): Promise<BasecampMessage> {
    return this.request<BasecampMessage>(
      "GET",
      `/buckets/${projectId}/messages/${messageId}.json`
    );
  }

  async createMessage(
    projectId: number,
    messageBoardId: number,
    subject: string,
    content?: string,
    options?: { status?: string; category_id?: number }
  ): Promise<BasecampMessage> {
    return this.request<BasecampMessage>(
      "POST",
      `/buckets/${projectId}/message_boards/${messageBoardId}/messages.json`,
      { subject, content, ...options }
    );
  }

  async updateMessage(
    projectId: number,
    messageId: number,
    subject: string,
    content?: string
  ): Promise<BasecampMessage> {
    return this.request<BasecampMessage>(
      "PUT",
      `/buckets/${projectId}/messages/${messageId}.json`,
      { subject, content }
    );
  }

  // Comments
  async listComments(projectId: number, recordingId: number): Promise<BasecampComment[]> {
    return this.request<BasecampComment[]>(
      "GET",
      `/buckets/${projectId}/recordings/${recordingId}/comments.json`
    );
  }

  async createComment(
    projectId: number,
    recordingId: number,
    content: string
  ): Promise<BasecampComment> {
    return this.request<BasecampComment>(
      "POST",
      `/buckets/${projectId}/recordings/${recordingId}/comments.json`,
      { content }
    );
  }

  async updateComment(
    projectId: number,
    commentId: number,
    content: string
  ): Promise<BasecampComment> {
    return this.request<BasecampComment>(
      "PUT",
      `/buckets/${projectId}/comments/${commentId}.json`,
      { content }
    );
  }

  // People
  async listPeople(): Promise<BasecampPerson[]> {
    return this.request<BasecampPerson[]>("GET", "/people.json");
  }

  async getPerson(personId: number): Promise<BasecampPerson> {
    return this.request<BasecampPerson>("GET", `/people/${personId}.json`);
  }

  async getMe(): Promise<BasecampPerson> {
    return this.request<BasecampPerson>("GET", "/my/profile.json");
  }

  async listProjectPeople(projectId: number): Promise<BasecampPerson[]> {
    return this.request<BasecampPerson[]>("GET", `/projects/${projectId}/people.json`);
  }

  // Schedule Entries
  async listScheduleEntries(projectId: number, scheduleId: number): Promise<BasecampScheduleEntry[]> {
    return this.request<BasecampScheduleEntry[]>(
      "GET",
      `/buckets/${projectId}/schedules/${scheduleId}/entries.json`
    );
  }

  async getScheduleEntry(projectId: number, entryId: number): Promise<BasecampScheduleEntry> {
    return this.request<BasecampScheduleEntry>(
      "GET",
      `/buckets/${projectId}/schedule_entries/${entryId}.json`
    );
  }

  async createScheduleEntry(
    projectId: number,
    scheduleId: number,
    summary: string,
    startsAt: string,
    endsAt: string,
    options?: {
      description?: string;
      all_day?: boolean;
      participant_ids?: number[];
      notify?: boolean;
    }
  ): Promise<BasecampScheduleEntry> {
    return this.request<BasecampScheduleEntry>(
      "POST",
      `/buckets/${projectId}/schedules/${scheduleId}/entries.json`,
      { summary, starts_at: startsAt, ends_at: endsAt, ...options }
    );
  }

  async updateScheduleEntry(
    projectId: number,
    entryId: number,
    summary: string,
    startsAt: string,
    endsAt: string,
    options?: {
      description?: string;
      all_day?: boolean;
      participant_ids?: number[];
    }
  ): Promise<BasecampScheduleEntry> {
    return this.request<BasecampScheduleEntry>(
      "PUT",
      `/buckets/${projectId}/schedule_entries/${entryId}.json`,
      { summary, starts_at: startsAt, ends_at: endsAt, ...options }
    );
  }

  // Documents
  async listDocuments(projectId: number, vaultId: number): Promise<BasecampDocument[]> {
    return this.request<BasecampDocument[]>(
      "GET",
      `/buckets/${projectId}/vaults/${vaultId}/documents.json`
    );
  }

  async getDocument(projectId: number, documentId: number): Promise<BasecampDocument> {
    return this.request<BasecampDocument>(
      "GET",
      `/buckets/${projectId}/documents/${documentId}.json`
    );
  }

  async createDocument(
    projectId: number,
    vaultId: number,
    title: string,
    content?: string,
    status?: string
  ): Promise<BasecampDocument> {
    return this.request<BasecampDocument>(
      "POST",
      `/buckets/${projectId}/vaults/${vaultId}/documents.json`,
      { title, content, status }
    );
  }

  async updateDocument(
    projectId: number,
    documentId: number,
    title: string,
    content?: string
  ): Promise<BasecampDocument> {
    return this.request<BasecampDocument>(
      "PUT",
      `/buckets/${projectId}/documents/${documentId}.json`,
      { title, content }
    );
  }

  // Card Tables
  async getCardTable(projectId: number, cardTableId: number): Promise<BasecampCardTable> {
    return this.request<BasecampCardTable>(
      "GET",
      `/buckets/${projectId}/card_tables/${cardTableId}.json`
    );
  }

  // Card Table Columns
  async getCardTableColumn(projectId: number, columnId: number): Promise<BasecampCardTableColumn> {
    return this.request<BasecampCardTableColumn>(
      "GET",
      `/buckets/${projectId}/card_tables/columns/${columnId}.json`
    );
  }

  async createCardTableColumn(
    projectId: number,
    cardTableId: number,
    title: string,
    description?: string
  ): Promise<BasecampCardTableColumn> {
    return this.request<BasecampCardTableColumn>(
      "POST",
      `/buckets/${projectId}/card_tables/${cardTableId}/columns.json`,
      { title, description }
    );
  }

  async updateCardTableColumn(
    projectId: number,
    columnId: number,
    title: string,
    description?: string
  ): Promise<BasecampCardTableColumn> {
    return this.request<BasecampCardTableColumn>(
      "PUT",
      `/buckets/${projectId}/card_tables/columns/${columnId}.json`,
      { title, description }
    );
  }

  // Cards
  async listCards(projectId: number, columnId: number): Promise<BasecampCard[]> {
    return this.request<BasecampCard[]>(
      "GET",
      `/buckets/${projectId}/card_tables/lists/${columnId}/cards.json`
    );
  }

  async getCard(projectId: number, cardId: number): Promise<BasecampCard> {
    return this.request<BasecampCard>(
      "GET",
      `/buckets/${projectId}/card_tables/cards/${cardId}.json`
    );
  }

  async createCard(
    projectId: number,
    columnId: number,
    title: string,
    options?: {
      content?: string;
      due_on?: string;
      notify?: boolean;
    }
  ): Promise<BasecampCard> {
    return this.request<BasecampCard>(
      "POST",
      `/buckets/${projectId}/card_tables/lists/${columnId}/cards.json`,
      { title, ...options }
    );
  }

  async updateCard(
    projectId: number,
    cardId: number,
    options: {
      title?: string;
      content?: string;
      due_on?: string;
      assignee_ids?: number[];
    }
  ): Promise<BasecampCard> {
    return this.request<BasecampCard>(
      "PUT",
      `/buckets/${projectId}/card_tables/cards/${cardId}.json`,
      options
    );
  }

  async moveCard(
    projectId: number,
    cardId: number,
    columnId: number,
    position?: number
  ): Promise<void> {
    await this.request<void>(
      "POST",
      `/buckets/${projectId}/card_tables/cards/${cardId}/moves.json`,
      { column_id: columnId, position: position ?? 1 }
    );
  }
}
