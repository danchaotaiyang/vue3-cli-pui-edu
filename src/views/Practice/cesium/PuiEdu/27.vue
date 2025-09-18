<template>
<div class="practice-cesium practice-27">
    <div id="cesiumContainer" class="cesium-container"></div>
    <div class="operations">
        <el-button-group size="small">
            <el-button @click="eventInit" type="primary">初始</el-button>
            <el-button @click="eventPlay" type="primary">飞行</el-button>
            <el-button @click="eventPause" type="primary">暂停</el-button>
            <el-button @click="eventForward" type="primary">前进</el-button>
            <el-button @click="eventBack" type="primary">后退</el-button>
            <el-button @click="eventFollow" type="primary">跟随</el-button>
        </el-button-group>
    </div>
</div>
</template>

<script>
import { onMounted, onUnmounted } from 'vue';
import * as Cesium from 'cesium';
import 'cesium/Build/Cesium/Widgets/widgets.css';
import { cesiumToken, FlyPath } from '@/assets/js/Cesium';

export default {
    name: 'practice-27',
    setup() {


        //■■■  Cesium  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        Cesium.Ion.defaultAccessToken = cesiumToken;

        let flyPath = [
            {
                longitude: -107.08841025193962,
                latitude: 45.31033338213459,
                height: 5000,
                time: 0
            },
            {
                longitude: -105.25166034009193,
                latitude: 40.404816400358825,
                height: 5000,
                time: 120
            },
            {
                longitude: -97.7981573821682,
                latitude: 38.897081458356766,
                height: 5000,
                time: 240
            },
            {
                longitude: -92.60617541104816,
                latitude: 37.977773943834514,
                height: 5000,
                time: 360
            },
            {
                longitude: -91.28551724903893,
                latitude: 41.236208915894856,
                height: 5000,
                time: 480
            },
            {
                longitude: -93.50970453162954,
                latitude: 44.99794501378924,
                height: 5000,
                time: 600
            },
            {
                longitude: -99.41429174199428,
                latitude: 47.25367543618461,
                height: 5000,
                time: 720
            }
        ];
        const fighter = '/practice/cesium/PuiEdu/example-27/models/fighter.gltf';
        let viewer;
        let fly;

        const createCesiumViewer = async () => {

            viewer = new Cesium.Viewer('cesiumContainer', {
                infoBox: false,
                animation: false,
                timeline: false,
                baseLayerPicker: false,
                geocoder: false,
                homeButton: false,
                sceneModePicker: false,
                navigationHelpButton: false,
                fullscreenButton: false
            });

            fly = new FlyPath(viewer, flyPath);

        };

        /*  Events
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const eventInit = () => {
            if (!viewer || !fly) {
                return;
            }
            fly.initFly(fighter, Cesium.Color.fromCssColorString('#dec917'), .2, 20);
        };

        const eventPlay = () => {
            if (!viewer || !fly) {
                return;
            }
            fly.startFly();
        };

        const eventPause = () => {
            if (!viewer || !fly) {
                return;
            }
            fly.pauseFly();
        };

        const eventForward = () => {
            if (!viewer || !fly) {
                return;
            }
            fly.flyForward();
        };

        const eventBack = () => {
            if (!viewer || !fly) {
                return;
            }
            fly.flyBack();
        };

        const eventFollow = () => {
            if (!viewer || !fly) {
                return;
            }
            fly.aircraftView();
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

        return {
            eventInit,
            eventPlay,
            eventPause,
            eventForward,
            eventBack,
            eventFollow
        };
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

    .operations {
        position: fixed;
        top: 20px;
        left: 20px;
    }
}
</style>
