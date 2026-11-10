<template>
  <div class="com-list" v-if="listArr && listArr.length > 0">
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
        <div
          class="news-list-item"
          v-for="item in listArr"
          :key="item?.articleId"
          @click="() => {
            if(item?.webUrl) {
              fnGoUrl(item?.webUrl);
            } else {
              $router.push({ path: '/news-detail', query: { id: item?.articleId } })
            }
          }"
        >
          <div class="flex-center img">
            <imageCom :src="item?.mainImgUrl" :resizeFlag="[ 680 ]" :srcList="[]" fit="cover" :lazy="true" />
          </div>
          <div class="clearfix text-box">
            <div class="flex-center time-box" v-if="item?.publicationTime">
              <div class="text-uniline year-text">{{ fnMoment(item?.publicationTime, "YYYY") }}</div>
              <div class="text-uniline date-text">{{ fnMoment(item?.publicationTime, "MM-DD") }}</div>
            </div>
            <div class="text-uniline-two tit-text">{{ item?.title || '' }}</div>
          </div>
        </div>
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
import moment from "moment";
import { getNewsList } from '@/api/shop/common';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
export default {
  props: {
    articleType: {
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
    return {
      appStore,
      userStore,
      proxy,
    };
  },
  created() {
    this.fnInit();
  },
  watch: {
    articleType: {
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
      await getNewsList({
        ...this.page,
        articleType: this.articleType || ''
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
    // 时间
    fnMoment(time, formatStr) {
      return moment(time || '').format(formatStr || 'YYYY');
    },
    fnGoUrl(url) {
      if (url) window.open(url, '_blank')
    }
  },
};
</script>

<style lang="scss" scoped>
.news-list-item {
  cursor: pointer;
  box-sizing: border-box;
  padding: 0 18px 21px;
  .img {
    height: 150px;
    overflow: hidden;
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
  .text-box {
    height: 49px;
    box-sizing: border-box;
    padding-top: 9px;
    .time-box {
      float: left;
      margin-right: 10px;
      flex-direction: column;
      width: 73px;
      height: 100%;
      box-sizing: border-box;
      border: 1px solid #B2B2B2;
      text-align: center;
      .year-text {
        font-weight: 600;
        font-size: 16px;
        color: #666666;
        line-height: 1.2;
      }
      .date-text {
        font-size: 14px;
        color: #666666;
        line-height: 1.2;
      }
    }
    .tit-text {
      padding-top: 3px;
      font-size: 14px;
      color: #666666;
      line-height: 1.2;
      text-align: left;
      word-break: break-word;
    }
  }
}
</style>
