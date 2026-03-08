<template>
  <div class="min-h-screen bg-background-light dark:bg-background-dark">
    <section class="py-16 md:py-24">
      <div class="container-bandage">
        <div class="text-center mb-12 md:mb-16">
          <h6 class="text-primary font-bold text-sm mb-2 uppercase">Team</h6>
          <h2 class="text-3xl md:text-4xl font-bold text-darkblue dark:text-white mb-3">Our Team</h2>
          <p class="text-muted dark:text-gray-400 max-w-lg mx-auto">
            Meet the people behind Utku D E-commerce.
          </p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          <div
            v-for="member in teamMembers"
            :key="member.name"
            class="bg-white dark:bg-card-dark rounded-lg shadow-lg overflow-hidden text-center group hover:shadow-xl transition"
          >
            <div class="aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800">
              <img
                :alt="member.name"
                class="w-full h-full object-cover object-top group-hover:scale-105 transition duration-300"
                :src="member.image"
              >
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-darkblue dark:text-white">{{ member.name }}</h3>
              <p class="text-secondary font-semibold text-sm mt-1">{{ member.role }}</p>
              <p v-if="member.bio" class="text-muted dark:text-gray-400 text-sm mt-2">{{ member.bio }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const teamMembers = [
  {
    name: 'Gökhan Özdemir',
    role: 'Project Manager',
    image: 'https://ui-avatars.com/api/?name=Gokhan+Ozdemir&size=400&background=23856D&color=fff',
    bio: ''
  },
  {
    name: 'Utku D.',
    role: 'Full Stack Developer',
    image: '../src/images/utku.jpg',
    bio: ''
  }
]
</script>
