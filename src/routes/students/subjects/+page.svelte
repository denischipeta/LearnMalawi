<!-- src/routes/students/subjects/+page.svelte -->
<script>
  // You could fetch real data here later
  let subjects = ['Mathematics', 'English', 'Biology', 'Geography'];
</script>

<h2 class="text-2xl font-semibold mb-4">My Subjects</h2>

<ul class="space-y-2">
  {#each subjects as subject}
    <li class="bg-white p-4 rounded shadow">{subject}</li>
  {/each}
</ul>
