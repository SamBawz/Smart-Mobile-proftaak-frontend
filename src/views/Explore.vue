<template>
  <div id="container">
    <h1>Explore</h1>
    <div id="mapContainer">
      <LeafletMap @markerClick="updateSelectedId" :posts="this.posts" :selectedId="this.selectedId" />
    </div>
    <div id="filterContainer">
      <div id="miniPostsContainer">
        <div v-for="post in this.posts" :key="post.postId">
          <div id="miniPostContainer" v-if="this.selectedId != post.postId" @click="this.selectedId = post.postId">
            <h5>{{ post.postTitle }}</h5>
            <h6>{{ post.postLocationName }}</h6>
          </div>
          <div v-else>
            <div id="activeMiniPostContainer">
              <h5>{{ post.postTitle }}</h5>
              <h6>{{ post.postLocationName }}</h6>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div id="postContainer">
      <div id="post" v-if="this.selectedId > -1">
        <div v-for="post in this.posts">
          <h3 id="postTitle" v-if="post.postId == this.selectedId">{{ post.postTitle }}</h3>
          <h3 id="postDescription" v-if="post.postId == this.selectedId">{{ post.postMessage }}</h3>
          <h3 id="postDate" v-if="post.postId == this.selectedId">{{ post.postDate }} - {{ post.postTime }}</h3>
        </div>
      </div>
      <h2 id="noPostTitle" v-else>No post selected...</h2>
    </div>
  </div>
</template>

<script>
import LeafletMap from "../components/LeafletMap.vue"
export default {
  components: {
    LeafletMap,
  },
  data() {
    return {
      posts: [
        // {
        //   PostId: 0,
        //   PostTitle: "Kat vast in boom",
        //   PostMessage: "Er zat gisteren nacht een kat vast in de boom",
        //   PostDate: "12/02/2023",
        //   PostTime: "14:04:32",
        //   PostLatitude: 51.566617,
        //   PostLongitude: 5.373532,
        //   PostLocationName: "Liempde"
        // },
        // {
        //   PostId: 1,
        //   PostTitle: "Man kruipt in riool",
        //   PostMessage: "Man kruipt achter zijn hondje aan die het riool in gerend is",
        //   PostDate: "06/11/2022",
        //   PostTime: "11:34:21",
        //   PostLatitude: 51.449914,
        //   PostLongitude: 5.467876,
        //   PostLocationName: "Eindhoven"
        // },
        // {
        //   PostId: 2,
        //   PostTitle: "Hond vast in boom",
        //   PostMessage: "Er zat gisteren nacht een hond vast in de boom",
        //   PostDate: "25/06/2022",
        //   PostTime: "17:32:56",
        //   PostLatitude: 51.693156,
        //   PostLongitude: 5.306246,
        //   PostLocationName: "'s-Hertogenbosch"
        // },
        // {
        //   PostId: 3,
        //   PostTitle: "Boom vast in kat",
        //   PostMessage: "Er zat gisteren nacht een boom vast in de kat",
        //   PostDate: "11/09/2022",
        //   PostTime: "20:36:22",
        //   PostLatitude: 51.562488,
        //   PostLongitude: 5.092091,
        //   PostLocationName: "Tilburg"
        // },
        // {
        //   PostId: 4,
        //   PostTitle: "Boom vast in boom",
        //   PostMessage: "Er zat vanochtend een boom vast in de boom, hoe dan?!?!?!",
        //   PostDate: "06/01/2023",
        //   PostTime: "08:18:58",
        //   PostLatitude: 51.550663,
        //   PostLongitude: 5.303619,
        //   PostLocationName: "Lennisheuvel"
        // },
        // {
        //   PostId: 56,
        //   PostTitle: "iT2 stagair opgesloten",
        //   PostMessage: "Er is een stagair opgesloten om 24/7 te programmeren bij iT2",
        //   PostDate: "10/01/2023",
        //   PostTime: "15:09:05",
        //   PostLatitude: 51.5702828,
        //   PostLongitude: 5.4767145,
        //   PostLocationName: "Sint-oedenrode"
        // },
        // {
        //   PostId: 32,
        //   PostTitle: "Backflip over trein",
        //   PostMessage: "Een man deed vanmorgen een backflip over de IC naar Zwolle!",
        //   PostDate: "13/01/2023",
        //   PostTime: "13:03:53",
        //   PostLatitude: 51.443290,
        //   PostLongitude: 5.480499,
        //   PostLocationName: "Eindhoven"
        // },
      ],
      selectedId: -1
    }
  },
  methods: {
    updateSelectedId(id) {
      this.selectedId = id;
    },
    getAllPosts() {
      this.axios.get("http://localhost:23498/api/posts").then((result) => {
        // console.warn(result);
        this.posts = result.data;
        console.log(result);
      });
    },
  },
  async created(){
    this.posts = await this.getAllPosts();
  }
}
</script>

