// src/hooks.server.ts
import { handleSession } from 'svelte-kit-cookie-session';
import { env } from '$env/dynamic/private';

if (!env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET is not defined in the environment variables');
}

export const handle = handleSession({
  secret: env.SESSION_SECRET
});
