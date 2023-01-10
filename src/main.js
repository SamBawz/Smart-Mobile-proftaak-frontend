// import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

import * as Vue from 'vue' // in Vue 3
import axios from 'axios'
import VueAxios from 'vue-axios'
import './registerServiceWorker'

Vue.createApp(App)
.use(VueAxios, axios)
.use(router).mount("#app");



