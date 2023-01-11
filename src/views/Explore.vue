<template>
  <div>
    <LeafletMap :posts="this.posts"/>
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
        {
          PostId: 0,
          PostTitle: "Kat vast in boom",
          PostMessage: "Er zat gisteren nacht een kat vast in de boom",
          PostDate: "12/02/2023",
          PostTime: "14:04:32",
          PostLatitude: 51.566617,
          PostLongitude: 5.373532,
        },
        {
          PostId: 1,
          PostTitle: "Man kruipt in riool",
          PostMessage: "Man kruipt achter zijn hondje aan die het riool in gerend is",
          PostDate: "06/11/2022",
          PostTime: "11:34:21",
          PostLatitude: 51.449914,
          PostLongitude: 5.467876,
        },
        {
          PostId: 2,
          PostTitle: "Hond vast in boom",
          PostMessage: "Er zat gisteren nacht een hond vast in de boom",
          PostDate: "25/06/2022",
          PostTime: "17:32:56",
          PostLatitude: 51.693156,
          PostLongitude: 5.306246,
        },
        {
          PostId: 3,
          PostTitle: "Boom vast in kat",
          PostMessage: "Er zat gisteren nacht een boom vast in de kat",
          PostDate: "11/09/2022",
          PostTime: "20:36:22",
          PostLatitude: 51.562488,
          PostLongitude: 5.092091,
        },
        {
          PostId: 4,
          PostTitle: "Boom vast in boom",
          PostMessage: "Er zat vanochtend een boom vast in de boom, hoe dan?!?!?!",
          PostDate: "06/01/2023",
          PostTime: "08:18:58",
          PostLatitude: 51.550663,
          PostLongitude: 5.303619,
        },
      ],
      selectedId: -1
    }
  }
}
</script>
<style scoped>
  
</style>
