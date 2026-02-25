<template>
  <div>
    <!-- Hero -->
    <section class="bg-graphite-900">
      <div class="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <div class="flex items-center gap-2 text-gray-500 text-sm mb-4">
          <NuxtLink to="/services" class="hover:text-mccoy-400 transition-colors">Services</NuxtLink>
          <span>/</span>
          <span class="text-gray-300">Commercial Roofing</span>
        </div>
        <h1 class="font-heading text-3xl md:text-4xl font-extrabold text-white">Commercial Roofing</h1>
        <p class="text-gray-400 mt-3 max-w-2xl">McCoy Roofing delivers professional commercial roofing solutions for businesses across the Midwest. From flat roofs to low-slope systems, we have the expertise and crew to handle projects of any size.</p>
      </div>
    </section>

    <!-- Roofing Systems -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading">Commercial Roofing Systems</h2>
        <p class="section-subheading">We install and service the most reliable commercial roofing systems available, each suited for different building types and budgets.</p>
        <div class="grid sm:grid-cols-2 gap-6 mt-8">
          <div v-for="system in systems" :key="system.title" class="bg-white border border-gray-100 p-6 hover:border-mccoy-400 transition-colors">
            <div class="flex items-center gap-3 mb-3">
              <div class="w-10 h-10 bg-mccoy-400 flex items-center justify-center flex-shrink-0">
                <span class="font-heading font-extrabold text-graphite-900 text-xs">{{ system.abbrev }}</span>
              </div>
              <h3 class="font-heading font-bold text-graphite-900 text-lg">{{ system.title }}</h3>
            </div>
            <p class="text-gray-500 text-sm leading-relaxed">{{ system.desc }}</p>
            <ul class="mt-3 space-y-1.5">
              <li v-for="feature in system.features" :key="feature" class="flex items-start gap-2 text-sm text-gray-600">
                <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                {{ feature }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Offered -->
    <section class="bg-gray-50 py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading text-center">What We Offer</h2>
        <p class="section-subheading text-center mx-auto">Whether you need a new roof or maintenance on an existing system, McCoy Roofing has you covered.</p>
        <div class="grid md:grid-cols-3 gap-6 mt-8">
          <div v-for="offer in offerings" :key="offer.title" class="bg-white p-6 border-t-4 border-mccoy-400">
            <h3 class="font-heading font-bold text-graphite-900">{{ offer.title }}</h3>
            <p class="text-gray-500 text-sm mt-2 leading-relaxed">{{ offer.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Industries -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading text-center">Industries We Serve</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-8">
          <div v-for="industry in industries" :key="industry" class="bg-graphite-900 p-4 text-center">
            <p class="font-heading font-semibold text-white text-sm">{{ industry }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-mccoy-400 py-10">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-2xl md:text-3xl font-extrabold text-graphite-900">Get a Commercial Roof Assessment</h2>
        <p class="text-graphite-900/70 mt-2">Contact McCoy Roofing for a thorough assessment of your commercial roofing needs. We serve businesses of all sizes across the Midwest.</p>
        <NuxtLink to="/contact" class="inline-block font-heading font-bold text-sm bg-graphite-900 text-white px-7 py-3 hover:bg-graphite-800 transition-colors uppercase tracking-wide mt-6">Request Assessment</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Commercial Roofing | McCoy Roofing | Omaha NE',
  meta: [
    { name: 'description', content: 'McCoy Roofing provides commercial roofing services including EPDM, TPO, PVC, and built-up roofing systems. New construction, reroofing, and maintenance across the Midwest.' },
  ],
})

const systems = [
  {
    title: 'EPDM Rubber Roofing',
    abbrev: 'EPDM',
    desc: 'Ethylene propylene diene monomer is a durable synthetic rubber membrane known for its longevity and weather resistance. Ideal for flat and low-slope commercial roofs.',
    features: ['30+ year lifespan', 'Excellent weather resistance', 'Cost-effective installation'],
  },
  {
    title: 'TPO Roofing',
    abbrev: 'TPO',
    desc: 'Thermoplastic polyolefin is a single-ply reflective roofing membrane that provides superior energy efficiency and UV resistance for commercial buildings.',
    features: ['Energy-efficient reflective surface', 'Heat-welded seams for leak prevention', 'Chemical & puncture resistant'],
  },
  {
    title: 'PVC Roofing',
    abbrev: 'PVC',
    desc: 'Polyvinyl chloride membranes offer exceptional chemical resistance and fire protection, making them ideal for restaurants and buildings with rooftop equipment.',
    features: ['Superior chemical resistance', 'Fire-retardant properties', 'Long-lasting durability'],
  },
  {
    title: 'Built-Up Roofing (BUR)',
    abbrev: 'BUR',
    desc: 'Traditional multi-layer roofing system using alternating layers of bitumen and reinforcing fabrics. Proven performance for over 100 years.',
    features: ['Multi-layer waterproofing', 'Excellent foot traffic resistance', 'Proven long-term performance'],
  },
]

const offerings = [
  { title: 'New Construction', desc: 'We work with general contractors and building owners to design and install commercial roofing systems on new buildings from the ground up.' },
  { title: 'Reroofing', desc: 'When your existing commercial roof has reached the end of its life, we provide complete tear-off and replacement with modern, energy-efficient systems.' },
  { title: 'Preventive Maintenance', desc: 'Our maintenance programs include regular inspections, minor repairs, and proactive care to extend your roof\'s life and prevent costly emergency repairs.' },
]

const industries = ['Retail', 'Office', 'Warehouse', 'Healthcare', 'Education', 'Manufacturing']
</script>
