<template>
  <div class="news-h5">
    <div class="com-van-dropdown">
      <van-dropdown-menu active-color="#008016">
        <van-dropdown-item ref="classificationRef" :title="newsTit || 'classification'">
          <van-cell
            :title="dict.label"
            :title-class="{ 'theme-color': routeQueryId == dict?.value, 'two-box': dict?.elTagClass == 'two' }"
            v-for="dict in shop_article_type"
            :key="dict?.value"
            @click="fnNewsNavClick(dict)"
          >
            <template #right-icon>
              <van-icon v-show="routeQueryId == dict?.value" class="theme-color" name="success" />
            </template>
          </van-cell>
        </van-dropdown-item>
      </van-dropdown-menu>
    </div>
    <div class="news-list-cont">
      <NewsList :articleType="routeQueryId"></NewsList>
    </div>
  </div>
</template>

<script setup lang="ts">
import { removeEmptyValues } from '@/utils/index';
import NewsList from './list.vue';
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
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
//
// 小导航 - 分类
const classificationRef = ref(null as any);
const newsTit = computed(() => {
  let newsObj = shop_article_type.value?.find(item => item?.value == routeQueryId.value) || {};
  return newsObj?.label || '';
});
const fnNewsNavClick = (item: any) => {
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
    classificationRef.value?.toggle();
  }
}
</script>

<style lang="scss" scoped>
:deep.com-van-dropdown {
  .van-dropdown-menu__bar {
    box-sizing: border-box;
    padding: 0 15px;
  }
  .van-dropdown-menu__item {
    justify-content: flex-end;
  }
  .van-dropdown-menu__title {
    padding: 0 20px;
    &:after {
      right: 6px;
    }
  }
  .theme-color {
    color: var(--theme-green) !important;
  }
  .two-box {
    box-sizing: border-box;
    padding-left: 15px;
  }
}
.news-list-cont {
  padding-top: 21px;
}
</style>
