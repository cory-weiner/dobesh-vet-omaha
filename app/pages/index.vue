<template>
  <div>
    <!-- Hero -->
    <section class="bg-graphite-900 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-graphite-900 via-graphite-800 to-graphite-900"></div>
      <div class="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-mccoy-400/5 to-transparent"></div>
      <div class="relative max-w-7xl mx-auto px-4 py-8 md:py-10">
        <div class="max-w-3xl">
          <div class="inline-flex items-center gap-2 bg-mccoy-400/10 border border-mccoy-400/30 px-4 py-1.5 mb-5">
            <svg class="w-4 h-4 text-mccoy-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <span class="text-mccoy-400 font-heading text-sm font-semibold uppercase tracking-wider">GAF Master Elite Contractor</span>
          </div>
          <h1 class="font-heading text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
            Protect Your Home with <span class="text-mccoy-400">McCoy Roofing</span>
          </h1>
          <p class="text-gray-400 text-lg mt-4 max-w-xl leading-relaxed">Family-owned since 2007. Serving Omaha, Lincoln, Des Moines &amp; Sioux Falls with expert roofing, siding, windows, doors &amp; gutters.</p>
          <div class="flex flex-wrap gap-3 mt-6">
            <NuxtLink to="/contact" class="btn-primary">Get a Free Inspection</NuxtLink>
            <NuxtLink to="/services" class="btn-outline">Our Services</NuxtLink>
          </div>
          <p class="text-gray-500 text-sm mt-4">0% interest financing for 24 months available</p>
        </div>
      </div>
    </section>

    <!-- Trust Bar -->
    <section class="bg-mccoy-400">
      <div class="max-w-7xl mx-auto px-4 py-5">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div v-for="item in trustItems" :key="item.label">
            <p class="font-heading font-extrabold text-graphite-900 text-xl md:text-2xl">{{ item.value }}</p>
            <p class="font-heading text-graphite-900/70 text-xs uppercase tracking-wider font-semibold mt-0.5">{{ item.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-10">
          <h2 class="section-heading">Our Services</h2>
          <p class="section-subheading mx-auto">From roofing to siding, windows to gutters &mdash; McCoy Roofing is your one-stop shop for exterior home improvements.</p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <NuxtLink v-for="service in services" :key="service.title" :to="service.to" class="group bg-white border border-gray-100 hover:border-mccoy-400 shadow-sm hover:shadow-lg transition-all duration-300 p-6">
            <div class="w-12 h-12 bg-mccoy-400/10 flex items-center justify-center mb-4 group-hover:bg-mccoy-400 transition-colors">
              <svg class="w-6 h-6 text-mccoy-400 group-hover:text-graphite-900 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="service.icon" /></svg>
            </div>
            <h3 class="font-heading font-bold text-graphite-900 text-lg">{{ service.title }}</h3>
            <p class="text-gray-500 text-sm mt-2 leading-relaxed">{{ service.desc }}</p>
            <span class="inline-flex items-center gap-1 text-mccoy-500 font-heading font-semibold text-sm mt-3 uppercase tracking-wide group-hover:gap-2 transition-all">
              Learn More
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Why McCoy -->
    <section class="bg-gray-50 py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-10">
          <h2 class="section-heading">Why Choose McCoy Roofing?</h2>
          <p class="section-subheading mx-auto">With over 15 years of experience and a commitment to quality, we&#39;ve earned the trust of thousands of homeowners across the Midwest.</p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="reason in reasons" :key="reason.title" class="bg-white p-6 border-t-4 border-mccoy-400">
            <h3 class="font-heading font-bold text-graphite-900">{{ reason.title }}</h3>
            <p class="text-gray-500 text-sm mt-2 leading-relaxed">{{ reason.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-10">
          <h2 class="section-heading">What Our Customers Say</h2>
          <p class="section-subheading mx-auto">Thousands of satisfied homeowners across the Midwest trust McCoy Roofing for their exterior projects.</p>
        </div>
        <div class="grid md:grid-cols-3 gap-6">
          <div v-for="(review, i) in featuredReviews" :key="i" class="bg-gray-50 p-6 border-l-4 border-mccoy-400">
            <div class="flex gap-0.5 mb-3">
              <svg v-for="s in 5" :key="s" class="w-4 h-4 text-mccoy-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            </div>
            <p class="text-gray-600 text-sm leading-relaxed italic">&ldquo;{{ review.text }}&rdquo;</p>
            <p class="font-heading font-semibold text-graphite-900 text-sm mt-4">{{ review.name }}</p>
            <p class="text-gray-400 text-xs">{{ review.location }}</p>
          </div>
        </div>
        <div class="text-center mt-8">
          <NuxtLink to="/testimonials" class="btn-outline">Read More Reviews</NuxtLink>
        </div>
      </div>
    </section>

    <!-- Gallery Teaser -->
    <section class="bg-graphite-800 py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-10">
          <h2 class="font-heading text-2xl md:text-3xl font-bold text-white">Our Work Speaks for Itself</h2>
          <p class="text-gray-400 mt-2 max-w-2xl mx-auto">From complete roof replacements to new siding installations, McCoy Roofing delivers quality craftsmanship on every project.</p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div v-for="(item, i) in galleryItems" :key="i" class="aspect-[4/3] bg-graphite-900 flex items-center justify-center relative group overflow-hidden">
            <div class="absolute inset-0 bg-mccoy-400/0 group-hover:bg-mccoy-400/10 transition-colors"></div>
            <div class="text-center p-3">
              <svg class="w-8 h-8 text-gray-600 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              <p class="text-gray-500 text-xs font-heading uppercase tracking-wider">{{ item }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-mccoy-400 py-10">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-2xl md:text-3xl font-extrabold text-graphite-900">Schedule Your Free Roof Inspection Today</h2>
        <p class="text-graphite-900/70 mt-2 max-w-xl mx-auto">Our expert team will assess your roof&#39;s condition, identify any issues, and provide a detailed report &mdash; all at no cost to you.</p>
        <div class="flex flex-wrap justify-center gap-3 mt-6">
          <NuxtLink to="/contact" class="inline-block font-heading font-bold text-sm bg-graphite-900 text-white px-7 py-3 hover:bg-graphite-800 transition-colors uppercase tracking-wide">Schedule Now</NuxtLink>
          <a href="tel:4026167304" class="inline-block font-heading font-bold text-sm border-2 border-graphite-900 text-graphite-900 px-7 py-3 hover:bg-graphite-900 hover:text-white transition-colors uppercase tracking-wide">Call (402) 616-7304</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'McCoy Roofing | Omaha NE Roofing, Windows, Doors, Siding & Gutters',
  meta: [
    { name: 'description', content: 'McCoy Roofing is a family-owned GAF Master Elite roofing contractor serving Omaha, Lincoln, Des Moines & Sioux Falls. Residential & commercial roofing, windows, doors, siding, gutters. Call (402) 616-7304.' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'RoofingContractor',
        name: 'McCoy Roofing',
        url: 'https://mccoy-roofing-omaha.netlify.app',
        telephone: '+14026167304',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '11308 Q Street',
          addressLocality: 'Omaha',
          addressRegion: 'NE',
          postalCode: '68137',
          addressCountry: 'US',
        },
        openingHours: 'Mo-Fr 08:00-17:00',
        foundingDate: '2007',
        description: 'Family-owned GAF Master Elite roofing contractor serving Omaha, Lincoln, Des Moines & Sioux Falls since 2007. Residential & commercial roofing, windows, doors, siding, gutters.',
        areaServed: [
          { '@type': 'City', name: 'Omaha', addressRegion: 'NE' },
          { '@type': 'City', name: 'Lincoln', addressRegion: 'NE' },
          { '@type': 'City', name: 'Des Moines', addressRegion: 'IA' },
          { '@type': 'City', name: 'Sioux Falls', addressRegion: 'SD' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Roofing & Exterior Services',
          itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Residential Roofing' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Commercial Roofing' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Windows' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Exterior Doors' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Siding' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Gutters' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Roof Repair' } },
          ],
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '1200',
        },
      }),
    },
  ],
})

