<script>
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
        // console.warn(result);
        this.posts = result.data;
      });
    },
    deletePost(id) {
      if (confirm("Do you really want to delete this post?")) {
        this.axios.delete("http://localhost:23498/api/posts/" + id).then(() => {
          this.getData();
        });
      }
    },
    createPost() {
      this.axios
        .post("http://localhost:23498/api/posts/", {
          postTitle: "Titel 1",
          postMessage: "Message 1",
          postDate: "12/01/2023",
          postTime: "12:00",
        })
        .then(function (response) {
          console.log(response);
        })
        .catch(function (error) {
          console.log(error);
        });
    },
  },
  mounted() {
    this.getData();
  },
};
</script>

<template>
  <button class="text-primary" v-on:click="createPost()">Create post</button>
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
        <a
          href="#"
          class="card-link text-danger"
          v-on:click="deletePost(post.postId)"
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

.btn-primary {
  margin-bottom:20px;
}
</style>
