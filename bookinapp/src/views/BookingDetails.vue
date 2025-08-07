<template>
  <div class="booking-details">
    <header class="booking-header">
      <img src="@/assets/back-arrow.png" alt="Back" class="icon back-arrow" @click="goBack" />
      <div class="header-icons">
        <img src="@/assets/search.png" alt="Search" class="icon" @click="handleSearch" />
        <img src="@/assets/menu.png" alt="Menu" class="icon" @click="toggleMenu" />
      </div>
    </header>
    <main class="booking-main-content">
      <div v-if="service">
        <h1 class="booking-title">Book Your Appointment</h1>
        <p class="booking-subtitle">Complete your booking below ✨</p>
        <div class="service-summary-card">
          <span class="service-summary-name">{{ service.name }}</span>
          <span class="service-summary-dot">•</span>
          <span class="service-summary-duration">{{ service.duration }} min</span>
        </div>
        <form class="booking-form" @submit.prevent="submitBooking">
          <div class="form-group floating-label">
            <input id="name" v-model="form.name" type="text" required placeholder=" " class="input-name" />
            <label for="name" class="label-name">Name</label>
          </div>
          <div class="form-group floating-label">
            <input id="phone" v-model="form.phone" type="tel" required placeholder=" " />
            <label for="phone">Phone Number</label>
          </div>
          <div class="form-group floating-label">
            <input id="email" v-model="form.email" type="email" required placeholder=" " class="input-email" />
            <label for="email" class="label-email">Email</label>
          </div>
          <div class="form-row">
            <div class="form-group floating-label">
              <input id="date" v-model="form.date" type="date" required placeholder=" " />
              <label for="date">Date</label>
            </div>
            <div class="form-group floating-label">
              <input id="time" v-model="form.time" type="time" required placeholder=" " />
              <label for="time">Time</label>
            </div>
          </div>
          <button class="submit-btn" type="submit">Book Now</button>
        </form>
      </div>
      <div v-else class="loading">
        Loading service details...
      </div>
    </main>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

// Mock service data - in a real app, this would come from an API
const services = [
  { id: 1, name: 'Haircut', duration: 45, price: 45, emoji: '✂️' },
  { id: 2, name: 'Hair Color', duration: 120, price: 85, emoji: '🎨' },
  { id: 3, name: 'Manicure', duration: 60, price: 35, emoji: '💅' },
  { id: 4, name: 'Pedicure', duration: 75, price: 45, emoji: '👣' },
  { id: 5, name: 'Facial', duration: 90, price: 75, emoji: '✨' },
  { id: 6, name: 'Waxing', duration: 30, price: 40, emoji: '🧖‍♀️' },
];

// Generate available time slots (every 30 minutes from 9 AM to 6 PM)
const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 9; hour < 18; hour++) {
    slots.push(`${hour}:00`);
    if (hour < 17) {
      slots.push(`${hour}:30`);
    }
  }
  return slots;
};

