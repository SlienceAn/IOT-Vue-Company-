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

Vue.prototype.$minifyImg = (ctx, name) => {
  return new Promise((resolve) => {
    let compressImg;
    //4:5
    const width = 2000;
    const height = 2500;
    const img = new Image();
    img.src = URL.createObjectURL(ctx);
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    img.onload = () => {
      canvas.width = width;
      canvas.height = height;
      context.drawImage(img, 0, 0, width, height);
    };
    canvas.toBlob((blob) => {
      compressImg = new File([blob], `${name}`, { type: "image/jpeg" });
      resolve(compressImg);
    });
  });
}
new Vue({
  el: '#app',
  router,
  store,
  components: { App },
  template: '<router-view/>'
})

