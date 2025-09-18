<template>
<div class="practice-30">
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
    name: 'practice-30',
    setup() {
        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, 1, 1000000);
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
        const loader = textureLoader('/practice/three/PuiEdu/part-06/30/');
        const getTexture = (textures) => {
            return loader.load(textures);
        };
        const createParticles = (name, texture) => {
            const range = 400;
            const positions = [];
            const velocities = [];
            for (let i = 0; i < 15000; i++) {
                positions.push(Math.random() * range - range / 2, Math.random() * range - range * 1.5, Math.random() * range - range / 2);
                velocities.push((Math.random() - .5) / 3, .1 + Math.random() / 5, (Math.random() - .5) / 3);
            }
            const geometry = new THREE.BufferGeometry();
            geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
            geometry.setAttribute('velocity', new THREE.Float32BufferAttribute(velocities, 3));
            const material = new THREE.PointsMaterial({
                size: 10,
                transparent: false,
                opacity: 1,
                vertexColors: false,
                map: getTexture(texture),
                blending: THREE.AdditiveBlending,
                sizeAttenuation: true,
                color: 0xffffff,
                depthWrite: false
            });
            const cloud = new THREE.Points(geometry, material);
            cloud.name = name;
            scene.add(cloud);
        };
        createParticles('practice1', 'textures/snowflake1_t.png');
        createParticles('practice2', 'textures/snowflake2_t.png');
        createParticles('practice3', 'textures/snowflake3_t.png');
        createParticles('practice4', 'textures/snowflake5_t.png');

        /*  LifeCycle
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const webglMounted = () => {
            containerRef.value.appendChild(render.domElement);
            render.render(scene, camera);
        };

        const webglUpdate = () => {

            scene.children.map((child) => {
                if (child instanceof THREE.Points) {
                    const cloud = child;
                    const posBufferAttr = cloud.geometry.getAttribute('position');
                    const velBufferAttr = cloud.geometry.getAttribute('velocity');
                    for (let i = 0; i < posBufferAttr.count; i++) {
                        let posX = posBufferAttr.getX(i);
                        let posY = posBufferAttr.getY(i);
                        let posZ = posBufferAttr.getZ(i);
                        let velX = velBufferAttr.getX(i);
                        let velY = velBufferAttr.getY(i);
                        let velZ = velBufferAttr.getZ(i);
                        posX -= velX;
                        posY -= velY;
                        posZ -= velZ;
                        if (posX <= -200 || posX >= 200) {
                            velX *= -1;
                        }
                        if (posY <= 0) {
                            posY = 600;
                        }
                        if (posZ <= -200 || posZ >= 200) {
                            velZ *= -1;
                        }
                        posBufferAttr.setX(i, posX);
                        posBufferAttr.setY(i, posY);
                        posBufferAttr.setZ(i, posZ);
                        velBufferAttr.setX(i, velX);
                        velBufferAttr.setZ(i, velZ);
                    }
                    posBufferAttr.needsUpdate = true;
                    velBufferAttr.needsUpdate = true;
                }
            });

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
