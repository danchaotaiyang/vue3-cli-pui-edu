<template>
<div ref="example" class="practice-04"></div>
</template>

<script>
import { ref, onMounted } from 'vue';
import * as THREE from 'three';

export default {
    name: 'practice-04',
    setup() {

        const example = ref();

        const { innerWidth, innerHeight } = window;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, .1, 1000);
        camera.position.x = -20;
        camera.position.y = 54;
        camera.position.z = 50;
        camera.lookAt(scene.position);

        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);
        render.shadowMap.enabled = true;

        const ambientLight = new THREE.AmbientLight(0xaaaaaa);
        scene.add(ambientLight);

        const spotLight = new THREE.SpotLight(0xffffff, 1);
        spotLight.position.set(-30, 20, -25);
        spotLight.castShadow = true;
        spotLight.shadow.mapSize = new THREE.Vector2(1024, 1024);
        spotLight.shadow.camera.far = 130;
        spotLight.shadow.camera.near = 40;
        scene.add(spotLight);

        const axes = new THREE.AxesHelper(30);
        // axes.setColors(0xff00ff, 0x00ffff, 0xffff00);
        scene.add(axes);

        const planeGeometry = new THREE.PlaneGeometry(100, 100);
        const planeMaterial = new THREE.MeshLambertMaterial({ color: 0xcccccc });
        const planeMesh = new THREE.Mesh(planeGeometry, planeMaterial);
        planeMesh.rotation.x = Math.PI * -.5;
        planeMesh.receiveShadow = true;
        scene.add(planeMesh);

        const cubGeometry = new THREE.BoxGeometry(8, 8, 8);
        const cubMaterial = new THREE.MeshLambertMaterial({ color: 0xffaa00 });
        const cubMesh = new THREE.Mesh(cubGeometry, cubMaterial);
        cubMesh.position.x = 4;
        cubMesh.position.y = 4;
        cubMesh.position.z = 4;
        // cubMesh.rotation.x = 4;
        // cubMesh.rotation.y = 4;
        // cubMesh.rotation.z = 0;
        cubMesh.castShadow = true;
        scene.add(cubMesh);

        onMounted(() => {

            example.value.appendChild(render.domElement);
            render.render(scene, camera);

        });

        window.addEventListener('resize', () => {

            const { innerWidth, innerHeight } = window;

            camera.aspect = innerWidth / innerHeight;
            camera.updateProjectionMatrix();
            render.setSize(innerWidth, innerHeight);

        }, false);

        return {
            example
        };
    }
};
</script>

<style lang="scss" scoped>

</style>
