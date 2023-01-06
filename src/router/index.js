import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import Explore from "../views/Explore.vue";
import Chats from "../views/Chats.vue";
import Posts from "../views/Posts.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      component: Home,
    },
    {
      path: "/explore",
      component: Explore,
    },
    {
      path: "/posts",
      component: Posts,
    },
    {
      path: "/chats",
      component: Chats,
    },
  ],
});

export default router;
