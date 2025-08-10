// src/stores/userData.ts
import { derived } from 'svelte/store';
import { user } from './auth';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '$lib/firebase';
import { writable } from 'svelte/store';

export const displayName = writable<string | null>(null);

user.subscribe(async (u) => {
  if (u) {
    const docRef = doc(db, 'users', u.uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      displayName.set(docSnap.data().fullName || 'Unknown User');
    } else {
      displayName.set('Unknown User');
    }
  } else {
    displayName.set(null);
  }
});
