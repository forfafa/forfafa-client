

import { createApp } from 'vue'
import App from './App.vue'
import router from './router';

// 공통 CSS 파일 import
import '@/assets/css/common.css';

//vue.config.productionTip = false;


const app = createApp(App);
app.use(router);
app.mount('#app');


