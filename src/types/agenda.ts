export interface Task {
  id: string;
  name: string;
  date: string;
  actor: string;
  createdAt: string;
}

export interface User {
  username: string;
  password: string;
}
