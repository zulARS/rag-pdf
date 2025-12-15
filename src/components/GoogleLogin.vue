<template>
  <div>
    <div id="googleBtn" class="google-button"></div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const router = useRouter()
const GOOGLE_CLIENT_ID = "805743367998-kk3upaq1ukiphu051k5dtem3sqsb716b.apps.googleusercontent.com"

onMounted(() => {
  google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID,
    callback: handleCredentialResponse
  })

  google.accounts.id.renderButton(
    document.getElementById("googleBtn"),
    { 
      theme: "outline", 
      size: "large", 
      type: "standard" 
    }
  )
})

async function handleCredentialResponse(response) {
  try {
    const res = await axios.post("http://localhost:3000/auth/google", {
      token: response.credential
    })

    localStorage.setItem('user', JSON.stringify(res.data))
    console.log("LOGIN SUCCESS:", res.data)

    router.push('/dashboard')
  } catch (err) {
    console.error(err)
    alert("Login failed: " + err.response?.data || err.message)
  }
}
</script>

<style scoped>
.google-button{
  width: 300px !important; 
}
.google-button > div {
  width: 300px !important;   /* make it wider */
  height: 60px !important;   /* make it taller */
  font-size: 18px !important; /* bigger text */
}
</style>
