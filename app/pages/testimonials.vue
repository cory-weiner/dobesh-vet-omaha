<template>
  <div>
    <!-- Hero -->
    <section class="bg-graphite-900">
      <div class="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <div class="inline-flex items-center gap-2 bg-mccoy-400/10 border border-mccoy-400/30 px-4 py-1.5 mb-4">
          <span class="text-mccoy-400 font-heading text-sm font-semibold uppercase tracking-wider">Customer Reviews</span>
        </div>
        <h1 class="font-heading text-3xl md:text-4xl font-extrabold text-white">Testimonials</h1>
        <p class="text-gray-400 mt-3 max-w-2xl">See what our customers across Omaha, Lincoln, Des Moines, and Sioux Falls have to say about their experience with McCoy Roofing.</p>
      </div>
    </section>

    <!-- Stats -->
    <section class="bg-mccoy-400 py-6">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid grid-cols-3 gap-4 text-center">
          <div>
            <p class="font-heading font-extrabold text-graphite-900 text-2xl md:text-3xl">4.9/5</p>
            <p class="text-graphite-900/70 text-xs font-heading uppercase tracking-wider font-semibold">Average Rating</p>
          </div>
          <div>
            <p class="font-heading font-extrabold text-graphite-900 text-2xl md:text-3xl">1,200+</p>
            <p class="text-graphite-900/70 text-xs font-heading uppercase tracking-wider font-semibold">Reviews</p>
          </div>
          <div>
            <p class="font-heading font-extrabold text-graphite-900 text-2xl md:text-3xl">15+</p>
            <p class="text-graphite-900/70 text-xs font-heading uppercase tracking-wider font-semibold">Years</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Grid -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-6">
          <div v-for="(review, i) in testimonials" :key="i" class="bg-white border border-gray-100 p-6 hover:border-mccoy-400 transition-colors">
            <div class="flex gap-0.5 mb-3">
              <svg v-for="s in review.stars" :key="s" class="w-4 h-4 text-mccoy-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            </div>
            <p class="text-gray-600 text-sm leading-relaxed italic">&ldquo;{{ review.text }}&rdquo;</p>
            <div class="mt-4 pt-4 border-t border-gray-100">
              <p class="font-heading font-semibold text-graphite-900 text-sm">{{ review.name }}</p>
              <div class="flex items-center gap-2 mt-0.5">
                <p class="text-gray-400 text-xs">{{ review.location }}</p>
                <span class="text-gray-300">&bull;</span>
                <p class="text-gray-400 text-xs">{{ review.service }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-graphite-900 py-10">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-2xl md:text-3xl font-bold text-white">Join Our Growing List of Happy Customers</h2>
        <p class="text-gray-400 mt-2">Experience the McCoy Roofing difference. Schedule your free inspection today.</p>
        <div class="flex flex-wrap justify-center gap-3 mt-6">
          <NuxtLink to="/contact" class="btn-primary">Schedule Free Inspection</NuxtLink>
          <a href="tel:4026167304" class="btn-outline">Call (402) 616-7304</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Customer Testimonials | McCoy Roofing | Omaha NE',
  meta: [
    { name: 'description', content: 'Read reviews from McCoy Roofing customers across Omaha, Lincoln, Des Moines & Sioux Falls. 4.9/5 average rating with 1,200+ reviews. See why homeowners trust McCoy.' },
  ],
})

const testimonials = [
  {
    name: 'Mike Thompson',
    location: 'Omaha, NE',
    service: 'Roof Replacement',
    stars: 5,
    text: 'McCoy Roofing did an outstanding job replacing our roof after hail damage. The crew was professional, efficient, and left our yard spotless. Our project manager, Jake, kept us informed at every stage. Highly recommend!',
  },
  {
    name: 'Sarah Jenkins',
    location: 'Lincoln, NE',
    service: 'Siding & Gutters',
    stars: 5,
    text: 'We had new siding and gutters installed by McCoy. The project manager kept us informed every step of the way. The finished product looks amazing and was completed on time. We\'ve already recommended them to our neighbors.',
  },
  {
    name: 'David Larson',
    location: 'Des Moines, IA',
    service: 'Roof Replacement',
    stars: 5,
    text: 'From the initial inspection to the final walkthrough, McCoy Roofing exceeded our expectations. Their GAF warranty gives us great peace of mind. Couldn\'t be happier with the quality of work and customer service.',
  },
  {
    name: 'Jennifer Martinez',
    location: 'Omaha, NE',
    service: 'Windows',
    stars: 5,
    text: 'We replaced all 14 windows in our home with ProVia windows through McCoy. The difference in our energy bills has been incredible. The installation crew was clean, professional, and finished in just two days.',
  },
  {
    name: 'Robert Chen',
    location: 'Sioux Falls, SD',
    service: 'Roof Replacement',
    stars: 5,
    text: 'After a major hailstorm, McCoy Roofing handled our entire insurance claim process. They made what could have been a stressful experience completely painless. New roof looks fantastic and the crew was top-notch.',
  },
  {
    name: 'Lisa Anderson',
    location: 'Lincoln, NE',
    service: 'Roof Repair',
    stars: 5,
    text: 'Had a leak around our chimney that two other companies couldn\'t fix. McCoy Roofing diagnosed the problem immediately and had it repaired the same week. No more leaks! Fair price and great workmanship.',
  },
  {
    name: 'Tom and Karen Wright',
    location: 'Omaha, NE',
    service: 'Full Exterior',
    stars: 5,
    text: 'McCoy did our roof, siding, gutters, and front door all as part of an insurance claim. The coordination was flawless. Our home looks brand new and we only paid our deductible. Can\'t say enough good things about this company.',
  },
  {
    name: 'Mark Petersen',
    location: 'Des Moines, IA',
    service: 'Commercial Roofing',
    stars: 5,
    text: 'We hired McCoy for a TPO roof on our warehouse. The project was completed on schedule and within budget. Their commercial team really knows what they\'re doing. We\'ll be using them for all our properties going forward.',
  },
  {
    name: 'Angela Foster',
    location: 'Omaha, NE',
    service: 'Exterior Doors',
    stars: 5,
    text: 'New fiberglass entry door from McCoy transformed the front of our home. The installation was quick and clean. The door is beautiful, energy efficient, and makes our house feel so much more secure. Love it!',
  },
  {
    name: 'Steve Hendricks',
    location: 'Sioux Falls, SD',
    service: 'Roof Replacement',
    stars: 5,
    text: 'Third time using McCoy Roofing and they never disappoint. Just had our rental property re-roofed and the quality is consistent every time. Great communication, fair pricing, and solid warranties. My go-to roofer.',
  },
]
</script>
