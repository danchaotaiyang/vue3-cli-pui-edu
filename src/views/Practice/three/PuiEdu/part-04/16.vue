<template>
<div class="practice-16">
    <div ref="containerRef"></div>
    <div id="stats"></div>
</div>
</template>

<script>
import { onMounted, onUnmounted, ref } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ConvexGeometry } from 'three/examples/jsm/geometries/ConvexGeometry.js';
import dat from 'dat.gui';
import { getClientSize } from '@/assets/js/custom';

export default {
    name: 'practice-16',
    setup() {
        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(20, innerWidth / innerHeight, .1, 1000);
        camera.position.set(60, 60, 60);
        camera.lookAt(scene.position);
        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);
        const controls = new OrbitControls(camera, render.domElement);
        controls.update();

        /*  dat.GUI
        ──────────────────────────────────────────────────────────────────────────────────────*/
        const gui = new dat.GUI();

        /*  Helpers
        ──────────────────────────────────────────────────────────────────────────────────────*/
        const axesHelper = new THREE.AxesHelper(50);
        scene.add(axesHelper);

        /*  Geometries
        ──────────────────────────────────────────────────────────────────────────────────────*/
        //>>>  ConvexGeometry  <<<//
        const convexPoints = new Array(20).fill(0).map(() => {
            const x = Math.random() * 40 - 20;
            const y = Math.random() * 40 - 20;
            const z = Math.random() * 40 - 20;
            const p = new THREE.Vector3(x, y, z);

            const g = new THREE.SphereGeometry(.3);
            const m = new THREE.MeshBasicMaterial({ color: 0xff0000 });
            const t = new THREE.Mesh(g, m);
            t.position.copy(p);
            scene.add(t);

            return p;
        });
        const convexGeometry = new ConvexGeometry(convexPoints);
        const convexMaterial = new THREE.MeshBasicMaterial({
            color: 0x00ff00,
            wireframe: true
        });
        const convexMesh = new THREE.Mesh(convexGeometry, convexMaterial);
        scene.add(convexMesh);

        //>>>  LatheGeometry  <<<//
        const start = 5;
        const lathePoints = new Array(25).fill(0).map((d, i) => {
            const s = start + i;
            const x = s + 1;
            const y = -Math.sin((s + 1) / 10) * 10 - Math.cos((s + 1) / 10) * 10;

            return new THREE.Vector2(x, y);
        });
        const latheState = {
            segments: 50, phiStart: 0, phiLength: Math.PI * 2
        };
        let latheMesh;
        const createLatheGeometry = () => {
            if (latheMesh) {
                scene.remove(latheMesh);
            }
            const latheGeometry = new THREE.LatheGeometry(lathePoints, latheState.segments, latheState.phiStart, latheState.phiLength);
            const latheMaterial = new THREE.MeshBasicMaterial({
                color: 0x00ff00,
                wireframe: true
            });
            latheMesh = new THREE.Mesh(latheGeometry, latheMaterial);
            scene.add(latheMesh);
        };
        createLatheGeometry();
        //>>>  LatheFolder  <<<//
        const latheFolder = gui.addFolder('LatheGeometry');
        latheFolder.add(latheState, 'segments', 3, 100).onChange(createLatheGeometry);
        latheFolder.add(latheState, 'phiStart', 0, Math.PI * 2).onChange(createLatheGeometry);
        latheFolder.add(latheState, 'phiLength', 0, Math.PI * 2).onChange(createLatheGeometry);

        /*  Lifecycle
        ──────────────────────────────────────────────────────────────────────────────────────*/
        const webglMounted = () => {
            containerRef.value.appendChild(render.domElement);
            render.render(scene, camera);
        };

        const webglUpdate = () => {
            controls.update();
            render.render(scene, camera);
        };

        const webglUnmounted = () => {
        };

        const webglResize = () => {
            const { innerWidth, innerHeight } = getClientSize();
            camera.aspect = innerWidth / innerHeight;
            camera.updateProjectionMatrix();
            render.setSize(innerWidth, innerHeight);
        };

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ End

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
