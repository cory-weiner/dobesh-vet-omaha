<template>
  <div>
    <section class="bg-graphite-900">
      <div class="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <h1 class="font-heading text-3xl md:text-4xl font-extrabold text-white">Privacy Policy</h1>
        <p class="text-gray-400 mt-3">Last updated: January 1, 2025</p>
      </div>
    </section>

    <section class="py-14">
      <div class="max-w-3xl mx-auto px-4 prose prose-gray max-w-none">
        <h2 class="section-heading">Introduction</h2>
        <p class="text-gray-600 leading-relaxed mt-3">McCoy Roofing (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.</p>

        <h2 class="section-heading mt-10">Information We Collect</h2>
        <p class="text-gray-600 leading-relaxed mt-3">We may collect information that you provide directly to us, including:</p>
        <ul class="mt-3 space-y-2">
          <li v-for="item in collectItems" :key="item" class="flex items-start gap-2 text-gray-600 text-sm">
            <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
            {{ item }}
          </li>
        </ul>

        <h2 class="section-heading mt-10">How We Use Your Information</h2>
        <p class="text-gray-600 leading-relaxed mt-3">We may use the information we collect for various purposes, including:</p>
        <ul class="mt-3 space-y-2">
          <li v-for="use in useItems" :key="use" class="flex items-start gap-2 text-gray-600 text-sm">
            <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
            {{ use }}
          </li>
        </ul>

        <h2 class="section-heading mt-10">Information Sharing</h2>
        <p class="text-gray-600 leading-relaxed mt-3">We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:</p>
        <ul class="mt-3 space-y-2">
          <li v-for="share in shareItems" :key="share" class="flex items-start gap-2 text-gray-600 text-sm">
            <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
            {{ share }}
          </li>
        </ul>

        <h2 class="section-heading mt-10">Cookies and Tracking</h2>
        <p class="text-gray-600 leading-relaxed mt-3">Our website may use cookies and similar tracking technologies to improve your browsing experience. You can set your browser to refuse cookies, although some features of our website may not function properly without them.</p>

        <h2 class="section-heading mt-10">Data Security</h2>
        <p class="text-gray-600 leading-relaxed mt-3">We implement reasonable security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.</p>

        <h2 class="section-heading mt-10">Third-Party Links</h2>
        <p class="text-gray-600 leading-relaxed mt-3">Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those websites. We encourage you to read the privacy policies of any third-party sites you visit.</p>

        <h2 class="section-heading mt-10">Children&#39;s Privacy</h2>
        <p class="text-gray-600 leading-relaxed mt-3">Our website is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.</p>

        <h2 class="section-heading mt-10">Changes to This Policy</h2>
        <p class="text-gray-600 leading-relaxed mt-3">We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the &ldquo;Last updated&rdquo; date at the top of this page.</p>

        <h2 class="section-heading mt-10">Contact Us</h2>
        <p class="text-gray-600 leading-relaxed mt-3">If you have any questions about this Privacy Policy, please contact us:</p>
        <div class="bg-gray-50 p-6 mt-4">
          <p class="text-gray-600 text-sm"><strong class="text-graphite-900">McCoy Roofing</strong></p>
          <p class="text-gray-600 text-sm">11308 Q Street, Omaha, NE 68137</p>
          <p class="text-gray-600 text-sm">Phone: <a href="tel:4026167304" class="text-mccoy-500 hover:text-mccoy-400">(402) 616-7304</a></p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Privacy Policy | McCoy Roofing',
  meta: [
    { name: 'description', content: 'McCoy Roofing privacy policy. Learn how we collect, use, and protect your personal information.' },
  ],
})

const collectItems = [
  'Name, email address, phone number, and mailing address',
  'Property address and project details',
  'Insurance information related to claims assistance',
  'Communication preferences',
  'Information you provide through our contact forms',
  'Browser type, IP address, and website usage data',
]

const useItems = [
  'To respond to your inquiries and schedule inspections',
  'To provide roofing and exterior services you request',
  'To assist with insurance claims processing',
  'To send project updates and appointment reminders',
  'To improve our website and customer experience',
  'To comply with legal obligations',
]

const shareItems = [
  'With service providers who assist us in operating our business',
  'With insurance companies when you request claims assistance',
  'When required by law or to comply with legal processes',
  'To protect our rights, privacy, safety, or property',
]
</script>
