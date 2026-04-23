<template>
  <div class="news-pc">
    <div class="clearfix com-leftnav-cont">
      <div class="leftnav-box" style="position: relative;">
        <!-- left -->
        <el-affix target=".content-box" :offset="appStore?.winW > 1000 ? 130 : 165" class="com-left-affix">
          <div class="com-left-nav">
            <template v-for="dict in shop_article_type" :key="dict?.value">
              <div
                class="transition-3 left-nav-item"
                :class="{ 'active': dict?.value == routeQueryId, 'two-box': dict?.elTagClass == 'two' }"
                @click="fnNewsNavClick(dict)"
              >
                {{ dict?.label }}<el-icon><ArrowRight /></el-icon>
              </div>
            </template>
          </div>
        </el-affix>
      </div>
      <div class="clearfix right-content">
        <!-- title -->
        <div class="search-order-box" style="margin-bottom: 18px;">
          <el-input
            v-model="searchVal"
            type="text"
            ref="searchValRef"
            size="large"
            auto-complete="off"
            placeholder="Please enter title"
            @keyup.enter="onSearch"
          >
            <template #suffix>
              <el-icon @click="onSearch" size="18" color="#666666">
                <Search />
              </el-icon>
            </template>
          </el-input>
        </div>
        <!-- right -->
        <div class="clearfix" v-if="listArr && listArr.length > 0">
          <div
            class="news-list-item"
            v-for="item in listArr"
            :key="item?.articleId"
            @click="() => {
              if(item?.webUrl) {
                fnGoUrl(item?.webUrl);
              } else {
                router.push({ path: '/news-detail', query: { id: item?.articleId } })
              }
            }"
          >
            <div class="flex-center img">
              <imageCom :src="item?.mainImgUrl" :srcList="[]" fit="cover" :lazy="true" />
            </div>
            <div class="clearfix text-box">
              <div class="flex-center time-box" v-if="item?.publicationTime">
                <div class="text-uniline year-text">{{ moment(item?.publicationTime).format("YYYY") }}</div>
                <div class="text-uniline date-text">{{ moment(item?.publicationTime).format("MM-DD") }}</div>
              </div>
              <div class="text-uniline-two tit-text">{{ item?.title || '' }}</div>
            </div>
          </div>
        </div>
        <pagination
          class="com-page-pc"
          v-show="total > 0"
          :total="total"
          v-model:page="queryParams.pageNum"
          v-model:limit="queryParams.pageSize"
          @pagination="getList"
          :autoScroll="false"
        />
      </div>
      <div class="right-content" v-if="!(listArr && listArr.length > 0)">
        <div class="com-list-no">
          <div class="img">
            <img src="@/assets/images/orderImg.png" alt="" />
          </div>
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
import { getNewsList } from '@/api/shop/common';
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const route = useRoute();
const router = useRouter();
//
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
const { shop_article_type } = toRefs<any>(proxy?.useDict("shop_article_type"));
// 备用路由
const navLeftObj = ref({
  'buying-guide': 1,
  'hospital-projects': 2,
  'blog-news': 4,
  'blog-news-article': 41,
  'blog-news-video': 42,
  'medwish-curated-selection': 5
} as any);
const routeQueryId = computed(() => {
  let routeStrArr = route?.path?.split('/') as any;
  routeStrArr = removeEmptyValues(routeStrArr);
  let routeStr = routeStrArr.pop();
  if(routeStr && routeStr.indexOf('page') !== -1) {
    routeStr = routeStrArr.pop();
  }
  let id = navLeftObj.value[routeStr] || '';
  id = route?.query?.id || id + '' || '';
  //
  let navItemObj = shop_article_type.value?.find(item => item?.value == id) || {};
  let imgSrc = route?.query?.imgSrc || navItemObj?.remark || '';
  appStore.changeNavImgObj({
    imgSrc: imgSrc
  });
  return id;
});
// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}
// 搜索
const searchVal = ref('');
const onSearch = () => {
  fnRefresh();
}
//
const fnNewsNavClick = (item: any) => {
  searchVal.value = '';
  if(item?.value == '3') {
    router.push("/hospital-projects-register");
  } else if(item?.value) {
    router.push({
      path: '/news',
      query: {
        id: item?.value,
        imgSrc: item?.remark || ''
      }
    });
  }
}
watch(route, (val: any) => {
  if(val?.name?.split('-')[0] == 'news') {
    fnRefresh();
  }
}, { deep: true })
// list
const listArr = ref([] as any);
const total = ref(0);
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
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
    articleType: routeQueryId.value || '',
    title: searchVal.value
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

<style lang="scss" scoped>
.com-left-affix {
  width: 100% !important;
}
:deep.com-left-nav {
  width: 100%;
  box-sizing: border-box;
  background: #F6F6F6;
  padding: 12px 16px;
  border-radius: 8px;
  .left-nav-item {
    cursor: pointer;
    padding: 8px 0;
    font-weight: 500;
    font-size: 14px;
    color: #666666;
    line-height: 24px;
    text-align: left;
    display: flex;
    justify-content: space-between;
    align-items: center;
    &.two-box {
      box-sizing: border-box;
      padding-left: 15px;
    }
    .el-icon {
      font-size: 14px;
      color: #666666;
    }
    &:hover {
      font-size: 16px;
    }
    &.active {
      font-weight: bold;
      color: var(--theme-green);
      .el-icon {
        color: var(--theme-green);
      }
    }
  }
}
//
.news-list-item {
  cursor: pointer;
  float: left;
  width: calc(50% - 10px);
  padding-bottom: 15px;
  margin-right: 20px;
  &:nth-child(2n) {
    margin-right: 0;
  }
  .img {
    height: 170px;
    overflow: hidden;
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
  .text-box {
    height: 65px;
    box-sizing: border-box;
    padding: 10px 0;
    .time-box {
      float: left;
      margin-right: 12px;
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
      padding-top: 5px;
      font-size: 14px;
      color: #666666;
      line-height: 1.2;
      text-align: left;
      word-break: break-word;
    }
  }
}
</style>
