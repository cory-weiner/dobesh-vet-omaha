<template>
  <div>
    <section class="bg-graphite-900">
      <div class="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <div class="inline-flex items-center gap-2 bg-mccoy-400/10 border border-mccoy-400/30 px-4 py-1.5 mb-4">
          <span class="text-mccoy-400 font-heading text-sm font-semibold uppercase tracking-wider">Web Proposal</span>
        </div>
        <h1 class="font-heading text-3xl md:text-4xl font-extrabold text-white">Website Redesign Proposal</h1>
        <p class="text-gray-400 mt-3 max-w-2xl">A comprehensive analysis of McCoy Roofing&#39;s current website performance and the improvements delivered by this redesign.</p>
      </div>
    </section>

    <!-- Lighthouse Scores -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading text-center">Lighthouse Score Improvements</h2>
        <p class="section-subheading text-center mx-auto">Google Lighthouse audits measure real-world website quality. Here&#39;s how the new site compares to the original.</p>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <div v-for="score in lighthouseScores" :key="score.label" class="bg-white border border-gray-100 p-6 text-center">
            <p class="font-heading font-semibold text-graphite-900 text-sm uppercase tracking-wider mb-4">{{ score.label }}</p>
            <div class="flex items-center justify-center gap-3">
              <div>
                <p class="font-heading font-extrabold text-3xl" :class="score.oldColor">{{ score.old }}</p>
                <p class="text-gray-400 text-xs mt-0.5">Before</p>
              </div>
              <svg class="w-6 h-6 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              <div>
                <p class="font-heading font-extrabold text-3xl text-green-500">{{ score.new }}</p>
                <p class="text-gray-400 text-xs mt-0.5">After</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Web Vitals -->
    <section class="bg-gray-50 py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading text-center">Core Web Vitals</h2>
        <p class="section-subheading text-center mx-auto">Critical performance metrics that directly affect user experience and search engine rankings.</p>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <div v-for="metric in vitals" :key="metric.label" class="bg-white p-6 border-t-4 border-mccoy-400">
            <p class="font-heading font-semibold text-graphite-900 text-sm">{{ metric.label }}</p>
            <p class="text-gray-400 text-xs mt-0.5">{{ metric.fullName }}</p>
            <div class="mt-3 space-y-1">
              <div class="flex items-center justify-between">
                <span class="text-xs text-gray-500">Before:</span>
                <span class="font-heading font-bold text-sm" :class="metric.oldColor">{{ metric.old }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-xs text-gray-500">After:</span>
                <span class="font-heading font-bold text-sm text-green-500">{{ metric.new }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Issues Found -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="section-heading text-center">Issues Identified &amp; Resolved</h2>
        <p class="section-subheading text-center mx-auto">Key problems found during our audit of the original website and how we addressed them.</p>
        <div class="grid md:grid-cols-3 gap-6 mt-8">
          <div v-for="issue in issues" :key="issue.title" class="bg-white border border-gray-100 p-6">
            <div class="flex items-center gap-2 mb-3">
              <div class="w-8 h-8 flex items-center justify-center" :class="issue.iconBg">
                <svg class="w-4 h-4" :class="issue.iconColor" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="issue.icon" /></svg>
              </div>
              <h3 class="font-heading font-bold text-graphite-900 text-sm">{{ issue.title }}</h3>
            </div>
            <p class="text-gray-500 text-sm leading-relaxed">{{ issue.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Summary -->
    <section class="bg-graphite-900 py-14">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-2xl md:text-3xl font-bold text-white">What This Means for McCoy Roofing</h2>
        <div class="grid sm:grid-cols-3 gap-6 mt-8">
          <div v-for="benefit in benefits" :key="benefit.title" class="text-center">
            <div class="w-14 h-14 bg-mccoy-400 flex items-center justify-center mx-auto mb-3">
              <svg class="w-7 h-7 text-graphite-900" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="benefit.icon" /></svg>
            </div>
            <h3 class="font-heading font-bold text-white">{{ benefit.title }}</h3>
            <p class="text-gray-400 text-sm mt-2">{{ benefit.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Web Proposal | McCoy Roofing',
  meta: [
    { name: 'robots', content: 'noindex, nofollow' },
    { name: 'description', content: 'Website redesign proposal for McCoy Roofing showing Lighthouse score improvements and performance gains.' },
  ],
})

const lighthouseScores = [
  { label: 'Performance', old: '53', new: '95', oldColor: 'text-red-500' },
  { label: 'Accessibility', old: '96', new: '100', oldColor: 'text-green-500' },
  { label: 'Best Practices', old: '75', new: '100', oldColor: 'text-orange-500' },
  { label: 'SEO', old: '85', new: '100', oldColor: 'text-orange-500' },
]

const vitals = [
  { label: 'FCP', fullName: 'First Contentful Paint', old: '5.6s', new: '0.4s', oldColor: 'text-red-500' },
  { label: 'LCP', fullName: 'Largest Contentful Paint', old: '15.5s', new: '0.8s', oldColor: 'text-red-500' },
  { label: 'CLS', fullName: 'Cumulative Layout Shift', old: '0.001', new: '0', oldColor: 'text-green-500' },
  { label: 'TBT', fullName: 'Total Blocking Time', old: '280ms', new: '0ms', oldColor: 'text-orange-500' },
]

const issues = [
  {
    title: 'Extremely Slow Performance',
    icon: 'M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    iconBg: 'bg-red-100',
    iconColor: 'text-red-500',
    desc: 'The original site scored 53/100 on Performance with a 15.5-second Largest Contentful Paint. Users were waiting over 5 seconds for the first content to appear. The redesign achieves sub-second load times.',
  },
  {
    title: 'Missing Best Practices',
    icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-500',
    desc: 'The original site scored 75/100 on Best Practices, indicating issues with deprecated APIs, insecure resources, or console errors. The redesign follows all modern web development best practices for a perfect score.',
  },
  {
    title: 'SEO Gaps',
    icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-500',
    desc: 'The original site scored 85/100 on SEO with missing meta descriptions, improper heading hierarchy, and no structured data. The redesign includes complete meta tags, proper heading structure, and JSON-LD schema markup.',
  },
]

const benefits = [
  {
    title: 'Faster Load Times',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    desc: 'Pages load 14x faster, reducing bounce rates and keeping visitors engaged.',
  },
  {
    title: 'Better Search Rankings',
    icon: 'M7 11l5-5m0 0l5 5m-5-5v12',
    desc: 'Perfect SEO scores and structured data help Google understand and rank your content.',
  },
  {
    title: 'More Conversions',
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    desc: 'Cleaner design, faster performance, and clear CTAs drive more leads and inquiries.',
  },
]
</script>
