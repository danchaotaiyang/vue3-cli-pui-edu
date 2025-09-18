<template>
<div class="practice-cesium practice-15">
    <div id="cesiumContainer" class="cesium-container"></div>
</div>
</template>

<script>
import { onMounted, onUnmounted } from 'vue';
import * as Cesium from 'cesium';
import 'cesium/Build/Cesium/Widgets/widgets.css';
import { cesiumToken } from '@/assets/js/Cesium';

export default {
    name: 'practice-15',
    setup() {

        //■■■  Cesium  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        Cesium.Ion.defaultAccessToken = cesiumToken;

        const esri = new Cesium.ArcGisMapServerImageryProvider({
            url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer'
        });

        const czml = [
            {
                id: 'document',
                name: 'Truck',
                version: '1.0',
                clock: {
                    interval: '2023-02-01T14:51:00Z/2023-02-01T14:51:30Z',
                    currentTime: '2023-02-01T14:51:00Z',
                    multiplier: 5
                }
            },
            {
                id: 'Truck',
                position: {
                    interpolationAlgorithm: 'LINEAR',
                    forwardExtrapolationType: 'HOLD',
                    cartesian: [
                        '2023-02-01T14:51:00Z',
                        1216348.1632364073,
                        -4736348.958775471,
                        4081284.552898295,
                        '2023-02-01T14:51:30Z',
                        1216369.1229444197,
                        -4736377.467107148,
                        4081249.888485797
                    ]
                },
                orientation: {
                    velocityReference: '#position'
                },
                model: {
                    gltf: '/practice/cesium/PuiEdu/15/models/CesiumMilkTruck.glb'
                }
            },
            {
                id: 'TruckLine',
                polyline: {
                    positions: {
                        cartesian: [
                            1216348.1632364073,
                            -4736348.958775471,
                            4081284.552898295,
                            1216369.1229444197,
                            -4736377.467107148,
                            4081249.888485797
                        ]
                    },
                    material: {
                        polylineOutline: {
                            color: {
                                rgba: [ 255, 255, 0, 255 ]
                            }
                        }
                    },
                    width: 10,
                    clampToGround: true
                }
            }
        ];

        const createCesiumViewer = async () => {

            const viewer = new Cesium.Viewer('cesiumContainer', {
                // infoBox: false,
                animation: false,
                timeline: false,
                baseLayerPicker: false,
                imageryProvider: esri,
                shouldAnimate: true,
                terrainProvider: new Cesium.CesiumTerrainProvider({
                    url: Cesium.IonResource.fromAssetId(1),
                    requestVertexNormals: true,
                    requestWaterMask: true
                })
            });

            const dataSource = await viewer.dataSources.add(Cesium.CzmlDataSource.load(czml));

            viewer.trackedEntity = dataSource.entities.getById('Truck');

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
