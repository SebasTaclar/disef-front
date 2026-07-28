import './assets/main.css'
import '@fortawesome/fontawesome-free/css/all.css'

import { createApp } from 'vue'
import { createHead } from '@unhead/vue/client'
import App from './App.vue'
import router from './router'
import { i18n } from './i18n'

const app = createApp(App)
const head = createHead()

app.use(head)
app.use(router)
app.use(i18n)

app.mount('#app')
