<template>
  <main class="mx-auto max-w-[1240px] p-4 lg:p-7">
    <div class="mb-3 flex items-center justify-between">
      <h2 class="m-0 text-base font-semibold">All shipments</h2>
    </div>
    <el-collapse class="com-collapse-box rounded-2xl" v-model="activeNames">
      <el-collapse-item :title="item?.id || ('index' + index)" :name="index" v-for="(item, index) in orderObj?.bookingOrderList || []">
        <div>
          <div class="mb-5 flex items-start justify-between gap-4 lg:mb-6">
            <div>
              <h1 class="m-0 text-xl font-semibold tracking-tight lg:text-2xl">Shipment - {{ item?.id || '' }}</h1>
              <p class="m-0 mt-1 text-[#66736a]">
                Linked to purchase order
                <strong class="text-[#17231b]">{{ orderObj?.orderCode || '' }}</strong>
                · {{ orderObj?.piNo || '' }}
              </p>
            </div>
          </div>

          <div class="grid gap-5 lg:grid-cols-[minmax(0,1fr)_330px] lg:gap-6" v-loading="loading" v-if="item?.transportType">
            <!-- 海运 -->
            <template v-if="item?.transportType == '1'">
              <div>
                <!-- 概况 -->
                <section class="overflow-hidden rounded-2xl border border-[#dce5de] bg-white lg:rounded-2xl">
                  <div class="bg-[#008016] p-4 text-white lg:hidden">
                    <p class="m-0 text-[11px] tracking-wider opacity-80">OCEAN FREIGHT</p>
                    <strong class="mt-1 block text-xl" v-if="trackObj[item?.id]?.podInfo?.eta">
                      {{ moment(trackObj[item?.id]?.podInfo?.eta).format('DD MMM YYYY') }}
                    </strong>
                  </div>
                  <div class="p-5 lg:p-6">
                    <div class="mb-7 hidden justify-between gap-3 lg:flex">
                      <div>
                        <p class="m-0 text-[11px] text-[#008016] font-bold tracking-wider">OCEAN FREIGHT</p>
                        <p class="m-0 mt-1 text-[#66736a]">Your cargo has departed.</p>
                      </div>
                      <div class="text-right text-xs text-[#66736a]" v-if="trackObj[item?.id]?.podInfo?.eta">
                        Estimated arrival
                        <strong class="mt-0.5 block text-base text-[#17231b]">
                          {{ moment(trackObj[item?.id]?.podInfo?.eta).format('DD MMM YYYY') }}
                        </strong>
                      </div>
                    </div>
                    <div class="grid grid-cols-[1fr_1fr_1fr] items-center gap-2.5 lg:grid-cols-[1fr_1.6fr_1fr]" v-if="trackObj[item?.id]">
                      <div>
                        <strong class="block text-sm lg:text-base">{{ trackObj[item?.id]?.porInfo?.placeName || '' }}</strong>
                        <small class="text-[#66736a]">Origin port</small>
                      </div>
                      <div class="relative flex h-6 items-center">
                        <span class="absolute inset-x-0 h-1 rounded bg-[#e0e9e2]"></span>
                        <span
                          class="absolute left-0 h-1 rounded bg-[#008016]"
                          :class="(trackObj[item?.id]?.podInfo?.ata) ? 'w-[100%]' : ((trackObj[item?.id]?.porInfo?.atd) ? 'w-[57%]' : 'w-[0%]')"
                        ></span>
                        <span
                          class="absolute z-1 -translate-x-1/2 bg-white px-1 text-base text-[#008016] lg:text-xl"
                          :class="(trackObj[item?.id]?.podInfo?.ata) ? 'left-[100%]' : ((trackObj[item?.id]?.porInfo?.atd) ? 'left-[54%]' : 'left-[0%]')"
                        >
                          🚢
                        </span>
                      </div>
                      <div class="text-right">
                        <strong class="block text-sm lg:text-base">{{ trackObj[item?.id]?.podInfo?.placeName || '' }}</strong>
                        <small class="text-[#66736a]">Destination port</small>
                      </div>
                    </div>
                    <div class="mt-4 flex justify-between text-xs text-[#66736a]" v-if="trackObj[item?.id]?.porInfo?.atd">
                      <span>Actual departure · {{ moment(trackObj[item?.id]?.porInfo?.atd).format('DD MMM') }}</span>
                    </div>
                  </div>
                </section>
                <!-- 流程进度 -->
                <section
                  class="mt-4 rounded-2xl border border-[#dce5de] bg-white p-5 lg:mt-5 lg:p-6"
                  v-for="(itemTwo, indexTwo) in trackObj[item?.id]?.containerInfoList || []"
                  :key="indexTwo"
                >
                  <div class="mb-5 flex items-center justify-between">
                    <h2 class="m-0 text-base font-semibold" v-if="indexTwo == 0">Shipment activity</h2>
                    <span class="text-xs text-[#66736a]">{{ itemTwo?.size }} - {{ itemTwo?.type }} - {{ itemTwo?.no }}</span>
                  </div>
                  <ol class="m-0 list-none p-0">
                    <template v-for="(itemThree, indexThree) in itemTwo?.tracesInfoList || []" :key="indexThree">
                      <li
                        class="relative pb-5 pl-7 before:absolute before:left-[7px] before:top-[15px] before:bottom-[-2px] before:w-px before:bg-[#dce5de] before:content-['']"
                        v-if="itemThree?.isEstm == 'N'"
                      >
                        <span class="absolute left-0 top-1 h-3.5 w-3.5 rounded-full border-3 border-[#e8f5eb] bg-[#008016] liangjingjing"></span>
                        <div class="flex justify-between gap-3">
                          <div>
                            <strong class="block">{{ itemThree?.sourceLocationDesc || '' }} - {{ itemThree?.sourceLocation || '' }}</strong>
                            <p class="m-0 mt-0.5 text-[#66736a]">
                              {{ itemThree?.portName || '' }}
                              {{ (itemThree?.portName && itemThree?.vslName) ? ' · ' : '' }}
                              {{ itemThree?.vslName || '' }}
                              {{ itemThree?.routeCode || '' }}
                            </p>
                          </div>
                          <time class="shrink-0 whitespace-nowrap text-right text-xs text-[#66736a]" v-if="itemThree?.acceptTime">
                            {{ moment(itemThree?.acceptTime).format('DD MMM') }}
                            <br />{{ moment(itemThree?.acceptTime).format('HH:mm') }}
                          </time>
                        </div>
                      </li>
                    </template>
                  </ol>
                </section>
              </div>
              <!-- 具体信息 -->
              <div class="grid content-start gap-3.5">
                <section class="rounded-2xl border border-[#dce5de] bg-white p-5">
                  <h2 class="m-0 mb-3 text-base font-semibold">Shipment summary</h2>
                  <dl class="m-0 grid gap-3">
                    <div class="border-b border-[#edf1ee] pb-3" v-if="trackObj[item?.id]?.currentStatusDetail">
                      <dt class="mb-0.5 text-xs text-[#66736a]">Current status</dt>
                      <dd class="m-0 font-semibold">{{ trackObj[item?.id]?.currentStatusDetail || '' }}</dd>
                    </div>
                    <div class="border-b border-[#edf1ee] pb-3" v-if="trackObj[item?.id]?.waybillNo">
                      <dt class="mb-0.5 text-xs text-[#66736a]">Bill of Lading</dt>
                      <dd class="m-0 font-semibold">{{ trackObj[item?.id]?.waybillNo || '' }}</dd>
                    </div>
                    <div class="border-b border-[#edf1ee] pb-3" v-if="trackObj[item?.id]?.carrierInfo?.carrierNameEN">
                      <dt class="mb-0.5 text-xs text-[#66736a]">Carrier Name</dt>
                      <dd class="m-0 font-semibold">
                        {{ trackObj[item?.id]?.carrierInfo?.carrierCode || '' }} - {{ trackObj[item?.id]?.carrierInfo?.carrierNameEN }}
                      </dd>
                    </div>
                    <div class="border-b border-[#edf1ee] pb-3" v-if="trackObj[item?.id]?.bookingInfo?.rsDate">
                      <dt class="mb-0.5 text-xs text-[#66736a]">Price Calculation Date</dt>
                      <dd class="m-0 font-semibold">{{ moment(trackObj[item?.id]?.bookingInfo?.rsDate).format('DD MMM YYYY') }}</dd>
                    </div>
                    <div v-if="trackObj[item?.id]?.updateTime">
                      <dt class="mb-0.5 text-xs text-[#66736a]">Last updated</dt>
                      <dd class="m-0 font-semibold">{{ moment(trackObj[item?.id]?.updateTime).format('DD MMM YYYY HH:mm') }}</dd>
                    </div>
                    <!-- 发货凭证 -->
                    <div v-if="orderObj?.deliveryImgUrl">
                      <dt class="mb-0.5 text-xs text-[#66736a]">Proof Of Delivery</dt>
                      <dd class="m-0 font-semibold">
                        <div class="file-info-item">
                          <div
                            class="file-item"
                            v-for="(itemTwo, indexTwo) in orderObj?.deliveryImgUrl.split(',') || []"
                            :key="indexTwo"
                            @click="fnGoUrl(itemTwo)"
                          >
                            <i class="icon-shop icon-shop-certificate"></i>
                            {{ 'file' + (parseFloat(indexTwo + '') + 1) }}
                          </div>
                        </div>
                      </dd>
                    </div>
                  </dl>
                </section>

                <section class="rounded-2xl border border-[#f0d49e] bg-[#fff4df] p-4">
                  <strong class="block text-[#7a4700]">Schedule update</strong>
                  <p class="m-0 mt-0.5 text-xs text-[#805b23]">
                    Arrival is currently expected as planned. We will notify you if the carrier schedule changes.
                  </p>
                </section>
              </div>
            </template>
            <!-- 空运 -->
            <template v-else-if="item?.transportType == '2'">
              <div>
                <!-- 概况 -->
                <section class="overflow-hidden rounded-2xl border border-[#dce5de] bg-white lg:rounded-2xl">
                  <div class="bg-[#008016] p-4 text-white lg:hidden">
                    <p class="m-0 text-[11px] tracking-wider opacity-80">AIR FREIGHT</p>
                  </div>
                  <div class="p-5 lg:p-6">
                    <div class="mb-7 hidden justify-between gap-3 lg:flex">
                      <div>
                        <p class="m-0 text-[11px] text-[#008016] font-bold tracking-wider">AIR FREIGHT</p>
                        <p class="m-0 mt-1 text-[#66736a]">Your cargo has departed.</p>
                      </div>
                    </div>
                    <div class="grid grid-cols-[1fr_1fr_1fr] items-center gap-2.5 lg:grid-cols-[1fr_1.6fr_1fr]" v-if="trackObj[item?.id]">
                      <template v-for="(itemPor, indexPro) in trackObj[item?.id]?.airportRoteList || []" :key="indexPro">
                        <div v-if="itemPor?.placeType == 11">
                          <strong class="block text-sm lg:text-base">{{ itemPor?.airportCity || '' }}</strong>
                          <small class="text-[#66736a]">Origin port</small>
                        </div>
                      </template>
                      <div class="relative flex h-6 items-center">
                        <span class="absolute inset-x-0 h-1 rounded bg-[#e0e9e2]"></span>
                        <span
                          class="absolute left-0 h-1 rounded bg-[#008016]"
                          :class="(trackObj[item?.id]?.shipStatus == 10) ? 'w-[100%]' : ((trackObj[item?.id]?.shipStatus == 20) ? 'w-[57%]' : 'w-[0%]')"
                        ></span>
                        <span
                          class="absolute z-1 -translate-x-1/2 bg-white px-1 text-base text-[#008016] lg:text-xl"
                          :class="(trackObj[item?.id]?.shipStatus == 10) ? 'left-[100%]' : ((trackObj[item?.id]?.shipStatus == 20) ? 'left-[54%]' : 'left-[0%]')"
                        >
                          ✈️
                        </span>
                      </div>
                      <template v-for="(itemPod, indexPrd) in trackObj[item?.id]?.airportRoteList || []" :key="indexPrd">
                        <div class="text-right">
                          <strong class="block text-sm lg:text-base">{{ itemPod?.airportCity || '' }}</strong>
                          <small class="text-[#66736a]">Destination port</small>
                        </div>
                      </template>
                    </div>
                  </div>
                </section>
                <!-- 流程进度 -->
                <section class="mt-4 rounded-2xl border border-[#dce5de] bg-white p-5 lg:mt-5 lg:p-6">
                  <div class="mb-5 flex items-center justify-between">
                    <h2 class="m-0 text-base font-semibold">Shipment activity</h2>
                    <!-- <span class="text-xs text-[#66736a]">{{ itemTwo?.size }} - {{ itemTwo?.type }} - {{ itemTwo?.no }}</span> -->
                  </div>
                  <ol class="m-0 list-none p-0">
                    <template v-for="(itemThree, indexThree) in trackObj[item?.id]?.traces || []" :key="indexThree">
                      <li
                        class="relative pb-5 pl-7 before:absolute before:left-[7px] before:top-[15px] before:bottom-[-2px] before:w-px before:bg-[#dce5de] before:content-['']"
                        v-if="itemThree?.type == '1'"
                      >
                        <span class="absolute left-0 top-1 h-3.5 w-3.5 rounded-full border-3 border-[#e8f5eb] bg-[#008016] liangjingjing"></span>
                        <div class="flex justify-between gap-3">
                          <div>
                            <strong class="block">
                              {{ itemThree?.flightStatus == '101' ? '起飞' : (itemThree?.flightStatus == '102' ? '抵达' : '') }} -
                              {{ itemThree?.airportCity || '' }}
                            </strong>
                            <p class="m-0 mt-0.5 text-[#66736a]">
                              {{ itemThree?.flightCode || '' }}
                              {{ itemThree?.airportName || '' }}
                              {{ itemThree?.airportCode || '' }}
                            </p>
                          </div>
                          <time class="shrink-0 whitespace-nowrap text-right text-xs text-[#66736a]" v-if="itemThree?.accpetTime">
                            {{ moment(itemThree?.accpetTime).format('DD MMM') }}
                            <br />{{ moment(itemThree?.accpetTime).format('HH:mm') }}
                          </time>
                        </div>
                      </li>
                    </template>
                  </ol>
                </section>
              </div>
              <!-- 具体信息 -->
              <div class="grid content-start gap-3.5">
                <section class="rounded-2xl border border-[#dce5de] bg-white p-5">
                  <h2 class="m-0 mb-3 text-base font-semibold">Shipment summary</h2>
                  <dl class="m-0 grid gap-3">
                    <div class="border-b border-[#edf1ee] pb-3" v-if="trackObj[item?.id]?.waybillNo">
                      <dt class="mb-0.5 text-xs text-[#66736a]">Airway Bill Number</dt>
                      <dd class="m-0 font-semibold">{{ trackObj[item?.id]?.waybillNo || '' }}</dd>
                    </div>
                    <div v-if="trackObj[item?.id]?.updateTime">
                      <dt class="mb-0.5 text-xs text-[#66736a]">Last updated</dt>
                      <dd class="m-0 font-semibold">{{ moment(trackObj[item?.id]?.updateTime).format('DD MMM YYYY HH:mm') }}</dd>
                    </div>
                    <!-- 发货凭证 -->
                    <div v-if="orderObj?.deliveryImgUrl">
                      <dt class="mb-0.5 text-xs text-[#66736a]">Proof Of Delivery</dt>
                      <dd class="m-0 font-semibold">
                        <div class="file-info-item">
                          <div
                            class="file-item"
                            v-for="(itemTwo, indexTwo) in orderObj?.deliveryImgUrl.split(',') || []"
                            :key="indexTwo"
                            @click="fnGoUrl(itemTwo)"
                          >
                            <i class="icon-shop icon-shop-certificate"></i>
                            {{ 'file' + (parseFloat(indexTwo + '') + 1) }}
                          </div>
                        </div>
                      </dd>
                    </div>
                  </dl>
                </section>

                <section class="rounded-2xl border border-[#f0d49e] bg-[#fff4df] p-4">
                  <strong class="block text-[#7a4700]">Schedule update</strong>
                  <p class="m-0 mt-0.5 text-xs text-[#805b23]">
                    Arrival is currently expected as planned. We will notify you if the carrier schedule changes.
                  </p>
                </section>
              </div>
            </template>
          </div>
          <div class="rounded-2xl border border-[#f0d49e] bg-[#fff4df] p-4" v-else>
            <strong class="block text-[#7a4700]">There is no logistics information at present. Please wait a moment!</strong>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
  </main>
