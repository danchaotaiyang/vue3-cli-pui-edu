<template>
<div class="practice-36">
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
    name: 'practice-36',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .01, 100000);
        camera.position.set(120, 40.6, 120);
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
        const createTextureLoader = (basicPath) => {
            const loader = new THREE.TextureLoader();
            if (typeof basicPath === 'string' && basicPath !== '') {
                loader.setPath(basicPath);
            }
            return loader;
        };
        const textureLoader = createTextureLoader('/practice/three/PuiEdu/part-08/36/textures/');

        /*  Helper
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  坐标辅助器  ≡≡≡//
        const axesHelper = new THREE.AxesHelper(100);
        scene.add(axesHelper);
        //≡≡≡  网格辅助线  ≡≡≡//
        const grid = new THREE.GridHelper(2000, 200, 0xff0000, 0x000000);
        grid.material.opacity = .2;
        grid.material.transparent = true;
        scene.add(grid);

        /*  Lights
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  环境光  ≡≡≡//
        const ambientLight = new THREE.AmbientLight(0xcccccc, .1);
        scene.add(ambientLight);

        //≡≡≡  半球光  ≡≡≡//
        const pointLight = new THREE.PointLight(0xffffff, .2);
        camera.add(pointLight);

        //≡≡≡  半球光  ≡≡≡//
        const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x444444);
        hemisphereLight.position.set(0, 200, 0);
        scene.add(hemisphereLight);

        //≡≡≡  平行光  ≡≡≡//
        const directionalLight = new THREE.DirectionalLight(0xffffff);
        directionalLight.position.set(0, 400, 100);
        directionalLight.castShadow = true;
        directionalLight.shadow.camera.top = 180;
        directionalLight.shadow.camera.bottom = -100;
        directionalLight.shadow.camera.left = -120;
        directionalLight.shadow.camera.right = 120;
        scene.add(directionalLight);


        /*  Geometries
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  地面  ≡≡≡//
        const planeGeometry = new THREE.PlaneGeometry(2000, 2000);
        const planeMaterial = new THREE.MeshPhongMaterial({ color: 0x111111, depthWrite: false });
        const planeMesh = new THREE.Mesh(planeGeometry, planeMaterial);
        planeMesh.rotation.x = -Math.PI / 2;
        planeMesh.receiveShadow = true;
        scene.add(planeMesh);
        scene.background = new THREE.Color(0xa0a0a0);
        scene.fog = new THREE.Fog(0xa0a0a0, .1, 1000)


        /*  Object
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  地球  ≡≡≡//
        const textureEarth = textureLoader.load('earth4096.jpg');
        const earthGeometry = new THREE.SphereGeometry(12, 200, 200);
        const earthMaterial = new THREE.MeshStandardMaterial({
            map: textureEarth,
            metalness: .5,
            roughness: 1,
        });
        const earthMesh = new THREE.Mesh(earthGeometry, earthMaterial);
        earthMesh.castShadow = true;
        earthMesh.position.y = 0;
        scene.add(earthMesh);

        //≡≡≡  地球大气层  ≡≡≡//
        const textureCloud = textureLoader.load('CloudsCopy.png');
        const cloudGeometry = new THREE.SphereGeometry(12.2, 200, 200);
        const cloudMaterial = new THREE.MeshStandardMaterial({
            map: textureCloud,
            metalness: .5,
            roughness: 1,
            transparent: true,
            opacity: .2
        });
        const cloudMesh = new THREE.Mesh(cloudGeometry, cloudMaterial);
        cloudMesh.castShadow = true;
        cloudMesh.position.y = 0;
        scene.add(cloudMesh);

        //≡≡≡  月球  ≡≡≡//
        const r = 30;
        const textureMoon = textureLoader.load('moonSmall.jpg');
        const textureMoonBump = textureLoader.load('moonSmall_H.jpg');
        const moonGeometry = new THREE.SphereGeometry(4, 200, 200);
        const moonMaterial = new THREE.MeshStandardMaterial({
            map: textureMoon,
            bumpMap: textureMoonBump,
            bumpScale: .2,
            metalness: .5,
            roughness: 1
        });
        const moonMesh = new THREE.Mesh(moonGeometry, moonMaterial);
        moonMesh.position.x = r;
        scene.add(moonMesh);

        //≡≡≡  月球轨迹  ≡≡≡//
        const trackGeometry = new THREE.BufferGeometry();
        const trackArc = new THREE.ArcCurve(0, 0, r, 0, 2 * Math.PI);
        const trackPoints = trackArc.getPoints(500);
        trackGeometry.setFromPoints(trackPoints);
        const trackMaterial = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .3 });
        const trackLine = new THREE.Line(trackGeometry, trackMaterial);
        trackLine.position.y = 0;
        trackLine.rotation.x = - Math.PI / 2;
        scene.add(trackLine);

        //≡≡≡  法线贴图  ≡≡≡//
        const textureBox = textureLoader.load('plaster.jpg');
        const textureNormal = textureLoader.load('plaster-normal.jpg');
        const cubeGeometry = new THREE.BoxGeometry(16,16,16);
        const cubeMaterial = new THREE.MeshStandardMaterial({
            map: textureBox,
            normalMap: textureNormal,
            normalScale: new THREE.Vector2(.8, .8),
            metalness: .2,
            roughness: .07
        });
        const cubeMesh = new THREE.Mesh(cubeGeometry, cubeMaterial);
        cubeMesh.position.x = -30;
        cubeMesh.castShadow = true;
        scene.add(cubeMesh);

        //≡≡≡  凹凸贴图  ≡≡≡//
        const textureSphere = textureLoader.load('sphere.jpg');
        const textureDisplacement = textureLoader.load('Displacement.png');
        const sphereGeometry = new THREE.SphereGeometry(6,200,200);
        const sphereMaterial = new THREE.MeshStandardMaterial({
            map: textureSphere,
            displacementMap: textureDisplacement,
            displacementScale: .9,
            metalness: .01,
            roughness: .2
        });
        const sphereMesh = new THREE.Mesh(sphereGeometry, sphereMaterial);
        sphereMesh.position.z = -30;
        sphereMesh.castShadow = true;
        scene.add(sphereMesh);

        /*  Lifecycle
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const webglMounted = () => {
            containerRef.value.appendChild(render.domElement);
            render.render(scene, camera);
        };
        const clock = new THREE.Clock();
        clock.start();
        const startTime = clock.startTime;
        const webglUpdate = () => {

            earthMesh.rotation.y += 0.0008;
            cloudMesh.rotation.y -= 0.001;

            const p = (Date.now() - startTime) / 50000;
            moonMesh.position.x = r * Math.sin(Math.PI * p);
            moonMesh.position.z = r * Math.cos(Math.PI * p);
            moonMesh.rotation.y -= 0.008;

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
