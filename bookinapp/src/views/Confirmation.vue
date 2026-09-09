<template>
  <div class="confirmation">
    <div class="confirmation-container">
      <div class="confirmation-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
      </div>
      
      <h1>Booking Confirmed!</h1>
      <p class="confirmation-message" style="color: #333333;">Your appointment has been successfully scheduled.</p>
      
      <div class="booking-details">
        <h2 style="font-size: 18px; margin-bottom: 20px;">Appointment Details</h2>
        <div class="detail-item">
          <span class="detail-label">Service:</span>
          <span class="detail-value">{{ bookingDetails.service }}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Date:</span>
          <span class="detail-value">{{ bookingDetails.date }}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Time:</span>
          <span class="detail-value">{{ bookingDetails.time }}</span>
        </div>
      </div>
      
      <div class="confirmation-actions">
        <button class="home-button" @click="goToHome">Back to Home</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Confirmation',
  data() {
    return {
      bookingDetails: {
        service: '',
        date: '',
        time: ''
      }
    };
  },
  created() {
    // Get booking details from route query
    if (this.$route.query) {
      this.bookingDetails = {
        service: this.$route.query.service || 'Service',
        date: this.$route.query.date || 'Not specified',
        time: this.$route.query.time || 'Not specified'
      };
    }
  },
  methods: {
    goToHome() {
      this.$router.push('/');
    }
  }
};
</script>

<style scoped>
.confirmation {
  width: 100%;
  max-width: 100vw;
  min-height: 100vh;
  margin: 0;
  padding: 20px;
  font-family: 'Inter', sans-serif;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8f9fa;
}

.confirmation-container {
  background: white;
  border-radius: 12px;
  padding: 30px 20px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  box-sizing: border-box;
}

.confirmation-icon {
  width: 80px;
  height: 80px;
  background-color: #e9f9ee;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.confirmation-icon svg {
  color: #10b981;
  width: 40px;
  height: 40px;
}

h1 {
  color: #333;
  margin: 0 0 16px 0;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.3;
}

.booking-details {
  background: #f8f9fa;
  border-radius: 10px;
  padding: 20px 15px;
  margin: 30px 0;
  text-align: left;
  width: 100%;
  box-sizing: border-box;
}

.detail-item {
  display: flex;
  margin-bottom: 12px;
  font-size: 15px;
  flex-wrap: wrap;
  line-height: 1.4;
}

.detail-item:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.detail-label {
  color: #6b7280;
  font-weight: 500;
  min-width: 65px;
  font-size: 14px;
}

.detail-value {
  color: #1f2937;
  font-weight: 600;
}

.confirmation-actions {
  margin-top: 30px;
}

.home-button {
  background: #4a1f7f;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 14px 28px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
  margin: 10px auto 0;
  width: 100%;
  max-width: 220px;
  display: block;
}

.home-button:active {
  background: #3a1966;
  transform: translateY(1px);
}

.confirmation-message {
  color: #666;
  margin: 0 0 30px 0;
  font-size: 16px;
  line-height: 1.5;
  padding: 0 10px;
}

/* Responsive adjustments */
@media (max-width: 480px) {
  .confirmation {
    padding: 16px;
  }
  
  .confirmation-container {
    padding: 25px 16px;
  }
  
  h1 {
    font-size: 22px;
    padding: 0 10px;
  }
  
  .confirmation-message {
    font-size: 15px;
    padding: 0 5px;
  }
  
  .booking-details {
    padding: 16px 12px;
    margin: 25px 0;
  }
  
  .detail-item {
    font-size: 14px;
    margin-bottom: 10px;
  }
  
  .home-button {
    padding: 12px 20px;
    font-size: 15px;
    max-width: 200px;
  }
}

/* Very small devices */
@media (max-width: 360px) {
  h1 {
    font-size: 20px;
  }
  
  .confirmation-message {
    font-size: 14px;
  }
  
  .confirmation-icon {
    width: 70px;
    height: 70px;
  }
  
  .confirmation-icon svg {
    width: 35px;
    height: 35px;
  }
  
  .home-button {
    max-width: 100%;
  }
}

/* Tablet and larger devices */
@media (min-width: 768px) {
  .confirmation {
    max-width: 414px;
    margin: 0 auto;
    min-height: 100vh;
    padding: 2rem;
    background: #f8f9fa;
  }
  
  .confirmation-container {
    border-radius: 20px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    padding: 40px 30px;
  }
}
</style>