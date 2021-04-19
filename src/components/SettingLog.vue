<template>
  <div>
    <div class="card">
      <div class="card-header bg-color">
        <p class="ptext">設定紀錄-{{STID}}/{{pjid}}</p>
      </div>
      <div class="card-body bg-color">
        <table class="table table-bordered table-dark">
          <thead>
            <tr>
              <th>設定時間</th>
              <th>設定者</th>
              <th>設定內容</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item,key) in settingData" :key="key">
              <td v-for="(row,index) in item" :key="index">{{row}}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="card-footer bg-color">
        <input type="button" @click="postclose" class="btn btn-light" value="關閉" />
      </div>
    </div>
  </div>
</template>

<script>
import { Preset } from "@/API/apis";
import axios from "axios";
import vue from "vue";
export default {
  props: {
    STID: {
      type: String,
      required: true
    },
    pjid: {
      type: String,
      required: true
    },
    settingData: {
      required: true
    }
  },
  data() {
    return {
      Cardclose: false,
      // header: ["設定時間", "設定者", "設定內容"]
    };
  },
  methods: {
    postclose() {
      this.$emit("getclose", this.Cardclose);
    }
    // postSetting() {
    //   const newUrl = `${Preset}?pjid=${this.pjid}&stid=${this.STID}`;
    //   const config = {
    //     headers: {
    //       JSESSIONID: vue.$cookies.get("JSESSIONID")
    //     }
    //   };
    //   axios
    //     .get(newUrl,config)
    //     .then(res => {
    //       this.settingData=res.data;
    //       console.log(res.data);
    //     })
    //     .catch(err => {
    //       console.log(err);
    //     });
    // }
  }
};
</script>

<style  scoped>
.ptext {
  color: white;
}
.bg-color {
  background: #333;
}
.card {
  z-index: 1;
}
</style>
