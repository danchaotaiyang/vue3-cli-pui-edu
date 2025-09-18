<template>
<div class="practice-cesium practice-13">
    <div id="cesiumContainer" class="cesium-container"></div>
</div>
</template>

<script>
import { onMounted, onUnmounted } from 'vue';
import * as Cesium from 'cesium';
import 'cesium/Build/Cesium/Widgets/widgets.css';
import { cesiumToken } from '@/assets/js/Cesium';

export default {
    name: 'practice-13',
    setup() {

        //■■■  Cesium  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        Cesium.Ion.defaultAccessToken = cesiumToken;

        const esri = new Cesium.ArcGisMapServerImageryProvider({
            url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer'
        });

        const createCesiumViewer = () => {

            const viewer = new Cesium.Viewer('cesiumContainer', {
                // infoBox: false,
                animation: false,
                timeline: false,
                baseLayerPicker: false,
                imageryProvider: esri,
                terrainProvider: new Cesium.CesiumTerrainProvider({
                    url: Cesium.IonResource.fromAssetId(1),
                    requestVertexNormals: true,
                    requestWaterMask: true
                })
            });

            viewer.camera.setView({
                destination: Cesium.Cartesian3.fromDegrees(116.39, 39.91, 2500),
                orientation: {
                    heading: Cesium.Math.toRadians(0),
                    pitch: Cesium.Math.toRadians(-90),
                    roll: 0
                }
            });

            const red = viewer.entities.add({
                id: 'red',
                polygon: {
                    hierarchy: Cesium.Cartesian3.fromDegreesArray([
                        116.39, 39.91,
                        116.40, 39.91,
                        116.40, 39.92,
                    ]),
                    material: Cesium.Color.RED,
                    extrudedHeight: 200
                },
                description: `<div>
    <img src="/practice/cesium/PuiEdu/13/dlitsx.png" alt="" style="width: 100%; height: 300px;">
    <h3>蛋炒太阳</h3>
</div>`
            });

            const handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);

            handler.setInputAction((movement) => {
                const pick = viewer.scene.pick(movement.position);
                if (Cesium.defined(pick) && pick.id.id === 'red') {
                    alert('red')
                }
            }, Cesium.ScreenSpaceEventType.LEFT_CLICK);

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
