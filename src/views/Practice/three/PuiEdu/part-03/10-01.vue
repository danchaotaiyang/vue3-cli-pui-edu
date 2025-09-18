<template>
<div class="practice-10-01">
    <div ref="containerRef"></div>
    <div id="stats"></div>
</div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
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
    name: 'practice-10-01',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, .1, 1000);
        camera.position.set(-80, 80, 120);
        camera.lookAt(scene.position);
        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);

        /*  Lights
        ───────────────────────────────────────────────────────────────────────────────────────*/

        //=--  PointLight  --=//

        const pointLightState = {
            color: 0xffffff,
            intensity: 3,
            distance: 160,
            decay: 1
        };
        const pointLight = new THREE.PointLight(pointLightState.color, pointLightState.intensity, pointLightState.distance, pointLightState.decay);
        pointLight.position.set(0, 0, 15);
        scene.add(pointLight);

        /*  Geometries
        ───────────────────────────────────────────────────────────────────────────────────────*/

        //=--  Axes  --=//

        const axes = new THREE.AxesHelper(50);
        scene.add(axes);

        //=--  Plane  --=//

        const planeGeometry = new THREE.PlaneGeometry(100, 100);
        const planeMaterial = new THREE.MeshLambertMaterial({ color: 0xcccccc });
        const planeMesh = new THREE.Mesh(planeGeometry, planeMaterial);
        planeMesh.rotation.x = -Math.PI * .5;
        planeMesh.receiveShadow = true;
        scene.add(planeMesh);

        //=--  SphereGeometry  --=//

        const sphereGeometry = new THREE.SphereGeometry(1);
        const sphereMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
        const sphereMesh = new THREE.Mesh(sphereGeometry, sphereMaterial);
        sphereMesh.castShadow = true;
        sphereMesh.position.copy(pointLight.position);
        scene.add(sphereMesh);

        /*  Objects
        ───────────────────────────────────────────────────────────────────────────────────────*/

        //=--  Untitled  --=//

        const renderGlb = (glb) => {

            glb.scene.scale.set(.2, .2, .2);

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

        //=--  PointLightFolder  --=//

        const pointFolder = gui.addFolder('PointLight');
        pointFolder.addColor(pointLightState, 'color').onChange((value) => {
            pointLight.color = new THREE.Color(value);
        });
        pointFolder.add(pointLightState, 'intensity', 0, 50).onChange((value) => {
            pointLight.intensity = value;
        });
        pointFolder.add(pointLightState, 'distance', 1, 1000).onChange((value) => {
            pointLight.distance = value;
        });
        pointFolder.add(pointLightState, 'decay', 0, 100).onChange((value) => {
            pointLight.decay = value;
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
            pointLight.position.y = Math.abs(Math.sin(pos) * 40);
            sphereMesh.position.copy(pointLight.position);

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
