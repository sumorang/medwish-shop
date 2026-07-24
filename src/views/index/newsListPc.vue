<template>
  <!-- 文章 - pc -->
  <div class="com-list-pc" :class="{ 'news-cont-two': articleType == '1' }" v-if="listArr && listArr.length > 0">
    <div
      class="news-item"
      v-for="(item, index) in listArr"
      :key="item?.articleId"
      @click="() => {
        if(item?.webUrl) {
          fnGoUrl(item?.webUrl);
        } else {
          router.push({ path: '/news-detail', query: { id: item?.articleId } })
        }
      }"
    >
      <div class="flex-center img" v-if="articleType == '1' && index == 0">
        <imageCom :src="item?.mainImgUrl" :resizeFlag="[ 660 ]" :srcList="[]" fit="cover" :lazy="true" />
      </div>
      <div class="flex-center img" v-else>
        <imageCom :src="item?.mainImgUrl" :resizeFlag="[ 320 ]" :srcList="[]" fit="cover" :lazy="true" />
      </div>
      <div class="text-uniline-two text-box">{{ item?.title }}</div>
    </div>
  </div>
  <div class="com-list-no" v-else>
    <div class="img">
      <img src="@/assets/images/wishlistImg.png" alt="" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from "vant";
import { useI18n } from 'vue-i18n';
import { getNewsList } from '@/api/shop/common';
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const router = useRouter();
const props = defineProps({
  articleType: {
    type: [String, Number],
    default: ''
  }
})
// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}
//
const listArr = ref([] as any);
const total = ref(0);
const queryParams = ref({
  pageNum: 1,
  pageSize: 8,
});
const getList = async () => {
  // Toast.loading({
  //   className: 'hierarchy',
  //   duration: 0,
  //   forbidClick: true,
  //   message: "loading...",
  // });
  //
  await getNewsList({
    ...queryParams.value,
    articleType: props?.articleType || ''
  }).then(res => {
    // Toast.clear();
    if (res && res?.rows) {
      let rows = res.rows || [];
      total.value = res.total || 0;
      listArr.value = rows || [];
    }
  }).catch(() => {
    // Toast.clear();
  });
};
getList();
const fnRefresh = () => {
  total.value = 0;
  queryParams.value.pageNum = 1;
  queryParams.value.pageSize = 8;
  getList();
}
</script>

<style scoped lang="scss">
.news-item {
  cursor: pointer;
  float: left;
  width: calc(25% - 36px);
  margin: 0 18px;
  padding-bottom: 16px;
  .img {
    position: relative;
    background-color: #fff;
    height: 155px;
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
  .text-box {
    box-sizing: border-box;
    padding: 16px 0;
    min-height: 71px;
    font-size: 16px;
    color: #008016;
    line-height: 1.2;
    text-align: left;
    word-break: break-word;
  }
}
.news-cont-two {
  .news-item:first-child {
    width: calc(50% - 36px);
    .img {
      height: 397px;
    }
  }
}
</style>
