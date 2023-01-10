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
            zoomControl: true,
            zoom: 1,
            zoomAnimation: true,
            fadeAnimation: true,
            markerZoomAnimation: true,
        }).setView([20, 0], 3);

        L.tileLayer(
            "https://api.mapbox.com/styles/v1/{id}/tiles/{z}/{x}/{y}?access_token={accessToken}",
            {
                noWrap: true,
                bounds: [
                    [-90, -180],
                    [90, 180],
                ],
                maxZoom: 13,
                minZoom: 2,
                id: "nitrocat22/cl8489bcw00ja14mprjuvc9pm",
                TileSize: 512,
                accessToken: process.env.VUE_APP_MAPBOX_APIKEY,
            }
        )
            .addTo(this.map);

    }
}
</script>

<style scoped>

</style>