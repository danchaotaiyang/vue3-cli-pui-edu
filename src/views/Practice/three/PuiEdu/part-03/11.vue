<template>
<div class="practice-11">
    <div ref="containerRef"></div>
    <div id="stats"></div>
</div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import dat from 'dat.gui';
import { getClientSize } from '@/assets/js/custom';

const { innerWidth, innerHeight } = getClientSize();

export default {
    name: 'practice-11',
    setup() {

        const containerRef = ref();

        //■■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, .1, 1000);
        camera.position.set(-10, 20, 35);
        camera.lookAt(scene.position);

        const render = new THREE.WebGLRenderer();
        render.shadowMap.enabled = true;
        render.setSize(innerWidth, innerHeight);

        const controls = new OrbitControls(camera, render.domElement);
        controls.update();

        /*  Loaders
        ──────────────────────────────────────────────────────────────────────────────────────*/
        const gltfLoader = new GLTFLoader();
        const loadGLTFModel = (model) => {
            return new Promise((resolve, reject) => {
                try {
                    gltfLoader.setPath('/practice/three/PuiEdu/part-03/11');
                    gltfLoader.load(model, (gltf) => {
                        resolve(gltf);
                    });
                } catch (e) {
                    console.warn(e);
                    reject(e);
                }
            });
        };

        /*  Lights
        ───────────────────────────────────────────────────────────────────────────────────────*/
        //>>>  AmbientLight  <<<//
        const ambientLight = new THREE.AmbientLight(0xeeeeee);
        ambientLight.castShadow = true;
        // scene.add(ambientLight);

        //>>>  DirectionalLight  <<<//
        const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        directionalLight.position.set(20, 20, 20);
        scene.add(directionalLight);

        //>>>  HemisphereLight  <<<//
        const hemisphereState = {
            skyColor: 0xffffff,
            groundColor: 0xff0000,
            intensity: 1,
            visible: false
        };
        const hemisphereLight = new THREE.HemisphereLight(hemisphereState.skyColor, hemisphereState.groundColor, hemisphereState.intensity);
        hemisphereLight.castShadow = true;
        hemisphereLight.visible = hemisphereState.visible;
        scene.add(hemisphereLight);

        /*  Helpers
        ──────────────────────────────────────────────────────────────────────────────────────*/
        //>>>  AxesHelper  <<<//
        const axesHelper = new THREE.AxesHelper(30);
        scene.add(axesHelper);

        /*  Geometry
        ───────────────────────────────────────────────────────────────────────────────────────*/
        //>>>  Plane  <<<//
        const planeGeometry = new THREE.PlaneGeometry(100, 100);
        const planeMaterial = new THREE.MeshLambertMaterial({ color: 0xcccccc });
        const planeMesh = new THREE.Mesh(planeGeometry, planeMaterial);
        planeMesh.rotation.x = -Math.PI / 2;
        planeMesh.receiveShadow = true;
        scene.add(planeMesh);

        /*  Objects
        ──────────────────────────────────────────────────────────────────────────────────────*/
        //>>>  Untitled  <<<//
        const renderGLB = (glb) => {
            glb.scene.scale.set(.01, .01, .01);
            glb.scene.traverse((d) => {
                if (d.isMesh) {
                    d.castShadow = true;
                }
            })
            scene.add(glb.scene);
        };

        loadGLTFModel('/model/untitled.glb').then((glb) => {
            renderGLB(glb);
        });

        /*  dat.GUI
        ──────────────────────────────────────────────────────────────────────────────────────*/

        const gui = new dat.GUI();
        const hemisphereFolder = gui.addFolder('HemisphereLight');
        hemisphereFolder.addColor(hemisphereState, 'skyColor').onChange((value) => {
            hemisphereLight.color = new THREE.Color(value);
        });
        hemisphereFolder.addColor(hemisphereState, 'groundColor').onChange((value) => {
            hemisphereLight.groundColor = new THREE.Color(value);
        });
        hemisphereFolder.add(hemisphereState, 'intensity', 0, 10).onChange((value) => {
            hemisphereLight.intensity = value;
        });
        hemisphereFolder.add(hemisphereState, 'visible').onChange((value) => {
            hemisphereLight.visible = value;
        });

        /*  Methods
        ───────────────────────────────────────────────────────────────────────────────────────*/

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

        //■■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ End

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

        return { containerRef };
    }
};
</script>

<style lang="scss" scoped>

</style>
