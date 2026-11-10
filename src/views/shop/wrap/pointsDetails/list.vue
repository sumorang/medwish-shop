<template>
  <div class="com-list tabs-our-content-box" v-if="listArr && listArr.length > 0">
    <h5 class="font-size-12 font-line-1-2">Total {{ total || 0 }} records</h5>
    <van-pull-refresh v-model="refreshing" :loosing-text="proxy?.$commonTitObj?.common?.pageLoosingText || ''" @refresh="fnRefresh">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        :finished-text="proxy?.$commonTitObj?.common?.pageFinishedText || ''"
        :loading-text="proxy?.$commonTitObj?.common?.pageLoadingText || ''"
        :error-text="proxy?.$commonTitObj?.common?.pageErrorText || ''"
        @load="fnLoad"
        :offset="10"
        :immediate-check="false"
      >
        <template v-if="tabsActive == 0">
          <div class="tabs-our-cont-box" v-for="(item, index) in listArr" :key="item?.id">
            <h3 class="font-size-20 font-line-1-3 font-weight-600" style="padding-bottom: 4px;">
              <span>{{ item?.points || 0 }}</span>
              <span class="dict-box">
                <dict-tag :options="shop_points_status" :value="item?.pointsStatus" />
              </span>
            </h3>
            <el-row :gutter="10">
              <el-col :span="24">
                <p class="font-size-10 font-line-1-3" style="padding-bottom: 3px;">Earned Time: {{ item?.createTime || '' }}</p>
              </el-col>
              <el-col :span="24">
                <p class="font-size-10 font-line-1-3" style="padding-bottom: 3px;">Valid From: {{ item?.validFrom || '' }}</p>
              </el-col>
              <el-col :span="24">
                <p class="font-size-10 font-line-1-3" style="padding-bottom: 3px;">Valid Until: {{ item?.validUntil || '' }}</p>
              </el-col>
              <el-col :span="24">
                <p class="font-size-10 font-line-1-3" style="padding-bottom: 3px;">Source: {{ item?.sourceLabel || '' }}</p>
              </el-col>
            </el-row>
          </div>
        </template>
        <div v-else-if="tabsActive == 1" class="tabs-our-timeline-box">
          <el-timeline style="width: 100%;">
            <el-timeline-item :timestamp="item?.createTime" placement="top" v-for="(item, index) in listArr" :key="item?.id">
              <div class="tabs-our-timeline-li">
                <h5 class="font-size-14 font-line-1-3">
                  {{ item?.createTime || '' }}<span class="font-size-20 font-line-1-3 font-weight-600">+{{ item?.points || 0 }}</span>
                </h5>
                <p class="font-size-12 font-line-1-3">
                  <el-icon class="font-size-12"><PriceTag /></el-icon>{{ item?.sourceLabel || '' }}
                </p>
              </div>
            </el-timeline-item>
          </el-timeline>
        </div>
        <template v-else-if="tabsActive == 2">
          <div class="tabs-our-disappear-box" v-for="(item, index) in listArr" :key="item?.id">
            <h5 class="font-size-14 font-line-1-3">
              {{ item?.createTime || '' }}
              <span class="font-size-20 font-line-1-3 font-weight-600" :class="item?.direction == 3 ? 'grey' : ''"> -{{ item?.points || 0 }} </span>
            </h5>
            <p class="font-size-12 font-line-1-3" style="padding-bottom: 15px;">
              <el-icon class="font-size-12"><Timer /></el-icon>{{ item?.sourceLabel || '' }}
            </p>
          </div>
        </template>
      </van-list>
    </van-pull-refresh>
  </div>
  <div class="com-list-no" v-else>
    <div class="img">
      <img src="@/assets/images/wishlistImg.png" alt="" />
    </div>
  </div>
</template>

