<template>
<div class="practice-18">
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
    name: 'practice-18',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();
        const gui = new dat.GUI();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        const target = new THREE.Vector3(5, 16, 0);
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(20, innerWidth / innerHeight, .1, 1000);
        camera.position.set(40, 140, 180);
        camera.lookAt(target);
        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);
        const controls = new OrbitControls(camera, render.domElement);
        controls.update();
        controls.target = target;
        const axesHelper = new THREE.AxesHelper(50);
        scene.add(axesHelper);

        /*  Geometries
        ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const logoShape = new THREE.Shape();
        logoShape.moveTo(0, 0);
        logoShape.lineTo(34,0);
        logoShape.lineTo(30,38);
        logoShape.lineTo(-5,47);
        logoShape.lineTo(-23,13);
        logoShape.lineTo(-6,-25);
        logoShape.lineTo(-5,21);
        logoShape.lineTo(10,28);
        logoShape.lineTo(25,10);
        logoShape.lineTo(0,0);

        //≡≡≡  Logo2D  ≡≡≡//
        const shapeGeometry = new THREE.ShapeGeometry(logoShape);
        const shapeMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000, side: THREE.DoubleSide });
        const shapeMesh = new THREE.Mesh(shapeGeometry, shapeMaterial);
        scene.add(shapeMesh);

        //≡≡≡  Logo3D  ≡≡≡//
        const extrudeSetting = {
            wireframe: true,
            depth: 10,
            steps: 1,
            bevelEnabled: false,
            bevelThickness: 1,
            bevelSegments: 1,
            bevelSize: -.1,
            bevelOffset: 0
        };
        let extrudeMesh;
        const createExtrudeGeometry = () => {
            if (extrudeMesh) {
                scene.remove(extrudeMesh);
            }
            const extrudeGeometry = new THREE.ExtrudeGeometry(logoShape, extrudeSetting);
            const extrudeMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00, side: THREE.DoubleSide, wireframe: extrudeSetting.wireframe });
            extrudeMesh = new THREE.Mesh(extrudeGeometry, extrudeMaterial);
            scene.add(extrudeMesh);
        };
        createExtrudeGeometry();

        //≡≡≡  Logo3DFolder  ≡≡≡//
        const extrudeFolder = gui.addFolder('ExtrudeGeometry');
        extrudeFolder.add(extrudeSetting, 'wireframe').onChange(createExtrudeGeometry);
        extrudeFolder.add(extrudeSetting, 'depth', 0, 100).onChange(createExtrudeGeometry);
        extrudeFolder.add(extrudeSetting, 'steps', 0, 100).step(1).onChange(createExtrudeGeometry);
        extrudeFolder.add(extrudeSetting, 'bevelEnabled').onChange(createExtrudeGeometry);
        extrudeFolder.add(extrudeSetting, 'bevelThickness', 0, 5).onChange(createExtrudeGeometry);
        extrudeFolder.add(extrudeSetting, 'bevelSegments', 0, 50).step(1).onChange(createExtrudeGeometry);
        extrudeFolder.add(extrudeSetting, 'bevelSize', -5, 5).onChange(createExtrudeGeometry);
        extrudeFolder.add(extrudeSetting, 'bevelOffset', 0, 10).onChange(createExtrudeGeometry);

        /*  Lifecycle
        ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const webglMounted = () => {
            containerRef.value.appendChild(render.domElement);
            render.render(scene, camera);
        };

        const webglUpdate = () => {
            render.render(scene, camera);
            controls.update();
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

        return {
            containerRef
        };
    }
};
</script>

<style scoped>

</style>
