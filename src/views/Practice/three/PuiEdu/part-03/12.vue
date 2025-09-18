<template>
<div class="practice-12">
    <div ref="containerRef"></div>
    <div id="stats"></div>
</div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { RectAreaLightHelper } from 'three/examples/jsm/helpers/RectAreaLightHelper.js';
import dat from 'dat.gui';
import { getClientSize } from '@/assets/js/custom';

export default {
    name: 'practice-12',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();

        const containerRef = ref();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .1, 1000);
        camera.position.set(0, 16, -20);
        camera.lookAt(scene.position);
        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);
        const controls = new OrbitControls(camera, render.domElement);
        controls.update();

        /*  Lights
        ──────────────────────────────────────────────────────────────────────────────────────*/

        //≡≡≡  RectAreaLight  ≡≡≡//
        const ralState = {
            color: 0xff0000,
            intensity: 1,
            width: 4,
            height: 10
        };
        RectAreaLightUniformsLib.init();
        const rectAreaLight = new THREE.RectAreaLight(ralState.color, ralState.intensity, ralState.width, ralState.height);
        scene.add(rectAreaLight);

        /*  Geometries
        ──────────────────────────────────────────────────────────────────────────────────────*/

        //≡≡≡  Box  ≡≡≡//
        const boxGeometry = new THREE.BoxGeometry(2000, .1, 2000);
        const boxMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .2, metalness: 0 });
        const boxMesh = new THREE.Mesh(boxGeometry, boxMaterial);
        scene.add(boxMesh);

        /*  Helpers
        ──────────────────────────────────────────────────────────────────────────────────────*/

        //≡≡≡  RectAreaLightHelper  ≡≡≡//
        const rectAreaLightHelper = new RectAreaLightHelper(rectAreaLight);
        scene.add(rectAreaLightHelper);

        /*  dat.GUI
        ──────────────────────────────────────────────────────────────────────────────────────*/
        const gui = new dat.GUI();
        gui.addColor(ralState, 'color').onChange((value) => {
            rectAreaLight.color = new THREE.Color(value);
        });
        gui.add(ralState, 'intensity', 0, 100).onChange((value) => {
            rectAreaLight.intensity = value;
        });
        gui.add(ralState, 'width', 0, 100).onChange((value) => {
            rectAreaLight.width = value;
        });
        gui.add(ralState, 'height', 0, 100).onChange((value) => {
            rectAreaLight.height = value;
        });

        /*  Methods
        ──────────────────────────────────────────────────────────────────────────────────────*/
        const webglMounted = () => {
            containerRef.value.appendChild(render.domElement);
            render.render(scene, camera);
        };

        const webglUpdate = () => {
            render.render(scene, camera);
        };

        const webglUnmounted = () => {
            gui.destroy();
        };

        const webglResize = () => {

            const { innerWidth, innerHeight } = getClientSize();

            camera.aspect = innerWidth / innerHeight;
            camera.updateProjectionMatrix();
            render.setSize(innerWidth, innerHeight);
        };

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ End

        const animationFrame = () => {
            webglUpdate();
            requestAnimationFrame(animationFrame);
        };

        onMounted(() => {
            webglMounted();
            animationFrame();
        });

        onUnmounted(() => {
            webglUnmounted();
        });

        window.addEventListener('resize', () => {
            webglResize();
        }, false);

        return { containerRef };
    }
};
</script>

<style lang="scss" scoped>

</style>
