<template>
<div class="practice-23">
    <div ref="containerRef"></div>
</div>
</template>

<script>
import { onMounted, onUnmounted, ref } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { createMultiMaterialObject } from 'three/examples/jsm/utils/SceneUtils';
import dat from 'dat.gui';
import { getClientSize } from '@/assets/js/custom';

export default {
    name: 'practice-23',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 10, 1000);
        camera.position.set(140, 50, 140);
        camera.lookAt(scene.position);
        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);
        const controls = new OrbitControls(camera, render.domElement);
        controls.update();
        const gui = new dat.GUI();

        /*  Helpers
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const axesHelper = new THREE.AxesHelper(100);
        scene.add(axesHelper);

        /*  Geometries
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  Cube  ≡≡≡//
        const cubeState = {
            cameraNear: 50,
            cameraFar: 1000,
            index: 0,
            addCube: () => addCube(),
            color: 0x7777ff
        };
        const addCube = () => {
            const cubeGeometry = new THREE.BoxGeometry(10, 10, 10);
            const cubeMaterial = new THREE.MeshDepthMaterial();
            const cubeMaterial2 = new THREE.MeshBasicMaterial({ color: cubeState.color, transparent: true, blending: THREE.MultiplyBlending });
            // const cubeMesh = new THREE.Mesh(cubeGeometry, cubeMaterial);
            //=--  联合材质  --=//
            const cubeMesh = createMultiMaterialObject(cubeGeometry, [ cubeMaterial, cubeMaterial2 ]);
            cubeMesh.position.x = 100 - 15 * cubeState.index;
            cubeMesh.position.y = 16;
            cubeMesh.position.z = 100 - 15 * cubeState.index;
            scene.add(cubeMesh);
            cubeState.index++;
        };
        gui.add(cubeState, 'addCube');
        gui.add(cubeState, 'cameraNear', 0, 50).onChange((value) => {
            camera.near = value;
            camera.updateProjectionMatrix();
        });
        gui.add(cubeState, 'cameraFar', 60, 1000).onChange((value) => {
            camera.far = value;
            camera.updateProjectionMatrix();
        });
        gui.addColor(cubeState, 'color');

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
            gui.destroy();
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
