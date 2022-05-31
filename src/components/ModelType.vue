<template>
  <Fragment>
    <button
      aria-controls="modelTypePanel"
      aria-expanded="false"
      class="btn btn-primary collapsed"
      type="button"
      @click="() => (this.isShow = !this.isShow)"
    >
      ModelType變更
    </button>
    <div class="card modelType-card" v-show="isShow">
      <div class="card-header">選擇ModelType</div>
      <div class="card-body">
        <div id="modelTypePanel">
          <div style="color: red" class="mb-2 bolder">*重要細項設定，請謹慎調整*</div>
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
        </div>
      </div>
      <div class="card-footer">
        <button @click.prevent="postData" class="btn btn-success">
          確認變更
        </button>
        <button @click.prevent="cancel" class="btn btn-danger">取消</button>
      </div>
    </div>
  </Fragment>
</template>
<script>
import vue from "vue";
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
  },
  data() {
    return {
      modelType: "",
      isShow: false,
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
    };
  },
  methods: {
    cancel() {
      this.isShow = false;
    },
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
          this.isShow = false;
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
.modelType-card {
  position: fixed;
  top: 20px;
  animation: show 0.5s;
}
@keyframes show {
  0% {
    top: 0px;
    opacity: 0;
  }
  100% {
    top: 20px;
    opacity: 1;
  }
}
</style>
