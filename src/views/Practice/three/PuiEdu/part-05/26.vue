<template>
<div class="practice-26">
    <div ref="containerRef"></div>
</div>
</template>

<script>
import { onMounted, onUnmounted, ref } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader';
import dat from 'dat.gui';
import { getClientSize } from '@/assets/js/custom';

export default {
    name: 'practice-26',
    setup() {
        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, 1, 1000);
        camera.position.set(30, 50, 120);
        camera.lookAt(scene.position);
        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);
        const controls = new OrbitControls(camera, render.domElement);
        controls.update();
        const gui = new dat.GUI();

        /*  Loaders
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  ObjectLoader  ≡≡≡//
        const objectLoader = (basicPath) => {
            const loader = new OBJLoader();
            if (typeof basicPath === 'string' && basicPath !== '') {
                loader.setPath(basicPath);
            }
            return loader;
        };

        /*  Helpers
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  AxesHelper  ≡≡≡//
        const axesHelper = new THREE.AxesHelper(50);
        scene.add(axesHelper);

        /*  Lights
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  SpotLight  ≡≡≡//
        const spotLight = new THREE.SpotLight(0xffffff, .6);
        spotLight.position.set(0, 30, 60);
        spotLight.castShadow = true;
        scene.add(spotLight);

        /*  Geometries
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  Plane  ≡≡≡//
        const planeGeometry = new THREE.PlaneGeometry(100, 100);
        const planeMaterial = new THREE.MeshLambertMaterial({ color: 0xaaaaaa });
        const planeMesh = new THREE.Mesh(planeGeometry, planeMaterial);
        planeMesh.rotation.x = -Math.PI / 2;
        scene.add(planeMesh);

        /*  Objects
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  Car  ≡≡≡//
        const carState = {
            color: 0x7777ff,
            emissive: 0x7777ff,
            metalness: 0,
            roughness: 0,
            wireframe: false,
            wireframeLinewidth: 1,
            clearcoat: 1,
            clearcoatRoughness: 1,
            reflectivity: 0
        };
        //=--  向模型添加材质  --=//
        const setMaterialGroup = (material, group) => {
            if (group instanceof THREE.Mesh) {
                group.material = material;
            } else if (group instanceof THREE.Group) {
                group.children.map((d) => {
                    setMaterialGroup(material, d);
                });
            }
        };
        //=--  模型加载  --=//
        const loadModel = (material, model) => {
            const loader = objectLoader('/practice/three/PuiEdu/part-05/26/');
            let mesh = null;
            return new Promise((resolve, reject) => {
                try {
                    // '25/objects/car.obj'
                    loader.load(model, (loaded) => {
                        mesh = loaded;
                        if (material) {
                            setMaterialGroup(material, mesh);
                        }
                        resolve(mesh);
                    });
                } catch (e) {
                    console.warn(e);
                    reject(e);
                }
            });
        };
        // const carMaterial = new THREE.MeshStandardMaterial({ color: 0x7777ff });
        const carMaterial = new THREE.MeshPhysicalMaterial({ color: carState.color });
         const loadCar = async () => {
            try {
                const carObject = await loadModel(carMaterial, 'objects/car.obj');
                scene.add(carObject);
            } catch (e) {
                console.warn(e);
            }
        };
        loadCar();
        //≡≡≡  CarFolder  ≡≡≡//
        const carFolder = gui.addFolder('Car');
        carFolder.addColor(carState, 'color').onChange((value) => {
            carMaterial.color.setStyle(value);
        });
        carFolder.addColor(carState, 'emissive').onChange((value) => {
            carMaterial.color = new THREE.Color(value);
        });
        carFolder.add(carState, 'metalness', 0, 1, .01).onChange((value) => {
            carMaterial.metalness = value;
        });
        carFolder.add(carState, 'roughness', 0, 1, .01).onChange((value) => {
            carMaterial.roughness = value;
        });
        carFolder.add(carState, 'wireframe').onChange((value) => {
            carMaterial.wireframe = value;
        });
        carFolder.add(carState, 'wireframeLinewidth', 1, 20).onChange((value) => {
            carMaterial.wireframeLinewidth = value;
        });
        carFolder.add(carState, 'clearcoat', 0, 1).onChange((value) => {
            carMaterial.clearCoat = value;
        });
        carFolder.add(carState, 'clearcoatRoughness', 0, 1, .01).onChange((value) => {
            carMaterial.clearCoatRoughness = value;
        });
        carFolder.add(carState, 'reflectivity', 0, 1, .01).onChange((value) => {
            carMaterial.reflectivity = value;
        });

        /*  LifeCycle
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
