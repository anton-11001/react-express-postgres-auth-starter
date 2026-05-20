export interface CreateUserInput {
  email: string;
  firstName: string;
  lastName: string;
  passwordHash: string;
}

export interface UpdateUserInput {
  email?: string;
  firstName?: string;
  lastName?: string;
}

export interface UserRow {
  createdAt: Date;
  email: string;
  firstName: string;
  id: string;
  lastName: string;
  passwordHash: string;
  updatedAt: Date;
}
