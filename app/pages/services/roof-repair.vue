<template>
  <div>
    <!-- Hero -->
    <section class="bg-graphite-900">
      <div class="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <div class="flex items-center gap-2 text-gray-500 text-sm mb-4">
          <NuxtLink to="/services" class="hover:text-mccoy-400 transition-colors">Services</NuxtLink>
          <span>/</span>
          <span class="text-gray-300">Roof Repair</span>
        </div>
        <h1 class="font-heading text-3xl md:text-4xl font-extrabold text-white">Roof Repair Services</h1>
        <p class="text-gray-400 mt-3 max-w-2xl">From small leaks to major storm damage, McCoy Roofing&#39;s experienced team provides fast, reliable roof repairs across Omaha, Lincoln, Des Moines, and Sioux Falls.</p>
      </div>
    </section>

    <!-- Inspection Process -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading">Our Inspection Process</h2>
        <p class="section-subheading">Every repair starts with a thorough inspection so we know exactly what your roof needs.</p>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <div v-for="(step, i) in inspectionSteps" :key="step.title">
            <div class="w-10 h-10 bg-mccoy-400 flex items-center justify-center mb-4">
              <span class="font-heading font-extrabold text-graphite-900">{{ i + 1 }}</span>
            </div>
            <h3 class="font-heading font-bold text-graphite-900">{{ step.title }}</h3>
            <p class="text-gray-500 text-sm mt-2 leading-relaxed">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Repair Types -->
    <section class="bg-gray-50 py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading text-center">Common Roof Repairs</h2>
        <p class="section-subheading text-center mx-auto">McCoy Roofing handles all types of residential and commercial roof repairs.</p>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          <div v-for="repair in repairTypes" :key="repair.title" class="bg-white p-6 border-l-4 border-mccoy-400">
            <h3 class="font-heading font-bold text-graphite-900">{{ repair.title }}</h3>
            <p class="text-gray-500 text-sm mt-2 leading-relaxed">{{ repair.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Storm Damage -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 class="section-heading">Storm Damage Response</h2>
            <p class="text-gray-600 mt-4 leading-relaxed">The Midwest is no stranger to severe weather. When hail, high winds, or fallen debris damage your roof, McCoy Roofing responds quickly to secure your home and begin the repair process. We work with all major insurance companies to make the process as smooth as possible.</p>
            <h3 class="font-heading font-bold text-graphite-900 mt-6 mb-3">Signs of Storm Damage:</h3>
            <ul class="space-y-2">
              <li v-for="sign in stormSigns" :key="sign" class="flex items-start gap-2 text-sm text-gray-600">
                <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" /></svg>
                {{ sign }}
              </li>
            </ul>
          </div>
          <div class="bg-graphite-900 p-8">
            <h3 class="font-heading font-bold text-mccoy-400 text-lg mb-4">Emergency Repair Checklist</h3>
            <ul class="space-y-3">
              <li v-for="item in emergencyChecklist" :key="item" class="flex items-start gap-3 text-gray-300 text-sm">
                <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- When to Repair vs Replace -->
    <section class="bg-graphite-800 py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="font-heading text-2xl md:text-3xl font-bold text-white text-center">Repair vs. Replace: How to Decide</h2>
        <p class="text-gray-400 mt-2 text-center max-w-2xl mx-auto">Not every issue requires a full replacement. Here&#39;s how we help you determine the best course of action.</p>
        <div class="grid md:grid-cols-2 gap-6 mt-8">
          <div class="bg-graphite-900 p-6 border-t-4 border-mccoy-400">
            <h3 class="font-heading font-bold text-mccoy-400 text-lg mb-3">Repair May Be Best When:</h3>
            <ul class="space-y-2">
              <li v-for="item in repairWhen" :key="item" class="flex items-start gap-2 text-sm text-gray-300">
                <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                {{ item }}
              </li>
            </ul>
          </div>
          <div class="bg-graphite-900 p-6 border-t-4 border-white">
            <h3 class="font-heading font-bold text-white text-lg mb-3">Replacement May Be Best When:</h3>
            <ul class="space-y-2">
              <li v-for="item in replaceWhen" :key="item" class="flex items-start gap-2 text-sm text-gray-300">
                <svg class="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-mccoy-400 py-10">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-2xl md:text-3xl font-extrabold text-graphite-900">Need a Roof Repair? We&#39;re Here to Help.</h2>
        <p class="text-graphite-900/70 mt-2">Schedule a free roof inspection today. We&#39;ll assess the damage and recommend the most cost-effective solution.</p>
        <div class="flex flex-wrap justify-center gap-3 mt-6">
          <NuxtLink to="/contact" class="inline-block font-heading font-bold text-sm bg-graphite-900 text-white px-7 py-3 hover:bg-graphite-800 transition-colors uppercase tracking-wide">Free Inspection</NuxtLink>
          <a href="tel:4026167304" class="inline-block font-heading font-bold text-sm border-2 border-graphite-900 text-graphite-900 px-7 py-3 hover:bg-graphite-900 hover:text-white transition-colors uppercase tracking-wide">Call (402) 616-7304</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Roof Repair Services | McCoy Roofing | Omaha NE',
  meta: [
    { name: 'description', content: 'McCoy Roofing provides fast, reliable roof repair services in Omaha, Lincoln, Des Moines & Sioux Falls. Storm damage, shingle replacement, flashing repair. Free inspections.' },
  ],
})

