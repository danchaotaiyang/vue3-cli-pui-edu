<template>
<div class="practice-08">
    <div ref="container"></div>
    <div id="stats"></div>
</div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue';
import * as THREE from 'three';
import dat from 'dat.gui';
import { getClientSize } from '@/assets/js/custom';

export default {
    name: 'practice-08',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();

        const container = ref();

        // ╔════════════════════════════════════════════════════════════════════════════════════╗

        const scene = new THREE.Scene();
        let camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .1, 1000);
        // let camera = new THREE.OrthographicCamera(innerWidth / -16, innerWidth / 16, innerHeight / 16, innerHeight / -16, -200, 500);
        camera.position.set(-90, 150, 120);
        camera.lookAt(scene.position);
        const render = new THREE.WebGLRenderer();
        render.shadowMap.enabled = true;
        render.setSize(innerWidth, innerHeight);

        const ambientLight = new THREE.AmbientLight(0x222222);
        scene.add(ambientLight);

        const spotLight = new THREE.SpotLight(0xffffff);
        spotLight.castShadow = true;
        spotLight.shadow.mapSize = new THREE.Vector2(1024, 1024);
        spotLight.shadow.camera.far = 130;
        spotLight.shadow.camera.near = 10;
        spotLight.position.set(-30, 90, 0);
        scene.add(spotLight);

        const axes = new THREE.AxesHelper(50);
        scene.add(axes);

        const planeGeometry = new THREE.PlaneGeometry(100, 100);
        const planeMaterial = new THREE.MeshLambertMaterial({ color: 0xaaaaaa });
        const planeMesh = new THREE.Mesh(planeGeometry, planeMaterial);
        planeMesh.position.y = -2;
        planeMesh.rotation.x = -Math.PI * .5;
        planeMesh.receiveShadow = true;
        scene.add(planeMesh);

        const { innerWidth: w, innerHeight: h } = planeGeometry.parameters;

        for (let x = 0; x < (h / 5); x++) {
            for (let y = 0; y < (w / 5); y++) {

                const cubeGeometry = new THREE.BoxGeometry(3, 3, 3);
                const cubeMaterial = new THREE.MeshLambertMaterial({ color: 0xff00ff });
                cubeMaterial.color = new THREE.Color(0, Math.random() + .2, 0);
                const cubeMesh = new THREE.Mesh(cubeGeometry, cubeMaterial);
                cubeMesh.position.x = -(w / 2) + 2 + (x * 5);
                cubeMesh.position.y = 0;
                cubeMesh.position.z = -(h / 2) + 2 + (y * 5);
                scene.add(cubeMesh);

            }
        }

        const boxGeometry = new THREE.BoxGeometry(8, 8, 8);
        const boxMaterial = new THREE.MeshLambertMaterial({ color: 0xff2288 });
        const boxMesh = new THREE.Mesh(boxGeometry, boxMaterial);
        boxMesh.position.y = 8;
        boxMesh.castShadow = true;
        scene.add(boxMesh);

        const guiState = {
            showText: '透视投影摄像机',
            changeCamera() {

                if (camera instanceof THREE.PerspectiveCamera) {
                    camera = new THREE.OrthographicCamera(innerWidth / -16, innerWidth / 16, innerHeight / 16, innerHeight / -16, -200, 500);
                    this.showText = '正交投影摄像机'
                } else {
                    camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .1, 1000);
                    this.showText = '透视投影摄像机'
                }

                camera.position.set(-90, 150, 120);
                camera.lookAt(scene.position);

            }
        };

        const gui = new dat.GUI();
        gui.add(guiState, 'showText').listen();
        gui.add(guiState, 'changeCamera');

        let pos = 0;

        const webglUpdate = () => {

            pos += .05;

            boxMesh.position.x = 30 * Math.sin(pos);
            camera.lookAt(boxMesh.position);
            render.render(scene, camera);
        };

        const webglRender = () => {

            webglUpdate();

            requestAnimationFrame(webglRender);
        };

        const webglMounted = () => {

            container.value.appendChild(render.domElement);
            render.render(scene, camera);

            webglRender();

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

        // ╚════════════════════════════════════════════════════════════════════════════════════╝

        onMounted(() => {
            webglMounted();
        });

        onUnmounted(() => {
            webglUnmounted();
        });

        window.addEventListener('resize', () => {
            webglResize();
        }, false);

        return {
            container
        };
    }
};
</script>

<style lang="scss" scoped>

</style>
