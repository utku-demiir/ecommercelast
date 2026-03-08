<template>
  <footer class="bg-card-light dark:bg-background-dark pt-16">
    <div class="container-bandage">
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center pb-12 border-b border-gray-200 dark:border-gray-700 mb-12">
        <router-link
          to="/"
          class="text-2xl font-bold text-darkblue dark:text-white mb-4 md:mb-0"
        >
          Bandage
        </router-link>
        <div class="flex gap-5 text-primary">
          <a href="#" class="hover:opacity-80 transition" aria-label="Facebook">
            <i class="fa-brands fa-facebook text-xl"></i>
          </a>
          <a href="#" class="hover:opacity-80 transition" aria-label="Instagram">
            <i class="fa-brands fa-instagram text-xl"></i>
          </a>
          <a href="#" class="hover:opacity-80 transition" aria-label="Twitter">
            <i class="fa-brands fa-twitter text-xl"></i>
          </a>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-5 gap-10 pb-16">
        <div class="space-y-4">
          <h5 class="font-bold text-darkblue dark:text-white">Company Info</h5>
          <ul class="space-y-2 text-sm text-muted dark:text-gray-400 font-bold">
            <li><a href="#" class="hover:text-primary transition">About Us</a></li>
            <li><a href="#" class="hover:text-primary transition">Carrier</a></li>
            <li><a href="#" class="hover:text-primary transition">We are hiring</a></li>
            <li><a href="#" class="hover:text-primary transition">Blog</a></li>
          </ul>
        </div>
        <div class="space-y-4">
          <h5 class="font-bold text-darkblue dark:text-white">Legal</h5>
          <ul class="space-y-2 text-sm text-muted dark:text-gray-400 font-bold">
            <li><a href="#" class="hover:text-primary transition">About Us</a></li>
            <li><a href="#" class="hover:text-primary transition">Carrier</a></li>
            <li><a href="#" class="hover:text-primary transition">We are hiring</a></li>
            <li><a href="#" class="hover:text-primary transition">Blog</a></li>
          </ul>
        </div>
        <div class="space-y-4">
          <h5 class="font-bold text-darkblue dark:text-white">Features</h5>
          <ul class="space-y-2 text-sm text-muted dark:text-gray-400 font-bold">
            <li><a href="#" class="hover:text-primary transition">Business Marketing</a></li>
            <li><a href="#" class="hover:text-primary transition">User Analytic</a></li>
            <li><a href="#" class="hover:text-primary transition">Live Chat</a></li>
            <li><a href="#" class="hover:text-primary transition">Unlimited Support</a></li>
          </ul>
        </div>
        <div class="space-y-4">
          <h5 class="font-bold text-darkblue dark:text-white">Resources</h5>
          <ul class="space-y-2 text-sm text-muted dark:text-gray-400 font-bold">
            <li><a href="#" class="hover:text-primary transition">IOS &amp; Android</a></li>
            <li><a href="#" class="hover:text-primary transition">Watch a Demo</a></li>
            <li><a href="#" class="hover:text-primary transition">Customers</a></li>
            <li><a href="#" class="hover:text-primary transition">API</a></li>
          </ul>
        </div>
        <div class="space-y-4">
          <h5 class="font-bold text-darkblue dark:text-white">Get In Touch</h5>
          <form class="flex w-full" @submit.prevent>
            <input
              type="email"
              placeholder="Your Email"
              class="bg-[#F9F9F9] dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-l px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary w-full text-darkblue dark:text-white placeholder-muted"
            >
            <button
              type="submit"
              class="bg-primary text-white text-sm font-medium px-4 py-3 rounded-r hover:bg-blue-600 transition"
            >
              Subscribe
            </button>
          </form>
          <p class="text-xs text-muted dark:text-gray-500">Lore imp sum dolor Amit</p>
        </div>
      </div>
    </div>
    <div class="bg-[#FAFAFA] dark:bg-card-dark py-6">
      <div class="container-bandage">
        <p class="text-muted dark:text-gray-500 font-bold text-sm text-center md:text-left w-2/3 md:w-auto mx-auto md:mx-0">
          Made With Love By Finland All Right Reserved
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>