<style scoped>
@media only screen and (min-width: 1201px) {
  #container {
    height: 100vh;
    width: 80vw;
    margin: 0;
  }

  #mapContainer {
    background: #FFFFFF;
    box-shadow: 4px 4px 10px 2px rgba(0, 0, 0, 0.15);
    border-radius: 25px;
    height: 90vh;
    width: 40vw;
    margin-top: 5vh;
    margin-right: 5vw;
    margin-bottom: 5vh;
    float: right;
  }

  #filterContainer {
    background: #FFFFFF;
    box-shadow: 4px 4px 10px 2px rgba(0, 0, 0, 0.15);
    border-radius: 25px;
    height: 45vh;
    width: 25vw;
    padding-top: 10px;
    padding-bottom: 10px;

    float: left;
    margin-left: 2.5vw;
    margin-right: 3vw;
  }

  #miniPostsContainer {
    height: 100%;
    width: 96%;
    overflow-y: auto;
  }

  #miniPostContainer {
    background-color: #C39090;
    border-radius: 20px;
    height: 7.5vh;
    margin-left: 1vw;
    margin-right: 1vw;
    margin-bottom: 1vh;
    cursor: pointer;
  }

  #activeMiniPostContainer {
    background-color: #803F3C;
    border-radius: 20px;
    height: 7.5vh;
    margin-left: 1vw;
    margin-right: 1vw;
    margin-bottom: 1vh;
    cursor: pointer;
  }

  h5 {
    color: #FFFFFF;

    padding: 10px;
    margin-right: (100% - 20px);
    margin-bottom: 0px;
  }

  h6 {
    color: #FFFFFF;

    padding-right: 10px;
    float: right;
  }

  /* width */
  ::-webkit-scrollbar {
    width: 10px;
  }

  /* Track */
  ::-webkit-scrollbar-track {
    background: #D9D9D9;
  }

  /* Handle */
  ::-webkit-scrollbar-thumb {
    background: #888;
  }

  #postContainer {
    background: #FFFFFF;
    box-shadow: 4px 4px 10px 2px rgba(0, 0, 0, 0.15);
    border-radius: 25px;
    height: 32vh;
    width: 25vw;

    float: left;
    margin-left: 2.5vw;
    margin-top: 2.5vh;
    margin-right: 3vw;
    position: relative;
  }

  #postTitle {
    padding: 10px;
    font-family: 'Poppins';
    font-style: normal;
    font-weight: 700;
    font-size: 24px;
    line-height: 36px;

    color: #000000;
  }

  #postDescription {
    margin: 10px;
    font-family: 'Poppins';
    font-style: normal;
    font-weight: 500;
    font-size: 20px;
    line-height: 24px;

    color: #000000;
  }

  #postDate {
    margin: 10px;
    font-family: 'Poppins';
    font-style: normal;
    font-weight: 500;
    font-size: 20px;
    line-height: 24px;

    color: #4e4e4e;
    position: absolute;
    bottom: 0;
    right: 0;
  }

  #noPostTitle {
    font: 11;
    padding: 10px;
  }

  h1 {
    font-family: 'Poppins';
    font-style: normal;
    font-weight: 700;
    font-size: 50px;
    line-height: 75px;
    color: #000000;

    float: left;
    margin-left: 5vw;
    margin-top: 5vh;
    margin-right: 15vw;
    margin-bottom: 2vh;
  }
}

