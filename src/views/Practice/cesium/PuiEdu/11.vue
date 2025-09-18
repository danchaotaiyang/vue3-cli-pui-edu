<template>
<div class="practice-cesium practice-11">
    <div id="cesiumContainer" class="cesium-container"></div>
</div>
</template>

<script>
import { onMounted, onUnmounted } from 'vue';
import * as Cesium from 'cesium';
import 'cesium/Build/Cesium/Widgets/widgets.css';
import { cesiumToken } from '@/assets/js/Cesium';

export default {
    name: 'practice-11',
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

            viewer.entities.add({
                position: Cesium.Cartesian3.fromDegrees(116.39, 39.912),
                point: {
                    pixelSize: 100,
                    color: new Cesium.Color(1, 0, 0, 1)
                }
            });

            viewer.entities.add({
                polyline: {
                    show: true,
                    positions: Cesium.Cartesian3.fromDegreesArray([
                        116.39, 39.91,
                        116.40, 39.91
                    ]),
                    width: 5,
                    material: new Cesium.Color(0, 0, 1, 1)
                }
            });

            viewer.entities.add({
                position: Cesium.Cartesian3.fromDegrees(116.395, 39.912),
                plane: {
                    plane: new Cesium.Plane(Cesium.Cartesian3.UNIT_Z, 0),
                    dimensions: new Cesium.Cartesian2(400, 300),
                    material: Cesium.Color.RED.withAlpha(.5),
                    outline: true,
                    outlineColor: Cesium.Color.BLACK
                }
            });

            const airPosition = Cesium.Cartesian3.fromDegrees(116.395, 39.912, 500);
            viewer.trackedEntity = viewer.entities.add({
                position: airPosition,
                orientation: Cesium.Transforms.headingPitchRollQuaternion(airPosition, new Cesium.HeadingPitchRoll(-90, 0, 0)),
                model: {
                    uri: '/practice/cesium/PuiEdu/08/models/Cesium_Air.glb',
                    minimumPixelSize: 100,
                    maximumScale: 10000,
                    show: true
                }
            });

            viewer.entities.add({
                position: Cesium.Cartesian3.fromDegrees(116.395, 39.914),
                label: {
                    text: '蛋炒太阳',
                    font: '50px',
                    fillColor: Cesium.Color.SKYBLUE
                }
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
