<template>
  <div class="login-page">
    <!-- Left side (e.g., Google login) -->
    <div class="login-side left-side">
      <GoogleLogin/>
    </div>

    <!-- Right side (e.g., Face Auth) -->
    <div class="login-side right-side">
      <LoginPage/>
    </div>
  </div>
</template>

<script>
import GoogleLogin from './GoogleLogin.vue'
import LoginPage from './Login.vue'

export default {
  components: {
    GoogleLogin, 
    LoginPage
  }
}
</script>

<style scoped>
.login-page {
  display: flex;
  min-height: 100vh;
  background: #f0f2f5; /* light overall background */
  font-family: 'Poppins', sans-serif;
}

.login-side {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  transition: all 0.3s ease;
}

/* Left side styling - lighter gradient */
.left-side {
  background: linear-gradient(135deg, #a8edea, #fed6e3); /* soft pastel gradient */
  color: #333;
}

/* Right side styling */
.right-side {
  background: #fff;
  color: #333;
  box-shadow: -5px 0 15px rgba(0, 0, 0, 0.1);
}

/* Responsive for mobile */
@media (max-width: 768px) {
  .login-page {
    flex-direction: column;
  }
  .right-side {
    box-shadow: none;
  }
}
</style>
