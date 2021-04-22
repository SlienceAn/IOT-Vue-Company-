<template>
  <div>
    <header>感測器環境與外觀檢查</header>
    <div class="row">
      <div
        class="form-group col-lg-4"
        v-for="(item, index) in Record.VisualInspection"
        :key="item.id"
      >
        <label for>{{ item.title }}</label>
        <select
          name
          id
          class="form-control"
          v-model="Record.VisualInspection[index].Selected"
        >
          <option v-for="i in item.options" :key="i.id" :value="i.value">
            {{ i.value }}
          </option>
        </select>
        <input
          type="text"
          class="form-control"
          v-show="item.Selected === '其他'"
          v-model="item.Other"
          placeholder="請輸入內容"
        />
      </div>

      <div class="form-group col-lg-4">
        <label for="exampleInputEmail1">檢測儀器與受檢設備相對位置</label>
        <input
          type="text"
          class="form-control"
          aria-describedby="emailHelp"
          v-model="Record.position"
          disabled
        />
      </div>
      <div class="form-group col-lg-4">
        <label for="exampleInputEmail1">設備布設高度</label>
        <input
          type="text"
          class="form-control"
          aria-describedby="emailHelp"
          v-model="Record.height"
          disabled
        />
      </div>
      <div class="form-group col-lg-4">
        <div>
          <label for="exampleInputEmail1">設備固定檢查</label>
        </div>
        <div class="custom-control custom-radio custom-control-inline">
          <input
            type="radio"
            id="customRadioInline1"
            name="radioOption"
            class="custom-control-input"
            value="扣件固定良好無鬆動"
            v-model="Record.PartsCheck"
          />
          <label class="custom-control-label" for="customRadioInline1"
            >扣件固定良好無鬆動</label
          >
        </div>
        <div class="custom-control custom-radio custom-control-inline">
          <input
            type="radio"
            id="customRadioInline2"
            name="radioOption"
            class="custom-control-input"
            value="扣件鬆動已重新加強鎖緊"
            v-model="Record.PartsCheck"
          />
          <label class="custom-control-label" for="customRadioInline2"
            >扣件鬆動已重新加強鎖緊</label
          >
        </div>
      </div>
    </div>

    <header>感測器維護紀錄</header>
    <div class="row">
      <div class="form-group col-lg-6 col-md-6 col-sm-12">
        <div class="card">
          <div class="card-header">一、箱體開闔及鎖頭檢查</div>
          <div class="card-body">
            <select
              name
              id
              class="form-control"
              v-model="Record.MaintainRecord.BoxSwitchLockCheck_text"
            >
              <option>可正常開闔、鎖頭正常</option>
              <option>開闔有異狀/鎖頭損壞進行更換</option>
              <option>其他</option>
            </select>
            <input
              type="text"
              class="form-control"
              placeholder="請輸入內容"
              v-model="Record.MaintainRecord.BoxSwitchLockCheck_note"
              v-show="Record.MaintainRecord.BoxSwitchLockCheck_text === '其他'"
            />
          </div>
        </div>
      </div>
      <div class="form-group col-lg-6 col-md-12 col-sm-12">
        <div class="card">
          <div class="card-header">二、感測器清潔</div>
          <div class="card-body">
            <form>
              <select
                name
                id
                class="form-control"
                v-model="Record.MaintainRecord.Clean_text"
              >
                <option>內外箱清潔、內部積塵清潔、濾棉更換完成</option>
              </select>
            </form>
          </div>
        </div>
      </div>

      <div class="form-group col-lg-12 mb-3">
        <div class="card">
          <div class="card-header">三、固定扣件檢查</div>
          <div class="card-body">
            <div class="row">
              <div class="col-lg-6">
                <strong>設備周邊1M檢查</strong>
                <select class="form-control">
                  <option v-for="item in Device1MCheck" :key="item.id">
                    {{ item.value }}
                  </option>
                </select>
              </div>
              <div class="col-lg-6">
                <strong>設備周邊50公尺新增排放源</strong>
                <select class="form-control">
                  <option v-for="item in Device50M" :key="item.id">
                    {{ item.value }}
                  </option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="form-group col-lg-12">
        <div class="card">
          <div class="card-header">四、感測器內部元件配置樣態</div>
          <div class="card-body">
            <div class="row">
              <div class="col-lg-4">
                <form>
                  <strong>確認感測器數值是否穩定</strong>
                  <select class="form-control">
                    <option>是</option>
                    <option>否</option>
                  </select>
                </form>
              </div>
              <div class="col-lg-4">
                <form>
                  <strong>維運檢修紀錄</strong>
                  <select class="form-control">
                    <option>無</option>
                    <option>更換備機</option>
                    <option>更換料件</option>
                  </select>
                </form>
              </div>
              <div class="col-lg-4">
                <form>
                  <strong>感測器遷移評估</strong>
                  <select class="form-control">
                    <option>無須遷移</option>
                    <option>建議評估遷移</option>
                  </select>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Device1MCheck, Device50M } from "@/API/store";
