import './styles.css';
import { createApp } from 'vue';
import App from './app/App.vue';
import { router } from './app/router';
import { db, auth } from '@ipr-practice/firebase';

const app = createApp(App);

app.provide('auth', auth);
app.provide('db', db);

app.use(router);

app.mount('#root');
