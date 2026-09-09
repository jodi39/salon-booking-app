<template>
  <div class="mobile-frame">
    <div class="app-container">
      <!-- Header -->
      <header class="app-header">
        <div class="header-content">
          <img src="@/assets/logo.jpg" alt="Beauty Salon" class="logo" />
          <div class="header-icons">
            <img src="@/assets/search.png" alt="Search" class="icon" @click="handleSearch" />
            <img src="@/assets/menu.png" alt="Menu" class="icon" @click="toggleMenu" />
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="main-content">
        <h1 class="page-title">Our Services</h1>
        
        <div class="services-grid">
          <div v-for="service in services" :key="service.id" class="service-card">
            <div class="service-image-container">
              <img :src="service.image" :alt="service.title" class="service-image" />
            </div>
            <div class="service-details">
              <div class="service-title-row">
                <h3 class="service-title">{{ service.title }}</h3>
                <span class="service-duration">{{ service.duration }} min</span>
              </div>
              <p class="service-description">{{ service.description }}</p>
              <div class="service-footer">
                <button class="book-button" @click="bookService(service.id)">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ServiceListing',
  data() {
    return {
      services: [
        {
          id: 1,
          title: 'Hair Styling',
          description: 'Professional hair styling for any occasion',
          duration: 60,
          price: 50,
          image: new URL('@/assets/hair.jfif', import.meta.url).href
        },
        {
          id: 2,
          title: 'Makeup',
          description: 'Complete makeup services for any event',
          duration: 45,
          price: 40,
          image: new URL('@/assets/makeup.jpg', import.meta.url).href
        },
        {
          id: 3,
          title: 'Nail Care',
          description: 'Manicure and pedicure services',
          duration: 75,
          price: 35,
          image: new URL('@/assets/nail.jfif', import.meta.url).href
        },
        {
          id: 4,
          title: 'Massage',
          description: 'Relaxing full body massage',
          duration: 60,
          price: 65,
          image: new URL('@/assets/massage.jfif', import.meta.url).href
        }
      ]
    };
  },
  methods: {
    handleSearch() {
      // Search functionality will go here
      console.log('Search clicked');
    },
    toggleMenu() {
      // Menu toggle functionality will go here
      console.log('Menu clicked');
    },
    bookService(serviceId) {
      this.$router.push(`/booking/${serviceId}`);
    }
  }
};
</script>

<style scoped>
/* Mobile Frame Styles */
.mobile-frame {
  width: 100%;
  max-width: 100vw;
  min-height: 100vh;
  margin: 0 auto;
  position: relative;
  background: white;
  overflow-x: hidden;
  box-sizing: border-box;
}

.app-container {
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  background: white;
  display: flex;
  flex-direction: column;
}

/* Header Styles */
.app-header {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  background: white;
  z-index: 1000;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  height: 60px;
  display: flex;
  align-items: center;
  padding: 0;
  width: 100%;
  margin: 0;
  box-sizing: border-box;
  justify-content: flex-start; /* Align logo to the left */
}

.header-content {
  width: 100%;
  padding: 0 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0;
  max-width: 100%;
  box-sizing: border-box;
}

.logo {
  height: 50px;
  width: auto;
  max-width: 220px;
  object-fit: contain;
  padding: 8px 0; /* Removed horizontal padding */
  margin-left: -4px;
}

.header-icons {
  display: flex;
  gap: 20px;
  align-items: center;
}

.icon {
  width: 22px;
  height: 22px;
  cursor: pointer;
  transition: opacity 0.2s;
}

.icon:hover {
  opacity: 0.7;
}

/* Main Content */
.main-content {
  padding: 80px 16px 20px;
  width: 100%;
  box-sizing: border-box;
  overflow-y: auto;
  height: calc(100% - 60px);
}

.page-title {
  font-size: 1.5rem;
  color: #333;
  margin: 0 0 20px 0;
  font-weight: 600;
  padding: 0 16px;
  margin-top: 10px; /* Add some space below the header */
}

.services-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  margin-top: 10px;
}

.service-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s, box-shadow 0.2s;
}

.service-card:active {
  transform: translateY(2px);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
}

.service-image-container {
  width: 80%;
  height: 180px;
  overflow: hidden;
  margin: 0 auto;
}

.service-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.service-card:hover .service-image {
  transform: scale(1.03);
}

.service-details {
  padding: 16px;
}

.service-title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.service-title {
  font-size: 1.1rem;
  color: #333;
  font-weight: 600;
  margin: 0;
}

.service-duration {
  font-size: 0.85rem;
  color: #888;
  margin-left: 12px;
  white-space: nowrap;
}

.service-description {
  font-size: 0.9rem;
  color: #666;
  margin: 0 0 16px 0;
  line-height: 1.4;
}

.service-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 12px;
}

.book-button {
  background-color: #E8A1A9;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.1s;
  width: 140px;
}

.book-button:active {
  background-color: #4a1f7f;
  transform: translateY(1px);
}

/* Responsive adjustments */
@media (min-width: 768px) {
  .mobile-frame {
    max-width: 414px;
    margin: 2rem auto;
    min-height: calc(100vh - 4rem);
    border-radius: 40px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  }
  
  .app-container {
    max-width: 100%;
    border-radius: 40px;
    overflow: hidden;
  }
  
  .app-header {
    max-width: 100%;
    margin: 0 auto;
    left: 0;
    transform: none;
    border-radius: 0;
  }
  
  .header-content {
    padding: 0 20px;
  }
  
  .services-grid {
    padding: 0 10px;
  }
}

/* Small mobile devices */
@media (max-width: 360px) {
  .logo {
    height: 44px;
    max-width: 180px;
  }
  
  .icon {
    width: 20px;
    height: 20px;
  }
  
  .page-title {
    font-size: 1.3rem;
  }
  
  .service-card {
    margin: 0 8px;
  }
}

/* Very small devices */
@media (max-width: 320px) {
  .logo {
    height: 40px;
    max-width: 160px;
  }
  
  .header-icons {
    gap: 12px;
  }
  
  .icon {
    width: 18px;
    height: 18px;
  }
}
</style>