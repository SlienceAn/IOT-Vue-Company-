<template>
  <Fragment>
    <button
      v-if="section === 'button'"
      aria-controls="modelTypePanel"
      aria-expanded="false"
      class="btn btn-primary collapsed"
      data-target="#modelTypePanel"
      data-toggle="collapse"
      type="button"
      @click.prevent="postData"
    >
      ModelType變更
    </button>
    <div v-if="section === 'panel'" class="collapse" id="modelTypePanel">
      <div class="form-row">
        <label style="color: red">*重要細項設定，請謹慎調整*</label>
        <br />
      </div>
      <div class="form-row">
        <div class="form-group col-md-2" style="margin-left: 10px">
          <label for>修改ModelType</label>
          <input class="form-control" type="text" />
        </div>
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
  },
  components: {
    Fragment,
  },
  methods: {
    postData() {
      const res = this.$getAxios(
        {
          method: "post",
          url: "/modelType",
          data: {},
        },
        vue.$cookies.get("JSESSIONID")
      );
      res.then((res) => console.log(res.data));
    },
  },
};
</script>
