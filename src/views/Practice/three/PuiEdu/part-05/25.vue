<template>
<div class="practice-25">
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
    name: 'practice-25',
    setup() {
        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, 1, 1000);
        camera.position.set(30, 50, 120);
        camera.lookAt(scene.position);
        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);
        const controls = new OrbitControls(camera, render.domElement);
        controls.update();
        const gui = new dat.GUI();

        /*  Loaders
        ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  TextureLoader  ≡≡≡//
        const textureLoader = new THREE.TextureLoader();

        /*  Helpers
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  AxesHelper  ≡≡≡//
        const axesHelper = new THREE.AxesHelper(50);
        scene.add(axesHelper);

        /*  Lights
        ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  SpotLight  ≡≡≡//
        const spotLight = new THREE.SpotLight(0xffffff, 1);
        spotLight.position.set(60, 60, 60);
        scene.add(spotLight);
        //≡≡≡  AmbientLight  ≡≡≡//
        const ambientLight = new THREE.AmbientLight(0xffffff);
        scene.add(ambientLight);

        /*  Geometries
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  Boll  ≡≡≡//
        const bollState = {
            color: 0x81c8df,
            emissive: 0x000000,
            emissiveIntensity: 1
        };
        const bollGeometry = new THREE.SphereGeometry(20, 20, 20);
        const bollMaterial = new THREE.MeshLambertMaterial({ color: bollState.color });
        const bollMesh = new THREE.Mesh(bollGeometry, bollMaterial);
        scene.add(bollMesh);
        textureLoader.load('/practice/three/PuiEdu/part-05/25/textures/brick_roughness.jpg', (texture) => {
            // FIXME 放射贴图，需要将放射颜色设置为黑色以外的其他颜色
            bollMaterial.emissiveMap = texture;
            bollMaterial.needsUpdate = true;
        });
        //≡≡≡  BollGui  ≡≡≡//
        const bollFolder = gui.addFolder('Boll');
        bollFolder.addColor(bollState, 'color').onChange((value) => {
            bollMaterial.color = new THREE.Color(value);
        });
        bollFolder.addColor(bollState, 'emissive').onChange((value) => {
            bollMaterial.emissive = new THREE.Color(value);
        });
        bollFolder.add(bollState, 'emissiveIntensity', 0, 10).onChange((value) => {
            bollMaterial.emissiveIntensity = value;
        });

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
