export interface Task {
    id: number;
    title: string;
    description: string;
    dueDate: string; // ISO string, e.g., "2025-08-27T16:00"
    completed: boolean;
  }