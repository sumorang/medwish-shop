<template>
  <div class="search-view">
    <NavBarView title=" "></NavBarView>
    <div class="search-box">
      <van-search v-model="searchVal" @search="onSearch" shape="round" background="transparent" :placeholder="$t('search.searchStr')" />
      <!-- 以图搜图 -->
      <div class="font-size-16 pic-icon">
        <van-uploader
          preview-size="26"
          v-model="fileList"
          :max-size="fileSizeImg"
          accept="image/*"
          :max-count="limitImg"
          :preview-full-image="false"
          :deletable="false"
          multiple
          :before-read="fnFileBeforeRead"
          :after-read="fnFileAfterRead"
          :before-delete="fnFileBeforeDelete"
          @oversize="fnFileOversize"
        >
          <div class="uploader-box" style="padding: 4px 5px 0;">
            <el-icon><Camera /></el-icon>
          </div>
        </van-uploader>
      </div>
      <div class="search-btn" @click="onSearch(searchVal)">{{ $t('search.searchBtnText') }}</div>
    </div>
    <div class="search-cont-box">
      <div class="clearfix search-tit-box" v-if="searchList && searchList.length > 0">
        <div class="title-box">{{ $t('search.searchHistoryText') }}<van-icon @click="appStore.changeSearchHistory(false)" name="delete-o" /></div>
        <div class="cursor search-tit-item" v-for="(item, index) in searchList" :key="item" @click="fnSearchHistoryClick(item)">
          {{ item }}<van-icon @click.stop="fnClose(item, index)" name="cross" />
        </div>
      </div>
      <div class="trending-search-box">
        <div class="title-box">{{ $t('search.trendText') }}</div>
        <div class="cursor trending-search-item" v-for="item in productList" :key="item.id" @click="fnProductDetailClick(item)">
          <div class="img">
            <imageCom :src="item?.mainImgUrl" :resizeFlag="[ 170 ]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
          </div>
          <div class="text-box">
            <h3 class="text-uniline">{{ item.productName }}</h3>
            <p class="text-uniline">{{ item.productCode }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
import { trackSearchClick } from '@/utils/track';
import { fnFileToBase } from "@/utils/index";
import { uploadFile } from '@/api/shop/common';
import { getSearchProductList } from '@/api/shop/common';
import NavBarView from "@/views/common/wrap/navBar.vue";
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
import { useProductDetailClick } from '@/composables/useProductDetailPageturns';
const { fnProductDetailClick } = useProductDetailClick();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

const searchVal = ref('');
const onSearch = (val: any) => {
  if (!val) return;
  // 存搜索历史
  if (appStore.searchHistory.indexOf(val) === -1) {
    appStore.changeSearchHistory(val)
  }
  trackSearchClick(val); // 埋点 - 搜索点击
  router.push({ path: '/product', query: { pageFlag: 'search', searchVal: val } })
}

const searchList = computed(() => {
  let arr = JSON.parse(JSON.stringify(appStore.searchHistory));
  return arr.reverse();
});

const productList = ref([] as any);
const fnGetProductList = () => {
  getSearchProductList({}).then(res => {
    productList.value = res.data || [];
  })
}
fnGetProductList();
const fnSearchHistoryClick = (val: any) => {
  if (val) {
    searchVal.value = val;
    onSearch(val);
  }
}
const fnClose = (item, index) => {
  let newIndex = appStore.searchHistory.length - 1 - index;
  appStore.changeSearchHistory(newIndex, true);
}
// 以图搜图
const fileList = ref([]);
const limitImg = ref(2 as number);
const fileSizeImg = ref(31457280 as number); // 30*1024*1024
const fnFileBeforeRead = (file: any) => { // 文件读取完成之前
  if (file.length > 1) {
    Toast({
      className: 'hierarchy',
      message: proxy?.$commonTitObj?.common?.fileAstrictHint || ''
    });
    return false;
  }
  // 文件限制校验
  let type = file.type || '';
  if(!(type && (type.split("/")[0] === "image"))) {
    Toast({
      className: 'hierarchy',
      message: proxy?.$commonTitObj?.common?.fileFormatAstrictHint || ''
    });
    return false;
  }
  const typeList = ["image/jpeg", "image/jpg", "image/png", "image/bmp", "image/svg"];
  if(!(type && typeList.includes(type?.toLowerCase()))) {
    Toast({
      className: 'hierarchy',
      message: proxy?.$commonTitObj?.common?.fileFormatAstrictHint || ''
    });
    return false;
  }
  return true;
}
const fnFileAfterRead1 = async (file: any) => { // 文件读取完成之后
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
    // message: "loading...",
  });
  // 文件上传接口
  let flag = false, resObj = {} as any;
  await uploadFile(file.file).then((res) => {
    if(res.data) {
      flag = true;
      resObj = res.data || {};
    }
  });
  Toast.clear();
  if(flag) {
    // Toast({
    //   className: 'hierarchy',
    //   type: 'success',
    //   message: proxy?.$commonTitObj?.common?.fileSuccessTextHint || ''
    // });
    fileList.value = [];
    const fileBase = await fnFileToBase(file?.file);
    appStore?.changeFilePicSearchObj({
      ...resObj || {},
      fileBlobObj: file || {},
      fileBlob: fileBase || '',
    });
    // 跳转
    router.push({
      path: '/product',
      query: {
        pageFlag: 'search',
        searchVal: 'picSearch',
        picSearchVal: 'picSearch'
      }
    });
  }else {
    fileList.value = [];
    Toast({
      className: 'hierarchy',
      type: 'fail',
      message: proxy?.$commonTitObj?.common?.fileFailTextHint || ''
    });

  }
}
// 浏览器存图片 - 不上传至服务器
const fnFileAfterRead = async (file: any) => { // 文件读取完成之后
  Toast?.clear();
  //
  const fileBase = await fnFileToBase(file?.file);
  appStore?.changeFilePicSearchObj({
    fileBlobObj: file || {},
    fileBlob: fileBase || '',
  });
  // 跳转
  fileList.value = [];
  router.push({
    path: '/product',
    query: {
      pageFlag: 'search',
      searchVal: 'picSearch',
      picSearchVal: 'picSearch'
    }
  });
}
const fnFileBeforeDelete = (files, item) => { // 文件删除前
  fileList.value = [];
}
const fnFileOversize = () => { // 文件大小超出限制时
  Toast({
    className: 'hierarchy',
    message: proxy?.$commonTitObj?.common?.fileSizeAstrictHint || ''
  });
}
</script>

