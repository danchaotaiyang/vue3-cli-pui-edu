<template>
<div class="practice-31">
    <div ref="containerRef"></div>
</div>
</template>

<script>
import { onMounted, onUnmounted, ref } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils';
import dat from 'dat.gui';
import { getClientSize } from '@/assets/js/custom';

export default {
    name: 'practice-31',
    setup() {

        const { innerWidth, innerHeight } = getClientSize();
        const containerRef = ref();

        //■■■  WebGL  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ Start

        /*  Basic
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, .1, 100000);
        camera.position.set(10, 10, 80);
        camera.lookAt(scene.position);
        const render = new THREE.WebGLRenderer();
        render.setSize(innerWidth, innerHeight);
        const controls = new OrbitControls(camera, render.domElement);
        controls.update();
        const gui = new dat.GUI();

        /*  Loader
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const objectLoader = new THREE.ObjectLoader();

        /*  Group
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const groupState = {
            grouping: false,
            rotate: false,
            save() {
                if (!dodecahedronMesh) {
                    return;
                }
                const __json__ = dodecahedronMesh.toJSON();
                localStorage.setItem('loadMesh', JSON.stringify(__json__));
            },
            combine() {
                if (loadMesh) {
                    group.remove(loadMesh);
                }
                const geometries = [];
                group.children.map((d) => {
                    if (d.isMesh) {
                        d.geometry.deleteAttribute('normal');
                        d.geometry.deleteAttribute('uv');
                        const n = BufferGeometryUtils.mergeVertices(d.geometry);
                        n.applyMatrix4(d.matrixWorld);
                        geometries.push(n);
                    }
                    const m = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true, side: THREE.DoubleSide });
                    const c = BufferGeometryUtils.mergeBufferGeometries(geometries, true);
                    combineMesh = new THREE.Mesh(c, m);
                });
            },
            saveCombine() {
                groupState.combine();
                if (!combineMesh) {
                    return;
                }
                const __json__ = combineMesh.toJSON();
                localStorage.setItem('loadMesh', JSON.stringify(__json__));
            },
            load() {
                if (loadMesh) {
                    group.remove(loadMesh);
                }
                const __json__ = localStorage.getItem('loadMesh');
                if (__json__) {
                    const geometry = JSON.parse(__json__);
                    loadMesh = objectLoader.parse(geometry);
                    loadMesh.position.x -= 50;
                    group.add(loadMesh);
                }
            }
        };
        const group = new THREE.Group();
        group.translateX(-10);
        group.translateY(12);
        scene.add(group);
        gui.add(groupState, 'grouping');
        gui.add(groupState, 'rotate');
        gui.add(groupState, 'save');
        gui.add(groupState, 'saveCombine');
        gui.add(groupState, 'load');

        /*  Helper
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const axesHelper = new THREE.AxesHelper(30);
        scene.add(axesHelper);

        /*  Geometries
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/

        //<<<  Load save  >>>//
        let loadMesh;
        let combineMesh;

        //<<<  PlaneGeometry  >>>//
        const planeState = {
            width: 8, height: 8, widthSegments: 2, heightSegments: 2
        };
        let planeMesh;
        const createPlaneGeometry = () => {
            if (planeMesh) {
                group.remove(planeMesh);
            }
            const planeGeometry = new THREE.PlaneGeometry(planeState.width, planeState.height, planeState.widthSegments, planeState.heightSegments);
            const planeMaterial = new THREE.MeshBasicMaterial({
                color: 0xff0000,
                wireframe: true,
                side: THREE.DoubleSide
            });
            planeMesh = new THREE.Mesh(planeGeometry, planeMaterial);
            group.add(planeMesh);
        };
        createPlaneGeometry();
        //<<<  PlaneFolder  >>>//
        const planeFolder = gui.addFolder('PlaneGeometry');
        planeFolder.add(planeState, 'width', 1, 30).onChange(createPlaneGeometry);
        planeFolder.add(planeState, 'height', 1, 30).onChange(createPlaneGeometry);
        planeFolder.add(planeState, 'widthSegments', 1, 300).onChange(createPlaneGeometry);
        planeFolder.add(planeState, 'heightSegments', 1, 300).onChange(createPlaneGeometry);

        //<<<  CircleGeometry  >>>//
        const circleState = {
            radius: 4,
            segments: 10,
            thetaStart: 0,
            thetaLength: Math.PI * 2
        };
        let circleMesh;
        const createCircleGeometry = () => {
            if (circleMesh) {
                group.remove(circleMesh);
            }
            const circleGeometry = new THREE.CircleGeometry(circleState.radius, circleState.segments, circleState.thetaStart, circleState.thetaLength);
            const circleMaterial = new THREE.MeshBasicMaterial({
                color: 0x00ff00,
                wireframe: true,
                side: THREE.DoubleSide
            });
            circleMesh = new THREE.Mesh(circleGeometry, circleMaterial);
            circleMesh.position.x = 10;
            group.add(circleMesh);
        };
        createCircleGeometry();
        //<<<  CircleFolder  >>>//
        const circleFolder = gui.addFolder('CircleGeometry');
        circleFolder.add(circleState, 'radius', 1, 30).onChange(createCircleGeometry);
        circleFolder.add(circleState, 'segments', 3, 300).onChange(createCircleGeometry);
        circleFolder.add(circleState, 'thetaStart', 0, Math.PI * 2).onChange(createCircleGeometry);
        circleFolder.add(circleState, 'thetaLength', 0, Math.PI * 2).onChange(createCircleGeometry);

        //<<<  RingGeometry  >>>//
        const RingState = {
            radiusInner: 2,
            radiusOuter: 4,
            thetaSegments: 8,
            phiSegments: 1,
            thetaStart: 0,
            thetaLength: Math.PI * 2
        };
        let RingMesh;
        const createRingGeometry = () => {
            if (RingMesh) {
                group.remove(RingMesh);
            }
            const RingGeometry = new THREE.RingGeometry(RingState.radiusInner, RingState.radiusOuter, RingState.thetaSegments, RingState.phiSegments, RingState.thetaStart, RingState.thetaLength);
            const RingMaterial = new THREE.MeshBasicMaterial({
                color: 0x00ff00,
                wireframe: true,
                side: THREE.DoubleSide
            });
            RingMesh = new THREE.Mesh(RingGeometry, RingMaterial);
            RingMesh.position.x = 20;
            group.add(RingMesh);
        };
        createRingGeometry();
        //<<<  RingFolder  >>>//
        const RingFolder = gui.addFolder('RingGeometry');
        RingFolder.add(RingState, 'radiusInner', .5, 30).onChange(createRingGeometry);
        RingFolder.add(RingState, 'radiusOuter', 3.5, 30).onChange(createRingGeometry);
        RingFolder.add(RingState, 'thetaSegments', 3, 300).onChange(createRingGeometry);
        RingFolder.add(RingState, 'phiSegments', 0, Math.PI * 2).onChange(createRingGeometry);
        RingFolder.add(RingState, 'thetaLength', 0, Math.PI * 2).onChange(createRingGeometry);

        //<<<  BoxGeometry  >>>//
        const boxState = {
            width: 8, height: 8, depth: 8, widthSegments: 2, heightSegments: 2, depthSegments: 2
        };
        let boxMesh;
        const createBoxGeometry = () => {
            if (boxMesh) {
                group.remove(boxMesh);
            }
            const boxGeometry = new THREE.BoxGeometry(boxState.width, boxState.height, boxState.depth, boxState.widthSegments, boxState.heightSegments, boxState.depthSegments);
            const boxMaterial = new THREE.MeshBasicMaterial({
                color: 0x0000ff,
                wireframe: true
            });
            boxMesh = new THREE.Mesh(boxGeometry, boxMaterial);
            boxMesh.translateY(-10);
            group.add(boxMesh);
        };
        createBoxGeometry();
        //<<<  BoxFolder  >>>//
        const boxFolder = gui.addFolder('BoxGeometry');
        boxFolder.add(boxState, 'width', 1, 20).onChange(createBoxGeometry);
        boxFolder.add(boxState, 'height', 1, 20).onChange(createBoxGeometry);
        boxFolder.add(boxState, 'depth', 1, 20).onChange(createBoxGeometry);
        boxFolder.add(boxState, 'widthSegments', 1, 40).onChange(createBoxGeometry);
        boxFolder.add(boxState, 'heightSegments', 1, 40).onChange(createBoxGeometry);
        boxFolder.add(boxState, 'depthSegments', 1, 40).onChange(createBoxGeometry);

        //<<<  SphereGeometry  >>>//
        const sphereState = {
            radius: 4,
            widthSegments: 4,
            heightSegments: 4,
            phiStart: 0,
            phiLength: Math.PI * 2,
            thetaStart: 0,
            thetaLength: Math.PI
        };
        let sphereMesh;
        const createSphereGeometry = () => {
            if (sphereMesh) {
                group.remove(sphereMesh);
            }
            const sphereGeometry = new THREE.SphereGeometry(sphereState.radius, sphereState.widthSegments, sphereState.heightSegments, sphereState.phiStart, sphereState.phiLength, sphereState.thetaStart, sphereState.thetaLength);
            const sphereMaterial = new THREE.MeshBasicMaterial({
                color: 0xffffff,
                wireframe: true
            });
            sphereMesh = new THREE.Mesh(sphereGeometry, sphereMaterial);
            sphereMesh.translateX(10);
            sphereMesh.translateY(-10);
            group.add(sphereMesh);
        };
        createSphereGeometry();
        //<<<  SphereFolder  >>>//
        const sphereFolder = gui.addFolder('SphereGeometry');
        sphereFolder.add(sphereState, 'radius', 1, 20).onChange(createSphereGeometry);
        sphereFolder.add(sphereState, 'widthSegments', 1, 40).onChange(createSphereGeometry);
        sphereFolder.add(sphereState, 'heightSegments', 1, 40).onChange(createSphereGeometry);
        sphereFolder.add(sphereState, 'phiStart', 0, Math.PI * 2).onChange(createSphereGeometry);
        sphereFolder.add(sphereState, 'phiLength', 0, Math.PI * 2).onChange(createSphereGeometry);
        sphereFolder.add(sphereState, 'thetaStart', 0, Math.PI * 2).onChange(createSphereGeometry);
        sphereFolder.add(sphereState, 'thetaLength', 0, Math.PI * 2).onChange(createSphereGeometry);

        //<<<  CylinderGeometry  >>>//
        const cylinderState = {
            radiusTop: 4,
            radiusBottom: 4,
            height: 8,
            radialSegments: 8,
            heightSegments: 3,
            openEnded: false,
            thetaStart: 0,
            thetaLength: Math.PI * 2
        };
        let cylinderMesh;
        const createCylinderGeometry = () => {
            if (cylinderMesh) {
                group.remove(cylinderMesh);
            }
            const cylinderGeometry = new THREE.CylinderGeometry(cylinderState.radiusTop, cylinderState.radiusBottom, cylinderState.height, cylinderState.radialSegments, cylinderState.heightSegments, cylinderState.openEnded, cylinderState.thetaStart, cylinderState.thetaLength);
            const cylinderMaterial = new THREE.MeshBasicMaterial({
                color: 0xffffff,
                wireframe: true
            });
            cylinderMesh = new THREE.Mesh(cylinderGeometry, cylinderMaterial);
            cylinderMesh.translateX(20);
            cylinderMesh.translateY(-10);
            group.add(cylinderMesh);
        };
        createCylinderGeometry();
        //<<<  CylinderFolder  >>>//
        const cylinderFolder = gui.addFolder('CylinderGeometry');
        cylinderFolder.add(cylinderState, 'radiusTop', 1, 20).onChange(createCylinderGeometry);
        cylinderFolder.add(cylinderState, 'radiusBottom', 1, 20).onChange(createCylinderGeometry);
        cylinderFolder.add(cylinderState, 'height', 1, 40).onChange(createCylinderGeometry);
        cylinderFolder.add(cylinderState, 'radialSegments', 1, 40).onChange(createCylinderGeometry);
        cylinderFolder.add(cylinderState, 'heightSegments', 1, 40).onChange(createCylinderGeometry);
        cylinderFolder.add(cylinderState, 'openEnded').onChange(createCylinderGeometry);
        cylinderFolder.add(cylinderState, 'thetaStart', 0, Math.PI * 2).onChange(createCylinderGeometry);
        cylinderFolder.add(cylinderState, 'thetaLength', 0, Math.PI * 2).onChange(createCylinderGeometry);

        //<<<  ConeGeometry  >>>//
        const coneState = {
            radiusBottom: 4,
            height: 8,
            radialSegments: 8,
            heightSegments: 3,
            openEnded: false,
            thetaStart: 0,
            thetaLength: Math.PI * 2
        };
        let coneMesh;
        const createConeGeometry = () => {
            if (coneMesh) {
                group.remove(coneMesh);
            }
            const coneGeometry = new THREE.ConeGeometry(coneState.radiusBottom, coneState.height, coneState.radialSegments, coneState.heightSegments, coneState.openEnded, coneState.thetaStart, coneState.thetaLength);
            const coneMaterial = new THREE.MeshBasicMaterial({
                color: 0xffff00,
                wireframe: true
            });
            coneMesh = new THREE.Mesh(coneGeometry, coneMaterial);
            coneMesh.translateY(-20);
            group.add(coneMesh);
        };
        createConeGeometry();
        //<<<  ConeFolder  >>>//
        const coneFolder = gui.addFolder('ConeGeometry');
        coneFolder.add(coneState, 'radiusBottom', 1, 20).onChange(createConeGeometry);
        coneFolder.add(coneState, 'height', 1, 40).onChange(createConeGeometry);
        coneFolder.add(coneState, 'radialSegments', 1, 40).onChange(createConeGeometry);
        coneFolder.add(coneState, 'heightSegments', 1, 40).onChange(createConeGeometry);
        coneFolder.add(coneState, 'openEnded').onChange(createConeGeometry);
        coneFolder.add(coneState, 'thetaStart', 0, Math.PI * 2).onChange(createConeGeometry);
        coneFolder.add(coneState, 'thetaLength', 0, Math.PI * 2).onChange(createConeGeometry);

        //<<<  TorusGeometry  >>>//
        const torusState = {
            radius: 4, tube: .4, radialSegments: 8, tubularSegments: 8, arc: Math.PI * 2
        };
        let torusMesh;
        const createTorusGeometry = () => {
            if (torusMesh) {
                group.remove(torusMesh);
            }
            const torusGeometry = new THREE.TorusGeometry(torusState.radius, torusState.tube, torusState.radialSegments, torusState.tubularSegments, torusState.arc);
            const torusMaterial = new THREE.MeshBasicMaterial({
                color: 0xff00ff,
                wireframe: true
            });
            torusMesh = new THREE.Mesh(torusGeometry, torusMaterial);
            torusMesh.translateX(10);
            torusMesh.translateY(-20);
            group.add(torusMesh);
        };
        createTorusGeometry();
        //<<<  TorusFolder  >>>//
        const torusFolder = gui.addFolder('TorusGeometry');
        torusFolder.add(torusState, 'radius', 1, 20).onChange(createTorusGeometry);
        torusFolder.add(torusState, 'tube', 0, 20).onChange(createTorusGeometry);
        torusFolder.add(torusState, 'radialSegments', 1, 80).onChange(createTorusGeometry);
        torusFolder.add(torusState, 'tubularSegments', 3, 80).onChange(createTorusGeometry);
        torusFolder.add(torusState, 'arc', 0, Math.PI * 2).onChange(createTorusGeometry);

        //<<<  TorusKnotGeometry  >>>//
        const torusKnotState = {
            radius: 2.5, tube: .6, tubularSegments: 20, radialSegments: 3, p: 2, q: 3
        };
        let torusKnotMesh;
        const createTorusKnotGeometry = () => {
            if (torusMesh) {
                group.remove(torusKnotMesh);
            }
            const torusKnotGeometry = new THREE.TorusKnotGeometry(torusKnotState.radius, torusKnotState.tube, torusKnotState.tubularSegments, torusKnotState.radialSegments, torusKnotState.p, torusKnotState.q);
            const torusKnotMaterial = new THREE.MeshBasicMaterial({
                color: 0x00ff00,
                wireframe: true
            });
            torusKnotMesh = new THREE.Mesh(torusKnotGeometry, torusKnotMaterial);
            torusKnotMesh.translateX(20);
            torusKnotMesh.translateY(-20);
            group.add(torusKnotMesh);
        };
        createTorusKnotGeometry();
        //<<<  TorusKnotFolder  >>>//
        const torusKnotFolder = gui.addFolder('TorusKnotGeometry');
        torusKnotFolder.add(torusKnotState, 'radius', .3, 10).onChange(createTorusKnotGeometry);
        torusKnotFolder.add(torusKnotState, 'tube', .3, 10).onChange(createTorusKnotGeometry);
        torusKnotFolder.add(torusKnotState, 'tubularSegments', 3, 100).onChange(createTorusKnotGeometry);
        torusKnotFolder.add(torusKnotState, 'radialSegments', 3, 100).onChange(createTorusKnotGeometry);
        torusKnotFolder.add(torusKnotState, 'p', 2, 5).onChange(createTorusKnotGeometry);
        torusKnotFolder.add(torusKnotState, 'q', 3, 10).onChange(createTorusKnotGeometry);

        //<<<  IcosahedronGeometry  >>>//
        const icosahedronState = {
            radius: 4, detail: 0
        };
        let icosahedronMesh;
        const createIcosahedronGeometry = () => {
            if (icosahedronMesh) {
                group.remove(icosahedronMesh);
            }
            const icosahedronGeometry = new THREE.IcosahedronGeometry(icosahedronState.radius, icosahedronState.detail);
            const icosahedronMaterial = new THREE.MeshBasicMaterial({
                color: 0xffff00,
                wireframe: true
            });
            icosahedronMesh = new THREE.Mesh(icosahedronGeometry, icosahedronMaterial);
            icosahedronMesh.translateY(-30);
            group.add(icosahedronMesh);
        };
        createIcosahedronGeometry();
        //<<<  IcosahedronFolder  >>>//
        const icosahedronFolder = gui.addFolder('IcosahedronGeometry');
        icosahedronFolder.add(icosahedronState, 'radius', .2, 20).onChange(createIcosahedronGeometry);
        icosahedronFolder.add(icosahedronState, 'detail', 0, 5).step(1).onChange(createIcosahedronGeometry);

        //<<<  TetrahedronGeometry  >>>//
        const tetrahedronState = {
            radius: 4, detail: 0
        };
        let tetrahedronMesh;
        const createTetrahedronGeometry = () => {
            if (tetrahedronMesh) {
                group.remove(tetrahedronMesh);
            }
            const tetrahedronGeometry = new THREE.TetrahedronGeometry(tetrahedronState.radius, tetrahedronState.detail);
            const tetrahedronMaterial = new THREE.MeshBasicMaterial({ color: 0xff00ff, wireframe: true });
            tetrahedronMesh = new THREE.Mesh(tetrahedronGeometry, tetrahedronMaterial);
            tetrahedronMesh.translateX(10);
            tetrahedronMesh.translateY(-30);
            group.add(tetrahedronMesh);
        };
        createTetrahedronGeometry();
        //<<<  TetrahedronFolder  >>>//
        const tetrahedronFolder = gui.addFolder('TetrahedronGeometry');
        tetrahedronFolder.add(tetrahedronState, 'radius', .2, 20).onChange(createTetrahedronGeometry);
        tetrahedronFolder.add(tetrahedronState, 'detail', 0, 5).step(1).onChange(createTetrahedronGeometry);

        //<<<  OctahedronGeometry  >>>//
        const octahedronState = {
            radius: 4, detail: 0
        };
        let octahedronMesh;
        const createOctahedronGeometry = () => {
            if (octahedronMesh) {
                group.remove(octahedronMesh);
            }
            const octahedronGeometry = new THREE.OctahedronGeometry(octahedronState.radius, octahedronState.detail);
            const octahedronMaterial = new THREE.MeshBasicMaterial({ color: 0x00ffff, wireframe: true });
            octahedronMesh = new THREE.Mesh(octahedronGeometry, octahedronMaterial);
            octahedronMesh.translateX(20);
            octahedronMesh.translateY(-30);
            group.add(octahedronMesh);
        };
        createOctahedronGeometry();
        //<<<  OctahedronFolder  >>>//
        const octahedronFolder = gui.addFolder('OctahedronGeometry');
        octahedronFolder.add(octahedronState, 'radius', .2, 20).onChange(createOctahedronGeometry);
        octahedronFolder.add(octahedronState, 'detail', 0, 5).step(1).onChange(createOctahedronGeometry);

        //<<<  DodecahedronGeometry  >>>//
        const dodecahedronState = {
            radius: 4, detail: 0
        };
        let dodecahedronMesh;
        const createDodecahedronGeometry = () => {
            if (dodecahedronMesh) {
                group.remove(dodecahedronMesh);
            }
            const dodecahedronGeometry = new THREE.DodecahedronGeometry(dodecahedronState.radius, dodecahedronState.detail);
            const dodecahedronMaterial = new THREE.MeshBasicMaterial({ color: 0x00ffff, wireframe: true });
            dodecahedronMesh = new THREE.Mesh(dodecahedronGeometry, dodecahedronMaterial);
            dodecahedronMesh.translateX(30);
            dodecahedronMesh.translateY(-30);
            group.add(dodecahedronMesh);
        };
        createDodecahedronGeometry();
        //<<<  DodecahedronFolder  >>>//
        const dodecahedronFolder = gui.addFolder('DodecahedronGeometry');
        dodecahedronFolder.add(dodecahedronState, 'radius', .2, 20).onChange(createDodecahedronGeometry);
        dodecahedronFolder.add(dodecahedronState, 'detail', 0, 5).step(1).onChange(createDodecahedronGeometry);

        /*  Lifecycle
        ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
        const webglMounted = () => {
            containerRef.value.appendChild(render.domElement);
            render.render(group, camera);
        };
        const step = .01;
        const webglUpdate = () => {
            if (groupState.rotate) {
                if (groupState.grouping) {
                    group.rotation.y += step;
                } else {
                    group.children.map((d) => {
                        if (d instanceof THREE.Mesh) {
                            d.rotation.y += step;
                        }
                    });
                }
            }
            controls.update();
            render.render(group, camera);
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
