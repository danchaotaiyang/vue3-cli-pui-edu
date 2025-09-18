<template>
<div class="practice-19">
    <div ref="containerRef"></div>
</div>
</template>

<script>
import { onMounted, onUnmounted, ref } from 'vue';
import * as THREE from 'three';
import { ParametricGeometry } from 'three/examples/jsm/geometries/ParametricGeometry';
import { ParametricGeometries } from 'three/examples/jsm/geometries/ParametricGeometries';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
// import dat from 'dat.gui';
import { getClientSize } from '@/assets/js/custom';

export default {
    name: 'practice-19',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .1, 1000);
        camera.position.set(0, 30, 40);
        camera.lookAt(scene.position);
        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);
        const controls = new OrbitControls(camera, render.domElement);
        controls.update();

        /*  Helpers
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const axesHelper = new THREE.AxesHelper(30);
        scene.add(axesHelper);

        /*  Lights
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  DirectionalLight  ≡≡≡//
        const directionLight = new THREE.DirectionalLight(0xffffff);
        directionLight.position.set(20, 50, -20);
        scene.add(directionLight);

        //≡≡≡  AmbientLight  ≡≡≡//
        const ambientLight = new THREE.AmbientLight(0xffffff);
        scene.add(ambientLight);

        /*  Geometries
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  ParametricGeometry  ≡≡≡//
        const parametricGeometry = new ParametricGeometry(ParametricGeometries.klein, 80, 80);
        const parametricMaterial = new THREE.MeshLambertMaterial({ color: 0xff5555 });
        const parametricMesh = new THREE.Mesh(parametricGeometry, parametricMaterial);
        scene.add(parametricMesh);

        //───  CustomGeometry  ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
        const customFunction = (u, v, t) => {
            let x, y, z;
            x = 20 * (u - .5);
            z = 20 * (v - .5);
            y = (Math.sin(x / 2) * Math.cos(z));
            t.set(x, y, z);
        };
        const customGeometry = new ParametricGeometry(customFunction, 80, 80);
        const customMaterial = new THREE.MeshPhongMaterial({
            specular: 0xaaaaff,
            color: 0x3366ff,
            shininess: 40,
            metal: true
        });
        customMaterial.side = THREE.DoubleSide;
        const customMesh = new THREE.Mesh(customGeometry, customMaterial);
        customMesh.position.set(18, 0, 0)
        scene.add(customMesh);

        /*  Lifecycle
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const webglMounted = () => {
            containerRef.value.appendChild(render.domElement);
            render.render(scene, camera);
        };
        const webglUpdate = () => {
            controls.update();
            render.render(scene, camera);
        };
        const webglResize = () => {
            const { innerWidth, innerHeight } = getClientSize();
            camera.aspect = innerWidth / innerHeight;
            camera.updateProjectionMatrix();
            render.setSize(innerWidth, innerHeight);
        };
        const webglUnmounted = () => {
        };

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ End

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

<style scoped>

</style>
