<script>
// import {createApp} from "vue";
// import axios from "axios";
// import VueAxios from "vue-axios";
// createApp.use(VueAxios, axios)

export default {
  name: "Posts",
  data() {
    return {
      posts: [],
    };
  },
  methods: {
    getData() {
      this.axios.get("http://localhost:23498/api/posts").then((result) => {
        console.warn(result);
        this.posts = result.data;
      });
    },
    deletePost(id) {
      this.axios.delete("http://localhost:23498/api/posts/" + id).then(() => {
        this.getData();
      });
    },
  },
  mounted() {
    this.getData();
  },
};
</script>

<template>
  <div v-for="post in posts" :key="post.postId" class="post">
    <div class="card">
      <div class="card-body">
        <h5 class="card-title">{{ post.postTitle }}</h5>
        <p class="card-text">
          {{ post.postMessage }}
        </p>
        <p class="card-text">
          <small class="text-muted"
            >Last updated {{ post.postDate }} {{ post.postTime }}</small
          >
        </p>
        <a href="#" class="card-link">Update</a>
        <a href="#" class="card-link" v-on:click="deletePost(post.postId)"
          >Delete</a
        >
      </div>
    </div>
    <br />
  </div>
</template>

<style>
.card {
  background-color: rgb(255, 255, 255);
  box-shadow: 10px;
}
</style>
