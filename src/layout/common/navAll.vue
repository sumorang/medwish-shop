<template>
  <!-- pc端 - 所有导航信息 -->
  <div class="nav-all-cont">
    <div class="cursor nav-title" :class="{'show-cont': navShow}" @mouseover="navShow = true" @mouseout="navShow = false">
      Categories <el-icon><ArrowDown /></el-icon>
    </div>
    <div class="clearfix nav-all-ul-box" v-show="navShow">
      <div class="nav-all-ul-box-perch" @mouseover="navShow = false"></div>
      <div class="nav-all-ul" @mouseover="navShow = true">
        <div class="ul-left">
          <!-- 出滚动条 -->
          <el-scrollbar style="height: 100%" wrap-class="scrollbar-wrapper">
            <div class="scroll-box">
              <div
                class="cursor text-uniline nav-all-li"
                :class="{ 'active': navId == item.id }"
                v-for="item in navAllList"
                :key="item.id"
                @mouseover="fnNavIdChange(item)"
                @click="() => {
                  fnNavShowChange();
                  if(item?.langCode) {
                    fnCategoryClick([item?.langCode], item);
                  } else {
                    fnNavItemClick(item, `${item?.id}`)
                  }
                }"
              >
                {{ item.label || '' }}<el-icon class="icon-right"><ArrowRight /></el-icon>
              </div>
            </div>
          </el-scrollbar>
        </div>
        <div class="ul-right">
          <!-- 出滚动条 -->
          <el-scrollbar ref="navTwoScrollbar" style="height: 100%" wrap-class="scrollbar-wrapper">
            <div class="scroll-box" :key="navIdArrKey">
              <div class="nav-right-li" v-for="item in navIdArr" :key="item.id">
                <div class="nav-right-li-title">{{ item.label || '' }}</div>
                <div class="clearfix nav-right-li-box">
                  <div
                    class="cursor nav-right-li-item"
                    @click="() => {
                      fnNavShowChange();
                      if(item?.langCode) {
                        fnCategoryClick([navIdObj?.langCode, item?.langCode], item);
                      } else {
                        fnNavItemClick(item, `${navId},${item?.id}`)
                      }
                    }"
                  >
                    <div class="img">
                      <imageCom :src="item?.imgUrl" :resizeFlag="[ 100 ]" errorFlag="5" :srcList="[]" fit="cover" :lazy="true" />
                      <!-- <img style="object-fit: contain;" src="@/assets/images/navAll.webp" /> -->
                    </div>
                    <div class="text-uniline-two text-box">View all</div>
                  </div>
                  <div
                    class="cursor nav-right-li-item"
                    v-for="itemTwo in (item.children || [])"
                    :key="itemTwo.id"
                    @click="() => {
                      fnNavShowChange();
                      if(itemTwo?.langCode) {
                        fnCategoryClick([navIdObj?.langCode, item?.langCode, itemTwo?.langCode], itemTwo);
                      } else {
                        fnNavItemClick(itemTwo, `${navId},${item?.id},${itemTwo?.id}`)
                      }
                    }"
                  >
                    <div class="img">
                      <imageCom :src="itemTwo?.imgUrl" :resizeFlag="[ 100 ]" :srcList="[]" fit="cover" :lazy="true" />
                    </div>
                    <div class="text-uniline-two text-box">{{ itemTwo.label || '' }}</div>
                  </div>
                </div>
              </div>
            </div>
          </el-scrollbar>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import useAppStore from '@/store/modules/app';
