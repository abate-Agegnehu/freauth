export  Role = "admin" | "user";

export interface User {
  id: number;
  name: string;
  email: string;
  password: string; // mock only; never store plain pwd in real apps
  role: Role;
}
