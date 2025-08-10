<script lang="ts">
  import { goto } from '$app/navigation';
  import { registerUser } from '$lib/api/auth';

  type Role = 'student' | 'teacher' | 'admin'; // 👈 Add this

  let name = '';
  let email = '';
  let password = '';
  let role: Role = 'student'; // 👈 Cast role to correct type
  let error = '';
  let success = '';

  const handleRegister = async () => {
    error = '';
    success = '';

    const response = await registerUser({ name, email, password, role });

    if (!response.success) {
      error = response.message;
      return;
    }

    success = response.message;
    setTimeout(() => goto('/login'), 2000);
  };
</script>



<main class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
  <div class="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
    <h1 class="text-2xl font-bold mb-6 text-center text-blue-700">Create an Account</h1>

    {#if error}
      <div class="bg-red-100 text-red-700 px-4 py-2 rounded mb-4 text-sm">
        {error}
      </div>
    {/if}

    {#if success}
      <div class="bg-green-100 text-green-700 px-4 py-2 rounded mb-4 text-sm">
        {success}
      </div>
    {/if}

    <form on:submit|preventDefault={handleRegister} class="space-y-4">
      <div>
        <label class="block text-sm font-medium mb-1" for="name">Full Name</label>
        <input
          type="text"
          id="name"
          class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          bind:value={name}
        />
      </div>

      <div>
        <label class="block text-sm font-medium mb-1" for="email">Email</label>
        <input
          type="email"
          id="email"
          class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          bind:value={email}
        />
      </div>

      <div>
        <label class="block text-sm font-medium mb-1" for="password">Password</label>
        <input
          type="password"
          id="password"
          class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          bind:value={password}
        />
      </div>

      <div>
        <label class="block text-sm font-medium mb-1">Select Role</label>
        <select
          class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          bind:value={role}
        >
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <button
        type="submit"
        class="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-semibold transition"
      >
        Create Account
      </button>
    </form>

    <p class="mt-6 text-center text-sm text-gray-600">
      Already have an account?
      <a href="/login" class="text-blue-600 hover:underline">Login</a>
    </p>
  </div>
</main>
