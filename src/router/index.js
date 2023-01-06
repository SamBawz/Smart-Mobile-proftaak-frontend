import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import Explore from "../views/Explore.vue";
import Chats from "../views/Chats.vue";
import Posts from "../views/Posts.vue";
import Settings from "../views/Settings.vue";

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
    {
      path: "/settings",
      component: Settings,
    },
  ],
});

export default router;
