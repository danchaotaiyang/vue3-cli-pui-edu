<template>
<div class="practice-22">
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
    name: 'practice-22',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xeeeeee);
        const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .1, 1000);
        camera.position.set(50, 50, 50);
        camera.lookAt(scene.position);
        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);
        const controls = new OrbitControls(camera, render.domElement);
        controls.update();
        const gui = new dat.GUI();

        /*  Helpers
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const axesHelper = new THREE.AxesHelper(100);
        scene.add(axesHelper);

        /*  Loaders
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  TextureLoader  ≡≡≡//
        const textureLoader = new THREE.TextureLoader();
        //≡≡≡  CubeTextureLoader  ≡≡≡//
        const cubeTextureLoader = new THREE.CubeTextureLoader();

        /*  Geometries
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  Ground  ≡≡≡//
        const groundGeometry = new THREE.PlaneGeometry(200, 200);
        const groundMaterial = new THREE.MeshBasicMaterial({ color: 0x777777 });
        const groundMesh = new THREE.Mesh(groundGeometry, groundMaterial);
        groundMesh.rotation.x = -Math.PI / 2;
        groundMesh.position.y = -20;
        scene.add(groundMesh);

        //≡≡≡  BoxGeometry  ≡≡≡//
        const boxSettingState = {
            color: 0x7777ff,
            visible: true,
            transparent: false,
            opacity: 1,
            side: 'front', // FrontSide BackSide, DoubleSide
            depthTest: true,
            depthWrite: true,
            alphaTest: 0
        };
        const sides = {
            front: THREE.FrontSide,
            back: THREE.BackSide,
            double: THREE.DoubleSide
        };
        const boxGeometry = new THREE.BoxGeometry(15, 15, 15);
        const boxMaterial = new THREE.MeshBasicMaterial(boxSettingState);
        const boxMesh = new THREE.Mesh(boxGeometry, boxMaterial);
        scene.add(boxMesh);
        const brick = textureLoader.load('/practice/three/PuiEdu/part-05/21/textures/brick_roughness.jpg');
        boxMaterial.map = brick;
        boxMaterial.envMap = createEnv();

        //≡≡≡  SettingFolder  ≡≡≡//
        const settingFolder = gui.addFolder('Setting');
        settingFolder.add(boxSettingState, 'visible').onChange((value) => {
            boxMaterial.visible = value;
        });
        settingFolder.add(boxSettingState, 'transparent').onChange((value) => {
            boxMaterial.transparent = value;
            boxMaterial.needsUpdate = true;
        });
        settingFolder.add(boxSettingState, 'opacity', 0, 1).onChange((value) => {
            boxMaterial.opacity = value;
        });
        settingFolder.add(boxSettingState, 'side', [ 'front', 'back', 'double' ]).onChange((value) => {
            boxMaterial.side = sides[ value ];
            boxMaterial.needsUpdate = true;
        });
        settingFolder.add(boxSettingState, 'depthTest').onChange((value) => {
            boxMaterial.depthTest = value;
        });
        settingFolder.add(boxSettingState, 'depthWrite').onChange((value) => {
            boxMaterial.depthWrite = value;
        });
        settingFolder.add(boxSettingState, 'alphaTest', 0, 1).onChange((value) => {
            boxMaterial.alphaTest = value;
        });

        //≡≡≡  BasicMaterialFolder  ≡≡≡//
        const basicMaterialState = {
            color: 0x7777ff,
            wireframe: false,
            map: true,
            reflectivity: 1,
            refractionRatio: .98,
            combine: 'Multiply',
            alphaMap: true
        };
        const combines = {
            Multiply: THREE.MultiplyOperation,
            Mix: THREE.MixOperation,
            Add: THREE.AddOperation
        };
        const basicMaterialFolder = gui.addFolder('BasicMaterial');
        basicMaterialFolder.addColor(basicMaterialState, 'color').onChange((value) => {
            boxMaterial.color = new THREE.Color(value);
        });
        basicMaterialFolder.add(basicMaterialState, 'wireframe').onChange((value) => {
            boxMaterial.wireframe = value;
        });
        basicMaterialFolder.add(basicMaterialState, 'map').onChange((value) => {
            boxMaterial.map = value ? brick : null;
            boxMaterial.needsUpdate = true;
        });
        basicMaterialFolder.add(basicMaterialState, 'reflectivity', 0, 1).onChange((value) => {
            boxMaterial.reflectivity = value;
        });
        basicMaterialFolder.add(basicMaterialState, 'refractionRatio', 0, 1).onChange((value) => {
            boxMaterial.refractionRatio = value;
        });
        basicMaterialFolder.add(basicMaterialState, 'combine', [ 'Multiply', 'Mix', 'Add' ]).onChange((value) => {
            boxMaterial.combine = combines[ value ];
            boxMaterial.needsUpdate = true;
        });
        const alphaMapTexture = textureLoader.load('/practice/three/PuiEdu/part-05/22/alphaMap.jpg');
        boxMaterial.alphaMap = alphaMapTexture;
        basicMaterialFolder.add(basicMaterialState, 'alphaMap').onChange((value) => {
            boxMaterial.alphaMap = value ? alphaMapTexture : null;
            boxMaterial.needsUpdate = true;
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

        function createEnv() {
            const urls = [
                '/practice/three/PuiEdu/part-05/22/textures/pos-x.jpg', '/practice/three/PuiEdu/part-05/22/textures/neg-x.jpg',
                '/practice/three/PuiEdu/part-05/22/textures/pos-y.jpg', '/practice/three/PuiEdu/part-05/22/textures/neg-y.jpg',
                '/practice/three/PuiEdu/part-05/22/textures/pos-z.jpg', '/practice/three/PuiEdu/part-05/22/textures/neg-z.jpg'
            ];
            const refCube = cubeTextureLoader.load(urls);
            refCube.mapping = THREE.CubeReflectionMapping;
            refCube.format = THREE.RGBFormat;
            return refCube;
        }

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
