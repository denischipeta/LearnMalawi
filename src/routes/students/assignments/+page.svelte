<!-- src/routes/students/assignments/+page.svelte -->
<script>
  let assignments = [
    { title: 'Math Homework 1', due: '2025-08-10' },
    { title: 'Geography Project', due: '2025-08-14' }
  ];
</script>

<h2 class="text-2xl font-semibold mb-4">Assignments</h2>

<div class="space-y-4">
  {#each assignments as a}
    <div class="bg-white p-4 rounded shadow">
      <h3 class="text-lg font-bold">{a.title}</h3>
      <p class="text-sm text-gray-600">Due: {a.due}</p>
      <button class="mt-2 bg-blue-600 text-white px-3 py-1 rounded">Submit</button>
    </div>
  {/each}
</div>
