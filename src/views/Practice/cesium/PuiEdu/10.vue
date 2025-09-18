<template>
<div class="practice-cesium practice-10">
    <div id="cesiumContainer" class="cesium-container"></div>
</div>
</template>

<script>
import { onMounted, onUnmounted } from 'vue';
import * as Cesium from 'cesium';
import 'cesium/Build/Cesium/Widgets/widgets.css';
import { cesiumToken } from '@/assets/js/Cesium';

export default {
    name: 'practice-10',
    setup() {

        //■■■  Cesium  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        Cesium.Ion.defaultAccessToken = cesiumToken;
        const ESRI = new Cesium.ArcGisMapServerImageryProvider({
            url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer'
        });
        const createCesiumViewer = () => {

            const viewer = new Cesium.Viewer('cesiumContainer', {
                animation: false,
                timeline: false,
                baseLayerPicker: false,
                imageryProvider: ESRI,
                terrainProvider: new Cesium.CesiumTerrainProvider({
                    url: Cesium.IonResource.fromAssetId(1),
                    requestVertexNormals: true,
                    requestWaterMask: true
                })
            });
            // const layer = viewer.imageryLayers.addImageryProvider(new Cesium.IonImageryProvider({ assetId: 3812 }));

            const primitive = new Cesium.Cesium3DTileset({
                url: Cesium.IonResource.fromAssetId(96188)
            });

            const tile = viewer.scene.primitives.add(primitive);

            viewer.camera.setView({
                destination: Cesium.Cartesian3.fromDegrees(121.49, 31.23, 3000),
                orientation: {
                    heading: Cesium.Math.toRadians(0),
                    pitch: Cesium.Math.toRadians(-90),
                    roll: 0
                }
            });

            tile.style = new Cesium.Cesium3DTileStyle({
                show: true,
                color: 'rgba(0, 0, 255, .5)'
            })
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
