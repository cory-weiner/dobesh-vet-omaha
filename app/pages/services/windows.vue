<template>
  <div>
    <!-- Hero -->
    <section class="bg-graphite-900">
      <div class="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <div class="flex items-center gap-2 text-gray-500 text-sm mb-4">
          <NuxtLink to="/services" class="hover:text-mccoy-400 transition-colors">Services</NuxtLink>
          <span>/</span>
          <span class="text-gray-300">Windows</span>
        </div>
        <h1 class="font-heading text-3xl md:text-4xl font-extrabold text-white">Window Installation &amp; Replacement</h1>
        <p class="text-gray-400 mt-3 max-w-2xl">Upgrade your home&#39;s comfort, energy efficiency, and curb appeal with premium replacement windows from ProVia and Pella, professionally installed by McCoy Roofing.</p>
      </div>
    </section>

    <!-- Partners -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading text-center">Our Window Partners</h2>
        <p class="section-subheading text-center mx-auto">McCoy Roofing partners with two of the most trusted names in the window industry to deliver exceptional quality and performance.</p>
        <div class="grid md:grid-cols-2 gap-8 mt-10">
          <div v-for="partner in partners" :key="partner.name" class="bg-gray-50 p-8 border-l-4 border-mccoy-400">
            <h3 class="font-heading font-bold text-graphite-900 text-xl">{{ partner.name }}</h3>
            <p class="text-gray-600 text-sm mt-3 leading-relaxed">{{ partner.desc }}</p>
            <ul class="mt-4 space-y-2">
              <li v-for="feature in partner.features" :key="feature" class="flex items-start gap-2 text-sm text-gray-600">
                <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                {{ feature }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Window Types -->
    <section class="bg-gray-50 py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading text-center">Window Styles Available</h2>
        <p class="section-subheading text-center mx-auto">We offer a full range of window styles to match your home&#39;s architecture and your personal taste.</p>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          <div v-for="wtype in windowTypes" :key="wtype.name" class="bg-white p-5 text-center border border-gray-100 hover:border-mccoy-400 transition-colors">
            <div class="w-14 h-14 bg-graphite-900 flex items-center justify-center mx-auto mb-3">
              <svg class="w-7 h-7 text-mccoy-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" :d="wtype.icon" /></svg>
            </div>
            <h3 class="font-heading font-bold text-graphite-900 text-sm">{{ wtype.name }}</h3>
            <p class="text-gray-500 text-xs mt-1.5 leading-relaxed">{{ wtype.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Energy Efficiency -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 class="section-heading">Energy Efficiency Benefits</h2>
            <p class="text-gray-600 mt-4 leading-relaxed">Replacing old, drafty windows with modern energy-efficient models can significantly reduce your heating and cooling costs. Our ProVia and Pella windows feature advanced technologies designed to keep your home comfortable year-round.</p>
            <ul class="mt-6 space-y-3">
              <li v-for="benefit in efficiencyBenefits" :key="benefit.title" class="flex items-start gap-3">
                <svg class="w-5 h-5 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                <div>
                  <span class="font-heading font-semibold text-graphite-900 text-sm">{{ benefit.title }}</span>
                  <p class="text-gray-500 text-sm">{{ benefit.desc }}</p>
                </div>
              </li>
            </ul>
          </div>
          <div class="bg-mccoy-400 p-8">
            <div class="text-center">
              <p class="font-heading font-extrabold text-graphite-900 text-5xl">30%</p>
              <p class="font-heading font-semibold text-graphite-900 mt-1">Average Energy Savings</p>
              <p class="text-graphite-900/70 text-sm mt-2">Homeowners who replace single-pane windows with Energy Star certified windows can save an average of 30% on heating and cooling costs.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-graphite-900 py-10">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-2xl md:text-3xl font-bold text-white">Ready to Upgrade Your Windows?</h2>
        <p class="text-gray-400 mt-2">Schedule a free in-home consultation. 0% interest financing for 24 months available.</p>
        <div class="flex flex-wrap justify-center gap-3 mt-6">
          <NuxtLink to="/contact" class="btn-primary">Free Consultation</NuxtLink>
          <a href="tel:4026167304" class="btn-outline">Call (402) 616-7304</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Window Installation & Replacement | McCoy Roofing | Omaha NE',
  meta: [
    { name: 'description', content: 'McCoy Roofing installs ProVia and Pella replacement windows in Omaha, Lincoln, Des Moines & Sioux Falls. Energy-efficient, professionally installed. Free consultations.' },
  ],
})

const partners = [
  {
    name: 'ProVia Windows',
    desc: 'ProVia is known for handcrafted quality and exceptional energy performance. Their windows are built with precision in the USA and backed by a lifetime limited warranty.',
    features: ['Made in the USA', 'Lifetime limited warranty', 'Energy Star certified', 'Professional-class performance', 'Wide range of styles and colors'],
  },
  {
    name: 'Pella Windows',
    desc: 'Pella has been a leader in window innovation for nearly 100 years. Their products combine cutting-edge technology with timeless design to deliver outstanding performance.',
    features: ['Nearly 100 years of innovation', 'Exclusive Pella Insynctive technology', 'Wood, fiberglass & vinyl options', 'Triple-pane glass available', 'Extensive customization options'],
  },
]

const windowTypes = [
  { name: 'Double-Hung', desc: 'Both sashes slide up and down for easy cleaning and ventilation.', icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 7h16' },
  { name: 'Casement', desc: 'Hinged on the side, cranks open outward for maximum airflow.', icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm16 7H4' },
  { name: 'Sliding', desc: 'Glides horizontally on a track. Great for wide openings.', icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm8 0v14' },
  { name: 'Picture', desc: 'Fixed, non-opening window that maximizes views and light.', icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5z' },
  { name: 'Bay & Bow', desc: 'Projects outward to create extra space and a panoramic view.', icon: 'M3 12l3-7h12l3 7M3 12h18M3 12v7h18v-7' },
  { name: 'Awning', desc: 'Hinged at the top, opens outward for ventilation even in rain.', icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 5h16' },
  { name: 'Garden', desc: 'Extends out from the wall, perfect for plants and herbs.', icon: 'M4 8h16v8H4V8zm4-4h8v4H8V4zm4 12v4' },
  { name: 'Custom Shapes', desc: 'Circles, arches, trapezoids, and specialty shapes available.', icon: 'M12 3c5 0 9 4 9 9s-4 9-9 9-9-4-9-9 4-9 9-9z' },
]

const efficiencyBenefits = [
  { title: 'Low-E Glass Coatings', desc: 'Reflects infrared heat while allowing visible light through, keeping your home cooler in summer and warmer in winter.' },
  { title: 'Argon Gas Fill', desc: 'Inert gas between panes provides superior insulation compared to standard air-filled windows.' },
  { title: 'Warm-Edge Spacers', desc: 'Reduces heat transfer at the edge of the glass, improving overall window performance and reducing condensation.' },
  { title: 'Multi-Chamber Frames', desc: 'Advanced frame designs with multiple air chambers create better insulation and structural strength.' },
]
</script>
