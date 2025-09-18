<template>
<div class="practice-10-02">
    <div ref="containerRef"></div>
    <div id="stats"></div>
</div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import dat from 'dat.gui';
import { getClientSize } from '@/assets/js/custom';

const loadModel = (model) => {
    return new Promise((resolve) => {

        const loader = new GLTFLoader();

        loader.setPath('/practice/three/PuiEdu/part-03/10');
        loader.load(model, (glb) => {
            resolve(glb);
        });
    });
};

export default {
    name: 'practice-10-02',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, .1, 1000);
        camera.position.set(-10, 3, 10);
        camera.lookAt(scene.position);
        const render = new THREE.WebGLRenderer();
        render.shadowMap.enabled = true;
        render.setSize(innerWidth, innerHeight);
        const controls = new OrbitControls(camera, render.domElement);
        controls.update();

        /*  Lights
        ───────────────────────────────────────────────────────────────────────────────────────*/

        //=--  DirectionalLight  --=//

        const directionalState = {
            color: 0xffffff,
            intensity: 2
        };
        const directionalLight = new THREE.DirectionalLight(directionalState.color, directionalState.intensity);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        directionalLight.position.set(10, 10, 10);
        scene.add(directionalLight);
        const directionalLightHelper = new THREE.DirectionalLightHelper(directionalLight);
        scene.add(directionalLightHelper);
        const directionalLightCameraHelper = new THREE.CameraHelper(directionalLight.shadow.camera);
        scene.add(directionalLightCameraHelper);

        /*  Geometries
        ───────────────────────────────────────────────────────────────────────────────────────*/

        //=--  Axes  --=//

        const axes = new THREE.AxesHelper(50);
        scene.add(axes);

        //=--  Plane  --=//

        const planeGeometry = new THREE.PlaneGeometry(100, 100);
        const planeMaterial = new THREE.MeshLambertMaterial({ color: 0xcccccc });
        const planeMesh = new THREE.Mesh(planeGeometry, planeMaterial);
        planeMesh.receiveShadow = true;
        planeMesh.rotation.x = -Math.PI * .5;
        scene.add(planeMesh);

        //=--  BoxGeometry  --=//

        const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
        const boxMaterial = new THREE.MeshLambertMaterial({ color: 0x006666 });
        const boxMesh = new THREE.Mesh(boxGeometry, boxMaterial);
        boxMesh.castShadow = true;
        boxMesh.position.set(-20, 2, 0);
        scene.add(boxMesh);
        // directionalLight.target = boxMesh;

        /*  Objects
        ───────────────────────────────────────────────────────────────────────────────────────*/

        //=--  Untitled  --=//

        const renderGlb = (glb) => {

            glb.scene.scale.set(.01, .01, .01);

            glb.scene.traverse((object) => {
                if (object.isMesh) {
                    object.castShadow = true;
                }
            });

            scene.add(glb.scene);

        };

        loadModel('/model/untitled.glb').then((glb) => {
            renderGlb(glb);
        });

        /*  dat.GUI
        ───────────────────────────────────────────────────────────────────────────────────────*/

        const gui = new dat.GUI();

        const directionalFolder = gui.addFolder('Directional');
        directionalFolder.addColor(directionalState, 'color').onChange((value) => {
            directionalLight.color = new THREE.Color(value);
        });
        directionalFolder.add(directionalState, 'intensity', 0, 10).onChange((value) => {
            directionalLight.intensity = value;
        });

        /*  Methods
        ───────────────────────────────────────────────────────────────────────────────────────*/

        const webglMounted = () => {

            containerRef.value.appendChild(render.domElement);
            render.render(scene, camera);

        };

        let pos = 0;

        const webglUpdate = () => {

            pos += .02;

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

        //■■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ End

        const animationFrame = () => {

            webglUpdate();

            requestAnimationFrame(animationFrame);

        };

        onMounted(() => {

            animationFrame();

            webglMounted();

        });

        onUnmounted(() => {
            webglUnmounted();
        });

        window.addEventListener('resize', () => {

            webglResize();

        }, false);

        return {
            containerRef
        };
    }
};
</script>

<style lang="scss" scoped>

</style>
