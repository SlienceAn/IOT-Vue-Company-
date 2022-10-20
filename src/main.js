import Vue from 'vue'
import App from './App'
import { IP } from './API/apis'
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
//全域實例方法
Vue.prototype.$getAxios = async (config, session) => {
  let data = null;
  await axios({
    baseURL: IP,
    headers: {
      JSESSIONID: session
    },
    ...config
  })
    .then(res => data = res)
    .catch(err => console.log(err))
  return data
}
//file size unit => bytes
Vue.prototype.$minifyImg = (ctx, name) => {
  return new Promise((resolve) => {
    let compressImg;
    if (ctx.size / 1024 > 250) {
      const width = 800;
      const height = 1000;
      const scale = 0.5;
      const outType = "image/jpeg";
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      const img = new Image();
      img.src = URL.createObjectURL(ctx);
      img.onload = () => {
        canvas.width = width;
        canvas.height = height;
        context.drawImage(img, 0, 0, width, height);
        canvas.toBlob((blob) => {
          compressImg = new File([blob], name, { type: outType });
          resolve(compressImg);
        }, outType, scale);
      };
    } else {
      resolve(ctx)
    }
  });
}
new Vue({
  el: '#app',
  router,
  store,
  components: { App },
  template: '<router-view/>'
})

