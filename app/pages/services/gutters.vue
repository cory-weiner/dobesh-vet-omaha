<template>
  <div>
    <!-- Hero -->
    <section class="bg-graphite-900">
      <div class="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <div class="flex items-center gap-2 text-gray-500 text-sm mb-4">
          <NuxtLink to="/services" class="hover:text-mccoy-400 transition-colors">Services</NuxtLink>
          <span>/</span>
          <span class="text-gray-300">Gutters</span>
        </div>
        <h1 class="font-heading text-3xl md:text-4xl font-extrabold text-white">Gutter Installation &amp; Repair</h1>
        <p class="text-gray-400 mt-3 max-w-2xl">Keep water away from your foundation with seamless aluminum gutters, gutter guards, and downspout systems installed by McCoy Roofing&#39;s experienced team.</p>
      </div>
    </section>

    <!-- Seamless Gutters -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 class="section-heading">Seamless Aluminum Gutters</h2>
            <p class="text-gray-600 mt-4 leading-relaxed">McCoy Roofing installs seamless aluminum gutters custom-fabricated on-site to fit your home perfectly. Unlike sectional gutters, seamless systems have no joints along the runs, which means fewer leaks and less maintenance.</p>
            <ul class="mt-6 space-y-3">
              <li v-for="feature in gutterFeatures" :key="feature.title" class="flex items-start gap-3">
                <svg class="w-5 h-5 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                <div>
                  <span class="font-heading font-semibold text-graphite-900 text-sm">{{ feature.title }}</span>
                  <p class="text-gray-500 text-sm">{{ feature.desc }}</p>
                </div>
              </li>
            </ul>
          </div>
          <div class="bg-gray-50 p-8">
            <h3 class="font-heading font-bold text-graphite-900 text-lg mb-4">Available Colors</h3>
            <p class="text-gray-600 text-sm mb-4">Our seamless aluminum gutters come in over 25 colors to match your home&#39;s exterior perfectly.</p>
            <div class="grid grid-cols-3 gap-3">
              <div v-for="color in gutterColors" :key="color" class="bg-white p-2 text-center border border-gray-200">
                <p class="text-xs text-gray-600 font-heading">{{ color }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Gutter Guards -->
    <section class="bg-gray-50 py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-10 items-center">
          <div class="bg-graphite-900 p-8 text-center">
            <svg class="w-20 h-20 text-mccoy-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            <p class="text-gray-400 text-sm">Never clean your gutters again</p>
          </div>
          <div>
            <h2 class="section-heading">Gutter Guard Systems</h2>
            <p class="text-gray-600 mt-4 leading-relaxed">Tired of climbing a ladder to clean your gutters? McCoy Roofing installs gutter guard systems that keep leaves, twigs, and debris out while allowing water to flow freely. Protect your home and save yourself from the hassle and danger of regular gutter cleaning.</p>
            <ul class="mt-4 space-y-2">
              <li v-for="benefit in guardBenefits" :key="benefit" class="flex items-start gap-2 text-sm text-gray-600">
                <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                {{ benefit }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Downspouts -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading text-center">Complete Gutter System</h2>
        <p class="section-subheading text-center mx-auto">A properly designed gutter system includes more than just gutters. McCoy Roofing installs a complete water management system for your home.</p>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          <div v-for="part in systemParts" :key="part.title" class="bg-white p-5 border-t-4 border-mccoy-400">
            <h3 class="font-heading font-bold text-graphite-900 text-sm">{{ part.title }}</h3>
            <p class="text-gray-500 text-xs mt-2 leading-relaxed">{{ part.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Warranty -->
    <section class="bg-mccoy-400 py-10">
      <div class="max-w-4xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 class="font-heading text-2xl md:text-3xl font-extrabold text-graphite-900">2-Year Workmanship Warranty</h2>
            <p class="text-graphite-900/70 mt-2">Every gutter installation by McCoy Roofing is backed by our 2-year workmanship warranty. If anything goes wrong with our installation, we&#39;ll make it right &mdash; guaranteed.</p>
          </div>
          <div class="text-center md:text-right">
            <NuxtLink to="/contact" class="inline-block font-heading font-bold text-sm bg-graphite-900 text-white px-7 py-3 hover:bg-graphite-800 transition-colors uppercase tracking-wide">Get a Free Estimate</NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Gutter Installation & Repair | McCoy Roofing | Omaha NE',
  meta: [
    { name: 'description', content: 'McCoy Roofing installs seamless aluminum gutters, gutter guards, and downspout systems in Omaha, Lincoln, Des Moines & Sioux Falls. 2-year workmanship warranty.' },
  ],
})

const gutterFeatures = [
  { title: 'Custom Fabricated On-Site', desc: 'Each gutter run is measured and formed on-site for a perfect fit with no seams along the run.' },
  { title: 'Heavy-Gauge Aluminum', desc: 'We use .032 gauge aluminum for maximum durability and resistance to denting.' },
  { title: '5-Inch & 6-Inch Options', desc: 'Standard 5-inch K-style gutters or oversized 6-inch for homes with larger roof areas.' },
  { title: 'Hidden Hanger System', desc: 'Concealed hangers provide a clean look and superior strength compared to spike and ferrule systems.' },
]

const gutterColors = [
  'White', 'Cream', 'Almond', 'Clay', 'Sandstone', 'Pearl Gray',
  'Musket Brown', 'Terratone', 'Bronze', 'Forest Green', 'Royal Brown', 'Black',
]

const guardBenefits = [
  'Prevents leaves, pine needles, and debris from clogging gutters',
  'Eliminates the need for dangerous ladder-based cleaning',
  'Prevents ice dams in winter months',
  'Keeps birds, rodents, and insects out of your gutters',
  'Extends the life of your entire gutter system',
  'Maintains proper water flow during heavy rainstorms',
]

const systemParts = [
  { title: 'Seamless Gutters', desc: 'Custom-fabricated aluminum gutters with no joints along the runs for leak-free performance.' },
  { title: 'Downspouts', desc: 'Properly sized and positioned downspouts carry water away from your foundation efficiently.' },
  { title: 'Gutter Guards', desc: 'Optional debris protection systems that keep your gutters flowing freely year-round.' },
  { title: 'Extensions & Splashblocks', desc: 'Downspout extensions and splash blocks direct water safely away from your foundation.' },
]
</script>
