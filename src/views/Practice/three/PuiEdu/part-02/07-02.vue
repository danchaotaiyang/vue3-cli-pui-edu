<template>
<div class="practice-07-02">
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
    name: 'practice-07-02',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();
        const container = ref();

        // ╔═══ 三维场景 ═════════════════════════════════════════════════════════════════════════════════╗

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .1, 1000);
        camera.position.set(20, 30, 70);
        camera.lookAt(scene.position);

        const render = new THREE.WebGLRenderer();
        render.shadowMap.enabled = true;
        render.setSize(innerWidth, innerHeight);

        const ambientLight = new THREE.AmbientLight(0x222222);
        scene.add(ambientLight);

        const spotLight = new THREE.SpotLight(0xeeeeee);
        spotLight.castShadow = true;
        spotLight.position.set(30, 70, 10);
        spotLight.shadow.mapSize = new THREE.Vector2(1024, 1024);
        spotLight.shadow.camera.far = 110;
        spotLight.shadow.camera.near = 40;
        scene.add(spotLight);

        const axes = new THREE.AxesHelper(30);
        scene.add(axes);

        const planeGeometry = new THREE.PlaneGeometry(120, 120);
        const planeMaterial = new THREE.MeshLambertMaterial({ color: 0xcccccc });
        const planeMesh = new THREE.Mesh(planeGeometry, planeMaterial);
        planeMesh.receiveShadow = true;
        planeMesh.position.y = -5;
        planeMesh.rotation.x = -Math.PI * .5;
        scene.add(planeMesh);

        // 盒子几何体
        const refCubeGeometry = new THREE.BoxGeometry(6, 6, 6);
        const refCubeMaterial = new THREE.MeshLambertMaterial({ color: 0xff00ff });
        const refCubeMesh = new THREE.Mesh(refCubeGeometry, refCubeMaterial);
        refCubeMesh.castShadow = true;
        refCubeMesh.position.x = -10;
        refCubeMesh.position.z = -10;
        scene.add(refCubeMesh);

        // 盒子几何体
        const showCubeGeometry = new THREE.BoxGeometry(6, 6, 6);
        const showCubeMaterial = new THREE.MeshLambertMaterial({ color: 0xffff00 });
        const showCubeMesh = new THREE.Mesh(showCubeGeometry, showCubeMaterial);
        showCubeMesh.castShadow = true;
        showCubeMesh.position.x = 0;
        showCubeMesh.position.y = 3;
        showCubeMesh.position.z = 0;
        scene.add(showCubeMesh);

        const guiState = {
            positionX: 0,
            positionY: 0,
            positionZ: 0,
            scaleX: 1,
            scaleY: 1,
            scaleZ: 1,
            rotationX: 0,
            rotationY: 0,
            rotationZ: 0,
            translateX: 0,
            translateY: 0,
            translateZ: 0,
            visible: true
        };
        const gui = new dat.GUI();
        gui.add(guiState, 'positionX', -30, 30);
        gui.add(guiState, 'positionY', -30, 30);
        gui.add(guiState, 'positionZ', -30, 30);
        gui.add(guiState, 'scaleX', 0, 10);
        gui.add(guiState, 'scaleY', 0, 10);
        gui.add(guiState, 'scaleZ', 0, 10);
        gui.add(guiState, 'rotationX', 0, Math.PI * 2);
        gui.add(guiState, 'rotationY', 0, Math.PI * 2);
        gui.add(guiState, 'rotationZ', 0, Math.PI * 2);
        gui.add(guiState, 'translateX', -30, 30);
        gui.add(guiState, 'translateY', -30, 30);
        gui.add(guiState, 'translateZ', -30, 30);
        gui.add(guiState, 'visible');

        const webglMounted = () => {

            container.value.appendChild(render.domElement);

            render.render(scene, camera);

            renderScene();

        };

        const webglUpdate = () => {

            showCubeMesh.position.set(guiState.positionX, guiState.positionY, guiState.positionZ);
            showCubeMesh.scale.set(guiState.scaleX, guiState.scaleY, guiState.scaleZ);
            showCubeMesh.rotation.set(guiState.rotationX, guiState.rotationY, guiState.rotationZ);
            showCubeMesh.translateX(guiState.translateX);
            showCubeMesh.translateY(guiState.translateY);
            showCubeMesh.translateZ(guiState.translateZ);
            showCubeMesh.visible = guiState.visible;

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

        // ╚═══ 三维场景 ═════════════════════════════════════════════════════════════════════════════════╝

        const renderScene = () => {

            webglUpdate();

            requestAnimationFrame(renderScene);

        };

        onMounted(() => {

            webglMounted();

        });

        onUnmounted(() => {

            webglUnmounted();

        });

        window.addEventListener('resize', () => {

            webglResize();

        });

        return {
            container
        };
    }
};
</script>

<style lang="scss" scoped>

</style>
