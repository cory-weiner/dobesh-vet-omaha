<template>
  <footer class="bg-graphite-900 text-gray-400">
    <div class="max-w-7xl mx-auto px-4 py-14">
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <!-- Brand -->
        <div>
          <div class="flex items-center gap-2 mb-4">
            <div class="w-8 h-8 bg-mccoy-400 flex items-center justify-center">
              <svg class="w-5 h-5 text-graphite-900" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z"/></svg>
            </div>
            <span class="font-heading font-bold text-white text-lg tracking-tight">McCoy Roofing</span>
          </div>
          <p class="text-sm leading-relaxed mb-4">Family-owned since 2007. GAF Master Elite Roofing Contractor &mdash; top 2% of roofers nationwide.</p>
          <div class="flex items-center gap-2 text-sm">
            <svg class="w-4 h-4 text-mccoy-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <span>GAF Master Elite Contractor</span>
          </div>
          <div class="flex items-center gap-2 text-sm mt-2">
            <svg class="w-4 h-4 text-mccoy-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <span>Qualified Remodelers Top 100</span>
          </div>
        </div>

        <!-- Services -->
        <div>
          <h3 class="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">Services</h3>
          <ul class="space-y-2.5 text-sm">
            <li><NuxtLink to="/services/residential-roofing" class="hover:text-mccoy-400 transition-colors">Residential Roofing</NuxtLink></li>
            <li><NuxtLink to="/services/commercial-roofing" class="hover:text-mccoy-400 transition-colors">Commercial Roofing</NuxtLink></li>
            <li><NuxtLink to="/services/windows" class="hover:text-mccoy-400 transition-colors">Windows</NuxtLink></li>
            <li><NuxtLink to="/services/exterior-doors" class="hover:text-mccoy-400 transition-colors">Exterior Doors</NuxtLink></li>
            <li><NuxtLink to="/services/siding" class="hover:text-mccoy-400 transition-colors">Siding</NuxtLink></li>
            <li><NuxtLink to="/services/gutters" class="hover:text-mccoy-400 transition-colors">Gutters</NuxtLink></li>
            <li><NuxtLink to="/services/roof-repair" class="hover:text-mccoy-400 transition-colors">Roof Repair</NuxtLink></li>
          </ul>
        </div>

        <!-- Locations -->
        <div>
          <h3 class="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">Locations</h3>
          <ul class="space-y-2.5 text-sm">
            <li class="flex items-start gap-2">
              <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <span>Omaha, NE (HQ)</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <span>Lincoln, NE</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <span>Des Moines, IA</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <span>Sioux Falls, SD</span>
            </li>
          </ul>
          <div class="mt-5">
            <NuxtLink to="/about" class="text-sm hover:text-mccoy-400 transition-colors">About Us &rarr;</NuxtLink>
          </div>
          <div class="mt-2">
            <NuxtLink to="/careers" class="text-sm hover:text-mccoy-400 transition-colors">Careers &rarr;</NuxtLink>
          </div>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">Contact</h3>
          <ul class="space-y-3 text-sm">
            <li class="flex items-start gap-2">
              <svg class="w-4 h-4 text-mccoy-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <span>11308 Q Street<br>Omaha, NE 68137</span>
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-4 h-4 text-mccoy-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              <a href="tel:4026167304" class="hover:text-mccoy-400 transition-colors">(402) 616-7304</a>
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-4 h-4 text-mccoy-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span>Mon&ndash;Fri 8:00am&ndash;5:00pm</span>
            </li>
          </ul>
          <NuxtLink to="/contact" class="btn-primary text-xs mt-6">Get a Free Quote</NuxtLink>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t border-gray-800">
      <div class="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
        <p>&copy; {{ new Date().getFullYear() }} McCoy Roofing. All rights reserved.</p>
        <div class="flex gap-4">
          <NuxtLink to="/privacy-policy" class="hover:text-gray-300 transition-colors">Privacy Policy</NuxtLink>
          <NuxtLink to="/proposal" class="hover:text-gray-300 transition-colors">Web Proposal</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>
