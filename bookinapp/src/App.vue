<template>
  <div class="app-container" :class="{ 'home-page': isHomePage }">
    <!-- Background Image - Only shown on home page -->
    <img 
      v-if="isHomePage"
      src="@/assets/cover.png" 
      alt="Beauty Salon" 
      class="background-image"
    />

    <!-- Content -->
    <div class="content">
      <div v-if="isHomePage" class="cover-content">
        <div class="text-content">
          <h1>Get Ready to Glow</h1>
          <p>Book your next beauty treatment in seconds</p>
        </div>
        
        <button @click="navigateToServices" class="get-started-btn">
          Get Started
        </button>
      </div>
      <router-view v-else></router-view>
    </div>
  </div>
</template>

<script>
export default {
  name: 'App',
  computed: {
    isHomePage() {
      return this.$route.path === '/';
    }
  },
  methods: {
    navigateToServices() {
      this.$router.push('/services');
    }
  }
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Set default styles */
html, body, #app {
  width: 100%;
  min-height: 100vh;
  margin: 0;
  padding: 0;
  font-family: 'Inter', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: white;
  box-sizing: border-box;
}

*,
*:before,
*:after {
  box-sizing: inherit;
}

body {
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f0f0f0;
  padding: 16px;
  min-height: 100vh;
}

.app-container {
  position: relative;
  width: 393px;
  height: 852px;
  margin: 0 auto;
  overflow: hidden;
  background: white;
}

.app-container.home-page {
  background: black;
}

.background-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
}

.content {
  position: relative;
  z-index: 10;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 0 24px 50px;
  box-sizing: border-box;
}

.text-content {
  text-align: center;
  margin-bottom: 40px;
}

h1 {
  color: white;
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 8px;
  text-shadow: 0 2px 4px rgba(0,0,0,0.3);
}

p {
  color: rgba(255,255,255,0.9);
  font-size: 16px;
  margin: 0 auto;
  max-width: 280px;
  text-shadow: 0 1px 3px rgba(0,0,0,0.3);
}

button {
  width: 100%;
  padding: 16px 0;
  background: white;
  color: #FF6B9D;
  font-weight: 600;
  border-radius: 30px;
  border: none;
  font-size: 16px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  cursor: pointer;
  transition: transform 0.2s;
}

button:active {
  transform: scale(0.98);
}

/* Responsive adjustments for mobile frame */
@media (max-width: 480px) {
  body {
    padding: 0;
    display: block;
    background: white;
  }
  
  .app-container {
    width: 100vw;
    height: 100vh;
    border-radius: 0;
    margin: 0;
  }
  
  .content {
    padding: 0 24px 80px;
  }
}

/* Tablet and larger devices */
@media (min-width: 768px) {
  body {
    padding: 20px;
    background: #f0f0f0;
  }
  
  .app-container {
    border-radius: 20px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  }
  
  button:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(0,0,0,0.2);
  }
}
</style>