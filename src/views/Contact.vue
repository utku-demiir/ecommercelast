<template>
  <div class="contact-section-wrap">
    <div class="container-bandage w-full">
      <div class="contact-section-inner">
        <h2 class="contact-section-title">
          Get answers to all your questions.
        </h2>
        <p class="contact-section-desc">
          Problems trying to resolve the conflict between the two major realms of Classical physics:
        </p>
        <a
          href="#contact-form"
          class="contact-section-cta"
        >
          Contact Our Company
        </a>
        <div class="contact-section-socials">
          <a
            href="#"
            aria-label="Twitter"
          >
            <i class="fa-brands fa-twitter text-2xl" />
          </a>
          <a
            href="#"
            aria-label="Facebook"
          >
            <i class="fa-brands fa-facebook text-2xl" />
          </a>
          <a
            href="#"
            aria-label="Instagram"
          >
            <i class="fa-brands fa-instagram text-2xl" />
          </a>
          <a
            href="#"
            aria-label="LinkedIn"
          >
            <i class="fa-brands fa-linkedin text-2xl" />
          </a>
        </div>
      </div>

      <!-- İsteğe bağlı: CTA ile aşağı kaydırıldığında form -->
      <div
        id="contact-form"
        class="max-w-xl mx-auto mt-24 pt-16 border-t border-gray-200 dark:border-gray-700"
      >
        <h3 class="text-xl font-bold text-darkblue dark:text-white mb-6 text-center">
          Send a Message
        </h3>
        <form
          class="space-y-4"
          @submit.prevent="onSubmit"
        >
          <div>
            <label class="block text-sm font-bold text-darkblue dark:text-white mb-2">Name</label>
            <input
              v-model="form.name"
              type="text"
              class="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-darkblue dark:text-white focus:ring-1 focus:ring-primary focus:outline-none"
              placeholder="Your name"
            >
          </div>
          <div>
            <label class="block text-sm font-bold text-darkblue dark:text-white mb-2">Email</label>
            <input
              v-model="form.email"
              type="email"
              class="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-darkblue dark:text-white focus:ring-1 focus:ring-primary focus:outline-none"
              placeholder="your@email.com"
            >
          </div>
          <div>
            <label class="block text-sm font-bold text-darkblue dark:text-white mb-2">Message</label>
            <textarea
              v-model="form.message"
              rows="4"
              class="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-darkblue dark:text-white focus:ring-1 focus:ring-primary focus:outline-none resize-none"
              placeholder="Your message"
            />
          </div>
          <button
            type="submit"
            class="w-full contact-section-cta"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useSnackbar } from '../composables/useSnackbar'

const { showSnackbar } = useSnackbar()
const form = reactive({
  name: '',
  email: '',
  message: ''
})

const onSubmit = () => {
  showSnackbar('Message sent! We will get back to you soon.', 'success')
  form.name = ''
  form.email = ''
  form.message = ''
}
</script>
