<template>
  <header class="relative z-50">
    <!-- Top Bar -->
    <div class="bg-graphite-900 text-gray-300 text-sm">
      <div class="max-w-7xl mx-auto px-4 flex items-center justify-between py-2">
        <div class="flex items-center gap-4">
          <a href="tel:4026167304" class="flex items-center gap-1.5 hover:text-mccoy-400 transition-colors">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            (402) 616-7304
          </a>
          <span class="hidden sm:inline text-gray-500">|</span>
          <span class="hidden sm:inline">Mon&ndash;Fri 8am&ndash;5pm</span>
        </div>
        <NuxtLink to="/contact" class="btn-primary text-xs py-1.5 px-5">Schedule Now</NuxtLink>
      </div>
    </div>

    <!-- Main Nav -->
    <nav class="bg-graphite-800 border-b border-gray-700">
      <div class="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <!-- Brand -->
        <NuxtLink to="/" class="flex items-center gap-2">
          <div class="w-8 h-8 bg-mccoy-400 flex items-center justify-center">
            <svg class="w-5 h-5 text-graphite-900" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z"/></svg>
          </div>
          <span class="font-heading font-bold text-white text-lg tracking-tight">McCoy Roofing</span>
        </NuxtLink>

        <!-- Desktop Nav -->
        <div class="hidden lg:flex items-center gap-1">
          <NuxtLink to="/services/residential-roofing" class="nav-link">Roofing</NuxtLink>

          <!-- Services Dropdown -->
          <div class="relative group">
            <button class="nav-link flex items-center gap-1">
              Services
              <svg class="w-3.5 h-3.5 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
            </button>
            <div class="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div class="bg-graphite-900 border border-gray-700 shadow-xl min-w-[220px] py-2">
                <NuxtLink v-for="item in serviceLinks" :key="item.to" :to="item.to" class="block px-5 py-2.5 text-sm text-gray-300 hover:bg-graphite-800 hover:text-mccoy-400 transition-colors">{{ item.label }}</NuxtLink>
              </div>
            </div>
          </div>

          <NuxtLink to="/about" class="nav-link">About</NuxtLink>
          <NuxtLink to="/testimonials" class="nav-link">Testimonials</NuxtLink>
          <NuxtLink to="/careers" class="nav-link">Careers</NuxtLink>
          <NuxtLink to="/contact" class="nav-link">Contact</NuxtLink>
        </div>

        <NuxtLink to="/contact" class="hidden lg:inline-block btn-primary text-xs">Free Inspection</NuxtLink>

        <!-- Mobile Toggle -->
        <button class="lg:hidden text-white p-2" aria-label="Open menu" @click="mobileOpen = !mobileOpen">
          <svg v-if="!mobileOpen" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
          <svg v-else class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div v-if="mobileOpen" class="lg:hidden bg-graphite-900 border-t border-gray-700">
        <div class="px-4 py-4 space-y-1">
          <NuxtLink to="/services/residential-roofing" class="mobile-link" @click="mobileOpen = false">Roofing</NuxtLink>
          <div>
            <button class="mobile-link w-full text-left flex items-center justify-between" @click="servicesOpen = !servicesOpen">
              Services
              <svg class="w-4 h-4 transition-transform" :class="servicesOpen ? 'rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
            </button>
            <div v-if="servicesOpen" class="pl-4 space-y-1 mt-1">
              <NuxtLink v-for="item in serviceLinks" :key="item.to" :to="item.to" class="mobile-link text-sm" @click="mobileOpen = false">{{ item.label }}</NuxtLink>
            </div>
          </div>
          <NuxtLink to="/about" class="mobile-link" @click="mobileOpen = false">About</NuxtLink>
          <NuxtLink to="/testimonials" class="mobile-link" @click="mobileOpen = false">Testimonials</NuxtLink>
          <NuxtLink to="/careers" class="mobile-link" @click="mobileOpen = false">Careers</NuxtLink>
          <NuxtLink to="/contact" class="mobile-link" @click="mobileOpen = false">Contact</NuxtLink>
          <NuxtLink to="/contact" class="btn-primary block text-center mt-4" @click="mobileOpen = false">Free Inspection</NuxtLink>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
const mobileOpen = ref(false)
const servicesOpen = ref(false)

const serviceLinks = [
  { to: '/services/residential-roofing', label: 'Residential Roofing' },
  { to: '/services/commercial-roofing', label: 'Commercial Roofing' },
  { to: '/services/windows', label: 'Windows' },
  { to: '/services/exterior-doors', label: 'Exterior Doors' },
  { to: '/services/siding', label: 'Siding' },
  { to: '/services/gutters', label: 'Gutters' },
  { to: '/services/roof-repair', label: 'Roof Repair' },
]
</script>

<style scoped>
.nav-link {
  @apply font-heading text-sm font-semibold text-gray-300 hover:text-mccoy-400 px-3 py-2 transition-colors uppercase tracking-wide;
}
.mobile-link {
  @apply block font-heading text-sm font-semibold text-gray-300 hover:text-mccoy-400 py-2.5 transition-colors uppercase tracking-wide;
}
</style>
