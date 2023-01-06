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
    <h1>Posts</h1>
    <GetAllPosts />
  </main>
</template>
