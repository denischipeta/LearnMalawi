// src/lib/api/auth.ts
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '$lib/firebase';

export type Role = 'student' | 'teacher' | 'admin';

export interface User {
  name: string;
  email: string;
  password: string;
  role: Role;
}

// Register user and store role info in Firestore
export async function registerUser(user: User): Promise<{ success: boolean; message: string }> {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, user.email, user.password);

    const uid = userCredential.user.uid;

    await setDoc(doc(db, 'users', uid), {
      name: user.name,
      email: user.email,
      role: user.role
    });

    return { success: true, message: 'Registration successful' };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

// Login user and fetch their role from Firestore
export async function loginUser(email: string, password: string): Promise<{ success: boolean; user?: User; message: string }> {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const uid = userCredential.user.uid;

    const userDoc = await getDoc(doc(db, 'users', uid));

    if (userDoc.exists()) {
      const data = userDoc.data();
      return {
        success: true,
        user: {
          name: data.name,
          email: data.email,
          password: '', // do not expose password
          role: data.role as Role
        },
        message: 'Login successful'
      };
    } else {
      return { success: false, message: 'User role not found in Firestore' };
    }
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}
