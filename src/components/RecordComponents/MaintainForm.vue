<template>
  <div>
    <Loading v-show="LoadingVisible" />
    <div v-show="!LoadingVisible">
      <!-- <div class="mt-3 mb-3">
        <input type="text" v-model="stid" placeholder="輸入STID" />
      </div> -->
      <div class="card">
        <div class="card-header bg-dark text-white">感測器周圍環境影像資料</div>
        <div class="card-body">
          <div class="row">
            <div class="col-lg-6">
              <div class="card">
                <div class="card-header">設備外觀檢查(設備外觀照)</div>
                <div class="card-body">
                  <label class="imgbox">
                    <img class="w-100" :src="east" alt="Missing" />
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
                    <img class="w-100" :src="west" alt="Missing" />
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
                    <img class="w-100" :src="south" alt="Missing" />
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
                    <img class="w-100" :src="north" alt="Missing" />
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
                    <img class="w-100" :src="leftCheckBefore" alt="Missing" />
                    <input
                      style="display: none"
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
                    <img class="w-100" :src="leftChecking" alt="Missing" />
                    <input
                      style="display: none"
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
                    <img class="w-100" :src="leftChecked" alt="Missing" />
                    <input
                      style="display: none"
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
                    <img class="w-100" :src="rightCheckBefore" alt="Missing" />
                    <input
                      style="display: none"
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
                    <img class="w-100" :src="rightChecking" alt="Missing" />
                    <input
                      style="display: none"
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
                    <img class="w-100" :src="rightChecked" alt="Missing" />
                    <input
                      style="display: none"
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
      <div class="btn-box mt-3 mb-3">
        <!-- <button class="btn btn-primary" @click="postFrom">送出</button> -->
      </div>
    </div>
    <notifications
      class="Notification-custom"
      group="foo"
      position="center top"
    />
  </div>
</template>
<script>
import { RecordPhoto } from "@/API/apis";
import Loading from "@/components/Loading";
import vue from "vue";
import axios from "axios";
export default {
  props: ["stid", "bookID"],
  components: {
    Loading,
  },
  data() {
    return {
      FormData: {},
      east: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
      west: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
      south: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
      north: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
      // leftCheckBefore: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
      // leftChecking: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
      // leftChecked: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
      // rightCheckBefore: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
      // rightChecking: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
      // rightChecked: "https://fakeimg.pl/250x100/?text=No img&font=lobster",
      // stid: "",
      LoadingVisible: false,
    };
  },
  methods: {
    testNotify(type, title) {
      this.$notify({
        group: "foo",
        title: title,
        type: type,
        duration: 1000,
        speed: 500,
      });
    },
    postImg(event) {
      const file = event.target.files[0];
      const imgfile = URL.createObjectURL(file);
      const imgid = event.target.id;
      this.FormData[imgid] = file;
      switch (imgid) {
        case "east":
          this.east = imgfile;
          break;
        case "west":
          this.west = imgfile;
          break;
        case "south":
          this.south = imgfile;
          break;
        case "north":
          this.north = imgfile;
          break;
        // case "leftCheckBefore":
        //   this.leftCheckBefore = imgfile;
        //   break;
        // case "leftChecking":
        //   this.leftChecking = imgfile;
        //   break;
        // case "leftChecked":
        //   this.leftChecked = imgfile;
        //   break;
        // case "rightCheckBefore":
        //   this.rightCheckBefore = imgfile;
        //   break;
        // case "rightChecking":
        //   this.rightChecking = imgfile;
        //   break;
        // case "rightChecked":
        //   this.rightChecked = imgfile;
        //   break;
      }
    },
    postFrom() {
      // if (!this.stid) {
      //   this.testNotify("warn", "STID為空");
      //   return;
      // }
      let fd = new FormData();
      var PhotoCount = 0;
      fd.append("STID", this.stid);
      for (var item in this.FormData) {
        PhotoCount++;
        fd.append(item, this.FormData[item]);
      }
      if (PhotoCount <= 0) {
        this.testNotify("warn", "未選擇照片");
        return;
      }
      let config = {
        headers: {
          "Content-Type": "multipart/form-data",
          JSESSIONID: vue.$cookies.get("JSESSIONID"),
        },
      };
      // this.$parent.Check();
      this.LoadingVisible = true;
      axios
        .post(
          `${RecordPhoto}?stid=${this.stid}&bookID=${this.bookID}`,
          fd,
          config
        )
        .then((res) => {
          if (res.data.status != 200) {
            this.testNotify("error", res.data.message);
          } else {
            alert(res.data.message);
            this.Init();
          }
          this.LoadingVisible = false;
        })
        .catch((err) => {
          console.log(err);
          alert("儲存失敗，請通知資訊組");
          this.LoadingVisible = false;
        });
    },
    Init() {
      this.FormData = {};
      this.east = "https://fakeimg.pl/250x100/?text=No img&font=lobster";
      this.west = "https://fakeimg.pl/250x100/?text=No img&font=lobster";
      this.south = "https://fakeimg.pl/250x100/?text=No img&font=lobster";
      this.north = "https://fakeimg.pl/250x100/?text=No img&font=lobster";
      // this.leftCheckBefore =
      //   "https://fakeimg.pl/250x100/?text=No img&font=lobster";
      // this.leftChecking =
      //   "https://fakeimg.pl/250x100/?text=No img&font=lobster";
      // this.leftChecked = "https://fakeimg.pl/250x100/?text=No img&font=lobster";
      // this.rightCheckBefore =
      //   "https://fakeimg.pl/250x100/?text=No img&font=lobster";
      // this.rightChecking =
      //   "https://fakeimg.pl/250x100/?text=No img&font=lobster";
      // this.rightChecked =
      //   "https://fakeimg.pl/250x100/?text=No img&font=lobster";
      // this.stid = "";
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
