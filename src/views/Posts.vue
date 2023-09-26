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

<style>
h1 {
    font-family: 'Poppins';
    font-style: normal;
    font-weight: 700;
    font-size: 50px;
    line-height: 75px;
    color: #000000;
    margin-bottom: 2vh;
  }

</style>
