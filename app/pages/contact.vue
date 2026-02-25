<template>
  <div>
    <!-- Hero -->
    <section class="bg-graphite-900">
      <div class="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <div class="inline-flex items-center gap-2 bg-mccoy-400/10 border border-mccoy-400/30 px-4 py-1.5 mb-4">
          <span class="text-mccoy-400 font-heading text-sm font-semibold uppercase tracking-wider">Get in Touch</span>
        </div>
        <h1 class="font-heading text-3xl md:text-4xl font-extrabold text-white">Contact McCoy Roofing</h1>
        <p class="text-gray-400 mt-3 max-w-2xl">Schedule a free inspection, request a quote, or ask us a question. Our team is ready to help with your roofing and exterior needs.</p>
      </div>
    </section>

    <!-- Contact Content -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid lg:grid-cols-5 gap-10">
          <!-- Form -->
          <div class="lg:col-span-3">
            <h2 class="section-heading">Send Us a Message</h2>
            <p class="text-gray-500 text-sm mt-2 mb-6">Fill out the form below and we&#39;ll get back to you within one business day.</p>

            <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" class="space-y-5">
              <input type="hidden" name="form-name" value="contact" />
              <div class="hidden">
                <label>Don&#39;t fill this out: <input name="bot-field" /></label>
              </div>

              <div class="grid sm:grid-cols-2 gap-5">
                <div>
                  <label for="firstName" class="block font-heading font-semibold text-graphite-900 text-sm mb-1.5">First Name *</label>
                  <input id="firstName" name="firstName" type="text" required class="w-full border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:border-mccoy-400 transition-colors" />
                </div>
                <div>
                  <label for="lastName" class="block font-heading font-semibold text-graphite-900 text-sm mb-1.5">Last Name *</label>
                  <input id="lastName" name="lastName" type="text" required class="w-full border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:border-mccoy-400 transition-colors" />
                </div>
              </div>

              <div class="grid sm:grid-cols-2 gap-5">
                <div>
                  <label for="email" class="block font-heading font-semibold text-graphite-900 text-sm mb-1.5">Email *</label>
                  <input id="email" name="email" type="email" required class="w-full border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:border-mccoy-400 transition-colors" />
                </div>
                <div>
                  <label for="phone" class="block font-heading font-semibold text-graphite-900 text-sm mb-1.5">Phone *</label>
                  <input id="phone" name="phone" type="tel" required class="w-full border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:border-mccoy-400 transition-colors" />
                </div>
              </div>

              <div>
                <label for="service" class="block font-heading font-semibold text-graphite-900 text-sm mb-1.5">Service Needed</label>
                <select id="service" name="service" class="w-full border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:border-mccoy-400 transition-colors bg-white">
                  <option value="">Select a service...</option>
                  <option value="Residential Roofing">Residential Roofing</option>
                  <option value="Commercial Roofing">Commercial Roofing</option>
                  <option value="Roof Repair">Roof Repair</option>
                  <option value="Storm Damage / Insurance Claim">Storm Damage / Insurance Claim</option>
                  <option value="Windows">Windows</option>
                  <option value="Exterior Doors">Exterior Doors</option>
                  <option value="Siding">Siding</option>
                  <option value="Gutters">Gutters</option>
                  <option value="Free Roof Inspection">Free Roof Inspection</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label for="address" class="block font-heading font-semibold text-graphite-900 text-sm mb-1.5">Property Address</label>
                <input id="address" name="address" type="text" class="w-full border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:border-mccoy-400 transition-colors" />
              </div>

              <div>
                <label for="message" class="block font-heading font-semibold text-graphite-900 text-sm mb-1.5">Message</label>
                <textarea id="message" name="message" rows="4" class="w-full border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:border-mccoy-400 transition-colors resize-vertical"></textarea>
              </div>

              <button type="submit" class="btn-primary">Submit Request</button>
            </form>
          </div>

          <!-- Contact Info Sidebar -->
          <div class="lg:col-span-2 space-y-6">
            <!-- HQ -->
            <div class="bg-graphite-900 p-6">
              <h3 class="font-heading font-bold text-mccoy-400 text-sm uppercase tracking-wider mb-4">Omaha Headquarters</h3>
              <ul class="space-y-3 text-sm">
                <li class="flex items-start gap-3 text-gray-300">
                  <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  11308 Q Street<br>Omaha, NE 68137
                </li>
                <li class="flex items-center gap-3 text-gray-300">
                  <svg class="w-4 h-4 text-mccoy-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <a href="tel:4026167304" class="hover:text-mccoy-400 transition-colors">(402) 616-7304</a>
                </li>
                <li class="flex items-center gap-3 text-gray-300">
                  <svg class="w-4 h-4 text-mccoy-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  Mon&ndash;Fri 8:00am&ndash;5:00pm
                </li>
              </ul>
            </div>

            <!-- Locations -->
            <div class="bg-gray-50 p-6">
              <h3 class="font-heading font-bold text-graphite-900 text-sm uppercase tracking-wider mb-4">All Locations</h3>
              <div class="space-y-4">
                <div v-for="loc in locations" :key="loc.city" class="flex items-start gap-3">
                  <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <div>
                    <p class="font-heading font-semibold text-graphite-900 text-sm">{{ loc.city }}</p>
                    <p class="text-gray-500 text-xs">{{ loc.area }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Quick Info -->
            <div class="bg-mccoy-400 p-6">
              <h3 class="font-heading font-bold text-graphite-900 text-sm uppercase tracking-wider mb-3">Quick Info</h3>
              <ul class="space-y-2 text-graphite-900/80 text-sm">
                <li>Free roof inspections</li>
                <li>0% interest for 24 months</li>
                <li>GAF Master Elite Contractor</li>
                <li>Insurance claims assistance</li>
                <li>24+ project managers on staff</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Contact Us | McCoy Roofing | Omaha NE',
  meta: [
    { name: 'description', content: 'Contact McCoy Roofing for a free roof inspection or quote. Call (402) 616-7304 or fill out our online form. Serving Omaha, Lincoln, Des Moines & Sioux Falls.' },
  ],
})

const locations = [
  { city: 'Omaha, NE (HQ)', area: 'Serving the greater Omaha metro area including Bellevue, Papillion, and La Vista' },
  { city: 'Lincoln, NE', area: 'Serving Lincoln and surrounding communities' },
  { city: 'Des Moines, IA', area: 'Serving the Des Moines metro and central Iowa' },
  { city: 'Sioux Falls, SD', area: 'Serving Sioux Falls and the surrounding region' },
]
</script>