const trustItems = [
  { value: 'Top 2%', label: 'GAF Master Elite' },
  { value: 'Since 2007', label: 'Family-Owned' },
  { value: '15+ Years', label: 'Experience' },
  { value: 'Top 100', label: 'Qualified Remodelers' },
]

const services = [
  { title: 'Residential Roofing', desc: 'Complete roof replacements, new construction, and storm damage repair using premium GAF materials.', to: '/services/residential-roofing', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { title: 'Commercial Roofing', desc: 'EPDM, TPO, PVC, and built-up roofing systems for businesses of all sizes across the Midwest.', to: '/services/commercial-roofing', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
  { title: 'Windows', desc: 'Energy-efficient ProVia and Pella windows in a wide range of styles to complement any home.', to: '/services/windows', icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm8 0v14M4 12h16' },
  { title: 'Exterior Doors', desc: 'Fiberglass, steel, and wood entry doors that enhance security, energy efficiency, and curb appeal.', to: '/services/exterior-doors', icon: 'M8 4h8a2 2 0 012 2v14H6V6a2 2 0 012-2zm6 8a1 1 0 100-2 1 1 0 000 2z' },
  { title: 'Siding', desc: 'Vinyl, steel, fiber cement, and wood siding options to transform your home\'s exterior and boost value.', to: '/services/siding', icon: 'M4 5h16M4 9h16M4 13h16M4 17h16' },
  { title: 'Gutters', desc: 'Seamless aluminum gutters, gutter guards, and downspouts with a 2-year workmanship warranty.', to: '/services/gutters', icon: 'M19 14l-7 7m0 0l-7-7m7 7V3' },
]

const reasons = [
  { title: 'GAF Master Elite', desc: 'Only the top 2% of roofing contractors nationwide earn this prestigious designation from GAF.' },
  { title: '0% Financing', desc: 'We offer 0% interest financing for 24 months to make your home improvement project affordable.' },
  { title: '24+ Project Managers', desc: 'Our large team ensures your project stays on schedule with a dedicated manager from start to finish.' },
  { title: 'Insurance Claims Help', desc: 'We work directly with your insurance company to streamline the claims process and maximize your coverage.' },
]

const featuredReviews = [
  { name: 'Mike Thompson', location: 'Omaha, NE', text: 'McCoy Roofing did an outstanding job replacing our roof after hail damage. The crew was professional, efficient, and left our yard spotless. Highly recommend!' },
  { name: 'Sarah Jenkins', location: 'Lincoln, NE', text: 'We had new siding and gutters installed by McCoy. The project manager kept us informed every step of the way. The finished product looks amazing and was completed on time.' },
  { name: 'David Larson', location: 'Des Moines, IA', text: 'From the initial inspection to the final walkthrough, McCoy Roofing exceeded our expectations. Their GAF warranty gives us great peace of mind. Couldn\'t be happier!' },
]

const galleryItems = ['Roof Replacement', 'Storm Damage Repair', 'Siding Installation', 'Window Install', 'Commercial Roof', 'Gutter System', 'Door Upgrade', 'Full Exterior']
</script>
