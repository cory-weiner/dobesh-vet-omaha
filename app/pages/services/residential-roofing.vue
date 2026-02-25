<template>
  <div>
    <!-- Hero -->
    <section class="bg-graphite-900">
      <div class="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <div class="flex items-center gap-2 text-gray-500 text-sm mb-4">
          <NuxtLink to="/services" class="hover:text-mccoy-400 transition-colors">Services</NuxtLink>
          <span>/</span>
          <span class="text-gray-300">Residential Roofing</span>
        </div>
        <h1 class="font-heading text-3xl md:text-4xl font-extrabold text-white">Residential Roofing</h1>
        <p class="text-gray-400 mt-3 max-w-2xl">Protect your home with a new roof from McCoy Roofing. As a GAF Master Elite Contractor, we install the highest-quality shingle systems backed by industry-leading warranties.</p>
      </div>
    </section>

    <!-- Process -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading">Our Roof Replacement Process</h2>
        <p class="section-subheading">From the first inspection to the final cleanup, McCoy Roofing handles every detail so you don&#39;t have to.</p>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <div v-for="(step, i) in processSteps" :key="step.title" class="relative">
            <div class="w-10 h-10 bg-mccoy-400 flex items-center justify-center mb-4">
              <span class="font-heading font-extrabold text-graphite-900">{{ i + 1 }}</span>
            </div>
            <h3 class="font-heading font-bold text-graphite-900">{{ step.title }}</h3>
            <p class="text-gray-500 text-sm mt-2 leading-relaxed">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- GAF Materials -->
    <section class="bg-gray-50 py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 class="section-heading">Premium GAF Roofing Materials</h2>
            <p class="text-gray-600 mt-4 leading-relaxed">As a GAF Master Elite Contractor, McCoy Roofing has access to the full lineup of GAF roofing products. This exclusive designation means we can offer you the best warranties in the industry, including the GAF Golden Pledge Limited Warranty.</p>
            <ul class="mt-6 space-y-3">
              <li v-for="material in materials" :key="material.name" class="flex items-start gap-3">
                <svg class="w-5 h-5 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                <div>
                  <span class="font-heading font-semibold text-graphite-900 text-sm">{{ material.name }}</span>
                  <span class="text-gray-500 text-sm"> &mdash; {{ material.desc }}</span>
                </div>
              </li>
            </ul>
          </div>
          <div class="bg-graphite-900 p-8">
            <h3 class="font-heading font-bold text-mccoy-400 text-lg mb-4">GAF Master Elite Benefits</h3>
            <ul class="space-y-3">
              <li v-for="benefit in gafBenefits" :key="benefit" class="flex items-start gap-3 text-gray-300 text-sm">
                <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                {{ benefit }}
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
          <div class="bg-mccoy-400 p-8 text-center order-2 lg:order-1">
            <svg class="w-20 h-20 text-graphite-900 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            <p class="font-heading font-bold text-graphite-900 text-lg">We Work with All Major Insurers</p>
          </div>
          <div class="order-1 lg:order-2">
            <h2 class="section-heading">Insurance Claims Assistance</h2>
            <p class="text-gray-600 mt-4 leading-relaxed">Dealing with storm damage can be stressful. McCoy Roofing takes the hassle out of insurance claims by working directly with your insurance company from start to finish. Our experienced project managers know the claims process inside and out.</p>
            <ul class="mt-4 space-y-2">
              <li v-for="step in insuranceSteps" :key="step" class="flex items-start gap-2 text-sm text-gray-600">
                <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                {{ step }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Warranty -->
    <section class="bg-graphite-900 py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-10">
          <h2 class="font-heading text-2xl md:text-3xl font-bold text-white">Warranty Protection You Can Count On</h2>
          <p class="text-gray-400 mt-2 max-w-2xl mx-auto">McCoy Roofing offers multiple warranty options to give you complete peace of mind with your investment.</p>
        </div>
        <div class="grid md:grid-cols-3 gap-6">
          <div v-for="warranty in warranties" :key="warranty.title" class="bg-graphite-800 p-6 border-t-4 border-mccoy-400">
            <h3 class="font-heading font-bold text-white">{{ warranty.title }}</h3>
            <p class="text-gray-400 text-sm mt-2 leading-relaxed">{{ warranty.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-mccoy-400 py-10">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-2xl md:text-3xl font-extrabold text-graphite-900">Ready for a New Roof?</h2>
        <p class="text-graphite-900/70 mt-2">Schedule your free roof inspection today. 0% interest financing for 24 months available.</p>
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
  title: 'Residential Roofing | McCoy Roofing | Omaha NE',
  meta: [
    { name: 'description', content: 'McCoy Roofing provides residential roof replacement, storm damage repair, and new construction roofing in Omaha, Lincoln, Des Moines & Sioux Falls. GAF Master Elite Contractor. Free inspections.' },
  ],
})

const processSteps = [
  { title: 'Free Inspection', desc: 'Our certified inspectors assess your roof\'s condition, document any damage, and provide a detailed report.' },
  { title: 'Detailed Proposal', desc: 'We provide a transparent, itemized estimate covering materials, labor, and timeline for your project.' },
  { title: 'Expert Installation', desc: 'Our trained crews install your new roof using GAF-certified techniques and premium materials.' },
  { title: 'Final Walkthrough', desc: 'We inspect every detail, clean up your property, and ensure you\'re 100% satisfied with the finished roof.' },
]

const materials = [
  { name: 'Timberline HDZ Shingles', desc: 'America\'s #1 selling shingle with advanced protection and a wide range of colors.' },
  { name: 'Timberline UHDZ Shingles', desc: 'Ultra-dimensional look with StainGuard Plus time-release technology.' },
  { name: 'GAF Starter Strip Shingles', desc: 'Pre-applied sealant provides a strong bond against wind uplift.' },
  { name: 'Cobra Attic Ventilation', desc: 'Proper ventilation extends roof life and reduces energy costs.' },
  { name: 'GAF Leak Barrier', desc: 'Self-adhering membrane protects vulnerable areas like valleys and eaves.' },
]

const gafBenefits = [
  'Access to GAF Golden Pledge Limited Warranty — the best in the industry',
  'Factory-certified installation crews trained to GAF standards',
  'Top 2% of roofing contractors nationwide',
  'Ongoing training and quality assurance from GAF',
  'WindProven warranty available — no maximum wind speed limitation',
]

const insuranceSteps = [
  'Free storm damage inspection and documentation',
  'Assistance filing your insurance claim',
  'Direct communication with your adjuster',
  'Supplemental claims for additional damage discovered',
  'No out-of-pocket costs beyond your deductible (on approved claims)',
]

const warranties = [
  { title: 'GAF Golden Pledge', desc: 'The strongest warranty available — covers materials and workmanship for 25 years with 100% coverage in the first 10 years. Only available from Master Elite contractors.' },
  { title: 'GAF Silver Pledge', desc: 'Comprehensive warranty covering materials and workmanship for 10 years. Provides peace of mind at an affordable price point.' },
  { title: 'McCoy Workmanship', desc: 'Our own workmanship warranty covers the quality of installation performed by our certified crews. We stand behind every roof we install.' },
]
</script>
