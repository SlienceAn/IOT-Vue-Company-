<template>
  <div>
    <Loading v-show="LoadingVisible" />
    <form id="settingInputForm" v-show="!LoadingVisible">
      <div class="form-row">
        <div class="form-group col-md-2">
          <label for="inputProjectID">ProjectID</label>
          <select
            v-model="ProjectID"
            class="form-control"
            id="inputProjectID"
            ref="PJIDSelect"
          >
            <option disabled selected>請選擇專案代碼</option>
            <option
              v-for="(item, index) in ProjectData"
              :value="item"
              :key="item"
            >
              {{ item }} {{ Pjtext[index] }}
            </option>
          </select>
        </div>
        <div class="form-group col-md-2">
          <label for="inputIIT">STID</label>
          <input class="form-control" id="inputIIT" type v-model="STID" />
        </div>
        <div class="form-group col-md-8">
          <div>
            <label for="ValueDateTime" style="color: rgb(255, 145, 0)"
              >*支援所有感測器系列的完整查詢*</label
            >
            <label
              for="ValueDateTime"
              style="color: rgb(0, 192, 26); font-weight: 800"
              >(部分感測器可能無Count值)</label
            >
          </div>

          <input
            class="form-control btn search btn-info"
            id="ValueDateTime"
            type="button"
            value="查詢最新測值"
            @click="getSearch"
          />

          <input
            v-if="true"
            class="form-control btn search btn-info"
            type="button"
            value="顯示前六次設定紀錄"
            @click="getSetting"
          />
          <input
            class="form-control btn searchInfo btn-danger"
            id
            type="button"
            value="查詢感測器詳細資訊(另開新頁)"
            @click="getInfo"
          />
        </div>
        <transition name="Log">
          <div class="Logpos" v-show="Logtoggle">
            <SettingLog
              @getclose="Logclose"
              :STID="STID"
              :pjid="ProjectID"
              :settingData="SettingData"
            />
          </div>
        </transition>
      </div>
      <div class="form-row">
        <div class="form-group col-md-2">
          <label v-if="nexttimeupdate">資料時間:</label>&nbsp;
          <label v-if="showtime">{{ showtime }}</label>
        </div>
        <div class="form-group col-md-4">
          <label v-if="nexttimeupdate">預計下次更新設定時間:</label>&nbsp;
          <label v-if="nexttimeupdate">{{ nexttimeupdate }}</label>
        </div>
      </div>
      <!-------------------------->
      <div class="form-row">
        <p style="margin-right: 5px">
          <button
            aria-controls="ConfigPanel"
            aria-expanded="false"
            class="btn btn-primary collapsed"
            data-target="#ConfigPanel"
            data-toggle="collapse"
            type="button"
          >
            Zero Span 參數
          </button>
        </p>
        <p style="margin-right: 5px">
          <button
            aria-controls="WifiPanel"
            aria-expanded="false"
            class="btn btn-primary collapsed"
            data-target="#WifiPanel"
            data-toggle="collapse"
            type="button"
          >
            Wifi設定
          </button>
        </p>
        <p style="margin-right: 5px">
          <button
            aria-controls="DetailPanel"
            aria-expanded="false"
            class="btn btn-primary collapsed"
            data-target="#DetailPanel"
            data-toggle="collapse"
            type="button"
          >
            重要設定
          </button>
        </p>
        <p>
          <button
            v-if="Premissions"
            aria-controls="PlatformPanel"
            aria-expanded="false"
            class="btn btn-primary collapsed"
            data-target="#PlatformPanel"
            data-toggle="collapse"
            type="button"
          >
            站台資訊設定
          </button>
          <ModelType
            v-if="Premissions"
            section="button"
            :pjid="ProjectID"
            :stid="STID"
          />
        </p>
      </div>
      <!-------摺疊區塊--------->
      <div class="collapse" id="ConfigPanel">
        <div class="form-row">
          <div class="col-4">
            <div class="form-row">
              <label v-if="itemlist != ''" class="labelviewChannelItem"
                >{{ itemlist[0].Parameter }} | {{ itemlist[0].Unit }}</label
              >
              <label v-else class="labelviewChannelItem">測項名稱(Ch0)</label>
            </div>
            <div class="form-row">
              <div class="form-group col-md-2">
                <label v-if="valuelist != ''" class="labelviewIndexValue">{{
                  valuelist.Value1
                }}</label>
                <label v-else class="labelviewIndexValue">NaN</label>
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
                  v-model="Upvalue.valueCh00Zero"
                  @focusout="WriteCheckbox(1, $event)"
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
                  v-model="Upvalue.valueCh00Span"
                  @focusout="WriteCheckbox(1, $event)"
                />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group col-md-2">
                <label v-if="valuelist != ''" class="labelviewIndexValue">{{
                  valuelist.Value9
                }}</label>
                <label v-else class="labelviewIndexValue">NaN</label>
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
                  v-model="Upcount.countCh00Zero"
                  @focusout="WriteCheckbox(1, $event)"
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
                  v-model="Upcount.countCh00Span"
                  @focusout="WriteCheckbox(1, $event)"
                />
              </div>
              <div class="form-group col-md-5" style="margin-left: 10px">
                <label for="Ch00CountWritten">寫入記憶體</label>
                <div class="toggleWrapper">
                  <input
                    class="mobileToggle"
                    id="Ch00CountWritten"
                    type="checkbox"
                    v-model="Ch00Written"
                  />
                  <label></label>
                </div>
              </div>
            </div>
          </div>
          <div class="col-4">
            <div class="form-row">
              <label v-if="itemlist != ''" class="labelviewChannelItem"
                >{{ itemlist[1].Parameter }} | {{ itemlist[1].Unit }}</label
              >
              <label v-else class="labelviewChannelItem">測項名稱(Ch01)</label>
            </div>
            <div class="form-row">
              <div class="form-group col-md-2">
                <label v-if="valuelist != ''" class="labelviewIndexValue">{{
                  valuelist.Value2
                }}</label>
                <label v-else class="labelviewIndexValue">NaN</label>
              </div>
              <div class="form-group col-md-2">
                <label class="labelview">Value</label>
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh01CountZ">Zero</label>
                <input
                  class="form-control"
                  id="Ch01ValueZ"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upvalue.valueCh01Zero"
                  @focusout="WriteCheckbox(2, $event)"
                />
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh01CountS">Span</label>
                <input
                  class="form-control"
                  id="Ch01ValueS"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upvalue.valueCh01Span"
                  @focusout="WriteCheckbox(2, $event)"
                />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group col-md-2">
                <label v-if="valuelist != ''" class="labelviewIndexValue">{{
                  valuelist.Value10
                }}</label>
                <label v-else class="labelviewIndexValue">NaN</label>
              </div>
              <div class="form-group col-md-2">
                <label class="labelview">Count</label>
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh01CountZ">Zero</label>
                <input
                  class="form-control"
                  id="Ch01CountZ"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upcount.countCh01Zero"
                  @focusout="WriteCheckbox(2, $event)"
                />
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh01CountS">Span</label>
                <input
                  class="form-control"
                  id="Ch01CountS"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upcount.countCh01Span"
                  @focusout="WriteCheckbox(2, $event)"
                />
              </div>
              <div class="form-group col-md-5" style="margin-left: 10px">
                <label>寫入記憶體</label>
                <div class="toggleWrapper">
                  <input
                    class="mobileToggle"
                    id="Ch01CountWritten"
                    type="checkbox"
                    v-model="Ch01Written"
                  />
                  <label for="Ch01CountWritten"></label>
                </div>
              </div>
            </div>
          </div>
          <div class="col-4">
            <div class="form-row">
              <label v-if="itemlist != ''" class="labelviewChannelItem"
                >{{ itemlist[2].Parameter }} | {{ itemlist[2].Unit }}</label
              >
              <label v-else class="labelviewChannelItem">測項名稱(Ch02)</label>
            </div>
            <div class="form-row">
              <div class="form-group col-md-2">
                <label v-if="valuelist != ''" class="labelviewIndexValue">{{
                  valuelist.Value3
                }}</label>
                <label v-else class="labelviewIndexValue">NaN</label>
              </div>
              <div class="form-group col-md-2">
                <label class="labelview">Value</label>
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh02CountZ">Zero</label>
                <input
                  class="form-control"
                  id="Ch02ValueZ"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upvalue.valueCh02Zero"
                  @focusout="WriteCheckbox(3, $event)"
                />
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh02CountS">Span</label>
                <input
                  class="form-control"
                  id="Ch02ValueS"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upvalue.valueCh02Span"
                  @focusout="WriteCheckbox(3, $event)"
                />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group col-md-2">
                <label v-if="valuelist != ''" class="labelviewIndexValue">{{
                  valuelist.Value11
                }}</label>
                <label v-else class="labelviewIndexValue">NaN</label>
              </div>
              <div class="form-group col-md-2">
                <label class="labelview">Count</label>
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh02CountZ">Zero</label>
                <input
                  class="form-control"
                  id="Ch02CountZ"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upcount.countCh02Zero"
                  @focusout="WriteCheckbox(3, $event)"
                />
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh02CountS">Span</label>
                <input
                  class="form-control"
                  id="Ch02CountS"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upcount.countCh02Span"
                  @focusout="WriteCheckbox(3, $event)"
                />
              </div>
              <div class="form-group col-md-5" style="margin-left: 10px">
                <label for="Ch02CountWritten">寫入記憶體</label>
                <div class="toggleWrapper">
                  <input
                    class="mobileToggle"
                    id="Ch02CountWritten"
                    type="checkbox"
                    v-model="Ch02Written"
                  />
                  <label></label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="form-row">
          <div class="col-4">
            <div class="form-row">
              <label v-if="itemlist != ''" class="labelviewChannelItem"
                >{{ itemlist[3].Parameter }} | {{ itemlist[3].Unit }}</label
              >
              <label v-else class="labelviewChannelItem">測項名稱(Ch03)</label>
            </div>
            <div class="form-row">
              <div class="form-group col-md-2">
                <label v-if="valuelist != ''" class="labelviewIndexValue">{{
                  valuelist.Value4
                }}</label>
                <label v-else class="labelviewIndexValue">NaN</label>
              </div>
              <div class="form-group col-md-2">
                <label class="labelview">Value</label>
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh03CountZ">Zero</label>
                <input
                  class="form-control"
                  id="Ch03ValueZ"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upvalue.valueCh03Zero"
                  @focusout="WriteCheckbox(4, $event)"
                />
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh03CountS">Span</label>
                <input
                  class="form-control"
                  id="Ch03ValueS"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upvalue.valueCh03Span"
                  @focusout="WriteCheckbox(4, $event)"
                />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group col-md-2">
                <label v-if="valuelist != ''" class="labelviewIndexValue">{{
                  valuelist.Value12
                }}</label>
                <label v-else class="labelviewIndexValue">NaN</label>
              </div>
              <div class="form-group col-md-2">
                <label class="labelview">Count</label>
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh03CountZ">Zero</label>
                <input
                  class="form-control"
                  id="Ch03CountZ"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upcount.countCh03Zero"
                  @focusout="WriteCheckbox(4, $event)"
                />
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh03CountS">Span</label>
                <input
                  class="form-control"
                  id="Ch03CountS"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upcount.countCh03Span"
                  @focusout="WriteCheckbox(4, $event)"
                />
              </div>
              <div class="form-group col-md-5" style="margin-left: 10px">
                <label>寫入記憶體</label>
                <div class="toggleWrapper">
                  <input
                    class="mobileToggle"
                    id="Ch03CountWritten"
                    type="checkbox"
                    v-model="Ch03Written"
                  />
                  <label for="Ch03CountWritten"></label>
                </div>
              </div>
            </div>
          </div>
          <div class="col-4">
            <div class="form-row">
              <label v-if="itemlist != ''" class="labelviewChannelItem"
                >{{ itemlist[4].Parameter }} | {{ itemlist[4].Unit }}</label
              >
              <label v-else class="labelviewChannelItem">測項名稱(Ch04)</label>
            </div>
            <div class="form-row">
              <div class="form-group col-md-2">
                <label v-if="valuelist != ''" class="labelviewIndexValue">{{
                  valuelist.Value5
                }}</label>
                <label v-else class="labelviewIndexValue">NaN</label>
              </div>
              <div class="form-group col-md-2">
                <label class="labelview">Value</label>
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh04CountZ">Zero</label>
                <input
                  class="form-control"
                  id="Ch04ValueZ"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upvalue.valueCh04Zero"
                  @focusout="WriteCheckbox(5, $event)"
                />
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh04CountS">Span</label>
                <input
                  class="form-control"
                  id="Ch04ValueS"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upvalue.valueCh04Span"
                  @focusout="WriteCheckbox(5, $event)"
                />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group col-md-2">
                <label v-if="valuelist != ''" class="labelviewIndexValue">{{
                  valuelist.Value13
                }}</label>
                <label v-else class="labelviewIndexValue">NaN</label>
              </div>
              <div class="form-group col-md-2">
                <label class="labelview">Count</label>
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh04CountZ">Zero</label>
                <input
                  class="form-control"
                  id="Ch04CountZ"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upcount.countCh04Zero"
                  @focusout="WriteCheckbox(5, $event)"
                />
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh04CountS">Span</label>
                <input
                  class="form-control"
                  id="Ch04CountS"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upcount.countCh04Span"
                  @focusout="WriteCheckbox(5, $event)"
                />
              </div>
              <div class="form-group col-md-5" style="margin-left: 10px">
                <label>寫入記憶體</label>
                <div class="toggleWrapper">
                  <input
                    class="mobileToggle"
                    id="Ch04CountWritten"
                    type="checkbox"
                    v-model="Ch04Written"
                  />
                  <label for="Ch04CountWritten"></label>
                </div>
              </div>
            </div>
          </div>
          <div class="col-4">
            <div class="form-row">
              <label v-if="itemlist != ''" class="labelviewChannelItem"
                >{{ itemlist[5].Parameter }} | {{ itemlist[5].Unit }}</label
              >
              <label v-else class="labelviewChannelItem">測項名稱(Ch05)</label>
            </div>
            <div class="form-row">
              <div class="form-group col-md-2">
                <label v-if="valuelist != ''" class="labelviewIndexValue">{{
                  itemlist[5].Parameter == "WD"
                    ? valuelist.Value7
                    : valuelist.Value6
                }}</label>
                <label v-else class="labelviewIndexValue">NaN</label>
              </div>
              <div class="form-group col-md-2">
                <label class="labelview">Value</label>
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh05CountZ">Zero</label>
                <input
                  class="form-control"
                  id="Ch05ValueZ"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upvalue.valueCh05Zero"
                  @focusout="WriteCheckbox(6, $event)"
                />
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh05CountS">Span</label>
                <input
                  class="form-control"
                  id="Ch05ValueS"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upvalue.valueCh05Span"
                  @focusout="WriteCheckbox(6, $event)"
                />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group col-md-2">
                <label v-if="valuelist != ''" class="labelviewIndexValue">{{
                  itemlist[5].Parameter == "WD"
                    ? valuelist.Value15
                    : valuelist.Value14
                }}</label>
                <label v-else class="labelviewIndexValue">NaN</label>
              </div>
              <div class="form-group col-md-2">
                <label class="labelview">Count</label>
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh05CountZ">Zero</label>
                <input
                  class="form-control"
                  id="Ch05CountZ"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upcount.countCh05Zero"
                  @focusout="WriteCheckbox(6, $event)"
                />
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh05CountS">Span</label>
                <input
                  class="form-control"
                  id="Ch05CountS"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upcount.countCh05Span"
                  @focusout="WriteCheckbox(6, $event)"
                />
              </div>
              <div class="form-group col-md-5" style="margin-left: 10px">
                <label>寫入記憶體</label>
                <div class="toggleWrapper">
                  <input
                    class="mobileToggle"
                    id="Ch05CountWritten"
                    type="checkbox"
                    v-model="Ch05Written"
                  />
                  <label for="Ch05CountWritten"></label>
                </div>
              </div>
            </div>
          </div>
          <!--------------------->
          <div class="col-4" v-if="isHaveChannel05">
            <div class="form-row">
              <label v-if="itemlist != ''" class="labelviewChannelItem"
                >{{ itemlist[6].Parameter }} | {{ itemlist[6].Unit }}
              </label>
              <label v-else class="labelviewChannelItem">測項名稱(Ch06)</label>
            </div>
            <div class="form-row">
              <div class="form-group col-md-2">
                <label v-if="valuelist != ''" class="labelviewIndexValue">{{
                  itemlist[6].Parameter == "WS"
                    ? valuelist.Value8
                    : valuelist.Value7
                }}</label>
                <label v-else class="labelviewIndexValue">NaN</label>
              </div>
              <div class="form-group col-md-2">
                <label class="labelview">Value</label>
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh06CountZ">Zero</label>
                <input
                  class="form-control"
                  id="Ch05ValueZ"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upvalue.valueCh06Zero"
                  @focusout="WriteCheckbox(7, $event)"
                />
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh05CountS">Span</label>
                <input
                  class="form-control"
                  id="Ch05ValueS"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upvalue.valueCh06Span"
                  @focusout="WriteCheckbox(7, $event)"
                />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group col-md-2">
                <label v-if="valuelist != ''" class="labelviewIndexValue">{{
                  itemlist[6].Parameter == "WS"
                    ? valuelist.Value16
                    : valuelist.Value15
                }}</label>
                <label v-else class="labelviewIndexValue">NaN</label>
              </div>
              <div class="form-group col-md-2">
                <label class="labelview">Count</label>
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh06CountZ">Zero</label>
                <input
                  class="form-control"
                  id="Ch06CountZ"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upcount.countCh06Zero"
                  @focusout="WriteCheckbox(7, $event)"
                />
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh05CountS">Span</label>
                <input
                  class="form-control"
                  id="Ch06Count6"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upcount.countCh06Span"
                  @focusout="WriteCheckbox(7, $event)"
                />
              </div>
              <div class="form-group col-md-5" style="margin-left: 10px">
                <label>寫入記憶體</label>
                <div class="toggleWrapper">
                  <input
                    class="mobileToggle"
                    id="Ch06CountWritten"
                    type="checkbox"
                    v-model="Ch06Written"
                  />
                  <label for="Ch06CountWritten"></label>
                </div>
              </div>
            </div>
          </div>
          <!---------------------->
          <div class="col-4" v-if="isHaveChannel05">
            <div class="form-row">
              <label v-if="itemlist != ''" class="labelviewChannelItem"
                >{{ itemlist[7].Parameter }} | {{ itemlist[7].Unit }}
              </label>
              <label v-else class="labelviewChannelItem">測項名稱(Ch07)</label>
            </div>
            <div class="form-row">
              <div class="form-group col-md-2">
                <label v-if="valuelist != ''" class="labelviewIndexValue">{{
                  itemlist[6].Parameter == "WS"
                    ? valuelist.Value8
                    : valuelist.Value8
                }}</label>
                <label v-else class="labelviewIndexValue">NaN</label>
              </div>
              <div class="form-group col-md-2">
                <label class="labelview">Value</label>
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh06CountZ">Zero</label>
                <input
                  class="form-control"
                  id="Ch05ValueZ"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upvalue.valueCh07Zero"
                  @focusout="WriteCheckbox(8, $event)"
                />
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh05CountS">Span</label>
                <input
                  class="form-control"
                  id="Ch05ValueS"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upvalue.valueCh07Span"
                  @focusout="WriteCheckbox(8, $event)"
                />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group col-md-2">
                <label v-if="valuelist != ''" class="labelviewIndexValue">{{
                  itemlist[6].Parameter == "WS"
                    ? valuelist.Value16
                    : valuelist.Value16
                }}</label>
                <label v-else class="labelviewIndexValue">NaN</label>
              </div>
              <div class="form-group col-md-2">
                <label class="labelview">Count</label>
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh06CountZ">Zero</label>
                <input
                  class="form-control"
                  id="Ch06CountZ"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upcount.countCh07Zero"
                  @focusout="WriteCheckbox(8, $event)"
                />
              </div>
              <div class="form-group col-md-3">
                <label for="inputCh05CountS">Span</label>
                <input
                  class="form-control"
                  id="Ch07Count7"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  type="text"
                  v-model="Upcount.countCh07Span"
                  @focusout="WriteCheckbox(8, $event)"
                />
              </div>
              <div class="form-group col-md-5" style="margin-left: 10px">
                <label>寫入記憶體</label>
                <div class="toggleWrapper">
                  <input
                    class="mobileToggle"
                    id="Ch07CountWritten"
                    type="checkbox"
                    v-model="Ch07Written"
                  />
                  <label for="Ch07CountWritten"></label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-------------------------------->
      <div class="collapse" id="WifiPanel">
        <div class="form-row">
          <label style="color: red">*調整後請確認感測器上線狀態*</label>
        </div>
        <div class="form-row">
          <div class="form-group col-md-2" style="margin-left: 10px">
            <label for="wifiAccount">Wifi帳號</label>
            <input
              class="form-control"
              id="wifiAccount"
              type="text"
              v-model="wifiAccount"
            />
          </div>
          <div class="form-group col-md-2" style="margin-left: 10px">
            <label for="wifiPassword">Wifi密碼</label>
            <input
              class="form-control"
              id="wifiPassword"
              type="text"
              v-model="wifiPassword"
            />
          </div>
        </div>
      </div>
      <!------------------------------------>
      <div class="collapse" id="DetailPanel">
        <div class="form-row">
          <label style="color: red">*重要細項設定，請謹慎調整*</label>
          <br />
        </div>
        <div class="form-row">
          <label style="color: orange; font-weight: 900"
            >*參數更新間隔時間測試完後請調整回30分鐘*</label
          >
        </div>
        <div class="form-row">
          <div class="form-group col-md-2" style="margin-left: 10px">
            <label for="ASREPOT">參數更新間隔時間(分)</label>
            <input
              class="form-control"
              id="ASREPOT"
              inputmode="numeric"
              pattern="[0-9]*"
              style="width: 50px; margin-left: 50px"
              type="text"
              v-model="Interval"
            />
          </div>
          <div class="form-group col-md-1" style="margin-left: 10px">
            <label>重開機</label>
            <div class="toggleWrapper">
              <input
                class="mobileToggle"
                id="reboot"
                type="checkbox"
                v-model="Reboot"
              />
              <label for="reboot"></label>
            </div>
          </div>
        </div>
      </div>
      <!------------------------------------------>
      <div class="collapse" id="PlatformPanel">
        <div class="form-row">
          <label style="color: red">*重要細項設定，請謹慎調整*</label>
          <br />
        </div>
        <div class="form-row">
          <div class="form-group col-md-2" style="margin-left: 10px">
            <label for>修改STID</label>
            <input class="form-control" type="text" v-model="ChangeSTID" />
          </div>
        </div>
      </div>
      <!------------------------------------------>
      <ModelType
        v-if="Premissions"
        section="panel"
        :pjid="ProjectID"
        :stid="STID"
      />
    </form>
    <!------------------------------------------>
    <div class="row" style="margin: 0px" v-show="!LoadingVisible">
      <button class="btn btn-primary" @click="postSetting">送出</button>
      <div class="col-md-2">
        <label>送出後保留Value欄位</label>
        <div class="toggleWrapper">
          <input
            class="mobileToggle"
            id="ReservedValue"
            type="checkbox"
            v-model="saveValue"
          />
          <label for="ReservedValue"></label>
        </div>
      </div>
    </div>
    <!------>
    <notifications
      class="Notification-custom"
      group="foo"
      position="center top"
    />
  </div>
