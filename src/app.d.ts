/// <reference types="@sveltejs/kit" />

import type { SessionData } from 'svelte-kit-cookie-session';

declare global {
  namespace App {
    interface Locals {
      session: SessionData<{
        user: {
          name: string;
          email: string;
          role: string;
        } | null;
      }>;
    }
  }
}
