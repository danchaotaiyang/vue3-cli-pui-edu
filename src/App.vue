<template>
<div>
    <div class="menu">
        <!--suppress HtmlUnknownTag -->
        <el-tree-select v-model="view" @change="eventNavigate" :data="menu" :default-expanded-keys="expanded" :render-after-expand="false" popper-class="menu-popper"/>
    </div>
    <router-view v-slot="{ Component }">
        <transition mode="out-in" appear>
            <suspense>
                <component :is="Component"></component>
                <template #fallback>
                加载中……
                </template>
            </suspense>
        </transition>
    </router-view>
</div>
</template>
<script>
import { ref, computed, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { routes } from './router';


const setItem = (data) => {

    const { meta, path, children } = data;

    const item = {
        label: meta[ 'title' ],
        value: path
    };

    if (Array.isArray(children) && children.length) {
        item[ 'children' ] = children.filter((d) => d[ 'meta' ]).map((d) => setItem(d));
    }

    return item;
};

export default {
    name: 'Home',
    setup() {

        const router = useRouter();
        const route = useRoute();

        const view = ref('');

        const eventNavigate = () => {
            if (view.value) {
                router.push({ path: view.value });
            }
        };

        const menu = computed(() => {
            return routes.filter((d) => d[ 'meta' ]).map((d) => setItem(d));
        });

        let item = menu.value.at(-1);

        while (Array.isArray(item.children) && item.children.length) {
            item = item.children.at(-1);
        }

        const expanded = computed(() => {
            return [ item.value ];
        });

        watch(() => route.path, () => {
            view.value = route.path;
        });

        return {
            view,
            menu,
            expanded,
            eventNavigate
        };
    }
};
</script>

<style lang="scss">
html, body {
    margin: 0;
    padding: 0;
    background: #f0f0f0;
}

.menu {
    position: fixed;
    top: 15px;
    right: 15px;
    left: 15px;
    z-index: 500;
    display: flex;
    justify-content: center;
    pointer-events: none;

    .el-select {
        width: 500px;
        pointer-events: fill;
    }
}

.menu-popper {
    .el-select-dropdown__wrap {
        max-height: 90vh;
    }
}
</style>
