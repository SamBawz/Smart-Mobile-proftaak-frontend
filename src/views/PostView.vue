<script>
import CardPost from "../components/CardPost.vue";

export default {
  components: {
    CardPost,
  },
};
</script>

<template>
  <div class="post">
    <h1>Posts</h1>

    <div class="card-post">
      <CardPost />
    </div>
  </div>
</template>

<style>
.card-post {
  margin: 20px;
}
</style>
