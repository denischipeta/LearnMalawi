// src/lib/stores/user.ts
import { writable } from 'svelte/store';

type User = {
  id: string;
  name: string;
  email: string;
  role?: 'student' | 'teacher' | 'admin';
};

export const user = writable<User | null>({
  id: 'stu-001',
  name: 'Jane Student',
  email: 'jane@student.learnmw.edu',
  role: 'student',
});
