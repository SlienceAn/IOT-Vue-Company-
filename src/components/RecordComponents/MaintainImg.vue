<template>
  <div>
    <Loading v-show="LoadingVisible" />
    <div v-show="!LoadingVisible">
      <div class="card p-0">
        <!-- <div class="card-header bg-dark text-white">感測器周圍環境影像資料</div> -->
        <div class="card-body">
          <div class="row">
            <div class="col-lg-6">
              <div class="card">
                <div class="card-header">設備外觀檢查(設備外觀照)</div>
                <div class="card-body">
                  <label class="imgbox">
                    <img class="w-100" :src="imgData.east" alt="Missing" />
                    <input
                      style="display: none"
                      type="file"
                      name="east"
                      id="east"
                      @change="postImg($event)"
                    />
                  </label>
                </div>
              </div>
              <div class="card">
                <div class="card-header">設備遮蔽檢查(整支燈桿照)</div>
                <div class="card-body">
                  <label class="imgbox">
                    <img class="w-100" :src="imgData.west" alt="Missing" />
                    <input
                      style="display: none"
                      type="file"
                      name="west"
                      id="west"
                      @change="postImg($event)"
                    />
                  </label>
                </div>
              </div>
            </div>
            <div class="col-lg-6">
              <div class="card">
                <div class="card-header">設備內檢查清理照</div>
                <div class="card-body">
                  <label class="imgbox">
                    <img class="w-100" :src="imgData.south" alt="Missing" />
                    <input
                      style="display: none"
                      type="file"
                      name="south"
                      id="south"
                      @change="postImg($event)"
                    />
                  </label>
                </div>
              </div>
              <div class="card">
                <div class="card-header">
                  周界50公尺排放源檢查 (若無，放另一角度燈桿照)
                </div>
                <div class="card-body">
                  <label class="imgbox">
                    <img class="w-100" :src="imgData.north" alt="Missing" />
                    <input
                      style="display: none"
                      type="file"
                      name="north"
                      id="north"
                      @change="postImg($event)"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!---------------------------->
      <!-- <div class="card">
        <div class="card-header bg-dark text-white">巡檢過程影像紀錄</div>
        <div class="card-body">
          <div class="row">
            <div class="col-lg-6">
              <div class="card">
                <div class="card-header">檢測前現況(放檢測前外箱)</div>
                <div class="card-body">
                  <label class="imgbox">
                    <img class="w-100" :src="imgData.leftCheckBefore" alt="Missing" />
                    <input
                      style="display:none"
                      type="file"
                      name="leftCheckBefore"
                      id="leftCheckBefore"
                      @change="postImg($event)"
                    />
                  </label>
                </div>
              </div>
              <div class="card">
                <div class="card-header">檢測比對中</div>
                <div class="card-body">
                  <label class="imgbox">
                    <img class="w-100" :src="imgData.leftChecking" alt="Missing" />
                    <input
                      style="display:none"
                      type="file"
                      name="leftChecking"
                      id="leftChecking"
                      @change="postImg($event)"
                    />
                  </label>
                </div>
              </div>
              <div class="card">
                <div class="card-header">檢測完成後</div>
                <div class="card-body">
                  <label class="imgbox">
                    <img class="w-100" :src="imgData.leftChecked" alt="Missing" />
                    <input
                      style="display:none"
                      type="file"
                      name="leftChecked"
                      id="leftChecked"
                      @change="postImg($event)"
                    />
                  </label>
                </div>
              </div>
            </div>
            <div class="col-lg-6">
              <div class="card">
                <div class="card-header">檢測前現況(放檢測前清潔劑)</div>
                <div class="card-body">
                  <label class="imgbox">
                    <img class="w-100" :src="imgData.rightCheckBefore" alt="Missing" />
                    <input
                      style="display:none"
                      type="file"
                      name="rightCheckBefore"
                      id="rightCheckBefore"
                      @change="postImg($event)"
                    />
                  </label>
                </div>
              </div>
              <div class="card">
                <div class="card-header">檢測比對中</div>
                <div class="card-body">
                  <label class="imgbox">
                    <img class="w-100" :src="imgData.rightChecking" alt="Missing" />
                    <input
                      style="display:none"
                      type="file"
                      name="rightChecking"
                      id="rightChecking"
                      @change="postImg($event)"
                    />
                  </label>
                </div>
              </div>
              <div class="card">
                <div class="card-header">環境復原後</div>
                <div class="card-body">
                  <label class="imgbox">
                    <img class="w-100" :src="imgData.rightChecked" alt="Missing" />
                    <input
                      style="display:none"
                      type="file"
                      name="rightChecked"
                      id="rightChecked"
                      @change="postImg($event)"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> -->
    </div>
  </div>
</template>

<script>
import { RecordPhoto } from "@/API/apis";
import Loading from "@/components/Loading";
import vue from "vue";
import axios from "axios";
export default {
  components: {
    Loading,
  },
  data() {
    return {
      FormData: {},
      imgData: {
        east: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
        west: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
        south: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
        north: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
        leftCheckBefore: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
        leftChecking: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
        leftChecked: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
        rightCheckBefore:
          "https://fakeimg.pl/250x100/?text=No img&font=lobster",
        rightChecking: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
        rightChecked: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
      },
      stid: "",
      LoadingVisible: false,
    };
  },
  mounted() {
    this.getImg();
  },
  methods: {
    postImg(event) {
      const file = event.target.files[0];
      const imgfile = URL.createObjectURL(file);
      const imgid = event.target.id;
      this.FormData[imgid] = file;
      switch (imgid) {
        case "east":
          this.imgData.east = imgfile;
          break;
        case "west":
          this.imgData.west = imgfile;
          break;
        case "south":
          this.imgData.south = imgfile;
          break;
        case "north":
          this.imgData.north = imgfile;
          break;
        case "leftCheckBefore":
          this.imgData.leftCheckBefore = imgfile;
          break;
        case "leftChecking":
          this.imgData.leftChecking = imgfile;
          break;
        case "leftChecked":
          this.imgData.leftChecked = imgfile;
          break;
        case "rightCheckBefore":
          this.imgData.rightCheckBefore = imgfile;
          break;
        case "rightChecking":
          this.imgData.rightChecking = imgfile;
          break;
        case "rightChecked":
          this.imgData.rightChecked = imgfile;
          break;
      }
    },
    getImg() {
      this.$emit("getImgs", this.imgData);
    },
  },
};
</script>

<style scoped>
* {
  text-align: center;
  font-weight: bolder;
}
.row {
  margin: 0;
}
.card-body,
.col-lg-6 {
  padding: 0;
}
.imgbox {
  width: 80%;
  margin: 0 auto;
}
.imgbox img {
  height: 300px;
}
</style>
