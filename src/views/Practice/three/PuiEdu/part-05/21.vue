<template>
<div class="practice-21">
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
    name: 'practice-21',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xeeeeee);
        const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .1, 1000);
        camera.position.set(50, 50, 50);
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

        /*  Loaders
        ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  TextureLoader  ≡≡≡//
        const textureLoader = new THREE.TextureLoader();

        /*  Geometries
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  Ground  ≡≡≡//
        const groundGeometry = new THREE.PlaneGeometry(200, 200);
        const groundMaterial = new THREE.MeshBasicMaterial({ color: 0x777777 });
        const groundMesh = new THREE.Mesh(groundGeometry, groundMaterial);
        groundMesh.rotation.x = -Math.PI / 2;
        groundMesh.position.y = -20;
        scene.add(groundMesh);

        //≡≡≡  BoxGeometry  ≡≡≡//
        const boxState = {
            color: 0x7777ff,
            visible: true,
            transparent: false,
            opacity: 1,
            side: 'front', // FrontSide BackSide, DoubleSide
            depthTest: true,
            depthWrite: true,
            alphaTest: 0
        };
        const sides = {
            front: THREE.FrontSide,
            back: THREE.BackSide,
            double: THREE.DoubleSide
        };
        const c1Geometry = new THREE.BoxGeometry(15, 15, 15);
        const c1Material = new THREE.MeshBasicMaterial(boxState);
        const c1Mesh = new THREE.Mesh(c1Geometry, c1Material);
        scene.add(c1Mesh);

        c1Material.map = textureLoader.load('/practice/three/PuiEdu/part-05/21/textures/brick_roughness.jpg');

        //≡≡≡  SettingFolder  ≡≡≡//
        const settingFolder = gui.addFolder('Setting');
        settingFolder.add(boxState, 'visible').onChange((value) => {
            c1Material.visible = value;
        });
        settingFolder.add(boxState, 'transparent').onChange((value) => {
            c1Material.transparent = value;
            c1Material.needsUpdate = true;
        });
        settingFolder.add(boxState, 'opacity', 0, 1).onChange((value) => {
            c1Material.opacity = value;
        });
        settingFolder.add(boxState, 'side', [ 'front', 'back', 'double' ]).onChange((value) => {
            c1Material.side = sides[ value ];
            c1Material.needsUpdate = true;
        });
        settingFolder.add(boxState, 'depthTest').onChange((value) => {
            c1Material.depthTest = value;
        });
        settingFolder.add(boxState, 'depthWrite').onChange((value) => {
            c1Material.depthWrite = value;
        });
        settingFolder.add(boxState, 'alphaTest', 0, 1).onChange((value) => {
            c1Material.alphaTest = value;
        });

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
