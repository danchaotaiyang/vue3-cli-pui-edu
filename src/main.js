import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

import ElementPlus from 'element-plus';
import * as ElIcon from '@element-plus/icons-vue';
import 'element-plus/dist/index.css';
import './assets/css/redefine.scss';

const threeVue3 = createApp(App);

threeVue3.use(router);

threeVue3.use(ElementPlus);

for (let iconName in ElIcon) {
    threeVue3.component(iconName, ElIcon[ iconName ]);
}

threeVue3.mount('#app');
