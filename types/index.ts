import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    sub: string;
  }
}

// App types
export type TaskColumn = "backlog" | "inProgress" | "review" | "done";
export type Priority = "high" | "medium" | "low";
export type UserStatus = "online" | "away" | "offline";

export interface TaskWithAssignee {
  id: string;
  title: string;
  column: string;
  priority: string;
  tags: string[];
  position: number;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
  assigneeId: string | null;
  creatorId: string;
  assignee: {
    id: string;
    name: string;
    color: string;
  } | null;
}

export interface NoteData {
  id: string;
  title: string;
  content: string;
  emoji: string;
  createdAt: string;
  updatedAt: string;
  authorId: string;
  author: {
    id: string;
    name: string;
  };
}

export interface EventData {
  id: string;
  title: string;
  date: string;
  time: string;
  color: string;
  creatorId: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  color: string;
  role: string;
  status: string;
  image: string | null;
}
