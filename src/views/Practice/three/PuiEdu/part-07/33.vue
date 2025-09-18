<template>
<div class="practice-33">
    <div ref="containerRef"></div>
</div>
</template>

<script>
import { onMounted, onUnmounted, ref } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader';
import { DDSLoader } from 'three/examples/jsm/loaders/DDSLoader';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader';
import dat from 'dat.gui';
import { getClientSize } from '@/assets/js/custom';

export default {
    name: 'practice-33',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, .01, 100000);
        camera.position.set(15, 10, 30);
        camera.lookAt(scene.position);
        scene.add(camera);
        const render = new THREE.WebGLRenderer({ antialias: true });
        render.setSize(innerWidth, innerHeight);
        render.shadowMap.enabled = true;
        render.setPixelRatio(window.devicePixelRatio);
        const controls = new OrbitControls(camera, render.domElement);
        controls.update();
        const gui = new dat.GUI();
        /*  Loader
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const createOBJLoader = (basicPath) => {
            const loader = new OBJLoader(manager);
            if (typeof basicPath === 'string' && basicPath !== '') {
                loader.setPath(basicPath);
            }
            return loader;
        };
        const createTextureLoader = (basicPath) => {
            const loader = new THREE.TextureLoader(manager);
            if (typeof basicPath === 'string' && basicPath !== '') {
                loader.setPath(basicPath);
            }
            return loader;
        };
        const createMTLLoader = (basicPath) => {
            const loader = new MTLLoader(manager);
            if (typeof basicPath === 'string' && basicPath !== '') {
                loader.setPath(basicPath);
            }
            return loader;
        };

        let objects;
        let texture;
        const loadModel = () => {
            objects.scale.set(.1, .1, .1);
            scene.add(objects);
        };
        const manager = new THREE.LoadingManager(loadModel);
        manager.onProgress = (item, loaded, total) => {
            console.log(item, loaded, total);
        };
        manager.addHandler(/\.dds$/i, new DDSLoader(manager));

        /*  Helper
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const axesHelper = new THREE.AxesHelper(100);
        scene.add(axesHelper);

        /*  Lights
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const ambientLight = new THREE.AmbientLight(0xcccccc, 1);
        scene.add(ambientLight);
        const pointLight = new THREE.PointLight(0xffffff, 2);
        pointLight.position.copy(camera.position)
        camera.add(pointLight);

        /*  Objects
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const textLoader = createTextureLoader('/practice/three/PuiEdu/part-07/33/textures/');
        texture = textLoader.load('uv_grid_opengl.jpg');
        const objLoader = createOBJLoader('/practice/three/PuiEdu/part-07/33/male02/');
        const mtlLoader = createMTLLoader('/practice/three/PuiEdu/part-07/33/male02/');
        let mtlMaterial;
        const onProgress = (xhr) => {
            if (xhr.lengthComputable) {
                const percentComplete = xhr.loaded / xhr.total * 100;
                console.log(Math.round(percentComplete) + '% downloaded');
            }
        };
        const onError = () => {};
        mtlLoader.load('male02_dds.mtl', (mat) => {
            mat.preload();
            mtlMaterial = mat;
            objLoader.setMaterials(mat);
            objLoader.load('male02.obj', (obj) => {
                objects = obj;
            }, onProgress, onError);
        });
        /*  Lifecycle
          ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const webglMounted = () => {
            containerRef.value.appendChild(render.domElement);
            render.render(scene, camera);
        };
        const webglUpdate = () => {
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

        return { containerRef };
    }
};
</script>

<style scoped>

</style>
