<template>
  <div class="com-news-detail">
    <h1 class="news-title">{{ newsDetail?.title || '' }}</h1>
    <div class="news-info" v-if="newsDetail?.publicationTime">{{ moment(newsDetail?.publicationTime).format("YYYY-MM-DD HH:mm:ss") }}</div>
    <div class="news-img" v-if="newsDetail?.mainImgUrl">
      <imageCom :src="newsDetail?.mainImgUrl" :srcList="[]" fit="cover" :lazy="true" />
    </div>
    <div class="com-editor-detail news-html-detail" v-if="newsDetail?.content">
      <div class="ql-container ql-snow com-detail-box">
        <div class="ql-editor">
          <div v-html="newsDetail?.content"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import moment from "moment";
import { Toast } from "vant";
import { useI18n } from 'vue-i18n';
import { removeEmptyValues } from '@/utils/index';
import blogObj from "@/api/blog.json";
import { getNewsDetail } from '@/api/shop/common';
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const route = useRoute();
const blogData = JSON.parse(JSON.stringify(blogObj));
// 备用路由
const routeQueryId = computed(() => {
  let routeStr = route?.path?.split('/') as any;
  routeStr = removeEmptyValues(routeStr);
  routeStr = routeStr.pop();
  let id = blogData[routeStr] || '';
  return route?.query?.id || id + '' || '';
})
//
const newsDetail = ref({} as any);
// 获取详情信息
const fnGetNewsDetail = (id) => {
  if(!id) return;
  getNewsDetail(id).then(res => {
    newsDetail.value = res?.data || {};
  })
}
fnGetNewsDetail(routeQueryId.value);
</script>

<style lang="scss" scoped>
.com-news-detail {
  box-sizing: border-box;
  padding: 35px 0 50px 0;
}
// 公共
.com-news-detail {
  width: 1200px;
  max-width: 96%;
  margin: 0 auto;
  font-size: 16px;
  line-height: 1.5;
  color: #333;
  text-align: left;
  .news-title {
    font-weight: bold;
    font-size: 24px;
    line-height: 1.8;
    color: #333;
    text-align: left;
  }
  .news-info {
    font-size: 12px;
    line-height: 1.5;
    color: #a6a6a6;
    margin-top: 10px;
  }
  .news-img {
    width: 60%;
    margin: 0 auto;
    padding-top: 10px;
    img {
      max-width: 100%;
    }
  }
}
.news-html-detail {
  padding-top: 15px;
}
</style>
