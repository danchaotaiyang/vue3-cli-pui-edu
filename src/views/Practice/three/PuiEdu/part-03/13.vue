<template>
<div class="practice-13">
    <div ref="containerRef"></div>
    <div id="stats"></div>
</div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Lensflare, LensflareElement } from 'three/examples/jsm/objects/Lensflare.js';
import dat from 'dat.gui';
import { getClientSize } from '@/assets/js/custom';

export default {
    name: 'practice-13',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        const scene = new THREE.Scene();

        const target = new THREE.Vector3(0, 1.5, 0);
        const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, .1, 1000);
        camera.position.set(-1, 1, -5);
        camera.lookAt(target);

        const render = new THREE.WebGLRenderer();
        render.shadowMap.enabled = true;
        render.setSize(innerWidth, innerHeight);

        const controls = new OrbitControls(camera, render.domElement);
        controls.update();
        controls.target = target;

        /*  Loaders
        ──────────────────────────────────────────────────────────────────────────────────────*/

        //>>>  TextureLoader  <<<//
        const textureLoader = new THREE.TextureLoader();
        const loadTexture = (texture) => {
            return new Promise((resolve, reject) => {
                try {
                    textureLoader.setPath('/practice/three/PuiEdu/part-03/13');
                    textureLoader.load(texture, (result) => {
                        resolve(result);
                    });
                } catch (e) {
                    console.warn(e);
                    reject(e);
                }
            });
        };

        //>>>  GLTFLoader  <<<//
        const gltfLoader = new GLTFLoader();
        const loadGLTFModel = (model) => {
            return new Promise((resolve, reject) => {
                try {
                    gltfLoader.setPath('/practice/three/PuiEdu/part-03/13');
                    gltfLoader.load(model, (result) => {
                        resolve(result);
                    });
                } catch (e) {
                    console.warn(e);
                    reject(e);
                }
            });
        };

        /*  Lights
        ───────────────────────────────────────────────────────────────────────────────────────*/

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
            groundColor: 0xffffff,
            intensity: 1,
            visible: true
        };
        const hemisphereLight = new THREE.HemisphereLight(hemisphereState.skyColor, hemisphereState.groundColor, hemisphereState.intensity);
        hemisphereLight.castShadow = true;
        hemisphereLight.visible = hemisphereState.visible;
        hemisphereLight.position.set(100, 50, 100);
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
            });
            scene.add(glb.scene);
        };

        loadGLTFModel('/model/untitled.glb').then((glb) => {
            renderGLB(glb);
        });

        //>>>  Lensflare  <<<//
        const lensflare = new Lensflare();
        const lensflareState = {
            'color-01': 0xffffff,
            'size-01': 500,
            'distance-01': 0,
            'color-02': 0xffffff,
            'size-02': 30,
            'distance-02': .2,
            'color-03': 0xffffff,
            'size-03': 60,
            'distance-03': .6
        };
        let lf1;
        let lf2;
        let lf3;
        const loadLensflare = async () => {
            try {
                const textureFlare0 = await loadTexture('/texture/lensflare0.png');
                const textureFlare1 = await loadTexture('/texture/lensflare1.png');
                lf1 = new LensflareElement(textureFlare0, lensflareState[ 'size-01' ], lensflareState[ 'distance-01' ]);
                lensflare.addElement(lf1);
                lf2 = new LensflareElement(textureFlare1, lensflareState[ 'size-02' ], lensflareState[ 'distance-02' ]);
                lensflare.addElement(lf2);
                lf3 = new LensflareElement(textureFlare1, lensflareState[ 'size-03' ], lensflareState[ 'distance-03' ]);
                lensflare.addElement(lf3);
                hemisphereLight.add(lensflare);
            } catch (e) {
                console.warn(e);
            }
        };

        loadLensflare();

        /*  dat.GUI
        ──────────────────────────────────────────────────────────────────────────────────────*/

        const gui = new dat.GUI();

        //───  hemisphereFolder  ───────────────────────────────────────────────────────────────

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

        //───  lensflareFolder  ────────────────────────────────────────────────────────────────

        const lensflareFolder = gui.addFolder('Lensflare');
        lensflareFolder.addColor(lensflareState, 'color-01').onChange((value) => {
            lf1.color = new THREE.Color(value);
        });
        lensflareFolder.add(lensflareState, 'size-01', 1, 1000).onChange((value) => {
            lf1.size = value;
        });
        lensflareFolder.add(lensflareState, 'distance-01', 0, 1).onChange((value) => {
            lf1.distance = value;
        });
        lensflareFolder.addColor(lensflareState, 'color-02').onChange((value) => {
            lf2.color = new THREE.Color(value);
        });
        lensflareFolder.add(lensflareState, 'size-02', 1, 1000).onChange((value) => {
            lf2.size = value;
        });
        lensflareFolder.add(lensflareState, 'distance-02', 0, 1).onChange((value) => {
            lf2.distance = value;
        });
        lensflareFolder.addColor(lensflareState, 'color-03').onChange((value) => {
            lf3.color = new THREE.Color(value);
        });
        lensflareFolder.add(lensflareState, 'size-03', 1, 1000).onChange((value) => {
            lf3.size = value;
        });
        lensflareFolder.add(lensflareState, 'distance-03', 0, 1).onChange((value) => {
            lf3.distance = value;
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
