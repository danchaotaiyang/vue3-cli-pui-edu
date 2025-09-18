<template>
<div ref="example" class="practice-03"></div>
</template>

<script>
import { defineComponent, ref, onMounted } from 'vue';
import * as THREE from 'three';

export default defineComponent({
    name: 'practice-03',
    setup() {

        const example = ref();

        const { innerWidth, innerHeight } = window;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, .1, 1000);
        camera.position.z = 5;
        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);

        // ╔═══ box ═════════════════════════════════════════════════════════════════════════════════╗

        const boxGeometry = new THREE.BoxGeometry();
        const boxMaterial = new THREE.MeshBasicMaterial({ color: 0x002299 });
        const boxMesh = new THREE.Mesh(boxGeometry, boxMaterial);
        boxMesh.rotation.x = .8;
        boxMesh.rotation.y = .8;
        scene.add(boxMesh);

        // ╚═══ box ═════════════════════════════════════════════════════════════════════════════════╝


        onMounted(() => {

            example.value.appendChild(render.domElement);
            render.render(scene, camera);

        });

        window.addEventListener('resize', () => {

            const { innerWidth, innerHeight } = window;

            camera.aspect = innerWidth / innerHeight;
            camera.updateProjectionMatrix();
            render.setSize(innerWidth, innerHeight);

        }, false);

        return {
            example
        };
    }
});
</script>

<style lang="scss" scoped>
.practice-03 {

}
</style>
