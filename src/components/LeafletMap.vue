<template>
    <div id="map"></div>
</template>

<script>
import L from "leaflet"

export default {
    name: "LeafletMap",
    props: {    
        selectedId: Number,
    },
    data() {
        return {
            posts: [],
            map: null,
            markers: [],
        }
    },
    methods: {
        //change marker's icon according to the selected post's id
        setMarkerIcon() {
            var defaultIcon = L.icon({
                iconUrl: "src/assets/WitnessMarker.png",
                iconSize: [50, 50],
                iconAnchor: [25, 50],
            });

            var highlightIcon = L.icon({
                iconUrl: "src/assets/WitnessMarker.png",
                iconSize: [200, 200],
                iconAnchor: [100, 200],
            });

            this.markers.forEach((item) => {
                if (item[1].postId != this.selectedId) {
                    item[0].setIcon(defaultIcon)
                }
                else {
                    item[0].setIcon(highlightIcon);
                    this.map.setView([item[1].postLatitude, item[1].postLongitude]);
                }
            });
        },
        //Update the map's view according to users location
        updateMap() {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        this.map.setView(
                            [position.coords.latitude, position.coords.longitude],
                            10
                        );
                    },
                    (error) => {
                        console.log(error.message);
                    }
                );
            } else {
                console.log("Your browser doesn't support the geolocation API");
            }
        },

    },
    //Watch for change in selected post's id
    watch: {
        selectedId: function () {
            this.setMarkerIcon()
        }
    },
    mounted() {
        var that = this;

        this.axios
            .get("http://localhost:23498/api/posts")
            .then((result) => {
                // console.warn(result);
                this.posts = result.data;
                console.log(result);

                //send loaded posts to parent
                that.$emit('postsLoaded', this.posts)
                
                //Set up leaflet map
                this.map = L.map("map", {
                    zoomControl: false,
                    maxBounds: [
                        //south west
                        [50.5, 2.975795],
                        //north east
                        [53.8, 7.576723]
                    ]
                }).setView([52, 5], 7);

                //Set up tilelayer using mapbox
                L.tileLayer(
                    "https://api.mapbox.com/styles/v1/{id}/tiles/{z}/{x}/{y}?access_token={accessToken}",
                    {
                        noWrap: false,
                        maxZoom: 18,
                        minZoom: 7,
                        id: "nitrocat22/cl8489bcw00ja14mprjuvc9pm",
                        TileSize: 512,
                        accessToken: "pk.eyJ1Ijoibml0cm9jYXQyMiIsImEiOiJjbGNxN3UyZzMwMTEzM3ZwM2dvc3dodDgyIn0.0I1RpTyggakdU5QIWrMcTA",
                    }
                )
                    .addTo(this.map);

                //Set all post-markers in list and add to map
                this.posts.forEach((post) => {

                    //Create defaultmarker icon
                    var defaultIcon = L.icon({
                        iconUrl: "src/assets/WitnessMarker.png",
                        iconSize: [50, 50],
                        iconAnchor: [25, 50],
                    });

                    //Create marker
                    let marker = L
                        .marker([post.postLatitude, post.postLongitude], {
                            icon: defaultIcon,
                        });

                    //Add marker to marker list with it's post
                    this.markers.push([marker, post]);

                    //sent selected post's id to parent
                    marker.on("click", function () {
                        that.$emit('markerClick', post.postId)
                    });

                    //Set marker on map
                    marker.addTo(this.map);
                });

                this.updateMap();
            });
    }
}
</script>

<style scoped>
#map {
    border-radius: 25px;
    height: 100%;
    width: 100%;
}
</style>