</template>

<script setup lang="ts">
import moment from 'moment';
import { getOrderInfoPay, getTrackOceanInfo, getTrackAirInfo } from '@/api/shop/common';
const route = useRoute();
const router = useRouter();
const htmlClass = 'html-fixation';

// 订单详情
const orderObj = ref({} as any);
const trackObj = ref({} as any);
const fnGetOrderInfoPay = (id) => {
  if(!id) return;
  getOrderInfoPay({ orderId: id }).then(res => {
    orderObj.value = {
      ...res?.data,
      bookingOrderList: res?.data?.bookingOrderList || [],
    };
    trackObj.value = {};
    // 第一屏查询物流信息
    if(orderObj.value?.bookingOrderList && orderObj.value?.bookingOrderList?.length > 0) {
      fnGetTrackInfo(orderObj.value?.bookingOrderList[0]);
    }
  })
}

// 获取具体物流信息
const loading = ref(false as any);
const fnGetTrackInfo = (obj: any = {}) => {
  if(!obj?.id) return;
  if(obj?.transportType == '1') { // 海运
    if(!(obj?.trackingNo && obj?.shipCompanyCode && obj?.trackingType)) return;
    loading.value = true;
    getTrackOceanInfo({
      waybillNo: obj?.trackingNo,
      carrierCode: obj?.shipCompanyCode,
      wayBillType: obj?.trackingType || 'BL',
    }).then((res) => {
      loading.value = false;
      trackObj.value[obj?.id] = res?.data || null;
    }).catch(() => {
      loading.value = false;
    });
  } else if(obj?.transportType == '2') { // 空运
    if(!(obj?.trackingNo)) return;
    loading.value = true;
    getTrackAirInfo({
      waybillNo: obj?.trackingNo,
    }).then((res) => {
      loading.value = false;
      if(res?.data?.resultCode == 1000) {
        trackObj.value[obj?.id] = res?.data || null;
      } else {
        trackObj.value[obj?.id] = null;
      }
    }).catch(() => {
      loading.value = false;
    });
  }
}

