<template>
<div class="practice-05">
    <div ref="container"></div>
    <div id="stats"></div>
</div>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import * as THREE from 'three';
import dat from 'dat.gui';

import { createStats } from '@/assets/js/Three';

export default {
    name: 'practice-05',
    setup() {

        const { innerWidth, innerHeight } = window;
        const container = ref();

// ╔════════════════════════════════════════════════════════════════════════════════════╗

        let stats;
        const ctrlParams = {};
        const ctrl = new dat.GUI();

// ╚════════════════════════════════════════════════════════════════════════════════════╝

// ╔════════════════════════════════════════════════════════════════════════════════════╗

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, .1, 1000);
        camera.position.set(-50, 50, 50);
        camera.lookAt(scene.position);

        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);
        render.shadowMap.enabled = true;

        const ambientLight = new THREE.AmbientLight(0xaaaaaa);
        scene.add(ambientLight);

        const spotLight = new THREE.SpotLight(0xffffff);
        spotLight.position.set(-15, 30, -25);
        spotLight.castShadow = true;
        spotLight.shadow.mapSize = new THREE.Vector2(1024, 1024);
        spotLight.shadow.camera.far = 130;
        spotLight.shadow.camera.near = 40;
        scene.add(spotLight);

        const axes = new THREE.AxesHelper(50);
        scene.add(axes);

// ╚════════════════════════════════════════════════════════════════════════════════════╝

// ╔════════════════════════════════════════════════════════════════════════════════════╗

        const planeGeometry = new THREE.PlaneGeometry(100, 100);
        const planeMaterial = new THREE.MeshLambertMaterial({ color: 0xcccccc });
        const planeMesh = new THREE.Mesh(planeGeometry, planeMaterial);
        planeMesh.rotation.x = Math.PI * -.5;
        planeMesh.receiveShadow = true;
        scene.add(planeMesh);

        ctrlParams.rotationSpeed = .01;
        ctrlParams.jumpSpeed = .01;
        ctrl.add(ctrlParams, 'rotationSpeed', 0, 1);
        ctrl.add(ctrlParams, 'jumpSpeed', 0, 1);
        const cubeGeometry = new THREE.BoxGeometry(6, 6, 6);
        const cubeMaterial = new THREE.MeshLambertMaterial({ color: 0xffff00 });
        const cubeMesh = new THREE.Mesh(cubeGeometry, cubeMaterial);
        cubeMesh.position.set(4, 3, 5);
        cubeMesh.castShadow = true;
        scene.add(cubeMesh);

// ╚════════════════════════════════════════════════════════════════════════════════════╝

// ╔════════════════════════════════════════════════════════════════════════════════════╗

        let gap = 0;

        const renderScene = () => {

            cubeMesh.rotation.x += ctrlParams.rotationSpeed;
            cubeMesh.rotation.y += ctrlParams.rotationSpeed;
            cubeMesh.rotation.z += ctrlParams.rotationSpeed;

            gap += ctrlParams.jumpSpeed;
            cubeMesh.position.x = 20 + (20 * Math.sin(gap));
            cubeMesh.position.y = 3 + (10 * Math.abs(Math.cos(gap)));

            if (stats) {
                stats.update();
            }

            render.render(scene, camera);

            requestAnimationFrame(renderScene);
        };

// ╚════════════════════════════════════════════════════════════════════════════════════╝

        onMounted(() => {

            container.value.appendChild(render.domElement);
            render.render(scene, camera);

            stats = createStats();

            renderScene();

        });

        onBeforeUnmount(() => {
            if (ctrl) {
                ctrl.destroy();
            }
        });

        window.addEventListener('resize', () => {

            const { innerWidth, innerHeight } = window;

            camera.aspect = innerWidth / innerHeight;
            camera.updateProjectionMatrix();
            render.setSize(innerWidth, innerHeight);

        }, false);

        return {
            container
        };
    }
};
</script>

<style lang="scss" scoped>

</style>
