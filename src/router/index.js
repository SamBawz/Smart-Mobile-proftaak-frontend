import { createRouter, createWebHistory } from "vue-router";
import Explore from "../views/Explore.vue";
import Chats from "../views/Chats.vue";
import Posts from "../views/Posts.vue";
import Settings from "../views/Settings.vue";
import ChatMessages from "../views/ChatMessages.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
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
    {
      path: "/chatMessages",
      component: ChatMessages,
    }
  ],
});

export default router;
