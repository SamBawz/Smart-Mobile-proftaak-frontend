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
  <div v-for="post in posts" :key="post.postId" class="post">
    <table>
      <tr>
        <th>Titel</th>
        <th>Message</th>
        <th>Date</th>
        <th>Time</th>
      </tr>
      <tr>
        <td>{{ post.postTitle }}</td>
        <td>{{ post.postMessage }}</td>
        <td>{{ post.postDate }}</td>
        <td>{{ post.postTime }}</td>
      </tr>
    </table>
  </div>
</template>
