<template>
  <div class="register">
    <h2>Register with Face Authentication</h2>
    <form @submit.prevent="register">
      <div>
        <label>Username:</label>
        <input v-model="form.username" type="text" required>
      </div>
      <div>
        <label>Email:</label>
        <input v-model="form.email" type="email" required>
      </div>
      <div>
        <label>Password:</label>
        <input v-model="form.password" type="password" required>
      </div>
      <div class="camera-section">
        <label>Face Capture:</label>
        <div class="camera-container">
          <video ref="video" width="400" height="300" autoplay playsinline></video>
          <canvas ref="canvas" width="400" height="300" style="display: none;"></canvas>
        </div>
        <div class="camera-controls">
          <button type="button" @click="startCamera" :disabled="cameraActive">Start Camera</button>
          <button type="button" @click="captureImage" :disabled="!cameraActive">Capture Image</button>
          <button type="button" @click="stopCamera" :disabled="!cameraActive">Stop Camera</button>
        </div>
        <div v-if="capturedImage" class="preview">
          <p>✅ Image captured successfully!</p>
        </div>
      </div>
      <button type="submit" :disabled="loading || !capturedImage">
        {{ loading ? 'Registering...' : 'Register' }}
      </button>
    </form>
    <p v-if="message" :class="[error ? 'error' : 'success']">{{ message }}</p>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'Register',
  data() {
    return {
      form: {
        username: '',
        email: '',
        password: '',
        face_descriptor: null
      },
      loading: false,
      message: '',
      error: false,
      stream: null,
      cameraActive: false,
      capturedImage: false
    }
  },
  beforeUnmount() {
    this.stopCamera();
  },
  methods: {
    async startCamera() {
      try {
        // Stop existing stream if any
        if (this.stream) {
          this.stopCamera();
        }

        // Get camera access
        this.stream = await navigator.mediaDevices.getUserMedia({ 
          video: { 
            width: { ideal: 400 },
            height: { ideal: 300 },
            facingMode: 'user' // Use front camera
          },
          audio: false 
        });
        
        this.$refs.video.srcObject = this.stream;
        this.cameraActive = true;
        this.capturedImage = false;
        this.message = 'Camera started. Position your face in the frame and click Capture Image.';
        this.error = false;
        
      } catch (error) {
        console.error('Error accessing camera:', error);
        this.message = 'Cannot access camera. Please check permissions and make sure you are using HTTPS.';
        this.error = true;
      }
    },
    
    stopCamera() {
      if (this.stream) {
        this.stream.getTracks().forEach(track => {
          track.stop();
        });
        this.stream = null;
      }
      this.cameraActive = false;
      if (this.$refs.video) {
        this.$refs.video.srcObject = null;
      }
    },
    
    captureImage() {
      if (!this.cameraActive) {
        this.message = 'Please start the camera first';
        this.error = true;
        return;
      }

      const canvas = this.$refs.canvas;
      const video = this.$refs.video;
      const context = canvas.getContext('2d');
      
      // Draw current video frame to canvas
      context.drawImage(video, 0, 0, 400, 300);
      
      // Convert canvas to blob and create file
      canvas.toBlob((blob) => {
        this.form.face_descriptor = new File([blob], 'face-capture.jpg', { 
          type: 'image/jpeg' 
        });
        this.capturedImage = true;
        this.message = 'Face captured successfully! You can now register.';
        this.error = false;
        
        // Stop camera after capture
        this.stopCamera();
        
      }, 'image/jpeg', 0.8); // 80% quality
    },
  
  async register() {
  if (!this.form.face_descriptor) {
    this.message = 'Please capture your face image first';
    this.error = true;
    return;
  }

  this.loading = true;
  this.message = 'Starting registration...';

  const formData = new FormData();
  formData.append('username', this.form.username);
  formData.append('email', this.form.email);
  formData.append('password', this.form.password);
  formData.append('face_image', this.form.face_descriptor);

  try {
    console.log('Sending registration request to:', 'http://localhost:3000/api/register');
    
    const response = await axios.post('http://localhost:3000/api/register', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      withCredentials: false, // Set to false for simple CORS requests
      timeout: 30000
    });

    console.log('Registration successful:', response.data);
    
    this.message = response.data.message + ' Redirecting to login...';
    this.error = false;
    
    setTimeout(() => {
      this.$router.push('/login');
    }, 2000);

  } catch (error) {
    console.error('Registration error details:', error);
    
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
      this.message = 'Network error. Check if server is running and CORS is configured.';
    } else if (error.response) {
      this.message = error.response.data?.error || `Server error: ${error.response.status}`;
    } else if (error.request) {
      this.message = 'No response from server. Check if backend is running on port 3000.';
    } else {
      this.message = error.message || 'Registration failed';
    }
    
    this.error = true;
  } finally {
    this.loading = false;
  }
}
  
  }
}
</script>

<style scoped>
.register {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
}

form div {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
  color: #333;
}

input {
  width: 100%;
  padding: 10px;
  border: 2px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 0.3s;
}

input:focus {
  outline: none;
  border-color: #42b983;
}

.camera-section {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  border: 2px dashed #ddd;
}

.camera-container {
  text-align: center;
  margin: 15px 0;
}

video {
  border: 2px solid #42b983;
  border-radius: 8px;
  background: #000;
}

.camera-controls {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin: 15px 0;
}

button {
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
}

button:not(:disabled) {
  background-color: #42b983;
  color: white;
}

button:disabled {
  background-color: #ccc;
  color: #666;
  cursor: not-allowed;
}

button:not(:disabled):hover {
  background-color: #3aa876;
  transform: translateY(-1px);
}

button[type="submit"] {
  width: 100%;
  padding: 15px;
  font-size: 16px;
  margin-top: 20px;
}

.preview {
  text-align: center;
  padding: 10px;
  background: #d4edda;
  border: 1px solid #c3e6cb;
  border-radius: 4px;
  color: #155724;
}

.success {
  color: #155724;
  background: #d4edda;
  padding: 12px;
  border-radius: 6px;
  text-align: center;
  margin-top: 15px;
}

.error {
  color: #721c24;
  background: #f8d7da;
  padding: 12px;
  border-radius: 6px;
  text-align: center;
  margin-top: 15px;
}
</style>