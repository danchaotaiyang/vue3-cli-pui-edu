<template>
<div class="practice-02">
    <dl>
        <dt>当前 <strong>Three.js</strong> 版本</dt>
        <dd><strong>{{ REVISION }}</strong></dd>
    </dl>
</div>
</template>

<script>
import { REVISION } from 'three';

export default {
    name: 'practice-02',
    setup() {
        return {
            REVISION
        }
    }
};
</script>

<style lang="scss" scoped>
.practice-02 {
    width: 100vw;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    font-weight: 300;
    font-size: 50px;
    text-align: center;

    strong {
        font-weight: 900;
    }

    dd {
        strong {
            font-size: 320px;
        }
    }
}
</style>
