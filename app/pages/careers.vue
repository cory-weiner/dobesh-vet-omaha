<template>
  <div>
    <!-- Hero -->
    <section class="bg-graphite-900">
      <div class="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <div class="inline-flex items-center gap-2 bg-mccoy-400/10 border border-mccoy-400/30 px-4 py-1.5 mb-4">
          <span class="text-mccoy-400 font-heading text-sm font-semibold uppercase tracking-wider">Join Our Team</span>
        </div>
        <h1 class="font-heading text-3xl md:text-4xl font-extrabold text-white">Careers at McCoy Roofing</h1>
        <p class="text-gray-400 mt-3 max-w-2xl">Join one of the Midwest&#39;s fastest-growing exterior contractors. We&#39;re always looking for motivated individuals who share our commitment to quality and integrity.</p>
      </div>
    </section>

    <!-- Why Work Here -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading text-center">Why McCoy Roofing?</h2>
        <p class="section-subheading text-center mx-auto">We&#39;re more than a roofing company &mdash; we&#39;re a team of driven professionals who believe in doing things the right way.</p>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <div v-for="perk in perks" :key="perk.title" class="bg-white p-6 border-t-4 border-mccoy-400">
            <h3 class="font-heading font-bold text-graphite-900">{{ perk.title }}</h3>
            <p class="text-gray-500 text-sm mt-2 leading-relaxed">{{ perk.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Values -->
    <section class="bg-gray-50 py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading text-center">Our Core Values</h2>
        <p class="section-subheading text-center mx-auto">These five values define who we are and the kind of people who thrive at McCoy Roofing.</p>
        <div class="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-8">
          <div v-for="(value, i) in coreValues" :key="value.title" class="bg-graphite-900 p-5 text-center">
            <div class="w-10 h-10 bg-mccoy-400 flex items-center justify-center mx-auto mb-3">
              <span class="font-heading font-extrabold text-graphite-900">{{ i + 1 }}</span>
            </div>
            <h3 class="font-heading font-semibold text-white text-sm">{{ value.title }}</h3>
            <p class="text-gray-500 text-xs mt-2">{{ value.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Open Positions -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading text-center">Open Positions</h2>
        <p class="section-subheading text-center mx-auto">We&#39;re hiring across all four of our locations. Check out the current openings below.</p>
        <div class="max-w-3xl mx-auto mt-8 space-y-6">
          <div v-for="job in openPositions" :key="job.title" class="bg-white border border-gray-100 p-6 hover:border-mccoy-400 transition-colors">
            <div class="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 class="font-heading font-bold text-graphite-900 text-lg">{{ job.title }}</h3>
                <div class="flex flex-wrap gap-2 mt-2">
                  <span v-for="loc in job.locations" :key="loc" class="inline-block bg-gray-100 text-gray-600 text-xs font-heading font-semibold px-2.5 py-1 uppercase tracking-wider">{{ loc }}</span>
                  <span class="inline-block bg-mccoy-400/10 text-mccoy-500 text-xs font-heading font-semibold px-2.5 py-1 uppercase tracking-wider">{{ job.type }}</span>
                </div>
              </div>
            </div>
            <p class="text-gray-600 text-sm mt-4 leading-relaxed">{{ job.desc }}</p>
            <h4 class="font-heading font-semibold text-graphite-900 text-sm mt-4 mb-2">Requirements:</h4>
            <ul class="space-y-1.5">
              <li v-for="req in job.requirements" :key="req" class="flex items-start gap-2 text-sm text-gray-600">
                <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                {{ req }}
              </li>
            </ul>
            <h4 class="font-heading font-semibold text-graphite-900 text-sm mt-4 mb-2">Benefits:</h4>
            <ul class="space-y-1.5">
              <li v-for="ben in job.benefits" :key="ben" class="flex items-start gap-2 text-sm text-gray-600">
                <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                {{ ben }}
              </li>
            </ul>
            <NuxtLink to="/contact" class="btn-primary mt-6 text-xs">Apply Now</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-mccoy-400 py-10">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-2xl md:text-3xl font-extrabold text-graphite-900">Build Your Career with McCoy Roofing</h2>
        <p class="text-graphite-900/70 mt-2">Don&#39;t see a position that fits? We&#39;re always interested in hearing from talented individuals. Reach out to us today.</p>
        <div class="flex flex-wrap justify-center gap-3 mt-6">
          <NuxtLink to="/contact" class="inline-block font-heading font-bold text-sm bg-graphite-900 text-white px-7 py-3 hover:bg-graphite-800 transition-colors uppercase tracking-wide">Contact Us</NuxtLink>
          <a href="tel:4026167304" class="inline-block font-heading font-bold text-sm border-2 border-graphite-900 text-graphite-900 px-7 py-3 hover:bg-graphite-900 hover:text-white transition-colors uppercase tracking-wide">Call (402) 616-7304</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Careers | McCoy Roofing | Omaha NE',
  meta: [
    { name: 'description', content: 'Join the McCoy Roofing team. We\'re hiring Project Managers and Sub-Contractors in Omaha, Lincoln, Des Moines & Sioux Falls. Great pay, benefits, and company culture.' },
  ],
})

const perks = [
  { title: 'Growth Opportunities', desc: 'McCoy Roofing is one of the fastest-growing contractors in the Midwest. As we expand, so do your career opportunities.' },
  { title: 'Competitive Pay', desc: 'We offer competitive compensation packages including base salary, commissions, and performance bonuses.' },
  { title: 'Team Culture', desc: 'Our family-owned culture means you\'re not just a number. We invest in our people and celebrate wins together.' },
  { title: 'Training & Support', desc: 'Ongoing training, mentorship, and professional development to help you succeed and grow your skills.' },
]

const coreValues = [
  { title: 'Positive Attitude', desc: 'Bring energy and optimism to every situation.' },
  { title: 'Coachable', desc: 'Be open to feedback and always learning.' },
  { title: 'Do the Right Thing', desc: 'Integrity in every decision we make.' },
  { title: 'Ideal Team Player', desc: 'Collaborate and support your teammates.' },
  { title: 'Self Motivated', desc: 'Take ownership and drive results.' },
]

const openPositions = [
  {
    title: 'Project Manager',
    type: 'Full-Time',
    locations: ['Omaha', 'Lincoln', 'Des Moines', 'Sioux Falls'],
    desc: 'As a Project Manager at McCoy Roofing, you\'ll be the primary point of contact for homeowners throughout their roofing or exterior project. You\'ll conduct inspections, present proposals, manage installations, and ensure every customer has an outstanding experience.',
    requirements: [
      'Strong communication and customer service skills',
      'Self-motivated with the ability to manage your own schedule',
      'Valid driver\'s license and reliable transportation',
      'Ability to climb ladders and walk on roofs safely',
      'Previous sales or construction experience is a plus but not required',
    ],
    benefits: [
      'Base salary plus uncapped commission structure',
      'Company vehicle and gas card',
      'Health insurance, dental, and vision',
      'Paid time off and holidays',
      'Ongoing training and GAF certification',
      '401(k) with company match',
    ],
  },
  {
    title: 'Sub-Contractor / Installation Crew',
    type: 'Contract',
    locations: ['Omaha', 'Lincoln', 'Des Moines', 'Sioux Falls'],
    desc: 'McCoy Roofing is seeking experienced roofing, siding, window, and gutter sub-contractor crews to join our network. We provide a steady pipeline of work year-round across all four of our markets.',
    requirements: [
      'Proven experience in roofing, siding, windows, or gutter installation',
      'Proper licensing and insurance (general liability and workers\' comp)',
      'Commitment to quality workmanship and job site cleanliness',
      'Ability to pass background check',
      'Own tools and equipment',
    ],
    benefits: [
      'Consistent, year-round project pipeline',
      'Competitive per-job compensation',
      'Work with a top GAF Master Elite contractor',
      'Materials provided by McCoy Roofing',
      'Professional support and project management',
      'Opportunities across four Midwest markets',
    ],
  },
]
</script>
