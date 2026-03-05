import './styles.css';
import { createApp } from 'vue';
import App from './app/App.vue';
import { router } from './app/router';
import { db, auth } from '@ipr-practice/firebase';
// import { db, auth } from '../../../libs/firebase/src/index';
import { createPinia } from 'pinia';
import piniaPersist from 'pinia-plugin-persistedstate'
import './plugins/vee-validate'

const app = createApp(App);

const pinia = createPinia();
pinia.use(piniaPersist)

app.use(pinia);

app.provide('auth', auth);
app.provide('db', db);

app.use(router);

app.mount('#root');
