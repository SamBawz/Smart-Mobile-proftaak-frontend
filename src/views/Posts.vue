<script>
import GetAllPosts from "../components/GetAllPosts.vue";
export default {
  name: "Posts",
  components: {
    GetAllPosts,
  },
};
</script>

<template>
  <main id="posts">
    <h1>News</h1>
    <GetAllPosts />
  </main>
</template>
