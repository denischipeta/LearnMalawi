<script lang="ts">
  export let data: {
    user?: {
      name: string;
      email?: string;
      role?: string;
    }
  };
</script>

<div class="min-h-screen bg-gray-100 text-gray-800">
  <nav class="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow">
    <h1 class="text-xl font-bold">🎓 Student Dashboard</h1>
    <div class="flex items-center gap-4">
      <p>👋 {data.user?.name ?? 'Guest'}</p>
      <form method="POST" action="/logout">
        <button type="submit" class="underline">Logout</button>
      </form>
    </div>
  </nav>

  <main class="p-6">
    <slot />
  </main>
</div>
