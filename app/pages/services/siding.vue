<template>
  <div>
    <!-- Hero -->
    <section class="bg-graphite-900">
      <div class="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <div class="flex items-center gap-2 text-gray-500 text-sm mb-4">
          <NuxtLink to="/services" class="hover:text-mccoy-400 transition-colors">Services</NuxtLink>
          <span>/</span>
          <span class="text-gray-300">Siding</span>
        </div>
        <h1 class="font-heading text-3xl md:text-4xl font-extrabold text-white">Siding Installation &amp; Replacement</h1>
        <p class="text-gray-400 mt-3 max-w-2xl">Transform your home&#39;s exterior with new siding from McCoy Roofing. We install vinyl, steel, fiber cement, and wood siding to protect and beautify your home for decades to come.</p>
      </div>
    </section>

    <!-- Siding Options -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading">Siding Material Options</h2>
        <p class="section-subheading">We offer a full range of siding materials to match your home&#39;s style, budget, and performance requirements.</p>
        <div class="grid sm:grid-cols-2 gap-6 mt-8">
          <div v-for="option in sidingOptions" :key="option.title" class="bg-white border border-gray-100 p-6 hover:border-mccoy-400 transition-colors">
            <div class="flex items-center gap-3 mb-3">
              <div class="w-3 h-10 bg-mccoy-400"></div>
              <h3 class="font-heading font-bold text-graphite-900 text-lg">{{ option.title }}</h3>
            </div>
            <p class="text-gray-500 text-sm leading-relaxed">{{ option.desc }}</p>
            <ul class="mt-4 space-y-1.5">
              <li v-for="pro in option.pros" :key="pro" class="flex items-start gap-2 text-sm text-gray-600">
                <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                {{ pro }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Insulation Benefits -->
    <section class="bg-gray-50 py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 class="section-heading">Insulation Benefits</h2>
            <p class="text-gray-600 mt-4 leading-relaxed">New siding doesn&#39;t just improve your home&#39;s appearance &mdash; it can dramatically improve energy efficiency. McCoy Roofing offers insulated siding options that add an extra layer of thermal protection to your home.</p>
            <div class="grid grid-cols-2 gap-4 mt-6">
              <div v-for="stat in insStats" :key="stat.label" class="bg-white p-4 text-center border-t-4 border-mccoy-400">
                <p class="font-heading font-extrabold text-graphite-900 text-2xl">{{ stat.value }}</p>
                <p class="text-gray-500 text-xs uppercase tracking-wider font-heading font-semibold mt-1">{{ stat.label }}</p>
              </div>
            </div>
          </div>
          <div class="bg-graphite-900 p-8">
            <h3 class="font-heading font-bold text-mccoy-400 text-lg mb-4">Insulated Siding Advantages</h3>
            <ul class="space-y-3">
              <li v-for="adv in insAdvantages" :key="adv" class="flex items-start gap-3 text-gray-300 text-sm">
                <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                {{ adv }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Insurance Claims -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-10 items-center">
          <div class="bg-mccoy-400 p-8 text-center">
            <svg class="w-20 h-20 text-graphite-900 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            <p class="font-heading font-bold text-graphite-900 text-lg">Insurance Claims Assistance</p>
          </div>
          <div>
            <h2 class="section-heading">Storm Damage? We Can Help.</h2>
            <p class="text-gray-600 mt-4 leading-relaxed">Hail and wind storms can cause significant damage to your siding. McCoy Roofing works directly with your insurance company to handle the claims process, so you can focus on getting your home back to normal.</p>
            <ul class="mt-4 space-y-2">
              <li v-for="step in claimsSteps" :key="step" class="flex items-start gap-2 text-sm text-gray-600">
                <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                {{ step }}
              </li>
            </ul>
            <NuxtLink to="/contact" class="btn-primary mt-6">Schedule Free Inspection</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-graphite-900 py-10">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-2xl md:text-3xl font-bold text-white">Transform Your Home&#39;s Exterior</h2>
        <p class="text-gray-400 mt-2">Get a free estimate on new siding from McCoy Roofing. 0% interest financing for 24 months available.</p>
        <div class="flex flex-wrap justify-center gap-3 mt-6">
          <NuxtLink to="/contact" class="btn-primary">Get Your Free Estimate</NuxtLink>
          <a href="tel:4026167304" class="btn-outline">Call (402) 616-7304</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Siding Installation & Replacement | McCoy Roofing | Omaha NE',
  meta: [
    { name: 'description', content: 'McCoy Roofing installs vinyl, steel, fiber cement, and wood siding in Omaha, Lincoln, Des Moines & Sioux Falls. Insulated options available. Insurance claims assistance.' },
  ],
})

const sidingOptions = [
  {
    title: 'Vinyl Siding',
    desc: 'Vinyl siding is the most popular choice for homeowners thanks to its low cost, minimal maintenance, and wide range of colors and styles.',
    pros: ['Most affordable option', 'Virtually maintenance-free', 'Wide color and style selection', 'Insulated options available', 'Resists fading and peeling'],
  },
  {
    title: 'Steel Siding',
    desc: 'Steel siding provides superior durability and impact resistance. It stands up to hail, wind, and extreme temperatures better than any other siding material.',
    pros: ['Maximum hail and impact resistance', 'Fire-resistant construction', 'Won\'t warp, crack, or rot', 'Factory-baked finish for lasting color', 'Excellent for Midwest weather'],
  },
  {
    title: 'Fiber Cement Siding',
    desc: 'Fiber cement siding combines the beauty of natural wood with the durability of cement. It\'s resistant to fire, termites, and rot.',
    pros: ['Authentic wood grain appearance', 'Fire and termite resistant', 'Won\'t rot or warp', 'Paintable for custom colors', '30-50 year lifespan'],
  },
  {
    title: 'Wood Siding',
    desc: 'Real wood siding offers timeless beauty and natural warmth that no other material can replicate. Available in cedar, pine, and other species.',
    pros: ['Natural beauty and warmth', 'Can be stained or painted', 'Environmentally sustainable', 'Excellent insulation properties', 'Classic architectural appeal'],
  },
]

const insStats = [
  { value: 'R-4.0', label: 'Insulation Value' },
  { value: '20%', label: 'Energy Savings' },
  { value: '500%', label: 'More Impact Resistant' },
  { value: '50yr', label: 'Product Warranty' },
]

const insAdvantages = [
  'Creates a continuous insulation envelope around your home',
  'Reduces thermal bridging at wall studs',
  'Increases impact resistance against hail and debris',
  'Provides a flat, uniform appearance with fewer waves and ripples',
  'Reduces outside noise penetration into your home',
  'Helps prevent moisture infiltration and mold growth',
]

const claimsSteps = [
  'Free storm damage inspection and photo documentation',
  'Assistance filing your insurance claim',
  'We meet with your adjuster at your property',
  'Handle supplemental claims for additional damage',
  'Professional installation once claim is approved',
]
</script>
