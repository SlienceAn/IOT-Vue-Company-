// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from 'vue'
import App from './App'
import router from './router'
import axios from 'axios'
import { store } from './API/store'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import Notifications from 'vue-notification'
import VueCookies from 'vue-cookies'
import datePicker from 'vue-bootstrap-datetimepicker';
import JsonExcel from 'vue-json-excel';
import 'pc-bootstrap4-datetimepicker/build/css/bootstrap-datetimepicker.css';
import '@fortawesome/fontawesome-free/css/fontawesome.css';
import '@fortawesome/fontawesome-free/css/regular.css';
import '@fortawesome/fontawesome-free/css/solid.css';
import '@fortawesome/fontawesome-free/css/v4-shims.css';

Vue.use(Notifications);
Vue.use(VueCookies);
Vue.use(datePicker);

Vue.config.productionTip = false
axios.defaults.withCredentials = false
Vue.component('downloadExcel', JsonExcel);

/* eslint-disable no-new */
new Vue({
  el: '#app',
  router,
  store,
  components: { App },
  template: '<router-view/>'
})

// router.beforeEach((to, from, next) => {
//   if (to.name == '健康度分析' || from.name == '健康度圖表') {
//     to.meta.keepAlive = true;
//   } else {
//     to.meta.keepAlive = false;
//   }
//   next();

// })
