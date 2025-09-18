<template>
<div class="practice-27">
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
    name: 'practice-27',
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
        /*  Sprite
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const loader = textureLoader('/practice/three/PuiEdu/part-06/27/');
        const getTexture = () => {
            return loader.load('textures/sprite-sheet.png');
        };
        const createSprites = () => {
            for (let x = -30; x < 30; x++) {
                for (let y = -20; y < 20; y++) {
                    for (let z = 0; z < 5; z++) {
                        const material = new THREE.SpriteMaterial({
                            color: 0xffffff,
                            opacity: .5,
                            transparent: true,
                            map: getTexture()
                        });
                        material.map.offset = new THREE.Vector2(.2 * z, 0);
                        material.map.repeat = new THREE.Vector2(.2, 1);
                        material.depthText = false;
                        const sprite = new THREE.Sprite(material);
                        sprite.position.set(x * 4, y * 4, z * 100);
                        scene.add(sprite);
                    }
                }
            }
        };
        createSprites();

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