export default {
  name: 'BookingDetails',
  props: {
    serviceId: {
      type: [String, Number],
      required: true
    }
  },
  data() {
    return {
      form: {
        name: '',
        phone: '',
        email: '',
        date: '',
        time: ''
      }
    };
  },
  setup(props) {
    const route = useRoute();
    const router = useRouter();
    
    const service = ref(null);
    const selectedDate = ref(null);
    const selectedTime = ref('');
    const currentWeekStart = ref(new Date());
    const weekDays = ref([]);
    const availableTimes = ref(generateTimeSlots());

    // Generate week days starting from the current week
    const generateWeekDays = () => {
      const days = [];
      const startDate = new Date(currentWeekStart.value);
      
      for (let i = 0; i < 7; i++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + i);
        
        days.push({
          date,
          name: date.toLocaleDateString('en-US', { weekday: 'short' }),
          number: date.getDate()
        });
      }
      
      return days;
    };

    // Check if two dates are the same day
    const isSameDay = (date1, date2) => {
      if (!date1 || !date2) return false;
      return date1.toDateString() === date2.toDateString();
    };

    // Navigation between weeks
    const previousWeek = () => {
      const newDate = new Date(currentWeekStart.value);
      newDate.setDate(newDate.getDate() - 7);
      currentWeekStart.value = newDate;
      weekDays.value = generateWeekDays();
    };

    const nextWeek = () => {
      const newDate = new Date(currentWeekStart.value);
      newDate.setDate(newDate.getDate() + 7);
      currentWeekStart.value = newDate;
      weekDays.value = generateWeekDays();
    };

    // Select a date
    const selectDate = (date) => {
      selectedDate.value = date;
      selectedTime.value = ''; // Reset time when date changes
    };

    // Select a time
    const selectTime = (time) => {
      selectedTime.value = time;
    };

    // Confirm booking
    const confirmBooking = () => {
      if (selectedDate.value && selectedTime.value) {
        // In a real app, you would save the booking to a database here
        console.log('Booking confirmed:', {
          service: service.value.name,
          date: selectedDate.value.toDateString(),
          time: selectedTime.value
        });
        
        // Navigate to confirmation page
        router.push({ 
          name: 'Confirmation',
          query: { 
            service: service.value.name,
            date: selectedDate.value.toISOString().split('T')[0],
            time: selectedTime.value
          }
        });
      }
    };

    // Initialize component
    onMounted(() => {
      // Find the service by ID from the URL
      const foundService = services.find(s => s.id === parseInt(props.serviceId));
      if (foundService) {
        service.value = foundService;
        // Set initial week days
        weekDays.value = generateWeekDays();
        // Set today as default selected date
        selectDate(new Date());
      } else {
        // Redirect to services if service not found
        router.push({ name: 'Services' });
      }
    });

    const goBack = () => {
      router.back();
    };

    const handleSearch = () => {
      // Placeholder for search logic
      console.log('Search clicked');
    };

    const toggleMenu = () => {
      // Placeholder for menu logic
      console.log('Menu clicked');
    };

    const submitBooking = () => {
      console.log('submitBooking called');
      // Get the form data from the template bindings
      const formData = {
        name: document.getElementById('name')?.value || '',
        phone: document.getElementById('phone')?.value || '',
        email: document.getElementById('email')?.value || '',
        date: document.getElementById('date')?.value || '',
        time: document.getElementById('time')?.value || ''
      };
      
      // Get the service name from the service object
      const serviceName = service.value?.name || 'Service';
      console.log('Service name:', serviceName);
      
      // Ensure all required fields are filled
      if (!formData.name || !formData.phone || !formData.email || !formData.date || !formData.time) {
        const missingFields = [];
        if (!formData.name) missingFields.push('name');
        if (!formData.phone) missingFields.push('phone');
        if (!formData.email) missingFields.push('email');
        if (!formData.date) missingFields.push('date');
        if (!formData.time) missingFields.push('time');
        console.log('Missing fields:', missingFields);
        alert('Please fill in all required fields.');
        return;
      }
      
      console.log('Navigating to confirmation page with:', {
        service: serviceName,
        date: formData.date,
        time: formData.time
      });
      
      // Navigate to confirmation page with booking details
      router.push({
        name: 'Confirmation',
        query: {
          service: serviceName,
          date: formData.date,
          time: formData.time
        }
      }).then(() => {
        console.log('Navigation successful');
      }).catch(err => {
        console.error('Navigation error:', err);
      });
    };


    return {
      service,
      selectedDate,
      selectedTime,
      weekDays,
      availableTimes,
      isSameDay,
      previousWeek,
      nextWeek,
      selectDate,
      selectTime,
      confirmBooking,
      goBack,
      handleSearch,
      toggleMenu,
      submitBooking
    };
  }
};
</script>

<style scoped>
/* Style the date and time input icons */
input[type="date"]::-webkit-calendar-picker-indicator,
input[type="time"]::-webkit-calendar-picker-indicator {
  padding: 10px;
  cursor: pointer;
  opacity: 0.8;
  transition: opacity 0.2s;
}

input[type="date"]::-webkit-calendar-picker-indicator:hover,
input[type="time"]::-webkit-calendar-picker-indicator:hover {
  opacity: 1;
}
.booking-details {
  font-family: 'Inter', sans-serif;
  width: 100%;
  max-width: 100vw;
  min-height: 100vh;
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}

.booking-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
  padding: 0 16px;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  position: relative;
}

.back-arrow {
  width: 26px;
  height: 26px;
  cursor: pointer;
}

.header-icons {
  display: flex;
  gap: 18px;
  align-items: center;
}

.icon {
  width: 22px;
  height: 22px;
  cursor: pointer;
  opacity: 0.85;
  transition: opacity 0.2s;
}

.icon:hover {
  opacity: 1;
}