<style lang="scss" scoped>
:deep.search-view {
  position: relative;

  .search-box {
    position: fixed;
    z-index: 1000;
    top: env(safe-area-inset-top, 0);
    left: 56px;
    width: calc(100% - 81px);
    height: 46px;
    box-sizing: border-box;
    padding-top: 6px;
    .van-search .van-search__content {
      padding-right: 110px;
    }
    .pic-icon {
      cursor: pointer;
      position: absolute;
      z-index: 999;
      top: 8px;
      right: 85px;
      width: 26px;
      height: 30px;
      overflow: hidden;
      box-sizing: border-box;
      padding: 2px 0;
      color: var(--theme-green);
      background-color: transparent;
      .van-uploader__preview {
        display: none !important;
      }
    }
    .search-btn {
      position: absolute;
      z-index: 3;
      top: 8px;
      right: 3px;
      height: 30px;
      width: 80px;
      border-radius: 35px;
      background: var(--theme-green);
      font-size: 14px;
      line-height: 30px;
      text-align: center;
      color: #fff;
    }

    .van-search {
      padding: 0;

      .van-search__content {
        background-color: #fff;
      }

      .van-icon-search {
        color: #0B1527;
      }
    }
  }
}

.search-cont-box {
  background-color: #fff;
  box-sizing: border-box;
  padding: 18px 20px;
  text-align: left;

  .search-tit-box {
    margin-bottom: 22px;

    .title-box {
      font-size: 14px;
      font-weight: bold;
      color: #000000;
      line-height: 1.3;
      margin-bottom: 14px;
      position: relative;

      .van-badge__wrapper {
        position: absolute;
        top: 0;
        right: 0;
        font-size: 14px;
        line-height: 1.3;
      }
    }

    .search-tit-item {
      display: inline-block;
      vertical-align: top;
      padding: 7px;
      border-radius: 3px;
      border: 1px solid #DDDDDD;
      margin: 0 6px 6px 0;
    }
  }

  .trending-search-box {
    border-radius: 8px;
    border: 1px solid rgba(221, 221, 221, 0.36);

    .title-box {
      background: linear-gradient(180deg, rgba(120, 192, 113, 0.3) 0%, rgba(120, 192, 113, 0.1) 100%);
      font-size: 14px;
      font-weight: bold;
      color: #38A23C;
      line-height: 1.3;
      box-sizing: border-box;
      padding: 14px;
      padding-top: 10px;
      overflow: hidden;
    }

    .trending-search-item {
      border: 1px solid #F4F8FB;
      box-sizing: border-box;
      padding: 12px 18px;
      display: flex;
      justify-content: flex-start;
      align-items: center;
      font-size: 12px;
      color: #9094B8;
      line-height: 1.5;

      &:last-child {
        border: 0;
      }
      .text-box {
        width: calc(100% - 55px);
      }

      .img {
        margin-right: 10px;
        width: 44px;
        height: 37px;
        overflow: hidden;
        border-radius: 8px;

        img {
          height: 100%;
        }
      }

      h3 {
        color: #0B1527;
      }
    }
  }
}
</style>
