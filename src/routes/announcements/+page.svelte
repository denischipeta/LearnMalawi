<script>
  let announcements = [
    { title: 'Midterm Exams', body: 'Exams start on August 15.' },
    { title: 'New Library Books', body: 'New books have been added.' }
  ];
</script>

<h2 class="text-2xl font-semibold mb-4">Announcements</h2>

<div class="space-y-4">
  {#each announcements as a}
    <div class="bg-white p-4 rounded shadow">
      <h3 class="text-lg font-semibold">{a.title}</h3>
      <p>{a.body}</p>
    </div>
  {/each}
</div>
