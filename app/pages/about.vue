<template>
  <div>
    <!-- Hero -->
    <section class="bg-graphite-900">
      <div class="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <div class="inline-flex items-center gap-2 bg-mccoy-400/10 border border-mccoy-400/30 px-4 py-1.5 mb-4">
          <span class="text-mccoy-400 font-heading text-sm font-semibold uppercase tracking-wider">Our Story</span>
        </div>
        <h1 class="font-heading text-3xl md:text-4xl font-extrabold text-white">About McCoy Roofing</h1>
        <p class="text-gray-400 mt-3 max-w-2xl">Family-owned since 2007, McCoy Roofing has grown from a local Omaha contractor into one of the Midwest&#39;s most trusted exterior specialists.</p>
      </div>
    </section>

    <!-- Story -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 class="section-heading">The McCoy Story</h2>
            <div class="space-y-4 mt-4 text-gray-600 leading-relaxed">
              <p>McCoy Roofing was founded in 2007 by <strong class="text-graphite-900">John McCoy</strong> and <strong class="text-graphite-900">Tracy McCoy</strong> with a simple mission: deliver honest, high-quality roofing services to homeowners in Omaha, Nebraska. What started as a small, family-run operation quickly grew as word spread about their commitment to doing things the right way.</p>
              <p>Today, McCoy Roofing is co-owned by <strong class="text-graphite-900">Lee McCoy</strong> and <strong class="text-graphite-900">Landon Wrinkle</strong>, who continue to uphold the family values that built the company. With over 15 years of experience and a team of 24+ dedicated project managers, McCoy Roofing now serves homeowners and businesses across Omaha, Lincoln, Des Moines, and Sioux Falls.</p>
              <p>Our growth has been intentional. We&#39;ve expanded our service offerings from roofing to include windows, doors, siding, and gutters &mdash; becoming a complete exterior home improvement partner. Throughout our expansion, we&#39;ve never lost sight of what matters most: treating every customer like family.</p>
            </div>
          </div>
          <div class="bg-gray-50 p-8">
            <h3 class="font-heading font-bold text-graphite-900 text-lg mb-4">Company Milestones</h3>
            <div class="space-y-5">
              <div v-for="milestone in milestones" :key="milestone.year" class="flex gap-4">
                <div class="flex-shrink-0 w-16 h-10 bg-mccoy-400 flex items-center justify-center">
                  <span class="font-heading font-extrabold text-graphite-900 text-sm">{{ milestone.year }}</span>
                </div>
                <p class="text-gray-600 text-sm leading-relaxed">{{ milestone.event }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Leadership -->
    <section class="bg-gray-50 py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-10">
          <h2 class="section-heading">Our Leadership</h2>
          <p class="section-subheading mx-auto">Meet the people who drive McCoy Roofing&#39;s mission of excellence and integrity.</p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="leader in leaders" :key="leader.name" class="bg-white p-6 text-center">
            <div class="w-20 h-20 bg-graphite-800 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span class="font-heading font-bold text-mccoy-400 text-xl">{{ leader.initials }}</span>
            </div>
            <h3 class="font-heading font-bold text-graphite-900">{{ leader.name }}</h3>
            <p class="text-mccoy-500 font-heading text-sm font-semibold uppercase tracking-wider mt-1">{{ leader.title }}</p>
            <p class="text-gray-500 text-sm mt-3 leading-relaxed">{{ leader.bio }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Values -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-10">
          <h2 class="section-heading">Our Core Values</h2>
          <p class="section-subheading mx-auto">These values guide every decision we make and every project we take on.</p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          <div v-for="(value, i) in coreValues" :key="value" class="bg-graphite-900 p-5 text-center">
            <div class="w-10 h-10 bg-mccoy-400 flex items-center justify-center mx-auto mb-3">
              <span class="font-heading font-extrabold text-graphite-900">{{ i + 1 }}</span>
            </div>
            <p class="font-heading font-semibold text-white text-sm">{{ value }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Certifications -->
    <section class="bg-mccoy-400 py-10">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-8">
          <h2 class="font-heading text-2xl md:text-3xl font-bold text-graphite-900">Certifications &amp; Recognition</h2>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="cert in certifications" :key="cert.title" class="bg-graphite-900 p-6">
            <h3 class="font-heading font-bold text-white">{{ cert.title }}</h3>
            <p class="text-gray-400 text-sm mt-2 leading-relaxed">{{ cert.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-graphite-900 py-10">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-2xl md:text-3xl font-bold text-white">Ready to Work with a Team You Can Trust?</h2>
        <p class="text-gray-400 mt-2">Contact McCoy Roofing today for a free roof inspection and experience the difference a family-owned company makes.</p>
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
  title: 'About McCoy Roofing | Family-Owned Since 2007 | Omaha NE',
  meta: [
    { name: 'description', content: 'Learn about McCoy Roofing, a family-owned GAF Master Elite roofing contractor serving Omaha, Lincoln, Des Moines & Sioux Falls since 2007. Meet our leadership team.' },
  ],
})

const milestones = [
  { year: '2007', event: 'John and Tracy McCoy found McCoy Roofing in Omaha, NE.' },
  { year: '2012', event: 'Earned GAF Master Elite Contractor certification — top 2% nationwide.' },
  { year: '2016', event: 'Expanded services to include windows, doors, siding, and gutters.' },
  { year: '2019', event: 'Opened offices in Lincoln, NE and Des Moines, IA.' },
  { year: '2022', event: 'Expanded to Sioux Falls, SD. Team grows to 24+ project managers.' },
  { year: '2025', event: 'Named to Qualified Remodelers Top 100 list.' },
]

const leaders = [
  { name: 'Lee McCoy', title: 'Co-Owner', initials: 'LM', bio: 'Lee leads daily operations and strategic growth, ensuring every project meets McCoy\'s high standards.' },
  { name: 'Landon Wrinkle', title: 'Co-Owner', initials: 'LW', bio: 'Landon oversees sales and team development, driving McCoy Roofing\'s expansion across the Midwest.' },
  { name: 'John McCoy', title: 'Co-Founder', initials: 'JM', bio: 'John built McCoy Roofing from the ground up with a commitment to honest, quality workmanship.' },
  { name: 'Tracy McCoy', title: 'Co-Founder', initials: 'TM', bio: 'Tracy helped establish McCoy\'s family-first culture and commitment to treating customers right.' },
]

const coreValues = [
  'Positive Attitude',
  'Coachable',
  'Always Do the Right Thing',
  'Ideal Team Players',
  'Self Motivated',
]

const certifications = [
  { title: 'GAF Master Elite Contractor', desc: 'Only the top 2% of roofing contractors nationwide earn this prestigious certification. It requires proven performance, proper licensing, and a commitment to ongoing training.' },
  { title: 'Qualified Remodelers Top 100', desc: 'Recognized in 2025 as one of the top 100 remodeling companies in the nation based on annual revenue and project volume.' },
  { title: 'BBB Accredited Business', desc: 'McCoy Roofing maintains an A+ rating with the Better Business Bureau, reflecting our dedication to customer satisfaction and ethical business practices.' },
]
</script>
