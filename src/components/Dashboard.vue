<template>
  <div class="container">
    <div class="dashboard">
      <div class="left-section">
        <h1>Dashboard</h1>
        <div class="nav">
          <div><img src="../assets/images/dashboard.png" alt=""><router-link to="/dashboard">Home</router-link> </div>
          <div><img src="../assets/images/articles.png" alt=""><router-link to="/dashboard/darticles">Articles</router-link> </div>
          <div><img src="../assets/images/categories.png" alt=""><router-link to="/dashboard/dcategories">Categories</router-link> </div>
          <div><img src="../assets/images/setting.png" alt=""><router-link to="/dashboard/dsettings">Settings</router-link> </div>
        </div>
      </div><!-- left section -->
      <div class="right-section">
        <router-view></router-view>
        <!-- <div v-if="user" class="user-info">
          <p>Welcome, <strong>{{ user.username }}</strong>!</p>
          <p>Email: {{ user.email }}</p>
          <button @click="logout" class="logout-btn">Logout</button>
        </div> -->
      </div><!-- right section -->
    </div><!-- dashboard -->
  </div><!-- container -->
</template>

<script>
import axios from 'axios';

export default {
  name: 'Dashboard',
  data() {
    return {
      user: null
    }
  },
  mounted() {
    this.loadUserData();
    this.fetchDashboardData();
  },
  methods: {
    loadUserData() {
      const userData = localStorage.getItem('user');
      if (userData) {
        this.user = JSON.parse(userData);
      }
    },
    async fetchDashboardData() {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.get('/dashboard', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        console.log('Dashboard data:', response.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        if (error.response?.status === 401) {
          this.logout();
        }
      }
    },
    logout() {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      this.$router.push('/login');
    }
  }
}
</script>

<style scoped>

.container {
  width: 100%;
  max-width: 1200px;
  margin: 40px auto;
  border-radius: 12px;
  box-shadow: 0px 4px 18px 4px rgba(126, 126, 126, 0.349);
}

.dashboard{
  display: grid;
  grid-template-columns: 1fr 3fr;
  gap: 10px;
}

.left-section{
  padding-top: 20px;
  padding-left: 30px;
  padding-bottom: 20px;
  background-color: #ffffff;
  border-top-left-radius: 12px;
  border-bottom-left-radius: 12px;
}

.left-section h1{
  font-size: 20px;
  font-weight: 700;
}

.nav{
  margin-top: 35px;
}

.nav div{
  display: flex;
  margin-bottom: 28px;
  font-size: 16px;
  font-weight: 500;
  align-items: center;
}

.nav img{
  height: 25px;
  padding-right: 18px;
}

.right-section{
  padding-top: 20px;
  padding-left: 30px;
  padding-right: 30px;
  padding-bottom: 20px;
  background-color: #f1f1f179;
  border-top-right-radius: 12px;
  border-bottom-right-radius: 12px;
  box-shadow: 0px 0px 5px rgba(0, 0, 0, 0.1);
}

.user-info {
  background-color: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.logout-btn {
  padding: 10px 20px;
  background-color: #ff4757;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.logout-btn:hover {
  background-color: #ff3742;
}
</style>