// 折叠面板
const activeNames = ref([0] as any);
watch(activeNames, (newVal, oldVal) => {
  if(newVal && newVal.length > 0 && newVal.length > (oldVal?.length || 0)) {
    let nowIndex = newVal[newVal.length - 1];
    let nowObj = orderObj.value?.bookingOrderList[nowIndex];
    fnGetTrackInfo(nowObj);
  }
}, { deep: true })

// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}

onMounted(() => {
  // html - font-size
  document.documentElement.classList.add(htmlClass);
  //
  fnGetOrderInfoPay(route?.query?.id);
});

onUnmounted(() => {
  // html - font-size
  document.documentElement.classList.remove(htmlClass);
});
</script>

<style lang="scss" scoped>
:deep.com-collapse-box {
  overflow: hidden;
  .el-collapse-item__header {
    padding-left: 20px;
    padding-right: 10px;
  }
  .el-collapse-item__wrap {
    box-sizing: border-box;
    padding: 20px 20px 0;
    background-color: #f4f7f4;
  }
}
@media (max-width: $winW) {
  :deep.com-collapse-box {
    .el-collapse-item__wrap {
      box-sizing: border-box;
      padding: 15px 5px 0;
    }
  }
}
.liangjingjing {
  &::before {
    content: "";
    position: absolute;
    top: -3px;
    left: -3px;
    width: calc(100% + 7px);
    height: calc(100% + 6px);
    border-radius: 50%;
    background-color: rgba(0, 128, 22, 0.2);
  }
}
</style>