/* Design for mobile layout */
@media only screen and (max-width: 1200px) {
  #container {
    height: 100vh;
    width: 100%;
    margin: 0;
    overflow-y: auto;
    overflow-x: hidden;
    position: fixed;
  }

  #mapContainer {
    box-shadow: 4px 4px 10px 2px rgba(0, 0, 0, 0.15);
    border-radius: 25px;
    height: 80%;
    width: 60vw;
    margin-left: max(12.5vw, 100px);
    margin-right: max(5vw, 50px);
  }

  #filterContainer {
    background: #FFFFFF;
    box-shadow: 4px 4px 10px 2px rgba(0, 0, 0, 0.15);
    border-radius: 25px;
    height: 45vh;
    width: 60vw;
    margin-left: max(12.5vw, 100px);
    margin-top: 2.5vh;
    padding-top: 10px;
    padding-bottom: 10px;
  }

  #miniPostsContainer {
    height: 100%;
    width: 96%;
    overflow-y: auto;
  }

  #miniPostContainer {
    background-color: #C39090;
    border-radius: 20px;
    height: 7.5vh;
    margin-left: 1vw;
    margin-right: 1vw;
    margin-bottom: 1vh;
    cursor: pointer;
  }

  #activeMiniPostContainer {
    background-color: #803F3C;
    border-radius: 20px;
    height: 7.5vh;
    margin-left: 1vw;
    margin-right: 1vw;
    margin-bottom: 1vh;
    cursor: pointer;
  }

  h5 {
    color: #FFFFFF;
    font-size: 16px;
    padding: 10px;
    margin-right: (100% - 20px);
    margin-bottom: 0px;
  }

  h6 {
    color: #FFFFFF;
    font-size: 14px;
    padding-right: 10px;
    float: right;
  }

  /* width */
  ::-webkit-scrollbar {
    width: 10px;
  }

  /* Track */
  ::-webkit-scrollbar-track {
    background: #D9D9D9;
  }

  /* Handle */
  ::-webkit-scrollbar-thumb {
    background: #888;
  }

  #postContainer {
    background: #FFFFFF;
    box-shadow: 4px 4px 10px 2px rgba(0, 0, 0, 0.15);
    border-radius: 25px;
    height: 32vh;
    width: 60vw;
    margin-left: max(12.5vw, 100px);
    margin-bottom: 2.5vh;
    margin-top: 2.5vh;
    position: relative;
  }

  #postTitle {
    padding: 10px;
    font-family: 'Poppins';
    font-style: normal;
    font-weight: 700;
    font-size: 18px;
    line-height: 36px;

    color: #000000;
  }

  #postDescription {
    margin: 10px;
    font-family: 'Poppins';
    font-style: normal;
    font-weight: 500;
    font-size: 14px;
    line-height: 24px;

    color: #000000;
  }

  #postDate {
    margin: 10px;
    font-family: 'Poppins';
    font-style: normal;
    font-weight: 500;
    font-size: 12px;
    line-height: 24px;

    color: #4e4e4e;
    position: absolute;
    bottom: 0;
    right: 0;
  }

  #noPostTitle {
    font: 11;
    padding: 10px;
  }

  h1 {
    font-family: 'Poppins';
    font-style: normal;
    font-weight: 700;
    font-size: 50px;
    line-height: 75px;
    color: #000000;

    margin-left: max(12.5vw, 100px);
    margin-top: 5vh;
    margin-bottom: 2vh;
  }
}
</style>
