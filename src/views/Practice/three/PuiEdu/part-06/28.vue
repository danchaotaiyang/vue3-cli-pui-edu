<template>
<div class="practice-28">
    <div ref="containerRef"></div>
</div>
</template>

<script>
import { onMounted, onUnmounted, ref } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import dat from 'dat.gui';
import { getClientSize } from '@/assets/js/custom';

export default {
    name: 'practice-28',
    setup() {
        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, 1, 10000);
        camera.position.set(30, 50, 120);
        camera.lookAt(scene.position);
        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);
        const controls = new OrbitControls(camera, render.domElement);
        controls.update();
        const gui = new dat.GUI();

        /*  Loaders
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  TextureLoader  ≡≡≡//
        const textureLoader = (basicPath) => {
            const loader = new THREE.TextureLoader();
            if (typeof basicPath === 'string' && basicPath !== '') {
                loader.setPath(basicPath);
            }
            return loader;
        };

        /*  Helpers
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  AxesHelper  ≡≡≡//
        const axesHelper = new THREE.AxesHelper(50);
        scene.add(axesHelper);

        /*  --
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const loader = textureLoader('/practice/three/PuiEdu/part-06/28/');
        const getTexture = () => {
            return loader.load('textures/sprite-sheet.png');
        };
        const createPoints = () => {

            const positions = [];
            const colors = [];
            for (let x = -30; x < 30; x++) {
                for (let y = -20; y < 20; y++) {
                    for (let z = 0; z < 5; z++) {
                        positions.push(x * 4, y * 4, z * 100);
                        const color = new THREE.Color(Math.random() * 0xffffff);
                        colors.push(color.r, color.g, color.b);
                    }
                }
            }
            const geometry = new THREE.BufferGeometry();
            geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
            geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
            const material = new THREE.PointsMaterial({
                size: 2,
                vertexColors: true,
                color: 0xffffff,
                map: getTexture()
            });
            material.map.offset = new THREE.Vector2(.2, 0);
            material.map.repeat = new THREE.Vector2(.2, 1);
            material.depthText = false;

            const cloud = new THREE.Points(geometry, material);
            scene.add(cloud);
        };
        createPoints();

        /*  LifeCycle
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
