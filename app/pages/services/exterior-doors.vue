<template>
  <div>
    <!-- Hero -->
    <section class="bg-graphite-900">
      <div class="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <div class="flex items-center gap-2 text-gray-500 text-sm mb-4">
          <NuxtLink to="/services" class="hover:text-mccoy-400 transition-colors">Services</NuxtLink>
          <span>/</span>
          <span class="text-gray-300">Exterior Doors</span>
        </div>
        <h1 class="font-heading text-3xl md:text-4xl font-extrabold text-white">Exterior Door Installation</h1>
        <p class="text-gray-400 mt-3 max-w-2xl">Upgrade your home&#39;s entry with a beautiful, secure, and energy-efficient exterior door from McCoy Roofing. We install fiberglass, steel, and wood doors to match any style.</p>
      </div>
    </section>

    <!-- Door Materials -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading">Door Material Options</h2>
        <p class="section-subheading">Each material offers unique benefits. Our team will help you choose the right door for your home, budget, and style preferences.</p>
        <div class="grid md:grid-cols-3 gap-6 mt-8">
          <div v-for="material in doorMaterials" :key="material.title" class="bg-white border border-gray-100 overflow-hidden hover:border-mccoy-400 transition-colors">
            <div class="bg-graphite-900 p-6 text-center">
              <svg class="w-14 h-14 text-mccoy-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 4h8a2 2 0 012 2v14H6V6a2 2 0 012-2zm6 8a1 1 0 100-2 1 1 0 000 2z" /></svg>
            </div>
            <div class="p-6">
              <h3 class="font-heading font-bold text-graphite-900 text-lg">{{ material.title }}</h3>
              <p class="text-gray-500 text-sm mt-2 leading-relaxed">{{ material.desc }}</p>
              <h4 class="font-heading font-semibold text-graphite-900 text-sm mt-4 mb-2">Key Benefits:</h4>
              <ul class="space-y-1.5">
                <li v-for="benefit in material.benefits" :key="benefit" class="flex items-start gap-2 text-sm text-gray-600">
                  <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                  {{ benefit }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Security & Curb Appeal -->
    <section class="bg-gray-50 py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-10">
          <div>
            <h2 class="section-heading">Enhanced Security</h2>
            <p class="text-gray-600 mt-4 leading-relaxed">Your front door is the first line of defense for your home. McCoy Roofing installs doors with advanced security features to give you peace of mind.</p>
            <ul class="mt-4 space-y-2">
              <li v-for="feature in securityFeatures" :key="feature" class="flex items-start gap-2 text-sm text-gray-600">
                <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                {{ feature }}
              </li>
            </ul>
          </div>
          <div>
            <h2 class="section-heading">Boost Curb Appeal</h2>
            <p class="text-gray-600 mt-4 leading-relaxed">A new entry door can transform the look of your home. According to Remodeling Magazine, entry door replacement consistently ranks among the top home improvement projects for return on investment.</p>
            <ul class="mt-4 space-y-2">
              <li v-for="item in curbAppealItems" :key="item" class="flex items-start gap-2 text-sm text-gray-600">
                <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Door Types -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading text-center">Door Types We Install</h2>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          <div v-for="dtype in doorTypes" :key="dtype" class="bg-graphite-900 p-5 text-center">
            <p class="font-heading font-semibold text-white text-sm">{{ dtype }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-mccoy-400 py-10">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-2xl md:text-3xl font-extrabold text-graphite-900">Upgrade Your Home&#39;s Entry</h2>
        <p class="text-graphite-900/70 mt-2">Schedule a free consultation and explore our door options. 0% interest financing for 24 months available.</p>
        <div class="flex flex-wrap justify-center gap-3 mt-6">
          <NuxtLink to="/contact" class="inline-block font-heading font-bold text-sm bg-graphite-900 text-white px-7 py-3 hover:bg-graphite-800 transition-colors uppercase tracking-wide">Free Consultation</NuxtLink>
          <a href="tel:4026167304" class="inline-block font-heading font-bold text-sm border-2 border-graphite-900 text-graphite-900 px-7 py-3 hover:bg-graphite-900 hover:text-white transition-colors uppercase tracking-wide">Call (402) 616-7304</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Exterior Door Installation | McCoy Roofing | Omaha NE',
  meta: [
    { name: 'description', content: 'McCoy Roofing installs fiberglass, steel, and wood exterior doors in Omaha, Lincoln, Des Moines & Sioux Falls. Boost security, energy efficiency, and curb appeal.' },
  ],
})

const doorMaterials = [
  {
    title: 'Fiberglass Doors',
    desc: 'Fiberglass entry doors offer the beauty of natural wood grain without the maintenance. They resist denting, cracking, and warping, making them ideal for the Midwest climate.',
    benefits: ['Realistic wood grain appearance', 'Dent and scratch resistant', 'Superior insulation value', 'Low maintenance — no painting needed', 'Won\'t warp, rot, or rust'],
  },
  {
    title: 'Steel Doors',
    desc: 'Steel entry doors provide the highest level of security at an affordable price point. Modern steel doors are energy-efficient and available in a wide range of styles.',
    benefits: ['Maximum security and strength', 'Most affordable option', 'Energy-efficient foam core', 'Fire-resistant construction', 'Wide style selection'],
  },
  {
    title: 'Wood Doors',
    desc: 'Nothing matches the warmth and elegance of a real wood entry door. Available in a variety of wood species and stain options for a truly custom look.',
    benefits: ['Timeless natural beauty', 'Endless customization options', 'Multiple wood species available', 'Can be refinished repeatedly', 'Premium architectural statement'],
  },
]

const securityFeatures = [
  'Multi-point locking systems with deadbolts',
  'Reinforced steel frames and strike plates',
  'Impact-resistant glass options',
  'Smart lock compatible installations',
  'Peephole and sidelight options for visibility',
]

const curbAppealItems = [
  'Over 100% ROI on entry door replacement',
  'Custom paint and stain color matching',
  'Decorative glass inserts and sidelights',
  'Transom windows for added natural light',
  'Hardware upgrades in multiple finishes',
]

const doorTypes = [
  'Front Entry Doors',
  'Patio Doors',
  'French Doors',
  'Sliding Glass Doors',
  'Storm Doors',
  'Side Entry Doors',
  'Garage Entry Doors',
  'Custom Doors',
]
</script>
