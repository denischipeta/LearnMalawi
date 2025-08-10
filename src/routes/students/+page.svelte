<script lang="ts">
  export let data: { user?: { name: string } };

  // Sample video tutorials data
  const videoTutorials = [
    {
      id: 'vid1',
      title: 'Algebra Basics',
      description: 'Understand the fundamentals of Algebra with this beginner tutorial.',
      thumbnail: 'https://img.youtube.com/vi/5o_kf7fJ9yI/hqdefault.jpg',
      url: 'https://www.youtube.com/watch?v=5o_kf7fJ9yI'
    },
    {
      id: 'vid2',
      title: 'Cell Structure',
      description: 'Explore the parts of a cell and their functions.',
      thumbnail: 'https://img.youtube.com/vi/URUJD5NEXC8/hqdefault.jpg',
      url: 'https://www.youtube.com/watch?v=URUJD5NEXC8'
    },
    {
      id: 'vid3',
      title: 'Newton\'s Laws',
      description: 'Learn the three laws of motion with practical examples.',
      thumbnail: 'https://img.youtube.com/vi/kKKM8Y-u7ds/hqdefault.jpg',
      url: 'https://www.youtube.com/watch?v=kKKM8Y-u7ds'
    }
  ];

  // Sample tutors data with ratings and contact info
  const tutors = [
    {
      name: 'Mr. John Mwale',
      courses: ['Mathematics', 'Physics', 'Chemistry'],
      rating: 4.5,
      contactEmail: 'john.mwale@example.com'
    },
    {
      name: 'Ms. Grace Banda',
      courses: ['English Literature', 'History'],
      rating: 4.0,
      contactEmail: 'grace.banda@example.com'
    },
    {
      name: 'Dr. Peter Chirwa',
      courses: ['Biology', 'Agriculture'],
      rating: 5.0,
      contactEmail: 'peter.chirwa@example.com'
    }
  ];

  // Helper function to render stars based on rating
  function getStars(rating: number) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    return {
      fullStars,
      halfStar,
      emptyStars
    };
  }
</script>

<div class="min-h-screen flex bg-gray-50">
  <!-- Sidebar -->
  <aside class="w-64 bg-white shadow-md flex flex-col p-6">
  <div class="flex flex-col items-center mb-8">
    <!-- Circular user icon placeholder -->
    <div class="w-20 h-20 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
      <svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z"/>
      </svg>
    </div>
    <h2 class="font-bold">{data.user?.name ?? 'Student'}</h2>
    <span class="text-sm text-green-600">Active now</span>
  </div>
  <nav class="space-y-2">
    <a href="/student/profile" class="block p-2 rounded hover:bg-blue-50">👤 Profile</a>
     <a href="/students/materials" class="block p-2 rounded hover:bg-blue-50">📖 Learning Materials</a>

    <a href="/student/cart" class="block p-2 rounded hover:bg-blue-50">🛒 My Cart</a>
    <a href="/student/sharing" class="block p-2 rounded hover:bg-blue-50">🔗 Sharing</a>
    <a href="/student/achievements" class="block p-2 rounded hover:bg-blue-50">🏆 Achievements</a>
    <a href="/student/messages" class="block p-2 rounded hover:bg-blue-50">💬 Messages</a>
    <a href="/help" class="block p-2 rounded hover:bg-blue-50">❓ Help Center</a>
      <a href="/student/settings" class="block p-2 rounded hover:bg-blue-50">⚙️ Settings</a>
  </nav>
  <form method="POST" action="/logout" class="mt-auto">
    <button type="submit" class="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700">
      Logout
    </button>
  </form>
