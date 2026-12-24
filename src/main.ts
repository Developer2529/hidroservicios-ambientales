import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/css/main.css'
import '@fontsource-variable/plus-jakarta-sans'
import { vReveal } from '@/directives/reveal'

const app = createApp(App)

app.use(router)
app.directive('reveal', vReveal)

app.mount('#app')
