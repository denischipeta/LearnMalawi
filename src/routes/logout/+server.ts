// src/routes/logout/+server.ts
import type { RequestHandler } from '@sveltejs/kit';

export const POST: RequestHandler = async ({ locals }) => {
  locals.session.data.user = null;
  return new Response(null, {
    status: 303,
    headers: { Location: '/' }
  });
};
