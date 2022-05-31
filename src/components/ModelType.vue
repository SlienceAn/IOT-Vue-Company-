<template>
  <Fragment>
    <button
      aria-controls="modelTypePanel"
      aria-expanded="false"
      class="btn btn-primary collapsed"
      data-target="#modelTypePanel"
      data-toggle="collapse"
      type="button"
    >
      ModelType變更
    </button>
    <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Modal title</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        ...
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
        <button type="button" class="btn btn-primary">Save changes</button>
      </div>
    </div>
  </div>
</div>

    <div class="collapse py-2" id="modelTypePanel">
      <div style="color: red" class="mb-2">*重要細項設定，請謹慎調整*</div>
      <label
        v-for="item in modelData"
        :for="item.type"
        class="d-flex align-items-center modelType"
        :key="item.type"
      >
        <input
          :id="item.type"
          type="radio"
          style="zoom: 1.5"
          class="mr-2"
          :value="item.type"
          v-model="modelType"
        />
        <span>{{ item.text }}</span>
      </label>
      <button @click.prevent="postData" class="btn btn-primary">
        確認變更
      </button>
      <!-- <div class="form-row">
        <ToRenderVue
          v-for="val in total"
          :key="val"
          :parameter="item[val - 1]['Parameter']"
          :unit="item[val - 1]['Unit']"
          :value="passData['Value' + val]"
          :count="passData['Value' + (val + 8)]"
          :valueSpan="Upvalue[`valueCh0${val}Span`]"
          :valueZero="Upvalue[`valueCh0${val}Zero`]"
          :countSpan="Upcount[`countCh0${val}Span`]"
          :countZero="Upcount[`countCh0${val}Zero`]"
        />
      </div> -->
    </div>
  </Fragment>
</template>
<script>
import vue from "vue";
import ToRenderVue from "./ToRender.vue";
import { Fragment } from "vue-fragment";
export default {
  name: "ModelType",
  props: {
    section: {
      type: String,
      required: true,
    },
    pjid: {
      type: String,
      required: true,
    },
    stid: {
      type: String,
      required: true,
    },
  },
  components: {
    Fragment,
    ToRenderVue,
  },
  data() {
    return {
      //測試資料-8001001資料
      // passData: {
      //   Date_Time: "2022-05-24 11:21:00",
      //   NextUpdateTime: "2022-05-24 11:41:00",
      //   ProjID: "108023",
      //   STID: "8001001",
      //   IIT: "KS-8001001前鎮區-25(忠純124)",
      //   Value1: 29.784,
      //   Value2: 72.224,
      //   Value3: 3.26,
      //   Value4: 1.63,
      //   Value5: 227.2,
      //   Value6: 0.26,
      //   Value7: null,
      //   Value8: null,
      //   Value9: 1967,
      //   Value10: 109,
      //   Value11: 3,
      //   Value12: 2,
      //   Value13: 2348,
      //   Value14: 527,
      //   Value15: null,
      //   Value16: null,
      // },
      // item: [
      //   { STid: "8001002", Colno: 1, Parameter: "TMP", Unit: "℃" },
      //   { STid: "8001002", Colno: 2, Parameter: "HUM", Unit: "%" },
      //   { STid: "8001002", Colno: 3, Parameter: "PM10", Unit: "ug/m3" },
      //   { STid: "8001002", Colno: 4, Parameter: "PM2.5", Unit: "ug/m3" },
      //   { STid: "8001002", Colno: 5, Parameter: "TVOCs", Unit: "ppb" },
      //   { STid: "8001002", Colno: 6, Parameter: "CO", Unit: "ppm" },
      //   { STid: "8001002", Colno: 9, Parameter: "TMP", Unit: "Count" },
      //   { STid: "8001002", Colno: 10, Parameter: "HUM", Unit: "Count" },
      //   { STid: "8001002", Colno: 11, Parameter: "PM10", Unit: "Count" },
      //   { STid: "8001002", Colno: 12, Parameter: "PM2.5", Unit: "Count" },
      //   { STid: "8001002", Colno: 13, Parameter: "TVOCs", Unit: "Count" },
      //   { STid: "8001002", Colno: 14, Parameter: "CO", Unit: "Count" },
      // ],
      modelType: "",
      modelData: [
        {
          text: "溫、溼、10、2.5、TVOC",
          type: "P08-NPL_A",
        },
        {
          text: "溫、溼、10、2.5 、TVOC、CO",
          type: "P08-NPL_B",
        },
        {
          text: "溫、溼、10、2.5、TVOC、WD、WS",
          type: "P08-NPL_I",
        },
        {
          text: "溫、溼、10、2.5、TVOC、聲音、最大聲音",
          type: "P08-NPL_L",
        },
        {
          text: "溫、溼、2.5、TVOC、NH3、H2S 、聲音、最大聲音",
          type: "P08-NPL_P",
        },
      ],
      // Upcount: {},
      // Upvalue: {},
    };
  },
  // computed: {
  //   total() {
  //     return this.item.length / 2;
  //   },
  // },
  // mounted() {
  //   const valueSet = {};
  //   const countSet = {};
  //   for (let i = 0; i < this.item.length / 2; i++) {
  //     valueSet[`valueCh0${i}Zero`] = `valueCh0${i}Zero`;
  //     valueSet[`valueCh0${i}Span`] = `valueCh0${i}Span`;
  //     countSet[`countCh0${i}Zero`] = `countCh0${i}Zero`;
  //     countSet[`countCh0${i}Span`] = `countCh0${i}Span`;
  //   }
  //   vue.set(this.$data, "Upvalue", valueSet);
  //   vue.set(this.$data, "Upcount", countSet);
  //   console.log(this.$data);
  // },
  methods: {
    postData() {
      if (
        this.$parent.ProjectID == "請選擇專案代碼" ||
        !this.$parent.ProjectID
      ) {
        this.$parent.testNotify("error", "請選擇專案代碼");
        return;
      }
      if (!this.$parent.STID) {
        this.$parent.testNotify("warn", "STID請勿空白");
        return;
      }
      let WarningStr = this.$parent.STIDCheck();
      if (WarningStr) {
        this.$parent.testNotify(
          "error",
          `查詢${this.$parent.ProjectID}的STID必須是${WarningStr}開頭`
        );
        return;
      }
      if (!this.modelType) {
        this.$parent.testNotify("error", "請勾選modelType");
        return;
      }
      const res = this.$getAxios(
        {
          method: "post",
          url: "/modelType",
          data: {
            pjid: this.pjid,
            stid: this.stid,
            modelType: this.modelType,
          },
        },
        vue.$cookies.get("JSESSIONID")
      );
      res.then((res) => {
        if (res.data.success) {
          this.$parent.testNotify("success", "修改成功");
          this.modelType = "";
        } else {
          this.$parent.testNotify("warn", "修改失敗");
          this.modelType = "";
        }
      });
    },
  },
};
</script>
<style scoped>
.modelType span {
  box-sizing: border-box;
}
.modelType:hover {
  cursor: pointer;
}
.modelType:hover span {
  border-bottom: 2px solid #333;
}
</style>
