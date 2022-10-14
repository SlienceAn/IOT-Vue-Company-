import Vue from 'vue'
import Vuex from 'vuex'
Vue.use(Vuex);

export const store = new Vuex.Store({
    state: {
        bookID: "",
        data: ""
    },
})

export const Device1MCheck = [{
    id: 1,
    value: "無異狀"
},
{
    id: 2,
    value: "現場環境有明顯粒狀物"
},
{
    id: 3,
    value: "現場環境有異味"
},
{
    id: 4,
    value: "現場周邊施工中"
},
{
    id: 5,
    value: "樹叢包裹"
},
{
    id: 6,
    value: "新設招牌或布幔"
},
{
    id: 7,
    value: "其他"
}]
export const Device50M = [
    {
        id: 1,
        value: '無'
    },
    {
        id: 2,
        value: "金爐"
    },
    {
        id: 3,
        value: "油煙排放口"
    },
    {
        id: 4,
        value: "車道出入口"
    },
    {
        id: 5,
        value: "工廠煙道。煙囪排放口"
    },
    {
        id: 6,
        value: "工廠排風扇"
    },
    {
        id: 7,
        value: "其他"
    }
]
export const VisualInspection = [
    {
        id: 1,
        Selected: "",
        Other: "",
        title: "箱體開關及鎖頭檢查",
        key: 'LockCheck',
        options: [
            { id: 1, value: "可正常開闔、鎖頭正常" },
            { id: 2, value: "開闔有異狀/鎖頭損壞進行更換" },
            { id: 3, value: "其他" },
        ],
    },
    {
        id: 2,
        Selected: "",
        Other: "",
        title: "設備本體外部狀況",
        key: 'Outside',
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
        key: 'Electricity',
        options: [
            { id: 1, value: "燈桿線路正常供應" },
            { id: 2, value: "燈桿漏電斷路器跳電" },
            { id: 3, value: "燈桿總電源開關跳電" },
            { id: 4, value: "道路施工使現場斷電" },
            { id: 5, value: "燈桿故障斷電" },
            { id: 6, value: "其他" },
        ],
    },
]