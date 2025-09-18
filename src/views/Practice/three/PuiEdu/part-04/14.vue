<template>
<div class="practice-14">
    <div ref="containerRef"></div>
    <div id="stats"></div>
</div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import dat from 'dat.gui';
import { getClientSize } from '@/assets/js/custom';

export default {
    name: 'practice-14',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, .1, 1000);
        camera.position.set(0, 0, 10);
        camera.lookAt(scene.position);
        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);
        const controls = new OrbitControls(camera, render.domElement);
        controls.update();

        /*  Helps
        ──────────────────────────────────────────────────────────────────────────────────────*/
        //<<<  AxesHelper  >>>//
        const axes = new THREE.AxesHelper(30);
        scene.add(axes);

        /*  Geometry
        ──────────────────────────────────────────────────────────────────────────────────────*/
        //<<<  PlaneGeometry  >>>//
        const planeState = {
            width: 4, height: 8, widthSegments: 4, heightSegments: 8
        };
        let planeMesh;
        const createPlaneGeometry = () => {
            if (planeMesh) {
                scene.remove(planeMesh);
            }
            const planeGeometry = new THREE.PlaneGeometry(planeState.width, planeState.height, planeState.widthSegments, planeState.heightSegments);
            const planeMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
            planeMaterial.side = THREE.DoubleSide;
            planeMaterial.wireframe = true;
            planeMesh = new THREE.Mesh(planeGeometry, planeMaterial);
            scene.add(planeMesh);
        };
        createPlaneGeometry();

        /*  dat.GUI
        ──────────────────────────────────────────────────────────────────────────────────────*/
        const gui = new dat.GUI();
        //<<<  PlaneFolder  >>>//
        const planeFolder = gui.addFolder('PlaneGeometry');
        planeFolder.add(planeState, 'width', 0, 20).onChange(() => {
            createPlaneGeometry();
        });
        planeFolder.add(planeState, 'height', 0, 20).onChange(() => {
            createPlaneGeometry();
        });
        planeFolder.add(planeState, 'widthSegments', 1, 20).onChange(() => {
            createPlaneGeometry();
        });
        planeFolder.add(planeState, 'heightSegments', 1, 20).onChange(() => {
            createPlaneGeometry();
        });

        /*  Methods
        ──────────────────────────────────────────────────────────────────────────────────────*/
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

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ End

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

        return {
            containerRef
        }
    }
};
</script>

<style lang="scss" scoped>

</style>
