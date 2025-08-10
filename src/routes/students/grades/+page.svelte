<!-- src/routes/students/grades/+page.svelte -->
<script>
  let grades = [
    { subject: 'Math', grade: 'A' },
    { subject: 'Biology', grade: 'B+' },
    { subject: 'English', grade: 'A-' }
  ];
</script>

<h2 class="text-2xl font-semibold mb-4">Grades</h2>

<table class="w-full bg-white rounded shadow text-left">
  <thead class="bg-blue-100 text-sm">
    <tr>
      <th class="p-3">Subject</th>
      <th class="p-3">Grade</th>
    </tr>
  </thead>
  <tbody>
    {#each grades as g}
      <tr class="border-t">
        <td class="p-3">{g.subject}</td>
        <td class="p-3 font-bold">{g.grade}</td>
      </tr>
    {/each}
  </tbody>
</table>