<script>
import { getPointsdetailsList } from '@/api/shop/common';
import tab from '@/plugins/tab';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
export default {
  props: {
    tabsActive: {
      type: [Number, null],
      default: 0
    },
  },
  data() {
    return {
      refreshing: false,
      loading: false,
      finished: false,
      listArr: [],
      page: {
        pageNum: 1,
        pageSize: 20,
      },
      total: 0,
      // list
    };
  },
  setup() {
    const appStore = useAppStore();
    const userStore = useUserStore();
    const instance = getCurrentInstance();
    const proxy = instance.proxy;
    const { shop_points_status } = toRefs(proxy?.useDict("shop_points_status") || {});
    return {
      appStore,
      userStore,
      shop_points_status,
    };
  },
  created() {
    this.fnInit();
  },
  watch: {
    tabsActive: {
      handler(val) {
        this.fnRefresh();
      },
      deep: true
    }
  },
  methods: {
    fnInit() {
      this.fnGetListArr();
    },
    /** 底部上拉加载 */
    fnLoad() {
      let that = this;
      setTimeout(() => {
        //setTimeout是为了解决vant加载更多时，页面自动滚动顶部的问题
        if (that.refreshing) that.refreshing = false;
        that.page.pageNum++;
        that.fnGetListArr();
      }, 100);
    },
    /** 顶部下拉刷新 */
    fnRefresh() {
      this.listArr = [];
      this.page.pageNum = 0;
      this.total = 0;
      this.finished = false;
      this.loading = true;
      this.fnLoad();
    },
    /** 获取列表数据 */
    async fnGetListArr() {
      let that = this;
      // this.$toast.loading({
      //   className: 'hierarchy',
      //   duration: 0,
      //   forbidClick: true,
      //   message: "loading...",
      // });
      await getPointsdetailsList({
        ...this.page,
        tab: this.tabsActive || ''
      })
        .then((res) => {
          // that.$toast.clear();
          that.loading = false;
          if (res && res.rows) {
            let rows = res.rows || [];
            that.total = res.total || 0;
            that.listArr = that.listArr.concat(rows);
            if (that.listArr.length >= that.total) {
              //如果列表数据条数>=总条数，不再触发滚动加载
              that.finished = true;
            }
          }
        })
        .catch(() => {
          // that.$toast.clear();
          that.loading = false;
          that.finished = true;
        });
    },
  },
};
</script>

<style scoped lang="scss">
.fixed-box {
  position: fixed;
  z-index: 999;
  top: calc(env(safe-area-inset-top, 0) + 46px);
  // top: 46px;
  left: 0;
  width: 100%;
}
.point-details-card {
  padding-top: 102px;
  box-sizing: border-box;
  // border-radius: 8px;
  overflow: hidden;
  background-color: #ddd;
  box-shadow: 0 0 2px rgba(0, 0, 0, 0.1);
  .title-box {
    background-color: var(--theme-green);
    box-sizing: border-box;
    padding: 10px 20px;
    color: #fff;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .btn-li {
    cursor: pointer;
    color: #fff;
    background-color: var(--theme-green);
    height: 32px;
    border: 1px solid #fff;
    box-sizing: border-box;
    border-radius: 16px;
    padding: 0 15px;
  }
}
.tabs-our-box {
  background-color: #fff;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
  .tabs-our-li {
    cursor: pointer;
    text-align: center;
    box-sizing: border-box;
    padding: 8px 0 8px 0;
    position: relative;
    &::after {
      content: "";
      position: absolute;
      bottom: 0;
      left: calc(50% - 25px);
      width: 50px;
      height: 3px;
      background-color: var(--theme-green);
      opacity: 0;
    }
    &.active {
      color: var(--theme-green);
      &::after {
        opacity: 1;
      }
    }
  }
}
.tabs-our-content {
  box-sizing: border-box;
  padding: 10px;
  background-color: rgb(249, 250, 251);
  .tabs-our-content-box {
    background-color: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-sizing: border-box;
    padding: 0 20px 20px;
    &>h5 {
      padding-top: 10px;
      color: rgb(107, 114, 128);
    }
  }
}
:deep.tabs-our-cont-box {
  border-bottom: 1px solid rgb(243, 244, 246);
  padding-top: 15px;
  padding-bottom: 7px;
  color: rgb(75, 85, 99);
  &:last-child {
    border: 0;
  }
  h3 {
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: var(--theme-green);
    .dict-box {
      span {
        background-color: transparent !important;
        border-color: transparent !important;
      }
    }
  }
}
:deep.tabs-our-timeline-box {
  box-sizing: border-box;
  padding: 20px 0 0 5px;
  .el-timeline-item:last-child {
    padding-bottom: 0;
  }
  .el-timeline-item__node {
    background-color: var(--theme-green);
  }
  .el-timeline-item__timestamp.is-top {
    display: none !important;
  }
  .tabs-our-timeline-li {
    background-color: #F9F9F9;
    box-sizing: border-box;
    padding: 15px;
    border-radius: 8px;
    overflow: hidden;
    h5 {
      display: flex;
      justify-content: space-between;
      color: rgb(31, 41, 55);
      margin-bottom: 3px;
      &>span {
        color: var(--theme-green);
      }
    }
    p {
      display: flex;
      justify-content: flex-start;
      align-items: center;
      color: rgb(75, 85, 99);
      &>i {
        margin-right: 5px;
      }
    }
  }
}
.tabs-our-disappear-box {
  border-bottom: 1px solid rgb(243, 244, 246);
  padding-top: 15px;
  color: rgb(75, 85, 99);
  &:last-child {
    border: 0;
  }
  h5 {
    display: flex;
    justify-content: space-between;
    color: rgb(31, 41, 55);
    &>span {
      color: rgb(239, 68, 68);
      &.grey {
        color: rgb(107, 114, 128);
      }
    }
  }
  p {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    color: rgb(75, 85, 99);
    &>i {
      margin-right: 5px;
    }
  }
}
</style>
