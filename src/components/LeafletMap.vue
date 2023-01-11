<template>
    <div id="map"></div>
</template>

<script>
import L from "leaflet"

export default {
    name: "LeafletMap",
    props: {
        posts: []
    },
    data() {
        return {
            map: null,
        }
    },
    mounted() {
        this.map = L.map("map", {
            zoomControl: false,
            maxBounds: [
                //south west
                [50.5, 2.975795],
                //north east
                [53.8, 7.576723]
            ]
        }).setView([52, 5], 7);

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

        //Set all post-markers to map
        this.posts.forEach((post) => {

            //Create default icon
            var defaultIcon = L.icon({
                iconUrl: "src/assets/WitnessMarker.png",
                iconSize: [50, 50],
                iconAnchor: [25, 50],
            });

            //Create big icon
            var bigIcon = L.icon({
                iconUrl: "src/assets/WitnessMarker.png",
                iconSize: [200, 200],
                iconAnchor: [100, 200],
            });

            //Create marker
            let marker = L
                .marker([post.PostLatitude, post.PostLongitude], {
                    icon: defaultIcon,
                })
                .addTo(this.map);

            //Increase icon size on hover of marker and update counter
            marker.on("click", function () {
                marker.setIcon(bigIcon);
                marker.setZIndexOffset(200);
                //that.counter = scrapbook.id;
            });

            //Decrease icon size and close popup if open when not hovering
            marker.on("click", function () {
                marker.setIcon(defaultIcon);
                marker.setZIndexOffset(50);
            });
        });
    }
}
</script>

<style scoped>
#map {
    width: 40vw;
    height: 50vh;
}
</style>