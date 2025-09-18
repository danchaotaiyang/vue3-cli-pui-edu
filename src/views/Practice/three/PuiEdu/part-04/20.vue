<template>
<div class="practice-20">
    <div ref="containerRef"></div>
</div>
</template>

<script>
import { onMounted, onUnmounted, ref } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry';
import dat from 'dat.gui';
import { getClientSize } from '@/assets/js/custom';

export default {
    name: 'practice-20',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .1, 1000);
        camera.position.set(0, 30, 900);
        camera.lookAt(scene.position);
        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);
        const controls = new OrbitControls(camera, render.domElement);
        controls.update();
        const gui = new dat.GUI();

        /*  Helpers
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const axesHelper = new THREE.AxesHelper(30);
        scene.add(axesHelper);

        /*  Loader
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  FontLoader  ≡≡≡//
        let font1;
        const fontLoader = new FontLoader();
        fontLoader.load('../static/practice/three/part-04/20/fonts/helvetiker_regular.typeface.json', (font) => {
            font1 = font;
            createTextGeometry();
            setTextFolder();
        });

        /*  Lights
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  DirectionalLight  ≡≡≡//
        const directionalLight = new THREE.DirectionalLight(0xffffff);
        directionalLight.position.set(0, 100, 90);
        scene.add(directionalLight);


        /*  Geometries
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  TextGeometry  ≡≡≡//
        const textState = {
            size: 80, height: 20, curveSegments: 4, bevelEnabled: true, bevelThickness: 2, bevelSize: 1.5, bevelSegments: 4
        };
        let textMesh;
        const createTextGeometry = () => {
            if (textMesh) {
                scene.remove(textMesh);
            }
            scene.background = new THREE.Color(0xcccccc);
            const textGeometry = new TextGeometry('Three.js', {
                font: font1,
                size: textState.size, height: textState.height, curveSegments: textState.curveSegments, bevelEnabled: textState.bevelEnabled, bevelThickness: textState.bevelThickness, bevelSize: textState.bevelSize, bevelSegments: textState.bevelSegments
            });
            const textMaterial = [
                new THREE.MeshPhongMaterial({ color: 0xffffff, flatShading: true }),
                new THREE.MeshPhongMaterial({ color: 0xffffff })
            ];
            textMesh = new THREE.Mesh(textGeometry, textMaterial);
            scene.add(textMesh);
        };
        //≡≡≡  TextFolder  ≡≡≡//
        const setTextFolder = () => {
            const textFolder = gui.addFolder('TextGeometry');
            textFolder.add(textState, 'size', 0, 100).onChange(createTextGeometry);
            textFolder.add(textState, 'height', 0, 100).onChange(createTextGeometry);
            textFolder.add(textState, 'curveSegments', 0, 100).step(1).onChange(createTextGeometry);
            textFolder.add(textState, 'bevelEnabled').onChange(createTextGeometry);
            textFolder.add(textState, 'bevelThickness', 0, 100).onChange(createTextGeometry);
            textFolder.add(textState, 'bevelSize', 0, 100).onChange(createTextGeometry);
            textFolder.add(textState, 'bevelSegments', 0, 100).onChange(createTextGeometry);
        };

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