.booking-main-content {
  padding: 32px 20px 24px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.booking-title {
  font-size: 1.6rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 10px;
  text-align: center;
}

.booking-subtitle {
  font-size: 1.05rem;
  color: #888;
  margin-bottom: 28px;
  text-align: center;
  font-weight: 400;
}

.service-summary-card {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: #faf9fa;
  border-radius: 12px;
  padding: 12px 20px;
  margin-bottom: 24px;
  font-size: 1.05rem;
  color: #333;
  font-weight: 500;
}

.service-summary-name {
  font-weight: 600;
  font-size: 1.1rem;
  letter-spacing: 0.01em;
}

.service-summary-dot {
  color: #E8A1A9;
  font-size: 1.2em;
  margin: 0 4px;
}

.service-summary-duration {
  color: #888;
  font-size: 1rem;
  font-weight: 400;
}

.booking-form {
  width: 100%;
  max-width: 340px;
  display: flex;
  flex-direction: column;
  gap: 14px; /* Reduced from 18px */
}

.floating-label {
  position: relative;
  margin-bottom: 0;
  width: 300px;
}

.form-group.floating-label {
  margin-bottom: 14px; /* Reduced from 20px */
}

.floating-label input,
.floating-label input[type="text"],
.floating-label input[type="email"],
.floating-label input[type="tel"],
.floating-label input[type="date"],
.floating-label input[type="time"] {
  width: 300px;
  height: 40px;
  min-width: 0;
  min-height: 0;
  box-sizing: border-box;
  padding-left: 12px;
  border: 1px solid #817E7E;
  background: #f9f6f8;
  border-radius: 12px;
  font-size: 12px;
  transition: border 0.2s, box-shadow 0.2s;
  box-shadow: 0 2px 8px rgba(232,161,169,0.06);
}

.floating-label label {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: #666666; /* Consistent grey color */
  background: transparent;
  font-size: 12px;
  pointer-events: none;
  transition: 0.2s cubic-bezier(.4,0,.2,1);
  z-index: 3;
  line-height: 40px;
}

.floating-label input:focus + label,
.floating-label input:not(:placeholder-shown) + label {
  top: 2px;
  left: 12px;
  font-size: 12px;
  color: #666666; /* Keep grey even when focused or filled */
  background: #fff;
  padding: 0 3px;
  line-height: 1.2;
}

.input-name,
.input-email {
  font-size: 14px !important;
  color: #333333 !important;
}

.label-name,
.label-email,
.floating-label label {
  color: #333333 !important;
  font-size: 14px !important;
}

.submit-btn {
  background: linear-gradient(90deg, #E8A1A9 0%, #ffb6c1 100%);
  color: #fff;
  border: none;
  border-radius: 14px;
  padding: 14px 0; /* Reduced from 16px */
  font-size: 1.1rem; /* Slightly reduced from 1.15rem */
  font-weight: 700;
  cursor: pointer;
  margin-top: 6px; /* Reduced from 10px */
  box-shadow: 0 4px 16px rgba(232,161,169,0.10);
  transition: background 0.2s, transform 0.1s;
  letter-spacing: 0.02em;
}

.submit-btn:active {
  background: linear-gradient(90deg, #d18791 0%, #e8a1a9 100%);
  transform: translateY(1px);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .booking-main-content {
    padding: 20px 16px;
  }
  
  .booking-form {
    max-width: 100%;
    padding: 0 8px;
  }
  
  .floating-label input,
  .floating-label input[type="text"],
  .floating-label input[type="email"],
  .floating-label input[type="tel"],
  .floating-label input[type="date"],
  .floating-label input[type="time"] {
    width: 100%;
  }
  
  .service-summary-card {
    flex-direction: column;
    gap: 6px;
    padding: 12px;
    text-align: center;
  }
  
  .service-summary-dot {
    display: none;
  }
}

/* Small mobile devices */
@media (max-width: 360px) {
  .booking-title {
    font-size: 1.4rem;
  }
  
  .booking-subtitle {
    font-size: 0.95rem;
  }
  
  .booking-header {
    padding: 0 12px;
  }
  
  .back-arrow {
    width: 22px;
    height: 22px;
  }
  
  .header-icons {
    gap: 14px;
  }
  
  .icon {
    width: 20px;
    height: 20px;
  }
  
  .submit-btn {
    padding: 12px 0;
    font-size: 1rem;
  }
}

/* Very small devices */
@media (max-width: 320px) {
  .booking-main-content {
    padding: 16px 12px;
  }
  
  .booking-title {
    font-size: 1.3rem;
  }
  
  .booking-subtitle {
    font-size: 0.9rem;
    margin-bottom: 20px;
  }
  
  .service-summary-card {
    padding: 10px;
    font-size: 0.95rem;
  }
  
  .service-summary-name {
    font-size: 1rem;
  }
  
  .header-icons {
    gap: 12px;
  }
  
  .icon {
    width: 18px;
    height: 18px;
  }
}

/* Tablet and larger devices */
@media (min-width: 768px) {
  .booking-details {
    max-width: 414px;
    margin: 2rem auto;
    min-height: calc(100vh - 4rem);
    border-radius: 40px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    overflow: hidden;
  }
  
  .booking-main-content {
    border-radius: 40px;
  }
}
</style>
