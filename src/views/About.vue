<template>
  <div class="about-wrap">
    <div class="container-bandage">
      <section class="about-hero">
        <div>
          <p class="about-hero-badge">About Company</p>
          <h1 class="about-hero-title">
            <span class="highlight">About</span> Us
          </h1>
          <p class="about-hero-desc">
            We know how Large objects will act, But things on a small scale
          </p>
          <router-link
            to="/contact"
            class="about-hero-cta"
          >
            Get Quote Now
          </router-link>
        </div>
        <div class="about-hero-visual">
          <div class="about-hero-shape pink-1" />
          <div class="about-hero-shape pink-2" />
          <div class="about-hero-shape purple" />
          <div class="about-hero-shape purple-2" />
          <img
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80"
            alt="Shopping"
          >
        </div>
      </section>

      <section class="about-mid">
        <div>
          <p class="about-mid-badge">About Company</p>
          <h2 class="about-mid-title">
            Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.
          </h2>
        </div>
        <div>
          <p class="about-mid-text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
        </div>
      </section>
    </div>

    <section class="about-stats">
      <div class="container-bandage">
        <div class="about-stats-grid">
          <div>
            <span class="about-stats-number">15K</span>
            <span class="about-stats-label">Happy Customers</span>
          </div>
          <div>
            <span class="about-stats-number">150K</span>
            <span class="about-stats-label">Monthly Visitors</span>
          </div>
          <div>
            <span class="about-stats-number">15</span>
            <span class="about-stats-label">Countries Worldwide</span>
          </div>
          <div>
            <span class="about-stats-number">100+</span>
            <span class="about-stats-label">Top Partners</span>
          </div>
        </div>
      </div>
    </section>

    <section class="about-video">
      <div class="container-bandage">
        <div class="about-video-inner">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80"
            alt="Video"
          >
          <div class="about-video-play">
            <div class="about-video-play-icon">
              <span class="material-icons" style="font-size: 2.5rem; margin-left: 4px;">play_arrow</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="container-bandage py-16">
      <h2 class="about-team-title">Meet Our Team</h2>
      <p class="about-team-desc">
        Problems trying to resolve the conflict between the two major realms of Classical physics.
      </p>
      <div class="about-team-grid">
        <div
          v-for="member in teamMembers"
          :key="member.name"
          class="about-team-card"
        >
          <img
            :src="member.image"
            :alt="member.name"
          >
          <div class="about-team-card-name">{{ member.name }}</div>
          <div class="about-team-card-handle">{{ member.handle }}</div>
          <div class="about-team-card-socials">
            <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook" /></a>
            <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram" /></a>
            <a href="#" aria-label="Twitter"><i class="fa-brands fa-twitter" /></a>
          </div>
        </div>
      </div>
    </section>

    <section class="container-bandage py-16">
      <h2 class="about-companies-title">Big Companies Are Here</h2>
      <p class="about-companies-desc">
        Problems trying to resolve the conflict between the two major realms of Classical physics.
      </p>
      <div class="about-companies-inner">
        <span>hooli</span>
        <span>lyft</span>
        <span>stripe</span>
        <span>aws</span>
        <span>reddit</span>
      </div>
    </section>

    <div class="container-bandage">
      <section class="about-cta-banner">
        <div class="about-cta-left">
          <p class="about-cta-left-badge">Work With Us</p>
          <h2 class="about-cta-left-title">Now Let's grow Yours</h2>
          <p class="about-cta-left-text">
            The gradual accumulation of information about atomic and small-scale behaviour during the first quarter of the 20th century.
          </p>
          <router-link
            to="/contact"
            class="about-cta-btn-outline"
          >
            Button
          </router-link>
        </div>
        <div class="about-cta-right">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80"
            alt="Team"
          >
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
const teamMembers = [
  {
    name: 'Username',
    handle: '@username',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=320&h=320&fit=crop'
  },
  {
    name: 'Username',
    handle: '@username',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=320&h=320&fit=crop'
  },
  {
    name: 'Username',
    handle: '@username',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=320&h=320&fit=crop'
  }
]
</script>
