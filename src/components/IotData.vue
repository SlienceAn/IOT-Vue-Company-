<template>
  <div>
    <div class="row m-0">
      <div class="col-lg-6">
        <div class="card-top">
          <div class="card" style="height: 100%">
            <div class="card-header bg-success text-white">感測器照片</div>
            <div class="card-body">
              <div class="imgbox">
                <label v-if="isHavePhoto">暫時沒有照片</label>
                <img v-if="isHavePhoto" v-bind:src="PhotoUrl" alt="" />
                <label v-else>暫時沒有照片</label>
              </div>
            </div>
          </div>
        </div>
        <div class="card-down">
          <div class="card">
            <div class="card-header bg-success text-white">感測器所在位置</div>
            <div class="card-body" style="height: 450px" v-if="isHaveInfoData">
              <l-map :zoom="zoom" :center="center">
                <l-tile-layer
                  :url="url"
                  :attribution="attribution"
                ></l-tile-layer>
                <l-marker :lat-lng="marker"></l-marker>
              </l-map>
            </div>
            <div class="card-body" v-else>
              <label>查無資料</label>
            </div>
          </div>
        </div>
      </div>
      <div class="col-lg-6">
        <div class>
          <div class="card">
            <div class="card-header bg-success text-white">感測器數值</div>
            <div class="card-body">
              <ul class="list-group" v-if="isHaveInfoData">
                <li class="list-group-item" v-for="(item, index) in InfoList">
                  <div class="row">
                    <div class="col-lg-5 col-sm-6" style="display: flex">
                      <i
                        class="material-icons"
                        style="font-size: 30px; color: blue"
                        >info</i
                      >
                      <p style="font-size: 20px; margin-left: 1rem">
                        {{ index }}
                      </p>
                    </div>
                    <div class="">
                      <p class="datatext">{{ item }}</p>
                    </div>
                  </div>
                </li>
              </ul>
              <ul class="list-group" v-else>
                <label>查無資料</label>
              </ul>
            </div>
            <div class="card-footer">
              <!-- <button class="btn btn-info" @click="modifyIot">修改</button> -->
              <button class="btn btn-success" @click="enterRecord">
                往巡檢單
              </button>
              <button class="btn btn-success" @click="enterModify">
                設定一換一
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { LMap, LTileLayer, LMarker } from "vue2-leaflet";
import { info } from "@/API/apis";
import axios from "axios";
export default {
  components: {
    LMap,
    LTileLayer,
    LMarker,
  },
  data() {
    return {
      URLQuerySTID: "",
      InfoList: [],
      zoom: 16,
      center: L.latLng(22.888, 120.628995),
      url: "http://{s}.tile.osm.org/{z}/{x}/{y}.png",
      attribution: "&copy; JsEnE 捷思環能股份有限公司",
      marker: L.latLng(22.888, 120.628995),
      isHavePhoto: true,
      isHaveInfoData: true,
      PhotoUrl:
        "https://farm8.staticflickr.com/7729/26793180425_57fc20ca7c_o.png",
    };
  },
  mounted() {
    axios
      .get(info + this.$route.query.stid)
      .then((res) => {
        this.InfoList = JSON.parse(JSON.stringify(res["data"]));
        if (!this.InfoList["感測器編號"]) this.isHaveInfoData = false;
        this.center = L.latLng(this.InfoList["緯度"], this.InfoList["經度"]);
        this.marker = L.latLng(this.InfoList["緯度"], this.InfoList["經度"]);
        if (this.InfoList["Img"]) this.isHavePhoto = true;
      })
      .catch((err) => {
        console.log(err);
      });
  },
  methods: {
    modifyIot() {
      this.$router.push(
        "UpdateParams?pjid=" +
          this.InfoList["專案代碼"] +
          "&stid=" +
          this.InfoList["感測器編號"]
      );
    },
    enterRecord() {
      this.$router.push(`RecordForm?stid=${this.$route.query.stid}`); //this.InfoList["感測器編號"]
    },
    enterModify() {
      this.$router.push(`ModifyStation/${this.$route.query.stid}`);
    },
  },
};
</script>
<style scoped>
.imgbox {
  border: 1px solid;
  width: 100%;
  height: 100%;
}
.datatext {
  font-size: 20px;
  margin-left: 5rem;
  /* border: 1px solid; */
}

.card-top {
  min-height: 50%;
}
</style>
