<script>
	import { goto } from '$app/navigation';
</script>

<main class="min-h-screen bg-white text-gray-800">
	<!-- Hero Section -->
	<section class="bg-gradient-to-r from-blue-700 to-blue-500 text-white py-20 px-6 text-center">
		<h1 class="text-4xl md:text-6xl font-extrabold mb-4">
			Learn Anywhere. Pass With Confidence.
		</h1>
		<p class="text-lg md:text-xl mb-6 max-w-2xl mx-auto">
			Learn Malawi gives you access to secondary school lessons, quizzes, and past papers aligned
			with the Malawi curriculum.
		</p>
		<button
			class="bg-yellow-400 text-gray-900 px-6 py-3 rounded-md font-semibold hover:bg-yellow-300 shadow-md transition"
			on:click={() => goto('/login')}
		>
			Start Learning
		</button>
	</section>

	<!-- Subjects Section -->
	<section class="py-16 px-6 max-w-6xl mx-auto">
		<h2 class="text-3xl font-bold text-center mb-12">Subjects You Can Learn</h2>
		<div class="grid gap-8 md:grid-cols-3 text-center">
			<div class="p-6 border rounded-lg shadow hover:shadow-lg transition">
				<img src="/icons/math.svg" alt="Math" class="w-12 h-12 mx-auto mb-4" />
				<h3 class="text-xl font-semibold">Mathematics</h3>
			</div>
			<div class="p-6 border rounded-lg shadow hover:shadow-lg transition">
				<img src="/icons/biology.svg" alt="Biology" class="w-12 h-12 mx-auto mb-4" />
				<h3 class="text-xl font-semibold">Biology</h3>
			</div>
			<div class="p-6 border rounded-lg shadow hover:shadow-lg transition">
				<img src="/icons/chichewa.svg" alt="Chichewa" class="w-12 h-12 mx-auto mb-4" />
				<h3 class="text-xl font-semibold">Chichewa</h3>
			</div>
			<!-- Add more subjects as needed -->
		</div>
	</section>

	<!-- How It Works -->
	<section class="bg-gray-50 py-16 px-6">
		<h2 class="text-3xl font-bold text-center mb-12">How It Works</h2>
		<div class="grid gap-8 md:grid-cols-3 text-center">
			<div>
				<img src="/icons/choose.svg" alt="Choose" class="w-12 h-12 mx-auto mb-4" />
				<h3 class="text-lg font-semibold">1. Choose a Subject</h3>
				<p>Select from a variety of secondary school subjects.</p>
			</div>
			<div>
				<img src="/icons/learn.svg" alt="Learn" class="w-12 h-12 mx-auto mb-4" />
				<h3 class="text-lg font-semibold">2. Learn Lessons</h3>
				<p>Watch videos, read notes, and practice quizzes.</p>
			</div>
			<div>
				<img src="/icons/past-paper.svg" alt="Past Papers" class="w-12 h-12 mx-auto mb-4" />
				<h3 class="text-lg font-semibold">3. Prepare for Exams</h3>
				<p>Access past papers and mock exams to test yourself.</p>
			</div>
		</div>
	</section>

	<!-- Call to Action -->
	<section class="py-16 bg-blue-600 text-center text-white">
		<h2 class="text-3xl font-bold mb-4">Start Your Learning Journey Today</h2>
		<p class="mb-6">Join thousands of students across Malawi improving their grades.</p>
		<button
			class="bg-yellow-400 text-gray-900 px-6 py-3 rounded-md font-semibold hover:bg-yellow-300 transition"
			on:click={() => goto('/login')}
		>
			Join Now
		</button>
	</section>
</main>
