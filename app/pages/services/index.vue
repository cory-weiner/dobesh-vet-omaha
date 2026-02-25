<template>
  <div>
    <!-- Hero -->
    <section class="bg-graphite-900">
      <div class="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <div class="inline-flex items-center gap-2 bg-mccoy-400/10 border border-mccoy-400/30 px-4 py-1.5 mb-4">
          <span class="text-mccoy-400 font-heading text-sm font-semibold uppercase tracking-wider">What We Do</span>
        </div>
        <h1 class="font-heading text-3xl md:text-4xl font-extrabold text-white">Our Services</h1>
        <p class="text-gray-400 mt-3 max-w-2xl">McCoy Roofing is your one-stop shop for roofing, windows, doors, siding, and gutters. Every project is backed by our GAF Master Elite certification and 15+ years of experience.</p>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <NuxtLink v-for="service in services" :key="service.title" :to="service.to" class="group bg-white border border-gray-100 hover:border-mccoy-400 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
            <div class="bg-graphite-900 p-8 flex items-center justify-center">
              <svg class="w-16 h-16 text-mccoy-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" :d="service.icon" /></svg>
            </div>
            <div class="p-6">
              <h2 class="font-heading font-bold text-graphite-900 text-xl">{{ service.title }}</h2>
              <p class="text-gray-500 text-sm mt-2 leading-relaxed">{{ service.desc }}</p>
              <ul class="mt-4 space-y-1.5">
                <li v-for="feature in service.features" :key="feature" class="flex items-start gap-2 text-sm text-gray-600">
                  <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                  {{ feature }}
                </li>
              </ul>
              <span class="inline-flex items-center gap-1 text-mccoy-500 font-heading font-semibold text-sm mt-4 uppercase tracking-wide group-hover:gap-2 transition-all">
                Learn More
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
              </span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Roof Repair Standalone -->
    <section class="bg-gray-50 py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 class="section-heading">Need a Roof Repair?</h2>
            <p class="text-gray-600 mt-4 leading-relaxed">Whether it&#39;s storm damage, a small leak, or worn flashing, McCoy Roofing&#39;s repair team responds quickly and gets the job done right. We offer free inspections and work with all major insurance companies.</p>
            <div class="flex flex-wrap gap-3 mt-6">
              <NuxtLink to="/services/roof-repair" class="btn-primary">Roof Repair Details</NuxtLink>
              <NuxtLink to="/contact" class="btn-outline">Schedule Inspection</NuxtLink>
            </div>
          </div>
          <div class="bg-graphite-900 p-8 text-center">
            <svg class="w-20 h-20 text-mccoy-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
            <p class="text-gray-400 text-sm">Free inspections &bull; Insurance claims assistance</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Financing CTA -->
    <section class="bg-mccoy-400 py-10">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-2xl md:text-3xl font-extrabold text-graphite-900">0% Interest Financing for 24 Months</h2>
        <p class="text-graphite-900/70 mt-2 max-w-xl mx-auto">Make your home improvement project affordable with our flexible financing options. Get started with a free estimate today.</p>
        <div class="flex flex-wrap justify-center gap-3 mt-6">
          <NuxtLink to="/contact" class="inline-block font-heading font-bold text-sm bg-graphite-900 text-white px-7 py-3 hover:bg-graphite-800 transition-colors uppercase tracking-wide">Get Your Free Estimate</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Services | McCoy Roofing | Omaha NE',
  meta: [
    { name: 'description', content: 'McCoy Roofing offers residential & commercial roofing, windows, exterior doors, siding, gutters, and roof repair across Omaha, Lincoln, Des Moines & Sioux Falls.' },
  ],
})

const services = [
  {
    title: 'Residential Roofing',
    desc: 'Complete roof replacement, new construction, and storm damage repair with premium GAF shingle systems.',
    to: '/services/residential-roofing',
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    features: ['GAF Master Elite certified', 'Insurance claims assistance', 'Lifetime warranty options'],
  },
  {
    title: 'Commercial Roofing',
    desc: 'Flat and low-slope roofing solutions for businesses of all sizes including EPDM, TPO, PVC, and built-up systems.',
    to: '/services/commercial-roofing',
    icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    features: ['New construction & reroofing', 'Preventive maintenance programs', 'Emergency leak repair'],
  },
  {
    title: 'Windows',
    desc: 'Energy-efficient replacement windows from ProVia and Pella in a wide range of styles and materials.',
    to: '/services/windows',
    icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm8 0v14M4 12h16',
    features: ['ProVia & Pella partner', 'Energy Star certified options', 'Professional installation'],
  },
  {
    title: 'Exterior Doors',
    desc: 'Fiberglass, steel, and wood entry doors to enhance your home\'s security, efficiency, and curb appeal.',
    to: '/services/exterior-doors',
    icon: 'M8 4h8a2 2 0 012 2v14H6V6a2 2 0 012-2zm6 8a1 1 0 100-2 1 1 0 000 2z',
    features: ['Fiberglass, steel & wood options', 'Custom sizing & styles', 'Energy-efficient designs'],
  },
  {
    title: 'Siding',
    desc: 'Transform your home\'s exterior with vinyl, steel, fiber cement, or wood siding installed by certified professionals.',
    to: '/services/siding',
    icon: 'M4 5h16M4 9h16M4 13h16M4 17h16',
    features: ['Multiple material options', 'Insulation upgrades available', 'Insurance claims support'],
  },
  {
    title: 'Gutters',
    desc: 'Seamless aluminum gutters, gutter guards, and downspout systems to protect your home from water damage.',
    to: '/services/gutters',
    icon: 'M19 14l-7 7m0 0l-7-7m7 7V3',
    features: ['Seamless aluminum construction', 'Gutter guard systems', '2-year workmanship warranty'],
  },
]
</script>
