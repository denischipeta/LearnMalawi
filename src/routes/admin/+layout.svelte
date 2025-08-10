<script lang="ts">
  export let data;
</script>

<div class="min-h-screen bg-gray-50 text-gray-800">
  <nav class="bg-red-600 text-white px-6 py-4 flex justify-between items-center">
    <h1 class="text-lg font-bold">Admin Panel</h1>
    <p>👋 {data.user?.name ?? 'Guest'}</p>

    <form method="POST" action="/logout">
  <button type="submit" class="text-white underline">Logout</button>
</form>

  </nav>

  <slot />
</div>
