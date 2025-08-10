<script lang="ts">
  import { goto } from '$app/navigation';
  import { loginUser } from '$lib/api/auth';

  let email = '';
  let password = '';
  let error = '';

  const handleLogin = async () => {
    error = '';

    if (!email || !password) {
      error = 'Please enter both email and password';
      return;
    }

    const response = await loginUser(email, password);

    if (!response.success) {
      error = response.message;
      return;
    }

    // Redirect based on role
    const role = response.user?.role;
    if (role === 'student') goto('/students');
    else if (role === 'teacher') goto('/teachers');
    else if (role === 'admin') goto('/admin');
  };
</script>


<main class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
  <div class="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
    <h1 class="text-2xl font-bold mb-6 text-center text-blue-700">Login to Learn Malawi</h1>

    {#if error}
      <div class="bg-red-100 text-red-700 px-4 py-2 rounded mb-4 text-sm">
        {error}
      </div>
    {/if}

    <form on:submit|preventDefault={handleLogin} class="space-y-4">
      <div>
        <label class="block text-sm font-medium mb-1" for="email">Email or Username</label>
        <input
          type="text"
          id="email"
          class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          bind:value={email}
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label class="block text-sm font-medium mb-1" for="password">Password</label>
        <input
          type="password"
          id="password"
          class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          bind:value={password}
          placeholder="••••••••"
        />
      </div>

      <div class="flex justify-between items-center text-sm text-gray-600">
        <span>Forgot password?</span>
        <a href="#" class="text-blue-600 hover:underline">Reset</a>
      </div>

      <button
        type="submit"
        class="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-semibold transition"
      >
        Login
      </button>
    </form>

   <p class="mt-6 text-center text-sm text-gray-600">
  Don’t have an account? <a href="/register" class="text-blue-600 hover:underline">Create one</a>
</p>

  </div>
</main>
