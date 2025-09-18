<template>
<div class="practice-17">
    <div ref="containerRef"></div>
    <div id="stats"></div>
</div>
</template>

<script>
import { onMounted, onUnmounted, ref } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import dat from 'dat.gui';
import { getClientSize } from '@/assets/js/custom';

export default {
    name: 'practice-17',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        const target = new THREE.Vector3(14, 6, 20);
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(20, innerWidth / innerHeight, .1, 1000);
        camera.position.set(25, 40, 85);
        camera.lookAt(target);
        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);
        const controls = new OrbitControls(camera, render.domElement);
        controls.update();
        controls.target = target;

        /*  dat.GUI
        ──────────────────────────────────────────────────────────────────────────────────────*/
        const gui = new dat.GUI();

        /*  Helpers
        ──────────────────────────────────────────────────────────────────────────────────────*/
        const axesHelper = new THREE.AxesHelper(50);
        scene.add(axesHelper);

        /*  Geometries
        ──────────────────────────────────────────────────────────────────────────────────────*/
        const points = new Array(10).fill(0).map((d, i) => {
            const x = i * 3;
            const y = Math.sin(i) * 5;
            const z = i * 3;
            const p = new THREE.Vector3(x, y, z);

            const g = new THREE.SphereGeometry(.1);
            const m = new THREE.MeshBasicMaterial({ color: 0xff0000 });
            const s = new THREE.Mesh(g, m);
            s.position.copy(p);
            scene.add(s);

            return p;
        });

        const path = new THREE.CatmullRomCurve3(points);

        //<<<  LineGeometry  >>>//
        const lineGeometry = new THREE.BufferGeometry();
        lineGeometry.setFromPoints(path.getPoints(100));
        const lineMaterial = new THREE.LineBasicMaterial({ color: 0xffff00 });
        const lineMesh = new THREE.Line(lineGeometry, lineMaterial);
        scene.add(lineMesh);

        //<<<  TubeGeometry  >>>//
        const tubeState = {
            tubularSegments: 50, radius: 3, radialSegments: 30, closed: false
        };
        let tubeMesh;
        const createTubeGeometry = () => {
            if (tubeMesh) {
                scene.remove(tubeMesh);
            }
            const tubeGeometry = new THREE.TubeGeometry(path, tubeState.tubularSegments, tubeState.radius, tubeState.radialSegments, tubeState.closed);
            const tubeMaterial = new THREE.MeshBasicMaterial({ color: 0x00ffff, wireframe: true });
            tubeMesh = new THREE.Mesh(tubeGeometry, tubeMaterial);
            scene.add(tubeMesh);
        };
        createTubeGeometry();
        //<<<  TubeFolder  >>>//
        const tubeFolder = gui.addFolder('TubeGeometry');
        tubeFolder.add(tubeState, 'tubularSegments', points.length, points.length * 10).step(1).onChange(createTubeGeometry);
        tubeFolder.add(tubeState, 'radius', .5, 6).onChange(createTubeGeometry);
        tubeFolder.add(tubeState, 'radialSegments', 3, 100).step(1).onChange(createTubeGeometry);
        tubeFolder.add(tubeState, 'closed').onChange(createTubeGeometry);

        /*  Lifecycle
        ──────────────────────────────────────────────────────────────────────────────────────*/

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
