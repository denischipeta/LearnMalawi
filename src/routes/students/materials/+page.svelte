<script lang="ts">
  // Sample learning materials data
  const books = [
    { id: 'book1', title: 'Mathematics Textbook', url: '/materials/books/math-textbook.pdf' },
    { id: 'book2', title: 'Biology Essentials', url: '/materials/books/biology-essentials.pdf' },
  ];

  const pastPapers = [
    { id: 'pp1', title: 'Math Past Paper 2023', url: '/materials/pastpapers/math-2023.pdf' },
    { id: 'pp2', title: 'Physics Past Paper 2022', url: '/materials/pastpapers/physics-2022.pdf' },
  ];

  const labSessions = [
    { id: 'lab1', title: 'Chemistry Lab: Acid-Base Titration', url: '/materials/labsessions/acid-base-titration.pdf' },
    { id: 'lab2', title: 'Physics Lab: Newton\'s Laws Experiment', url: '/materials/labsessions/newtons-laws.pdf' },
  ];
</script>

<main class="p-6 max-w-5xl mx-auto space-y-12">
  <h1 class="text-3xl font-bold mb-6">📚 Learning Materials</h1>

  <section>
    <h2 class="text-2xl font-semibold mb-6">Books</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {#each books as book}
        <div class="bg-white shadow rounded-lg p-5 flex flex-col justify-between hover:shadow-lg transition">
          <span class="font-medium text-lg">{book.title}</span>
          <a href={book.url} target="_blank" rel="noopener noreferrer" class="mt-4 inline-block bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 transition">
            View / Download
          </a>
        </div>
      {/each}
    </div>
  </section>

  <section>
    <h2 class="text-2xl font-semibold mb-6">Past Papers</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {#each pastPapers as paper}
        <div class="bg-white shadow rounded-lg p-5 flex flex-col justify-between hover:shadow-lg transition">
          <span class="font-medium text-lg">{paper.title}</span>
          <a href={paper.url} target="_blank" rel="noopener noreferrer" class="mt-4 inline-block bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 transition">
            View / Download
          </a>
        </div>
      {/each}
    </div>
  </section>

  <section>
    <h2 class="text-2xl font-semibold mb-6">Lab Sessions</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {#each labSessions as lab}
        <div class="bg-white shadow rounded-lg p-5 flex flex-col justify-between hover:shadow-lg transition">
          <span class="font-medium text-lg">{lab.title}</span>
          <a href={lab.url} target="_blank" rel="noopener noreferrer" class="mt-4 inline-block bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 transition">
            View / Download
          </a>
        </div>
      {/each}
    </div>
  </section>
</main>
