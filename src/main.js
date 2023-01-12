// import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { faArrowUpFromBracket, faBell, faCalendarDays, faChevronRight, faEarthEurope, faFileImport, faGear, faLocationDot, faRightFromBracket, faUser, faUserPlus, faUsers } from '@fortawesome/free-solid-svg-icons'

import * as firebase from "firebase";

var config = {
  apiKey: "AIzaSyCrE4wKNAyvTOrZdTEPbjy7BvDqZIGP1o4",
  authDomain: "proftaaks4-e56d5.firebaseapp.com",
  databaseURL: "https://xxx.firebaseio.com",
  projectId: "proftaaks4-e56d5",
  storageBucket: "proftaaks4-e56d5",
  messagingSenderId: "776947114114"
}; // 4. Get Firebase Configuration
firebase.initializeApp(config);

const messaging = firebase.messaging();

messaging.usePublicVapidKey("BM-CUWxdmUwzKmftktY7FlEZ7dw1z8YIko3bciwO6he5Pj51KDpOvZ2i3hLsDnzpMIOLM6lguHnhXOZQ6I66TBI"); // 1. Generate a new key pair

// Request Permission of Notifications
messaging.requestPermission().then(() => {
  console.log('Notification permission granted.');

  // Get Token
  messaging.getToken().then((token) => {
    console.log(token)
  })
}).catch((err) => {
  console.log('Unable to get permission to notify.', err);
});


library.add(faUser)
library.add(faUsers)
library.add(faBell)
library.add(faGear)
library.add(faChevronRight)
library.add(faEarthEurope)
library.add(faLocationDot)
library.add(faCalendarDays)
library.add(faRightFromBracket)
library.add(faFileImport)
library.add(faUserPlus)

import * as Vue from 'vue' // in Vue 3
import axios from 'axios'
import VueAxios from 'vue-axios'

Vue.createApp(App)
.use(VueAxios, axios)
.component("font-awesome-icon", FontAwesomeIcon)
.use(router).mount("#app");



