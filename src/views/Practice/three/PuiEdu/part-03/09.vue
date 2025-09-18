<template>
<div class="practice-09">
    <div ref="containerRef"></div>
    <div id="stats"></div>
</div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue';
import * as THREE from 'three';
import dat from 'dat.gui';
import { getClientSize } from '@/assets/js/custom';

export default {
    name: 'practice-09',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();

        const containerRef = ref();

        //■■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, .1, 1000);
        camera.position.set(-20, 140, 60);
        camera.lookAt(scene.position);
        const render = new THREE.WebGLRenderer();
        render.shadowMap.enabled = true;
        render.setSize(innerWidth, innerHeight);

        /*  Lights
        ───────────────────────────────────────────────────────────────────────────────────────*/

        //~~~~  AmbientLight  ~~~~//

        const ambientLightState = {
            color: 0xffffff,
            intensity: 1
        };
        const ambientLight = new THREE.AmbientLight(ambientLightState.color);
        // scene.add(ambientLight);

        //~~~~  SpotLight  ~~~~//

        const spotLightState = {
            color: 0xffffff,
            intensity: 1,
            distance: 0,
            angle: Math.PI / 3,
            penumbra: 0,
            decay: 0
        };
        const spotLight = new THREE.SpotLight(spotLightState.color);
        spotLight.position.set(-40, 30, -35);
        spotLight.castShadow = true;
        spotLight.shadow.mapSize = new THREE.Vector2(1024, 1024);
        spotLight.shadow.camera.far = 80;
        spotLight.shadow.camera.near = 1;
        scene.add(spotLight);
        const spotLightHelp = new THREE.SpotLightHelper(spotLight);
        scene.add(spotLightHelp);
        const spotLightCameraHelper = new THREE.CameraHelper(spotLight.shadow.camera);
        scene.add(spotLightCameraHelper);

        /*  Geometries
        ───────────────────────────────────────────────────────────────────────────────────────*/

        //~~~~  Plane  ~~~~//

        const planeGeometry = new THREE.PlaneGeometry(100, 100);
        const planeMaterial = new THREE.MeshLambertMaterial({ color: 0xcccccc });
        const planeMesh = new THREE.Mesh(planeGeometry, planeMaterial);
        planeMesh.rotation.x = -Math.PI * .5;
        planeMesh.receiveShadow = true;
        scene.add(planeMesh);

        //~~~~  Box  ~~~~//

        const boxGeometry = new THREE.BoxGeometry(6, 6, 6);
        const boxMaterial = new THREE.MeshLambertMaterial({ color: 0x0f5500 });
        const boxMesh = new THREE.Mesh(boxGeometry, boxMaterial);
        boxMesh.position.y = 3;
        boxMesh.castShadow = true;
        scene.add(boxMesh);

        /*  dat.GUI
        ───────────────────────────────────────────────────────────────────────────────────────*/

        const gui = new dat.GUI();

        //~~~~  AmbientFolder  ~~~~//

        const ambientFolder = gui.addFolder('AmbientLight');

        ambientFolder.addColor(ambientLightState, 'color').onChange((value) => {
            ambientLight.color = new THREE.Color(value);
        });
        ambientFolder.add(ambientLightState, 'intensity', 0, 5).onChange((value) => {
            ambientLight.intensity = value;
        });

        //~~~~  SpotFolder  ~~~~//

        const spotFolder = gui.addFolder('SpotLight');

        spotFolder.addColor(spotLightState, 'color').onChange((value) => {
            spotLight.color = new THREE.Color(value);
        });
        spotFolder.add(spotLightState, 'intensity', 0, 5).onChange((value) => {
            spotLight.intensity = value;
        });
        spotFolder.add(spotLightState, 'distance', 0, 1000).onChange((value) => {
            spotLight.distance = value;
        });
        spotFolder.add(spotLightState, 'angle', 0, Math.PI / 2).onChange((value) => {
            spotLight.angle = value;
        });
        spotFolder.add(spotLightState, 'penumbra', 0, 1).onChange((value) => {
            spotLight.penumbra = value;
        });
        spotFolder.add(spotLightState, 'decay', 0, 5).onChange((value) => {
            spotLight.decay = value;
        });

        //∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫∫

        const webglUpdate = () => {

            spotLightHelp.update();
            spotLightCameraHelper.update();

            render.render(scene, camera);

        };

        const webglMounted = () => {

            containerRef.value.appendChild(render.domElement);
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

        //■■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ End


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
        };
    }
};
</script>

<style lang="scss" scoped>

</style>
