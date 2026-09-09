<template>
  <div class="home">
    <div class="hero">
      <h1>Welcome to Glamour Salon</h1>
      <p>Your beauty journey starts here</p>
      <button @click="navigateToServices" class="get-started-btn">
        Get Started
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView',
  methods: {
    navigateToServices() {
      this.$router.push({ name: 'Services' });
    }
  }
}
</script>

<style scoped>
.home {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  text-align: center;
  padding: 20px;
}

.hero {
  max-width: 800px;
  padding: 40px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

h1 {
  color: #2c3e50;
  font-size: 2.5rem;
  margin-bottom: 15px;
}

p {
  color: #666;
  font-size: 1.2rem;
  margin-bottom: 30px;
}

.get-started-btn {
  background-color: #8b5cf6;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 30px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.get-started-btn:hover {
  background-color: #7c3aed;
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.get-started-btn:active {
  transform: translateY(0);
}

@media (max-width: 600px) {
  h1 {
    font-size: 2rem;
  }
  
  p {
    font-size: 1rem;
  }
  
  .hero {
    padding: 30px 20px;
  }
}
</style>
