<template>
<div class="practice-29">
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
    name: 'practice-29',
    setup() {
        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, 1, 10000);
        camera.position.set(30, 50, 120);
        camera.lookAt(scene.position);
        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);
        const controls = new OrbitControls(camera, render.domElement);
        controls.update();
        const gui = new dat.GUI();

        /*  Loaders
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        //≡≡≡  TextureLoader  ≡≡≡//
        const textureLoader = (basicPath) => {
            const loader = new THREE.TextureLoader();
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

        /*  --
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const loader = textureLoader('/practice/three/PuiEdu/part-06/29/');
        const getTexture = () => {
            return loader.load('textures/raindrop.png');
        };
        let cloud;

        const createParticles = () => {

            const range = 500;
            const positions = [];
            const colors = [];
            const velocities = [];
            for (let i = 0; i < 15000; i++) {
                positions.push(Math.random() * range - range / 2, Math.random() * range - range / 2, Math.random() * range - range / 2);
                const color = new THREE.Color(0x00ffff);
                const asHSL = {};
                color.getHSL(asHSL);
                color.setHSL(asHSL.h, asHSL.s, asHSL.l * Math.random());
                colors.push(color.r, color.g, color.b);
                velocities.push((Math.random() - .5) / 3, .1 + Math.random() / 5);
            }
            const geometry = new THREE.BufferGeometry();
            geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
            geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
            geometry.setAttribute('velocity', new THREE.Float32BufferAttribute(velocities, 2));
            const material = new THREE.PointsMaterial({
                size: 4,
                transparent: false,
                opacity: 1,
                vertexColors: true,
                map: getTexture(),
                blending: THREE.AdditiveBlending,
                sizeAttenuation: true,
                color: 0xffffff,
                depthWrite: true
            });
            cloud = new THREE.Points(geometry, material);
            cloud.name = 'practice';
            scene.add(cloud);
        };
        createParticles();

        /*  LifeCycle
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const webglMounted = () => {
            containerRef.value.appendChild(render.domElement);
            render.render(scene, camera);
        };

        const webglUpdate = () => {

            const posBufferAttr = cloud.geometry.getAttribute('position');
            const velBufferAttr = cloud.geometry.getAttribute('velocity');

            for (let i = 0; i < posBufferAttr.count; i++) {
                let posX = posBufferAttr.getX(i);
                let posY = posBufferAttr.getY(i);
                let velX = velBufferAttr.getX(i);
                let velY = velBufferAttr.getY(i);
                posX -= velX;
                posY -= velY;
                if (posX <= -20 || posX >= 20) {
                    velX *= -1;
                }
                if (posY <= 0) {
                    posY = 200;
                }
                posBufferAttr.setX(i, posX);
                posBufferAttr.setY(i, posY);
                velBufferAttr.setX(i, velX);
            }

            posBufferAttr.needsUpdate = true;
            velBufferAttr.needsUpdate = true;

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