const inspectionSteps = [
  { title: 'Schedule Inspection', desc: 'Call us or fill out our online form to schedule a free roof inspection at a time that works for you.' },
  { title: 'Thorough Assessment', desc: 'Our certified inspector examines your entire roof system, documenting any damage or areas of concern.' },
  { title: 'Detailed Report', desc: 'We provide a comprehensive report with photos, findings, and our recommended repair plan with transparent pricing.' },
  { title: 'Expert Repair', desc: 'Our trained crew completes the repair using quality materials, followed by a final walkthrough and cleanup.' },
]

const repairTypes = [
  { title: 'Shingle Replacement', desc: 'Missing, cracked, or curling shingles are replaced with matching materials to restore your roof\'s protection and appearance.' },
  { title: 'Flashing Repair', desc: 'Damaged or deteriorated flashing around chimneys, vents, skylights, and wall intersections is repaired or replaced to prevent leaks.' },
  { title: 'Leak Repair', desc: 'We trace leaks to their source and make targeted repairs to stop water infiltration and prevent interior damage.' },
  { title: 'Ridge Cap Repair', desc: 'Damaged ridge caps along the peak of your roof are replaced to maintain proper ventilation and weather protection.' },
  { title: 'Soffit & Fascia Repair', desc: 'Rotted or damaged soffit and fascia boards are replaced to protect your attic from moisture and pests.' },
  { title: 'Emergency Tarping', desc: 'When severe damage requires immediate attention, we provide emergency tarping to protect your home until permanent repairs can be made.' },
]

const stormSigns = [
  'Dented or cracked shingles from hail impact',
  'Missing shingles or exposed underlayment',
  'Granule loss in gutters and downspouts',
  'Dented gutters, vents, or flashing',
  'Water stains on ceilings or walls after a storm',
  'Fallen tree branches or debris on the roof',
]

const emergencyChecklist = [
  'Document damage with photos before any cleanup',
  'Call McCoy Roofing for an emergency inspection',
  'Contact your insurance company to start a claim',
  'Do not attempt to climb onto a damaged roof',
  'Move valuables away from interior water entry points',
  'We will tarp and secure your roof quickly',
]

const repairWhen = [
  'Damage is localized to a small area',
  'Your roof is less than 15 years old',
  'Only a few shingles are missing or damaged',
  'The repair cost is significantly less than replacement',
  'The roof structure is sound and undamaged',
]

const replaceWhen = [
  'Damage covers more than 30% of the roof area',
  'Your roof is approaching the end of its lifespan',
  'You\'ve had multiple repairs in recent years',
  'There are signs of structural damage or sagging',
  'Insurance covers most or all of the replacement cost',
]
</script>
