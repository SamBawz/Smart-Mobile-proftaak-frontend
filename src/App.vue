<script>
import VueSidebarMenuAkahon from "vue-sidebar-menu-akahon";

export default {
  name: "SideBar.vue",
  components: { VueSidebarMenuAkahon },
  data() {
    return {};
  },
};
</script>

<template>
  <div id="app">
    <VueSidebarMenuAkahon />
    <router-view />
  </div>
</template>
