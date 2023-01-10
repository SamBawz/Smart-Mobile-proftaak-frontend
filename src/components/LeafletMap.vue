<template>
    <div id="map"></div>
</template>

<script>
import L from "leaflet"

export default {
    name: "LeafletMap",
    props: {
        
    },
    data() {
        return {
            map: null,
        }
    },
    mounted() {
        this.map = L.map("map", {
            zoomControl: false,
        }).setView([20, 0], 3);

        L.tileLayer(
            "https://api.mapbox.com/styles/v1/mapbox/{id}/tiles/{z}/{x}/{y}?access_token={accessToken}",
            {
                noWrap: false,
                maxZoom: 13,
                minZoom: 2,
                id: "dark-v11",
                TileSize: 512,
                accessToken: "pk.eyJ1Ijoibml0cm9jYXQyMiIsImEiOiJjbGNxN3UyZzMwMTEzM3ZwM2dvc3dodDgyIn0.0I1RpTyggakdU5QIWrMcTA",
            }
        )
            .addTo(this.map);
    }
}
</script>

<style scoped>
#map {
    width: 50vw;
    height: 50vh;
}
</style>