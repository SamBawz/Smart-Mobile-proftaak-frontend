<script>
import NavBar from "./components/NavBar.vue";
import SideBar from "./components/SideBar.vue";

export default {
  components: {
    NavBar,
    SideBar,
  },
};
</script>

<template>
  <div id="app">
    <NavBar />
    <SideBar />
    <router-view />
  </div>
</template>

<style>
#app {
  background-color: rgb(229, 229, 229);
}

h1 {
  color: black;
  text-align: center;
}

:root {
  background-color: rgb(229, 229, 229);
}

nav {
  padding: 30px;
  text-decoration: none;
}

nav a {
  font-weight: bold;
  color: grey;
  text-decoration: none;
}

nav a.router-link-exact-active {
  color: white;
  text-decoration: none;
}
</style>