</aside>


  <!-- Main Content -->
  <main class="flex-1 p-6 space-y-6">
    <!-- Welcome Banner -->
    <section class="bg-gradient-to-r from-blue-600 to-blue-400 text-white p-6 rounded-lg flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold">Welcome back, {data.user?.name ?? 'Student'}! 👋</h1>
        <p class="text-sm">Ready to continue your learning journey today?</p>
      </div>
      <button class="bg-yellow-400 text-gray-900 px-4 py-2 rounded-md font-semibold hover:bg-yellow-300">
        Browse New Courses
      </button>
    </section>

    <!-- Running Courses -->
    <section>
      <div class="flex justify-between mb-4">
        <h2 class="text-lg font-bold">🎯 Running Courses</h2>
        <a href="/student/courses" class="text-sm text-blue-600 hover:underline">See all</a>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
          <h3 class="font-bold">Mathematics</h3>
          <p class="text-sm text-gray-600">Algebra & Geometry basics</p>
        </div>
        <div class="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
          <h3 class="font-bold">Biology</h3>
          <p class="text-sm text-gray-600">Cell structure and function</p>
        </div>
        <div class="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
          <h3 class="font-bold">Physics</h3>
          <p class="text-sm text-gray-600">Newton's Laws</p>
        </div>
        <div class="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
          <h3 class="font-bold">English</h3>
          <p class="text-sm text-gray-600">Essay writing tips</p>
        </div>
      </div>
    </section>

    <!-- Video Tutorials Section -->
    <section>
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-2xl font-semibold">🎥 Video Tutorials</h2>
        <a href="/student/videos" class="text-sm text-blue-600 hover:underline">See all</a>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {#each videoTutorials as video}
          <div class="bg-white rounded-lg shadow hover:shadow-lg transition flex flex-col">
            <img src={video.thumbnail} alt={video.title} class="rounded-t-lg object-cover w-full h-40" />
            <div class="p-4 flex flex-col flex-1">
              <h3 class="font-bold text-lg mb-1">{video.title}</h3>
              <p class="text-gray-600 text-sm mb-4 flex-1">{video.description}</p>
              <a href={video.url} target="_blank" rel="noopener noreferrer" class="mt-auto bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700">
                Watch Now
              </a>
            </div>
          </div>
        {/each}
      </div>
    </section>

    <!-- Tutors & Courses Section -->
    <section>
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-2xl font-semibold">Available Tutors & Courses</h2>
        <a href="/student/tutors" class="text-sm text-blue-600 hover:underline">See all</a>
      </div>
      <div class="grid gap-6 grid-cols-1 md:grid-cols-3">
        {#each tutors as tutor}
          <div class="bg-white rounded shadow p-4 flex flex-col">
            <!-- Tutor Icon and Name -->
            <div class="flex items-center mb-3 space-x-3">
              <!-- Placeholder user icon SVG -->
              <svg class="w-12 h-12 text-blue-600" fill="currentColor" viewBox="0 0 24 24" >
                <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z" />
              </svg>
              <h3 class="text-lg font-bold">{tutor.name}</h3>
            </div>

            <!-- Courses -->
            <ul class="list-disc list-inside text-gray-700 mb-4 flex-1">
              {#each tutor.courses as course}
                <li>{course}</li>
              {/each}
            </ul>

            <!-- Rating -->
            <div class="flex items-center mb-4">
              {#key tutor.name}
                {#await Promise.resolve(getStars(tutor.rating)) then stars}
                  {#each Array(stars.fullStars) as _, i}
                    <svg class="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" key={i}>
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.39 2.462a1 1 0 00-.364 1.118l1.287 3.97c.3.921-.755 1.688-1.54 1.118l-3.39-2.462a1 1 0 00-1.175 0l-3.39 2.462c-.784.57-1.838-.197-1.54-1.118l1.287-3.97a1 1 0 00-.364-1.118L2.045 9.397c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.97z"/>
                    </svg>
                  {/each}
                  {#if stars.halfStar}
                    <svg class="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <defs>
                        <linearGradient id="halfGrad" x1="0" x2="1" y1="0" y2="0">
                          <stop offset="50%" stop-color="currentColor"/>
                          <stop offset="50%" stop-color="transparent"/>
                        </linearGradient>
                      </defs>
                      <path fill="url(#halfGrad)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.39 2.462a1 1 0 00-.364 1.118l1.287 3.97c.3.921-.755 1.688-1.54 1.118l-3.39-2.462a1 1 0 00-1.175 0l-3.39 2.462c-.784.57-1.838-.197-1.54-1.118l1.287-3.97a1 1 0 00-.364-1.118L2.045 9.397c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.97z"/>
                    </svg>
                  {/if}
                  {#each Array(stars.emptyStars) as _, i}
                    <svg class="w-5 h-5 text-gray-300" fill="currentColor" viewBox="0 0 20 20" key={i}>
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.39 2.462a1 1 0 00-.364 1.118l1.287 3.97c.3.921-.755 1.688-1.54 1.118l-3.39-2.462a1 1 0 00-1.175 0l-3.39 2.462c-.784.57-1.838-.197-1.54-1.118l1.287-3.97a1 1 0 00-.364-1.118L2.045 9.397c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.97z"/>
                    </svg>
                  {/each}
                {/await}
              {/key}
              <span class="ml-2 text-sm text-gray-600">{tutor.rating.toFixed(1)}</span>
            </div>

            <!-- Contact Tutor Button -->
            <a
              href={`mailto:${tutor.contactEmail}`}
              class="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-center"
              aria-label={`Contact ${tutor.name}`}
              >Contact Tutor</a
            >
          </div>
        {/each}
      </div>
    </section>

    <!-- Promo Banner -->
    <section class="bg-blue-100 p-6 rounded-lg flex justify-between items-center">
      <div>
        <h2 class="font-bold text-lg">Upgrade Your Learning</h2>
        <p class="text-sm text-gray-700">Take advanced classes to boost your skills.</p>
      </div>
      <button class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Explore Advanced Courses
      </button>
    </section>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Favourite List -->
      <div class="bg-white p-5 rounded-lg shadow col-span-2">
        <h2 class="text-lg font-bold mb-4">⭐ My Favourite List</h2>
        <ul class="space-y-3">
          <li class="flex justify-between bg-gray-100 p-3 rounded">
            <span>History of Malawi</span>
            <span class="text-yellow-500">★★★★☆</span>
          </li>
          <li class="flex justify-between bg-gray-100 p-3 rounded">
            <span>Chemistry Basics</span>
            <span class="text-yellow-500">★★★★★</span>
          </li>
          <li class="flex justify-between bg-gray-100 p-3 rounded">
            <span>Geography Mapping</span>
            <span class="text-yellow-500">★★★☆☆</span>
          </li>
        </ul>
      </div>

      <!-- Activity Chart Placeholder -->
      <div class="bg-white p-5 rounded-lg shadow">
        <h2 class="text-lg font-bold mb-4">📊 Course Activity</h2>
        <div class="h-40 bg-gray-100 flex items-center justify-center text-gray-500">
          Chart Placeholder
        </div>
      </div>
    </div>
  </main>
</div>
