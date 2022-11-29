<template>
  <div>
    <Loading v-show="LoadingVisible" />
    <div v-show="!LoadingVisible">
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
            </div>
            <div class="col-lg-6">
              <div class="card">
                <div class="card-header">設備內檢查清理照</div>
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
      east: "https://fakeimg.pl/250x100/?text=No img&font=lobster", //設備外觀
      west: "https://fakeimg.pl/250x100/?text=No img&font=lobster", //設備內
      south: "https://fakeimg.pl/250x100/?text=No img&font=lobster", //設備周邊遮蔽
      north: "https://fakeimg.pl/250x100/?text=No img&font=lobster", //設備50尺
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
      this.$minifyImg(file, imgid)
        .then((res) => {
          this.FormData[imgid] = res;
        })
        .catch((err) => console.log(err));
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
      }
    },
    postFrom() {
      let fd = new FormData();
      var PhotoCount = 0;
      fd.append("STID", this.stid);
      for (var item in this.FormData) {
        console.log("FormData", this.FormData);
        PhotoCount++;
        fd.append(item, this.FormData[item]);
        console.log("fd",fd)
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
            console.log(this.FormData);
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
