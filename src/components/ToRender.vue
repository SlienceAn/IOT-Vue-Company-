<script>
export default {
  props: {
    parameter: {
      type: String,
      required: true,
    },
    unit: { type: String, required: true },
    value: { type: Number, required: true },
    count: { type: Number, required: true },
    valueSpan: {
      type: String,
      required: false,
    },
    valueZero: {
      type: String,
      required: false,
    },
    countSpan: {
      type: String,
      required: false,
    },
    countZero: {
      type: String,
      required: false,
    },
  },
  methods: {
    notify() {},
  },
  render() {
    return (
      <div class="col-4">
        <div class="form-row">
          {this.parameter & this.unit ? (
            <label class="labelviewChannelItem">測項名稱(Ch0)</label>
          ) : (
            <label class="labelviewChannelItem">
              {this.parameter} | {this.unit}
            </label>
          )}
        </div>
        <div class="form-row">
          <div class="form-group col-md-2">
            {!this.value ? (
              <label class="labelviewIndexValue">NaN</label>
            ) : (
              <label class="labelviewIndexValue">{this.value}</label>
            )}
          </div>
          <div class="form-group col-md-2">
            <label class="labelview">Value</label>
          </div>
          <div class="form-group col-md-3">
            <label for>Zero</label>
            <input
              class="form-control"
              id="Ch00ValueZ"
              inputmode="numeric"
              pattern="[0-9]*"
              type="text"
              value={this.valueZero}
            />
          </div>
          <div class="form-group col-md-3">
            <label for>Span</label>
            <input
              class="form-control"
              id="Ch00ValueS"
              inputmode="numeric"
              pattern="[0-9]*"
              type="text"
              value={this.valueSpan}
            />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group col-md-2">
            {!this.count ? (
              <label class="labelviewIndexValue">NaN</label>
            ) : (
              <label class="labelviewIndexValue">{this.count}</label>
            )}
          </div>
          <div class="form-group col-md-2">
            <label class="labelview">Count</label>
          </div>
          <div class="form-group col-md-3">
            <label for="inputCh00CountZ">Zero</label>
            <input
              class="form-control"
              id="Ch00CountZ"
              inputmode="numeric"
              pattern="[0-9]*"
              type="text"
              value={this.countZero}
            />
          </div>
          <div class="form-group col-md-3">
            <label for="inputCh00CountS">Span</label>
            <input
              class="form-control"
              id="Ch00CountS"
              inputmode="numeric"
              pattern="[0-9]*"
              type="text"
            />
          </div>
          <div class="form-group col-md-5" style="margin-left: 10px">
            <label for="Ch00CountWritten">寫入記憶體</label>
            <div class="toggleWrapper">
              <input
                class="mobileToggle"
                id="Ch00CountWritten"
                type="checkbox"
              />
              <label></label>
            </div>
          </div>
        </div>
      </div>
    );
  },
};
</script>

<style scoped>
@import url("../assets/notify.css");
.search {
  width: 25%;
}
.searchInfo {
  width: 30%;
}
.labelviewIndexValue {
  float: left;
  position: relative;
  bottom: -35px;
  color: #34da0c;
}
.labelview {
  float: left;
  position: relative;
  bottom: -35px;
}
.table th {
  border-top: none;
}
.toggleWrapper {
  width: 55px;
  margin-top: 5px;
}
.toggleWrapper input.mobileToggle {
  opacity: 0;
  position: absolute;
}
.inactiveMixin {
  content: "";
  position: absolute;
  display: block;
}
.beforeAnimation {
  transition: 0.2s cubic-bezier(0.24, 0, 0.5, 1);
}
.afterAnimation {
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.1), 0 4px 0px 0 rgba(0, 0, 0, 0.04),
    0 4px 9px rgba(0, 0, 0, 0.13), 0 3px 3px rgba(0, 0, 0, 0.05);
  transition: 0.35s cubic-bezier(0.54, 1.6, 0.5, 1);
}
.toggleWrapper {
  width: 55px;
  margin-top: 5px;
}
.toggleWrapper input.mobileToggle {
  opacity: 0;
  position: absolute;
}
.toggleWrapper input.mobileToggle + label {
  position: relative;
  display: inline-block;
  user-select: none;
  transition: 0.4s ease;
  height: 30px;
  width: 50px;
  border: 1px solid #e4e4e4;
  border-radius: 60px;
}
.toggleWrapper input.mobileToggle + label:before {
  content: "";
  position: absolute;
  display: block;
  transition: 0.2s cubic-bezier(0.24, 0, 0.5, 1);
  height: 30px;
  width: 51px;
  top: 0;
  left: 0;
  border-radius: 30px;
}
.toggleWrapper input.mobileToggle + label:after {
  content: "";
  position: absolute;
  display: block;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.1), 0 4px 0px 0 rgba(0, 0, 0, 0.04),
    0 4px 9px rgba(0, 0, 0, 0.13), 0 3px 3px rgba(0, 0, 0, 0.05);
  transition: 0.35s cubic-bezier(0.54, 1.6, 0.5, 1);
  background: #f5f5f5;
  height: 28px;
  width: 28px;
  top: 1px;
  left: 0px;
  border-radius: 60px;
}
.toggleWrapper input.mobileToggle:checked + label:before {
  background: #2ecc71;
  transition: width 0.2s cubic-bezier(0, 0, 0, 0.1);
}
.toggleWrapper input.mobileToggle:checked + label:after {
  left: 24px;
}
.labelviewChannelItem {
  color: red;
}
.Logpos {
  position: absolute;
  width: 80%;
  left: 10%;
}
.Log-enter-active,
.Log-leave-active {
  transition: all 0.5s;
}
.Log-enter,
.Log-leave-to {
  transform: translateY(-100px);
  opacity: 0;
}
@media screen and (max-width: 576px) {
  .search,
  .searchInfo {
    width: 100%;
    margin-bottom: 0.5rem;
  }
}
@media (min-width: 577px) and (max-width: 1400px) {
  .search {
    width: 30%;
  }
  .searchInfo {
    width: 35%;
  }
}
</style>