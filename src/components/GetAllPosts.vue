<script>
export default {
  name: "Posts",
  data() {
    return {
      postById: [],
      posts: [],
    };
  },
  methods: {
    getData() {
      this.axios.get("http://localhost:23498/api/posts").then((result) => {
        this.posts = result.data;
        // console.warn(result);
      });
    },
    getPostById(id) {
      this.axios
        .get("http://localhost:23498/api/posts/" + id)
        .then((result) => {
          // console.warn(result);
          this.postById = result.data;
          console.log(result);
        });
    },
    updatePost(id) {
      let datenow = new Date(Date.now()).toLocaleString().split(",")[0];
      let d = new Date();
      let timenow = d.toTimeString();
      timenow = timenow.split(" ")[0];

      this.axios
        .put("http://localhost:23498/api/posts", {
          postId: this.postById.postId,
          postTitle: this.newTitle,
          postMessage: this.newMessage,
          postDate: datenow,
          postTime: timenow,
          postLatitude: this.newLatitude,
          postLongitude: this.newLongitude,
          postLocationName: this.newLocationName,
        })
        .then((res) => res.data)
        .then((data) => {
          this.getData();
          console.log(data);
        })
        .catch((err) => {
          console.log(err);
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
      let datenow = new Date(Date.now()).toLocaleString().split(",")[0];
      let d = new Date();
      let timenow = d.toTimeString();
      timenow = timenow.split(" ")[0];

      this.axios
        .post("http://localhost:23498/api/posts/", {
          postTitle: this.title,
          postMessage: this.message,
          postLocationName: this.location,
          postLatitude: this.latitude,
          postLongitude: this.longitude,
          postDate: datenow,
          postTime: timenow,
        })
        .then(function (response) {
          console.log(response);
        })
        .then(() => {
          this.getData();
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
  <!-- Create posts form -->
  <button
    type="button"
    class="btn btn-primary"
    data-toggle="modal"
    data-target="#exampleModal"
    data-whatever="@getbootstrap"
  >
    Create news post
  </button>

  <div
    class="modal fade"
    id="exampleModal"
    tabindex="-1"
    role="dialog"
    aria-labelledby="exampleModalLabel"
    aria-hidden="true"
  >
    <div class="modal-dialog" role="document">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="exampleModalLabel">New post</h5>
          <button
            type="button"
            class="close"
            data-dismiss="modal"
            aria-label="Close"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <div class="modal-body">
          <form>
            <div class="form-group">
              <label for="recipient-name" class="col-form-label">Title:</label>
              <input
                type="text"
                placeholder="title"
                v-model="title"
                class="form-control"
                id="recipient-name"
              />
            </div>
            <div class="form-group">
              <label for="message-text" class="col-form-label">Message:</label>
              <textarea
                class="form-control"
                id="message-text"
                placeholder="message"
                v-model="message"
              ></textarea>
            </div>
            <div class="form-group">
              <label for="recipient-location" class="col-form-label"
                >Location:</label
              >
              <input
                type="text"
                placeholder="location"
                v-model="location"
                class="form-control"
                id="recipient-location"
              />
            </div>

            <div class="form-group">
              <label for="recipient-latitude" class="col-form-label"
                >Latitude:</label
              >
              <input
                type="text"
                placeholder="latitude"
                v-model="latitude"
                class="form-control"
                id="recipient-latitude"
              />
            </div>

            <div class="form-group">
              <label for="recipient-longitude" class="col-form-label"
                >Longitude:</label
              >
              <input
                type="text"
                placeholder="longitude"
                v-model="longitude"
                class="form-control"
                id="recipient-longitude"
              />
            </div>
          </form>
        </div>
        <div class="modal-footer">
          <button
            type="button"
            class="btn btn-primary"
            v-on:click="createPost()"
            v-on:submit.prevent="onSubmit"
            data-dismiss="modal"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  </div>
  <!-- End of create post -->

  <!-- Posts -->
  <div v-for="post in posts" :key="post.postId" class="post">
    <div class="card" id="border-styling">
      <div class="card-body">
        <h5 class="card-title">{{ post.postTitle }}</h5>
        <p class="card-text">
          {{ post.postMessage }}
        </p>
        <p class="card-text">
          <small class="text-muted"
            >Last updated {{ post.postDate }} {{ post.postTime }},
            {{ post.postLocationName }}</small
          >
        </p>

        <!-- Update posts form -->
        <a
          href="#"
          class="text-success"
          data-toggle="modal"
          data-target=".bd-example-modal-lg"
          v-on:click="getPostById(post.postId)"
        >
          Update
        </a>

        <div
          class="modal fade bd-example-modal-lg"
          tabindex="-1"
          role="dialog"
          aria-labelledby="test"
          aria-hidden="true"
        >
          <div class="modal-dialog modal-lg">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Update post</h5>
                <button
                  type="button"
                  class="close"
                  data-dismiss="modal"
                  aria-label="Close"
                >
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>
              <div class="modal-body">
                <form>
                  <div class="form-group">
                    <label for="recipient-name" class="col-form-label"
                      >ID: {{ postById.postId }}</label
                    >
                  </div>

                  <div class="form-group">
                    <label for="recipient-name" class="col-form-label"
                      >Title: </label
                    >
                    <input
                      type="text"
                      :placeholder=postById.postTitle
                      v-model="newTitle"
                      class="form-control"
                      id="recipient-name"
                    />
                  </div>
                  <div class="form-group">
                    <label for="message-text" class="col-form-label"
                      >Message:</label
                    >
                    <textarea
                      class="form-control"
                      id="message-text"
                      :placeholder=postById.postMessage
                      v-model="newMessage"
                    ></textarea>
                  </div>

                  <div class="form-group">
                    <label for="recipient-location" class="col-form-label"
                      >Location:</label
                    >
                    <input
                      type="text"
                      v-model="newLocationName"
                      :placeholder=postById.postLocationName
                      class="form-control"
                      id="recipient-location"
                    />
                  </div>

                  <div class="form-group">
                    <label for="recipient-latitude" class="col-form-label"
                      >Latitude:</label
                    >
                    <input
                      type="text"
                      v-model="newLatitude"
                      class="form-control"
                      id="recipient-latitude"
                    />
                  </div>

                  <div class="form-group">
                    <label for="recipient-longitude" class="col-form-label"
                      >Longitude:</label
                    >
                    <input
                      type="text"
                      v-model="newLongitude"
                      class="form-control"
                      id="recipient-longitude"
                    />
                  </div>
                </form>
              </div>
              <div class="modal-footer">
                <button
                  type="button"
                  class="btn btn-primary"
                  v-on:click="updatePost(post.postId)"
                  v-on:submit.prevent="onSubmit"
                  data-dismiss="modal"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
        <!-- End of update posts form -->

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
  margin-bottom: 20px;
}

#border-styling {
  box-shadow: 4px 4px 10px 2px rgba(0, 0, 0, 0.15);
  border-radius: 25px;
}

.modal-content {
  box-shadow: 4px 4px 10px 2px rgba(0, 0, 0, 0.15);
  border-radius: 25px;
}
</style>