</template>

<script>
import { Values, Item, Setting, Preset } from "@/API/apis";
import { Decrypt } from "@/API/AES";
import axios from "axios";
import vue from "vue";
import Loading from "@/components/Loading";
import SettingLog from "@/components/SettingLog";
import ModelType from "../components/ModelType.vue";
export default {
  components: {
    Loading,
    SettingLog,
    ModelType,
  },
  data() {
    return {
      valuelist: "",
      itemlist: "",
      ProjectID: "請選擇專案代碼",
      STID: "",
      Interval: null,
      Reboot: "",
      Wifi: [],
      logins: JSON.parse(Decrypt(localStorage.getItem("AccountInfo"))),
      ProjectData: JSON.parse(
        Decrypt(localStorage.getItem("AccountInfo"))
      ).ProjectPermissions.split(","),
      Pjtext: JSON.parse(
        Decrypt(localStorage.getItem("AccountInfo"))
      ).ProjectName.split(","),
      Upvalue: {
        valueCh00Zero: "",
        valueCh00Span: "",
        valueCh01Zero: "",
        valueCh01Span: "",
        valueCh02Zero: "",
        valueCh02Span: "",
        valueCh03Zero: "",
        valueCh03Span: "",
        valueCh04Zero: "",
        valueCh04Span: "",
        valueCh05Zero: "",
        valueCh05Span: "",
        valueCh06Zero: "",
        valueCh06Span: "",
        valueCh07Zero: "",
        valueCh07Span: "",
      },
      Upcount: {
        countCh00Zero: "",
        countCh00Span: "",
        countCh01Zero: "",
        countCh01Span: "",
        countCh02Zero: "",
        countCh02Span: "",
        countCh03Zero: "",
        countCh03Span: "",
        countCh04Zero: "",
        countCh04Span: "",
        countCh05Zero: "",
        countCh05Span: "",
        countCh06Zero: "",
        countCh06Span: "",
        countCh07Zero: "",
        countCh07Span: "",
      },
      Ch00Written: false,
      Ch01Written: false,
      Ch02Written: false,
      Ch03Written: false,
      Ch04Written: false,
      Ch05Written: false,
      Ch06Written: false,
      Ch07Written: false,
      wifiAccount: "",
      wifiPassword: "",
      ChangeSTID: "",
      saveValue: false,
      Premissions: true,
      isHaveChannel05: true,
      showtime: "",
      nexttimeupdate: "",
      UrlQueryPJID: "",
      LoadingVisible: false,
      SettingLogVisible: false,
      Logtoggle: false,
      SettingData: "",
      SettingHeader: "",
    };
  },
  mounted() {
    console.log(this.$children)
    if (
      this.logins.ModifyPermissions == 5 ||
      this.logins.ModifyPermissions == 6 ||
      this.logins.ModifyPermissions == 7
    ) {
      this.Premissions = false;
    }
    if (this.$route.query.pjid) {
      if (
        this.ProjectData.find((Element) => Element == this.$route.query.pjid)
      ) {
        this.UrlQueryPJID = this.$route.query.pjid;
        this.ProjectID = this.$route.query.pjid;
        this.$route.query.pjid = "";
      } else {
        alert("帳號專案權限不足");
      }
    }
    if (this.$route.query.stid) this.STID = this.$route.query.stid;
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
    getSearch() {
      if (this.ProjectID == "請選擇專案代碼" || !this.ProjectID) {
        this.testNotify("error", "請選擇專案代碼");
        return;
      }
      if (!this.STID) {
        this.testNotify("warn", "STID請勿空白");
        return;
      }
      let WarningStr = this.STIDCheck();
      if (WarningStr) {
        this.testNotify(
          "error",
          `查詢${this.ProjectID}的STID必須是${WarningStr}開頭`
        );
        return;
      }
      this.LoadingVisible = true;
      this.$parent.Check();
      this.isHaveChannel05 = true;
      let getValue = Values + this.STID + "/" + this.ProjectID;
      let getItem = Item + this.STID;
      let config = { headers: { JSESSIONID: vue.$cookies.get("JSESSIONID") } };
      const ResValue = axios.get(getValue, config);
      const ResItem = axios.get(getItem, config);
      axios
        .all([ResValue, ResItem])
        .then(
          axios.spread((...res) => {
            this.testNotify("success", "查詢成功");
            this.LoadingVisible = false;
            this.valuelist = res[0].data;
            this.showtime = res[0].data["Date_Time"];
            this.nexttimeupdate = res[0].data["NextUpdateTime"];
            this.itemlist = res[1].data;
            if (this.itemlist[6].Unit == "Count") this.isHaveChannel05 = false;
          })
        )
        .catch((err) => {
          console.log("err");
          this.LoadingVisible = false;
          this.valuelist = [];
          this.itemlist = [];
          this.showtime = "";
          this.nexttimeupdate = "";
          this.testNotify("error", "查無此STID或最近30分鐘內無最新測值");
          console.log(err);
        });
    },
    getInfo() {
      if (this.ProjectID == "請選擇專案代碼" || !this.ProjectID) {
        this.testNotify("error", "請選擇專案代碼");
        return;
      }
      if (!this.STID) {
        this.testNotify("warn", "STID請勿空白");
        return;
      }
      let WarningStr = this.STIDCheck();
      if (WarningStr) {
        this.testNotify(
          "error",
          `查詢${this.ProjectID}的STID必須是${WarningStr}開頭`
        );
        return;
      }
      this.$parent.Check();
      let routeData = this.$router.resolve({
        path: "/IotData",
        query: { pjid: this.ProjectID, stid: this.STID },
      });
      window.open(routeData.href, "_blank");
    },
    getSetting() {
      const config = {
        headers: { JSESSIONID: vue.$cookies.get("JSESSIONID") },
      };
      axios
        .get(`${Preset}?pjid=${this.ProjectID}&stid=${this.STID}`, config)
        .then((res) => {
          this.Logtoggle = true;
          this.SettingData = res.data;
        })
        .catch((err) => {
          console.log(err);
        });
    },
    //settingLog.vue
    getLog() {
      let WarningStr = this.STIDCheck();
      if (WarningStr) {
        this.testNotify(
          "error",
          `查詢${this.ProjectID}的STID必須是${WarningStr}開頭`
        );
        return;
      }
      this.Logtoggle = true;
      this.getSetting(this.ProjectID, this.STID);
    },
    Logclose(LogValue) {
      this.Logtoggle = LogValue;
    },
    postSetting() {
      if (this.ProjectID == "請選擇專案代碼" || !this.ProjectID) {
        this.testNotify("error", "請選擇專案代碼");
        return;
      }
      if (!this.STID) {
        this.testNotify("warn", "STID請勿留白");
        return;
      }
      let WarningStr = this.STIDCheck();
      if (WarningStr) {
        this.testNotify(
          "error",
          `設定${this.ProjectID}的STID必須是${WarningStr}開頭`
        );
        return;
      }
      this.LoadingVisible = true;
      this.$parent.Check();
      let iotdata = {
        ProjectID: this.ProjectID,
        STID: this.STID,
        Interval: this.Interval,
        Reboot: this.Reboot,
        ChangeSTID: this.ChangeSTID,
        Wifi: {
          Account: this.wifiAccount,
          Password: this.wifiPassword,
        },
        Config: {
          Value: {
            Ch00Zero: this.Upvalue.valueCh00Zero,
            Ch00Span: this.Upvalue.valueCh00Span,
            Ch01Zero: this.Upvalue.valueCh01Zero,
            Ch01Span: this.Upvalue.valueCh01Span,
            Ch02Zero: this.Upvalue.valueCh02Zero,
            Ch02Span: this.Upvalue.valueCh02Span,
            Ch03Zero: this.Upvalue.valueCh03Zero,
            Ch03Span: this.Upvalue.valueCh03Span,
            Ch04Zero: this.Upvalue.valueCh04Zero,
            Ch04Span: this.Upvalue.valueCh04Span,
            Ch05Zero: this.Upvalue.valueCh05Zero,
            Ch05Span: this.Upvalue.valueCh05Span,
            Ch06Zero: this.Upvalue.valueCh06Zero,
            Ch06Span: this.Upvalue.valueCh06Span,
            Ch07Zero: this.Upvalue.valueCh07Zero,
            Ch07Span: this.Upvalue.valueCh07Span,
          },
          Count: {
            Ch00Zero: this.Upcount.countCh00Zero,
            Ch00Span: this.Upcount.countCh00Span,
            Ch01Zero: this.Upcount.countCh01Zero,
            Ch01Span: this.Upcount.countCh01Span,
            Ch02Zero: this.Upcount.countCh02Zero,
            Ch02Span: this.Upcount.countCh02Span,
            Ch03Zero: this.Upcount.countCh03Zero,
            Ch03Span: this.Upcount.countCh03Span,
            Ch04Zero: this.Upcount.countCh04Zero,
            Ch04Span: this.Upcount.countCh04Span,
            Ch05Zero: this.Upcount.countCh05Zero,
            Ch05Span: this.Upcount.countCh05Span,
            Ch06Zero: this.Upcount.countCh06Zero,
            Ch06Span: this.Upcount.countCh06Span,
            Ch07Zero: this.Upcount.countCh07Zero,
            Ch07Span: this.Upcount.countCh07Span,
          },
          Wirtten: {
            Ch00Written: this.Ch00Written,
            Ch01Written: this.Ch01Written,
            Ch02Written: this.Ch02Written,
            Ch03Written: this.Ch03Written,
            Ch04Written: this.Ch04Written,
            Ch05Written: this.Ch05Written,
            Ch06Written: this.Ch06Written,
            Ch07Written: this.Ch07Written,
          },
        },
      };
      let config = {
        headers: {
          JSESSIONID: vue.$cookies.get("JSESSIONID"),
        },
      };

      if (iotdata["Interval"] && iotdata["Interval"] < 3) {
        this.testNotify("warn", "參數更新間隔時間請勿小於3分鐘!");
        return;
      }
      var isSure = confirm(`確定要新增${this.STID}設定?`);
      if (isSure) {
        axios
          .post(Setting, iotdata, config)
          .then((res) => {
            if (!this.saveValue) {
              Object.assign(this.$data, this.$options.data());
            } else {
              this.Upcount = this.$options.data().Upcount;
              this.STID = this.$options.data().STID;
              this.showtime =
                this.nexttimeupdate =
                this.wifiAccount =
                this.wifiPassword =
                this.Interval =
                this.ChangeSTID =
                  "";
            }
            if (
              this.logins.ModifyPermissions == 5 ||
              this.logins.ModifyPermissions == 6 ||
              this.logins.ModifyPermissions == 7
            ) {
              this.Premissions = false;
            }
            this.LoadingVisible = false;
            alert("更新檔產生完成!");
          })
          .catch((err) => {
            this.LoadingVisible = false;
            this.testNotify("error", "更新檔產生失敗!");
            console.log(err);
          });
      } else {
        this.LoadingVisible = false;
      }
    },
    WriteCheckbox(num, el) {
      if (el.target.value == "") {
        var Channel = "Ch0" + (num - 1);
        if (
          this.Upvalue["value" + Channel + "Zero"] == "" &&
          this.Upvalue["value" + Channel + "Span"] == "" &&
          this.Upcount["count" + Channel + "Zero"] == "" &&
          this.Upcount["count" + Channel + "Span"] == ""
        ) {
          this[Channel + "Written"] = false;
        }
        return;
      } else {
        switch (num) {
          case 1:
            this.Ch00Written = true;
            break;
          case 2:
            this.Ch01Written = true;
            break;
          case 3:
            this.Ch02Written = true;
            break;
          case 4:
            this.Ch03Written = true;
            break;
          case 5:
            this.Ch04Written = true;
            break;
          case 6:
            this.Ch05Written = true;
            break;
          case 7:
            this.Ch06Written = true;
            break;
          case 8:
            this.Ch07Written = true;
        }
      }
    },
    STIDCheck() {
      let str;
      let patt;
      let warn;
      switch (this.ProjectID) {
        case "108023":
          patt = /^800/;
          warn = "800";
          str = patt.test(this.STID);
          break;
        case "108055":
          patt = /^207/;
          warn = "207";
          str = patt.test(this.STID);
          break;
        case "108064":
          patt = /^500/;
          warn = "500";
          str = patt.test(this.STID);
          break;
        case "108072":
          patt = /^600/;
          warn = "600";
          str = patt.test(this.STID);
          break;
        case "200209":
          patt = /^GF|^O1|^SH|^SY|^HS|^YT|^PT|^3/;
          warn = "GF、O1、SH、SY、PT、YT、HS、3";
          str = patt.test(this.STID);
          break;
        case "107038":
          patt = /^O30/;
          warn = "O30";
          str = patt.test(this.STID);
          break;
      }
      if (!str) return warn;
      else return;
    },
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

