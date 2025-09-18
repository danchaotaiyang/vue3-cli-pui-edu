<template>
<div class="practice-07-01">
    <div ref="container"></div>
    <div id="stats"></div>
</div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue';
import * as THREE from 'three';
import dat from 'dat.gui';
import { getClientSize } from '@/assets/js/custom';

export default {
    name: 'practice-07-01',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();
        const container = ref();

        // ╔═══ 三维场景 ═════════════════════════════════════════════════════════════════════════════════╗

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .1, 1000);
        camera.position.set(20, 30, 70);
        camera.lookAt(scene.position);

        const render = new THREE.WebGLRenderer();
        render.shadowMap.enabled = true;
        render.setSize(innerWidth, innerHeight);

        const ambientLight = new THREE.AmbientLight(0x222222);
        scene.add(ambientLight);

        const spotLight = new THREE.SpotLight(0xeeeeee);
        spotLight.castShadow = true;
        spotLight.position.set(30, 70, 10);
        spotLight.shadow.mapSize = new THREE.Vector2(1024, 1024);
        spotLight.shadow.camera.far = 110;
        spotLight.shadow.camera.near = 40;
        scene.add(spotLight);

        const axes = new THREE.AxesHelper(30);
        scene.add(axes);

        const planeGeometry = new THREE.PlaneGeometry(120, 120);
        const planeMaterial = new THREE.MeshLambertMaterial({ color: 0xcccccc });
        const planeMesh = new THREE.Mesh(planeGeometry, planeMaterial);
        planeMesh.receiveShadow = true;
        planeMesh.position.y = -.01;
        planeMesh.rotation.x = -Math.PI * .5;
        scene.add(planeMesh);

        // 盒子几何体
        const cubeGeometry = new THREE.BoxGeometry(6, 6, 6);
        const cubeMaterial = new THREE.MeshLambertMaterial({ color: 0xff00ff });
        const cubeMesh = new THREE.Mesh(cubeGeometry, cubeMaterial);
        cubeMesh.castShadow = true;
        cubeMesh.position.y = 6;
        scene.add(cubeMesh);

        // 圆环几何体
        const torusGeometry = new THREE.TorusGeometry(5, 2, 30, 300);
        const torusMaterial = new THREE.MeshLambertMaterial({ color: 0xff2288 });
        const torusMesh = new THREE.Mesh(torusGeometry, torusMaterial);
        torusMesh.castShadow = true;
        torusMesh.position.set(-10, 10, 10);
        scene.add(torusMesh);

        // 圆柱几何体
        const cylinderGeometry = new THREE.CylinderGeometry(2, 5, 5, 100, 100);
        const cylinderMaterial = new THREE.MeshLambertMaterial({ color: 0x22ff88 });
        const cylinderMesh = new THREE.Mesh(cylinderGeometry, cylinderMaterial);
        cylinderMesh.castShadow = true;
        cylinderMesh.position.set(14, 4, 10);
        scene.add(cylinderMesh);

        // 自定义几何体
        const bufferGeometry = new THREE.BufferGeometry();
        const vertices = new Float32Array([
            //第一个面
            0, 0, 0,
            10, 0, 0,
            0, 10, 0,
            10, 0, 0,
            0, 10, 0,
            10, 10, 0,
            //第二个面
            0, 0, 0,
            0, 10, 0,
            0, 10, 10,
            0, 10, 10,
            0, 0, 0,
            0, 0, 10,
            //第三个面
            10, 0, 0,
            10, 10, 0,
            10, 10, 10,
            10, 0, 0,
            10, 0, 10,
            10, 10, 10,
            //第四个面
            0, 0, 0,
            0, 0, 10,
            10, 0, 0,
            10, 0, 0,
            10, 0, 10,
            0, 0, 10,
            //第五个面
            0, 10, 0,
            0, 10, 10,
            10, 10, 0,
            10, 10, 0,
            10, 10, 10,
            0, 10, 10,
            //第六个面
            0, 0, 10,
            10, 0, 10,
            0, 10, 10,
            10, 0, 10,
            0, 10, 10,
            10, 10, 10,
            //第七个面
            10, 10, 0,
            0, 10, 0,
            2, 20, 5,
            //第八个面
            0, 10, 0,
            0, 10, 10,
            2, 20, 5,
            //第九个面
            0, 10, 10,
            10, 10, 10,
            2, 20, 5,
            //第十个面
            10, 10, 10,
            10, 10, 0,
            2, 20, 5
        ]);
        bufferGeometry.attributes.position = new THREE.BufferAttribute(vertices, 3);
        const bufferMaterial = new THREE.MeshBasicMaterial({ color: 0x0000ff, side: THREE.DoubleSide });
        const bufferMesh = new THREE.Mesh(bufferGeometry, bufferMaterial);
        bufferMesh.position.z = 16;
        scene.add(bufferMesh);
        const wireFrame = new THREE.WireframeGeometry(bufferGeometry);
        const line = new THREE.LineSegments(wireFrame);
        line.position.z = 16;
        line.material.depthTest = true;
        // line.material.transparent = false;
        // line.material.opacity = .25;
        scene.add(line);

        // 克隆方法
        const guiState = {
            clone: () => {
                scene.remove(scene.getObjectByName('cloneMesh'));
                scene.remove(scene.getObjectByName('cloneLine'));
                const cloneGeometry = bufferMesh.geometry.clone();
                const cloneMaterial = new THREE.MeshBasicMaterial({ color: Math.random() * 0xffffff, side: THREE.DoubleSide });
                const cloneMesh = new THREE.Mesh(cloneGeometry, cloneMaterial);
                cloneMesh.name = 'cloneMesh';
                cloneMesh.material.depthTest = true;
                cloneMesh.castShadow = true;
                cloneMesh.position.x = Math.sin(Math.random() * 10) * 30;
                cloneMesh.position.z = Math.sin(Math.random() * 10) * 30;
                scene.add(cloneMesh);
                const wireFrame = new THREE.WireframeGeometry(cloneGeometry);
                const cloneLine = new THREE.LineSegments(wireFrame);
                cloneLine.name = 'cloneLine';
                cloneLine.position.copy(cloneMesh.position)
                scene.add(cloneLine);
            }
        };
        const gui = new dat.GUI();
        gui.add(guiState, 'clone');

        const webglUpdate = () => {

            render.render(scene, camera);

        };

        const renderScene = () => {

            webglUpdate();

            requestAnimationFrame(renderScene);

        };

        const webglMounted = () => {

            container.value.appendChild(render.domElement);
            render.render(scene, camera);

            renderScene();

        };

        window.addEventListener('resize', () => {

            const { innerWidth, innerHeight } = getClientSize();

            camera.aspect = innerWidth / innerHeight;
            camera.updateProjectionMatrix();
            render.setSize(innerWidth, innerHeight);

        });

        // ╚═══ 三维场景 ═════════════════════════════════════════════════════════════════════════════════╝

        onMounted(() => {

            webglMounted();

        });

        onUnmounted(() => {
            gui.destroy();
        });

        return {
            container
        };
    }
};
</script>

<style lang="scss" scoped>

</style>