import { useCategoryClick, useNavItemClick } from '@/composables/useCategoryClick';
const { fnCategoryClick } = useCategoryClick();
const { fnNavItemClick } = useNavItemClick();
const appStore = useAppStore();
const router = useRouter();
const props = defineProps({
  navAllList: {
    type: Object,
    default: () => []
  },
  searchKey: {
    type: Number,
    default: 0
  }
})
watch(() => props.searchKey, (val) => {
  if(val && navShow.value) {
    navShow.value = false;
  }
}, { deep: true })
// 一级导航
const navShow = ref(false as boolean);
const navId = ref(null as any);
const navIdArr = ref([] as any);
const navIdArrKey = ref(0 as any);
const navIdObj = computed(() => (props.navAllList || []).find((item: any) => item?.id == navId.value) || {});
const navLiHover = computed(() => appStore.navLiItemHover as any);
const fnNavShowChange = () => {
  navShow.value = !navShow.value;
}
watch(() => props.navAllList, (val) => {
  if(val && val.length > 0) {
    navIdArrKey.value++;
    navId.value = val[0].id || null;
    navIdArr.value = val[0].children || [];
  }
}, { deep: true })
watch(navLiHover, (val) => {
  if(val && val.id) {
    if (navTwoScrollbar.value && navTwoScrollbar.value?.scrollTo) navTwoScrollbar.value.scrollTo(0, 0); // 滚动到顶部
    navIdArrKey.value++;
    navId.value = val.id || null;
    navIdArr.value = val.children || [];
    navShow.value = true;
  }else {
    if(props.navAllList && props.navAllList.length > 0) {
      if (navTwoScrollbar.value && navTwoScrollbar.value?.scrollTo) navTwoScrollbar.value.scrollTo(0, 0); // 滚动到顶部
      navIdArrKey.value++;
      navId.value = props.navAllList[0].id || null;
      navIdArr.value = props.navAllList[0].children || [];
      navShow.value = false;
    }
  }
});
// 二级导航
const navTwoScrollbar = ref(null as any)
const fnNavIdChange = (item: any) => {
  if(item && item.id) {
    if (navTwoScrollbar.value && navTwoScrollbar.value?.scrollTo) navTwoScrollbar.value.scrollTo(0, 0); // 滚动到顶部
    navIdArrKey.value++;
    navId.value = item.id;
    navIdArr.value = item.children || [];
  }
}
</script>

<style scoped lang="scss">
.nav-all-cont {
  .nav-title {
    font-size: 14px;
    line-height: 36px;
    color: #FFFFFF;
    display: flex;
    justify-content: center;
    align-items: center;
    i {
      margin-left: 7px;
    }
    &.show-cont {
      .el-icon {
        transform: rotate(180deg);
        -webkit-transform: rotate(180deg);
        -moz-transform: rotate(180deg);
        -ms-transform: rotate(180deg);
        -o-transform: rotate(180deg);
      }
    }
  }
  .nav-all-ul-box {
    position: absolute;
    z-index: 1999;
    top: 111px;
    left: 0;
    right: 0;
    width: 100%;
    height: calc(100vh - 111px);
    background-color: rgba($color: #000000, $alpha: 0.8);
    .nav-all-ul-box-perch {
      position: absolute;
      z-index: 1;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
    }
  }
  .nav-all-ul {
    position: absolute;
    z-index: 3;
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    height: 496px;
    max-height: 66vh;
    overflow: hidden;
    background-color: #FFFFFF;
    box-sizing: border-box;
    padding: 0 0 0 45px;
    .ul-left {
      float: left;
      width: 238px;
      box-sizing: border-box;
      height: 100%;
      overflow: hidden;
      .scroll-box {
        box-sizing: border-box;
        padding: 20px 20px 20px 0;
      }
    }
    .nav-all-li {
      position: relative;
      box-sizing: border-box;
      padding: 0 30px 0 10px;
      font-size: 14px;
      line-height: 38px;
      text-align: left;
      color: rgba(34, 34, 34, 1);
      .icon-right {
        position: absolute;
        top: 12px;
        right: 10px;
        font-size: 14px;
      }
      &.active {
        background-color: rgba(229, 229, 229, 1);
      }
      // &:hover {
      //   background-color: rgba(229, 229, 229, 1);
      // }
    }
    .ul-right {
      float: right;
      width: calc(100% - 240px);
      box-sizing: border-box;
      height: 100%;
      overflow: hidden;
      .scroll-box {
        box-sizing: border-box;
        padding: 20px 45px;
      }
    }
    .nav-right-li-box {
      // overflow: hidden;
    }
    .nav-right-li {
      width: 100%;
      padding-bottom: 10px;
      .nav-right-li-title {
        font-size: 16px;
        line-height: 1.6;
        font-weight: bold;
        color: var(--theme-green);
        margin-bottom: 20px;
        text-align: left;
      }
      .nav-right-li-item {
        float: left;
        width: 132px;
        height: auto;
        .img {
          margin: 0 auto;
          width: 82px;
          height: 82px;
          border-radius: 50%;
          overflow: hidden;
          img {
            display: block;
            width: 100%;
          }
        }
        .text-box {
          height: 44px;
          font-size: 14px;
          line-height: 22px;
          overflow: hidden;
          box-sizing: border-box;
          padding: 0 5px;
          word-break: break-word;
        }
        &:hover {
          .img {
            transform: scale(1.1);
            box-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
          }
        }
      }
    }
  }
}
</style>
