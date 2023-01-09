<script>
export default {
  data() {
    return {
      posts: [],
    };
  },
  mounted() {
    fetch("http://localhost:23498/api/posts")
      .then((response) => response.json())
      .then((data) => (this.posts = data))
      .catch((err) => console.log(err.message));
  },
};
</script>

<template>
  <!-- <div v-for="post in posts" :key="post.postId" class="post">
    <div class="card" style="width: 80rem">
      <div class="card-body">
        <h5 class="card-title">{{ post.postTitle }}</h5>
        <p class="card-text">{{ post.postMessage }}</p>
        <p>
          Date:{{ post.postDate }} <br />
          Time {{ post.postTime }}
        </p>
        <a href="#" class="card-link">More info</a>
        <a href="#" class="card-link">Delete</a>
      </div>
    </div>
    <br />
  </div> -->

  <div v-for="post in posts" :key="post.postId" class="post">
    <div class="card">
      <div class="card-body">
        <h5 class="card-title">{{ post.postTitle }}</h5>
        <p class="card-text">
          {{ post.postMessage }}
        </p>
        <p class="card-text">
          <small class="text-muted">Last updated {{ post.postDate }} {{ post.postTime }}</small>
        </p>
        <a href="#" class="card-link">Update</a>
        <a href="#" class="card-link">Delete</a>
      </div>
    </div>
    <br/>
  </div>
</template>

<style>
.card {
  background-color: rgb(255, 255, 255);
  box-shadow: 10px;
}
</style>