export default {
  props: {
    requestData: {
      type: [String, Number, Object],
      required: true,
      default: "null",
    },
  },
  data() {
    return {
      Device1MCheck,
      Device50M,
      Record: {
        MaintainRecord: {
          //箱體開關及鎖頭檢查 OK
          BoxSwitchLockCheck_text: "",
          BoxSwitchLockCheck_note: "",
          //感測器清潔 OK
          Clean_text: "",
          //固定扣件檢查-設備缺少或配置錯誤OK
          Fixedfastener_LostError_text: "",
          Fixedfastener_LostError_note: "",
          //固定扣件檢查-扣件生鏽進行汰換OK
          Fixedfastener_Change_text: "",
          Fixedfastener_Change_note: "",
          //感測器內部元件配置樣態-JS_PM(舊版)配置OK
          InnerStatus_JSPM_text: "",
          InnerStatus_JSPM_note: "",
          //感測器內部元件配置樣態-AQNA_1000(新版)配置OK
          InnerStatus_AQNA_text: "",
          InnerStatus_AQNA_note: "",
          //感測器內部元件配置樣態-元件固定狀態OK
          InnerStatus_Fixed_text: "",
          InnerStatus_Fixed_note: "",
          //感測器內部元件配置樣態-內部線路整理 OK
          InnerStatus_Line_text: "",
          //感測器元件運作檢查OK
          WorkCheck: false,
          WorkCheck_text: "",
        },
        //感測器環境與外觀檢查
        CheckInspection: [],
        VisualInspection: [
          {
            id: 1,
            Selected: "",
            Other: "",
            title: "設備周邊環境狀況",
            options: [
              { id: 1, value: "現場環境無異狀" },
              { id: 2, value: "現場環境有明顯粒狀物" },
              { id: 3, value: "現場環境有異味" },
              { id: 4, value: "現場周邊施工中" },
              { id: 5, value: "其他" },
            ],
          },
          {
            id: 2,
            Selected: "",
            Other: "",
            title: "設備本體外部狀況",
            options: [
              { id: 1, value: "箱體外觀無破損(無生鏽)" },
              { id: 2, value: "箱體外觀破損(嚴重生鏽)進行更換" },
              { id: 3, value: "其他" },
            ],
          },
          {
            id: 3,
            Selected: "",
            Other: "",
            title: "設備電源接續現況",
            options: [
              { id: 1, value: "燈桿線路正常供應" },
              { id: 2, value: "燈桿漏電斷路器跳電" },
              { id: 3, value: "燈桿總電源開關跳電" },
              { id: 4, value: "道路施工使現場斷電" },
              { id: 5, value: "燈桿故障斷電" },
              { id: 6, value: "其他" },
            ],
          },
        ],
        position: "",
        height: "",
        PartsCheck: "", //radio
      },
    };
  },
  mounted() {
    this.getMaintainRecord();
  },
  methods: {
    getMaintainRecord() {
      this.$emit("getRecord", this.Record);
    },
  },
};
</script>

<style scoped>
header {
  text-align: center;
  font-size: 1.5rem;
}
input[type="checkbox"] {
  zoom: 1.5;
}
</style>