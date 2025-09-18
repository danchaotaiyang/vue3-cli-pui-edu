<template>
<div class="practice-06">
    <div ref="container"></div>
    <div id="stats"></div>
    <div class="scene-info">
        <h1>场景中存在：{{ sceneRef.length }} 个对象</h1>
        <div v-for="scene in sceneRef">
            {{ scene.name }} {{ scene.type }}
        </div>
    </div>
</div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue';
import * as THREE from 'three';
import dat from 'dat.gui';
import { createStats } from '@/assets/js/Three';

export default {
    name: 'practice-06',
    setup() {

        const { innerWidth, innerHeight } = window;

        const container = ref();
        const sceneRef = ref();

        let stats;

        // ╔════════════════════════════════════════════════════════════════════════════════════╗

        const scene = new THREE.Scene();
        scene.fog = new THREE.Fog(0xffffff, 60, 150);
        // scene.fog = new THREE.FogExp2(0xffff00, .008);
        // scene.overrideMaterial = new THREE.MeshLambertMaterial({ color: 0x0000ff });
        // scene.overrideMaterial = new THREE.MeshBasicMaterial({ color: 0x0000ff });
        sceneRef.value = scene.children;

        const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .1, 1000);
        camera.position.set(-32, 70, 75);
        camera.lookAt(scene.position);

        const render = new THREE.WebGLRenderer();
        render.shadowMap.enabled = true;
        render.setSize(innerWidth, innerHeight);

        // ╚════════════════════════════════════════════════════════════════════════════════════╝

        // ╔════════════════════════════════════════════════════════════════════════════════════╗

        const ambientLight = new THREE.AmbientLight(0x666666);
        scene.add(ambientLight);

        const spotLight = new THREE.SpotLight(0xffffff);
        spotLight.position.set(-20, 20, -40);
        spotLight.castShadow = true;
        spotLight.shadow.mapSize = new THREE.Vector2(512, 512);
        spotLight.shadow.camera.far = 130;
        spotLight.shadow.camera.near = 20;
        scene.add(spotLight);

        // ╚════════════════════════════════════════════════════════════════════════════════════╝

        // ╔════════════════════════════════════════════════════════════════════════════════════╗

        const axes = new THREE.AxesHelper(50);
        scene.add(axes);

        const planeGeometry = new THREE.PlaneGeometry(100, 100);
        const planeMaterial = new THREE.MeshLambertMaterial({ color: 0xcccccc });
        const planeMesh = new THREE.Mesh(planeGeometry, planeMaterial);
        planeMesh.name = 'planeMesh';
        planeMesh.position.y = -.01;
        planeMesh.rotation.x = -Math.PI * .5;
        planeMesh.receiveShadow = true;
        scene.add(planeMesh);

        const boxGeometry = new THREE.BoxGeometry(6, 6, 6);
        const boxMaterial = new THREE.MeshLambertMaterial({ color: 0x2ff05f });
        const boxMesh = new THREE.Mesh(boxGeometry, boxMaterial);
        boxMesh.name = 'box1';
        boxMesh.castShadow = true;
        boxMesh.position.set(10, 6, 10);
        scene.add(boxMesh);

        const box2Geometry = new THREE.BoxGeometry(4, 4, 4);
        const box2Material = new THREE.MeshLambertMaterial({ color: 0xff2ff0 });
        const box2Mesh = new THREE.Mesh(box2Geometry, box2Material);
        box2Mesh.name = 'box2';
        box2Mesh.castShadow = true;
        box2Mesh.position.y = 6;
        scene.add(box2Mesh);

        // ╚════════════════════════════════════════════════════════════════════════════════════╝

        // ╔════════════════════════════════════════════════════════════════════════════════════╗

        const guiParams = {
            createCube() {
                const size = Math.random() * 6 + 2;
                const boxTempGeometry = new THREE.BoxGeometry(size, size, size);
                const boxTempMaterial = new THREE.MeshLambertMaterial({ color: Math.random() * 0xffffff });
                const boxTempMesh = new THREE.Mesh(boxTempGeometry, boxTempMaterial);
                boxTempMesh.name = 'box' + scene.children.length;
                boxTempMesh.castShadow = true;
                boxTempMesh.position.x = Math.sin(Math.random() * 10) * 30;
                boxTempMesh.position.z = Math.sin(Math.random() * 10) * 30;
                boxTempMesh.position.y = Math.random() * 6 + 6;
                scene.add(boxTempMesh);
                sceneRef.value = scene.children.slice();
            },
            removeCube() {

                const findObj = scene.getObjectByName('box' + (scene.children.length - 1));

                if (findObj instanceof THREE.Mesh) {
                    scene.remove(findObj);
                    sceneRef.value = scene.children.slice();
                }
            }
        };
        const gui = new dat.GUI();

        gui.add(guiParams, 'createCube');
        gui.add(guiParams, 'removeCube');

        const renderScene = () => {

            scene.traverse((obj) => {
                if (obj.isMesh && obj.name !== 'planeMesh') {
                    obj.rotation.x += .01;
                    obj.rotation.y += .01;
                    obj.rotation.z += .01;
                }
            });

            render.render(scene, camera);

            if (stats) {
                stats.update();
            }

            requestAnimationFrame(renderScene);
        };

        // ╚════════════════════════════════════════════════════════════════════════════════════╝

        onMounted(() => {

            container.value.appendChild(render.domElement);
            render.render(scene, camera);

            stats = createStats();

            renderScene();
        });

        onUnmounted(() => {
            gui.destroy();
        });

        window.addEventListener('resize', () => {

            const { innerWidth, innerHeight } = window;

            camera.aspect = innerWidth / innerHeight;
            camera.updateProjectionMatrix();
            render.setSize(innerWidth, innerHeight);

        }, false);

        return {
            container,
            sceneRef
        };

    }
};
</script>

<style lang="scss" scoped>
.practice-06 {
    .scene-info {
        position: fixed;
        left: 20px;
        bottom: 20px;
        padding: 20px;
        background: rgba(100, 100, 100, .5);
        color: #ffffff;
        font-weight: 300;
        border-radius: 4px;

        h1 {
            margin-bottom: 20px;
            font-weight: 900;
            font-size: 24px;
        }
    }
}
</style>
