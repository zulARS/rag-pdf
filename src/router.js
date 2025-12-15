import { createRouter, createWebHistory } from 'vue-router'
// import GoogleLogin from './components/GoogleLogin.vue'
import Dashboard from './components/Dashboard.vue'
import Login from './components/Login.vue'
import Register from './components/Register.vue'
import GoogleLogin from './components/GoogleLogin.vue'
import Home from './components/Home.vue'
import DHome from './dashboard/DHome.vue'
import DArticles from './dashboard/DArticles.vue'
import DCategories from './dashboard/DCategories.vue'
import DSettings from './dashboard/DSettings.vue'

const routes = [
  // { path: '/', component: Home },
  // { path: '/login', component: Login },
  // { path: '/GoogleLogin', component: GoogleLogin },
  // { path: '/register', component: Register },
  // { path: '/dashboard', component: Dashboard, meta: { requiresAuth: true } }
  { path: '/', redirect: '/dashboard' },
  { 
    path: '/dashboard', 
    component: Dashboard,  
    children:[
      {
        path: "",
        name: "dhome",
        component: DHome
      },
       {
        path: "darticles",
        name: "darticles",
        component: DArticles
      },
       {
        path: "dcategories",
        name: "dcategories",
        component: DCategories
      },
       {
        path: "dsettings",
        name: "dsettings",
        component: DSettings
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// router.beforeEach((to, from, next) => {
//   const user = JSON.parse(localStorage.getItem('user'))
//   if (to.path === '/dashboard' && !user) {
//     next('/') // redirect to login if not logged in
//   } else {
//     next() // allow
//   }
// })

router.beforeEach((to, from, next) => {
  // const token = localStorage.getItem("jwt") // your face login token
  const token = localStorage.getItem('authToken')

  if (to.meta.requiresAuth && !token) {
    next('/login')
  } else {
    next()
  }
})


export default router
