<template>
<div class="practice-cesium practice-07">
    <div id="cesiumContainer" class="cesium-container"></div>
</div>
</template>

<script>
import { onMounted, onUnmounted } from 'vue';
import * as Cesium from 'cesium';
import 'cesium/Build/Cesium/Widgets/widgets.css';
import { cesiumToken } from '@/assets/js/Cesium';

export default {
    name: 'practice-07',
    setup() {

        //■■■  Cesium  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        Cesium.Ion.defaultAccessToken = cesiumToken;
        const createCesiumViewer = () => {

            const viewer = new Cesium.Viewer('cesiumContainer', {
                animation: false,
                timeline: false
            });

            // setView, flyTo, lookAt
            viewer.camera.flyTo({
                destination: Cesium.Cartesian3.fromDegrees(116.39, 39.91, 400),
                orientation: {
                    heading: Cesium.Math.toRadians(0),
                    pitch: Cesium.Math.toRadians(-90),
                    roll: 0
                },
                duration: 5
            });
        };

        /*  Lifecycle
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const cesiumMounted = () => {
            createCesiumViewer();
        };
        const cesiumResize = () => {

        };
        const cesiumUnmounted = () => {
        };

        //■■■  Cesium  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ End

        onMounted(() => {
            cesiumMounted();
        });
        onUnmounted(() => {
            cesiumUnmounted();
        });
        window.addEventListener('resize', () => {
            cesiumResize();
        }, false);

        return {};
    }
};
</script>

<style lang="scss" scoped>
.practice-cesium {
    width: 100vw;
    height: 100vh;

    .cesium-container {
        width: 100%;
        height: 100%;
    }
}
</style>
