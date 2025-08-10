// src/routes/login/+page.server.ts
import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
  default: async ({ request, locals }) => {
    const formData = await request.formData();
    const email = formData.get('email')?.toString() ?? '';
    const password = formData.get('password')?.toString() ?? '';

    // Simulate a user lookup
    const fakeUsers = [
      { name: 'Numbwe', email: 'admin@example.com', password: '1234', role: 'admin' }
    ];

    const user = fakeUsers.find((u) => u.email === email && u.password === password);

    if (!user) {
      return fail(401, { error: 'Invalid email or password' });
    }

    // ✅ Store user in session
    locals.session.data.user = {
      name: user.name,
      email: user.email,
      role: user.role
    };

    await locals.session.save();

    // 🔁 Redirect to admin dashboard
    throw redirect(302, '/admin');
  }
};
