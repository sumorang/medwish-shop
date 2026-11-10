<template>
  <div class="after-sale-edit">
    <div class="after-sale-content">
      <div class="after-sale-box">
        <div class="title-box">Order Information</div>
        <div class="confirm-box">
          <div class="cursor confirm-item">
            <h3>OrderNo</h3>
            <p>{{ dialogStore?.dialogPares?.afterSaleObj?.id || '' }}</p>
          </div>
          <div class="cursor confirm-item">
            <h3>CreateTime</h3>
            <p>{{ dialogStore?.dialogPares?.afterSaleObj?.createTime || '' }}</p>
          </div>
          <div class="cursor confirm-item">
            <h3>PI.NO</h3>
            <p>{{ dialogStore?.dialogPares?.afterSaleObj?.piNo || '' }}</p>
          </div>
        </div>
      </div>
      <div class="after-sale-box padding-none">
        <div class="title-box" style="margin-bottom: 0;">After-Sale Information</div>
        <div class="com-vanform-box after-sale-cont">
          <van-form ref="afterSaleRef">
            <van-field
              v-model="myInfoForm.typesStr"
              right-icon="arrow"
              readonly
              name="type"
              label="Type:"
              placeholder=" "
              required
              :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.selectHint || '' }]"
              @click="showTypePicker = true"
              @focus="dialogStore?.fnIsKeyboardOpen(true)"
              @blur="dialogStore?.fnIsKeyboardOpen(false)"
            />
            <van-popup v-model:show="showTypePicker" position="bottom">
              <div class="van-picker__toolbar">
                <button type="button" class="van-picker__cancel van-haptics-feedback" @click.stop="showTypePicker = false">
                  {{ proxy?.$commonTitObj?.common?.cancelText || '' }}
                </button>
                <button type="button" class="van-picker__confirm van-haptics-feedback" @click.stop="onTypeConfirm(typeSel)">
                  {{ proxy?.$commonTitObj?.common?.confirmText || '' }}
                </button>
              </div>
              <div style="height: 264px; overflow-y: auto; padding: 10px 0;">
                <van-checkbox-group v-model="typeSel">
                  <van-checkbox :name="item" :value="item" v-for="(item) in dictObj['shop_after_sale_type']" :key="item.dictLabel">
                    {{ item.dictLabel }}
                  </van-checkbox>
                </van-checkbox-group>
              </div>
            </van-popup>
            <van-field
              v-model="myInfoForm.productModels"
              right-icon="arrow"
              readonly
              name="products"
              label="Products:"
              placeholder=" "
              required
              :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.selectHint || '' }]"
              @click="showOrderItemIdsPicker = true"
              @focus="dialogStore?.fnIsKeyboardOpen(true)"
              @blur="dialogStore?.fnIsKeyboardOpen(false)"
            />
            <van-popup v-model:show="showOrderItemIdsPicker" position="bottom">
              <div class="van-picker__toolbar">
                <button type="button" class="van-picker__cancel van-haptics-feedback" @click.stop="showOrderItemIdsPicker = false">
                  {{ proxy?.$commonTitObj?.common?.cancelText || '' }}
                </button>
                <button type="button" class="van-picker__confirm van-haptics-feedback" @click.stop="onOrderItemIdsConfirm(orderItemIdsSel)">
                  {{ proxy?.$commonTitObj?.common?.confirmText || '' }}
                </button>
              </div>
              <div style="height: 264px; overflow-y: auto; padding: 10px 0;">
                <van-checkbox-group v-model="orderItemIdsSel">
                  <van-checkbox
                    :name="item"
                    :value="item"
                    v-for="(item) in dialogStore?.dialogPares?.afterSaleObj?.orderItemList || []"
                    :key="item?.orderItemId"
                  >
                    {{ item?.productModel }}
                  </van-checkbox>
                </van-checkbox-group>
              </div>
            </van-popup>
            <van-field
              name="nameplateUrls"
              label="Product Label:"
              @focus="dialogStore?.fnIsKeyboardOpen(true)"
              @blur="dialogStore?.fnIsKeyboardOpen(false)"
            >
              <template #input>
                <ImageUploadWrap v-model="myInfoForm.nameplateUrls"></ImageUploadWrap>
              </template>
            </van-field>
            <van-field
              name="underWarrantyStatus"
              label="During Warranty Period:"
              required
              :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.selectHint || '' }]"
              @focus="dialogStore?.fnIsKeyboardOpen(true)"
              @blur="dialogStore?.fnIsKeyboardOpen(false)"
            >
              <template #input>
                <van-switch v-model="myInfoForm.underWarrantyStatus" />
              </template>
            </van-field>
            <van-field
              name="descriptionUrls"
              label="Upload pic:"
              required
              :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.selectHint || '' }]"
              @focus="dialogStore?.fnIsKeyboardOpen(true)"
              @blur="dialogStore?.fnIsKeyboardOpen(false)"
            >
              <template #input>
                <ImageUploadWrap v-model="myInfoForm.descriptionUrls"></ImageUploadWrap>
              </template>
            </van-field>
            <van-field
              v-model="myInfoForm.descriptionContent"
              type="textarea"
              rows="4"
              maxlength="1000"
              name="description"
              label="Product Problem Description:"
              placeholder=" "
              required
              :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
              @focus="dialogStore?.fnIsKeyboardOpen(true)"
              @blur="dialogStore?.fnIsKeyboardOpen(false)"
            />
            <van-field
              v-model="myInfoForm.nationStr"
              right-icon="arrow"
              readonly
              name="Nation"
              label="Nation:"
              placeholder=" "
              required
              :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.selectHint || '' }]"
              @click="showCompanyPicker = true"
              @focus="dialogStore?.fnIsKeyboardOpen(true)"
              @blur="dialogStore?.fnIsKeyboardOpen(false)"
            />
            <van-field
              v-model="myInfoForm.contactCity"
              type="text"
              name="contactCity"
              label="Regional/City:"
              placeholder=" "
              required
              :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
              @focus="dialogStore?.fnIsKeyboardOpen(true)"
              @blur="dialogStore?.fnIsKeyboardOpen(false)"
            />
            <van-field
              v-model="myInfoForm.contactAddress"
              type="text"
              name="contactAddress"
              label="Consignee Address:"
              placeholder=" "
              required
              :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
              @focus="dialogStore?.fnIsKeyboardOpen(true)"
              @blur="dialogStore?.fnIsKeyboardOpen(false)"
            />
            <van-field
              v-model="myInfoForm.contactName"
              type="text"
              name="contactName"
              label="Contact Name:"
              placeholder=" "
              required
              :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
              @focus="dialogStore?.fnIsKeyboardOpen(true)"
              @blur="dialogStore?.fnIsKeyboardOpen(false)"
            />
            <van-field
              v-model="myInfoForm.contactPhone"
              type="text"
              name="contactPhone"
              label="Contact Number:"
              placeholder=" "
              required
              :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
              @focus="dialogStore?.fnIsKeyboardOpen(true)"
              @blur="dialogStore?.fnIsKeyboardOpen(false)"
            />
          </van-form>
          <div class="btn-box com-vanform-btn-box">
            <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.prevent="fnSave">
              {{ proxy?.$commonTitObj?.common?.saveText || '' }}
            </van-button>
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- 国家下拉框 -->
  <van-popup v-model:show="showCompanyPicker" position="bottom">
    <div class="search-popup-box">
      <div class="search-box">
        <van-search v-model="nationSearchVal" @search="onNationSearch" shape="round" background="transparent" placeholder=" " />
        <div class="search-btn" @click="onNationSearch(nationSearchVal)">{{ $t('search.searchBtnStr') }}</div>
      </div>
      <van-picker
        :confirm-button-text="proxy?.$commonTitObj?.common?.confirmText || ''"
        :cancel-button-text="proxy?.$commonTitObj?.common?.cancelText || ''"
        :columns="nationShowList"
        :columns-field-names="{ text: 'countryEnglishName' }"
        @confirm="onCompanyConfirm"
        @cancel="showCompanyPicker = false"
      />
    </div>
  </van-popup>
</template>

<script setup lang="ts">
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import { getDicts } from '@/api/system/dict/data';
import { getFlagIconData } from '@/api/shop/flagIcon'
import { afterSaleAdd } from '@/api/shop/common';
import { FlagIconInfo } from '@/api/types';
import ImageUploadWrap from "@/components/ImageUploadWrap/index.vue";
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
// 获取字典数据
const dictObj = ref({} as any)
const fnGetDictsList = (tag: string) => {
  getDicts(tag).then(res => {
    dictObj.value[tag] = res.data || []
  })
}
// 下拉框
// 所有国家list
const flagIconList = ref<FlagIconInfo[]>([]);
const fnGetFlagIconData = async () => {
  const { data } = await getFlagIconData();
  flagIconList.value = data || [];
  nationShowList.value = [...flagIconList.value];
}
// 国家下拉框
const showCompanyPicker = ref(false);
const onCompanyConfirm = (value, index) => {
  myInfoForm.value.contactNation = value.countryEnglishName;
  myInfoForm.value.nationStr = value.countryEnglishName;
  showCompanyPicker.value = false;
}
// 国家下拉框搜索
const nationSearchVal = ref("");
const nationShowList = ref([] as any);
const onNationSearch = (val: any) => {
  if(val) {
    // 字母全小写过滤
    let arr = flagIconList.value.filter(item => item.countryEnglishName.toLowerCase().indexOf(val.toLowerCase()) === 0)
    nationShowList.value = [...arr];
  }else {
    nationShowList.value = [...flagIconList.value]
  }
}
// type
const showTypePicker = ref(false);
const typeSel = ref([]);
const onTypeConfirm = (val: any) => {
  val = val || [];
  myInfoForm.value.types = val?.map(item => item?.dictValue)?.join(',');
  myInfoForm.value.typesStr = val?.map(item => item?.dictLabel)?.join(',');
  showTypePicker.value = false;
};
// products
const showOrderItemIdsPicker = ref(false);
const orderItemIdsSel = ref([]);
const onOrderItemIdsConfirm = (val: any) => {
  val = val || [];
  myInfoForm.value.productModels = val?.map(item => item?.productModel)?.join(',');
  myInfoForm.value.orderItemIds = val?.map(item => item?.orderItemId)?.join(',');
  showOrderItemIdsPicker.value = false;
}
//
const myInfoForm = ref({
  types: '',
  typesStr: '',
  productModels: '',
  orderItemIds: '',
  nameplateUrls: [],
  underWarrantyStatus: true,
  descriptionUrls: [],
  descriptionContent: "",
  contactNation: "",
  nationStr: "",
  contactCity: "",
  contactAddress: "",
  contactPhone: "",
  contactName: "",
});
const myInfoRules = {
  types: [{ required: true, trigger: ['blur', 'change'], message: proxy?.$commonTitObj?.common?.selectHint || '' }],
  orderItemIds: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.selectHint || '' }],
  underWarrantyStatus: [{ required: true, trigger: ['blur', 'change'], message: proxy?.$commonTitObj?.common?.selectHint || '' }],
  descriptionUrls: [{ required: true, trigger: ['blur', 'change'], message: proxy?.$commonTitObj?.common?.selectHint || '' }],
  descriptionContent: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  contactNation: [{ required: true, trigger: 'change', message: proxy?.$commonTitObj?.common?.selectHint || '' }],
  contactCity: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  contactAddress: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  contactPhone: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  contactName: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
};
// 保存
const afterSaleRef = ref();
const fnSave = () => {
  afterSaleRef.value?.validate().then(async () => {
    Toast.loading({
      className: 'hierarchy',
      duration: 0,
      forbidClick: true,
      // message: "loading...",
    });
    afterSaleAdd({
      ...myInfoForm.value,
      underWarrantyStatus: myInfoForm.value?.underWarrantyStatus ? 'YES' : 'NO',
      descriptionUrls: (myInfoForm.value?.descriptionUrls?.map((item: any) => item?.url))?.join(','),
      nameplateUrls: (myInfoForm.value?.nameplateUrls?.map((item: any) => item?.url))?.join(','),
      orderId: dialogStore?.dialogPares?.afterSaleObj?.orderId || '',
      piNo: dialogStore?.dialogPares?.afterSaleObj?.piNo || '',
      orderCreateTime: dialogStore?.dialogPares?.afterSaleObj?.createTime || '',
      userId: userStore?.userInfo?.userId || ''
    }).then(res => {
      Toast.clear();
      userStore.fnAfterSaleCount(); // 记录售后数量
      Toast({
        className: 'hierarchy',
        type: 'success',
        message: 'Your application has been submitted. Please wait for the fee calculation! You will be redirected to the after-sales list page shortly.',
        onClose: () => {
          dialogStore?.closeDialog();
          router.push('/after-sale')
        }
      });
    }).catch(() => {
      Toast.clear();
    })
  });
}

onMounted(() => {
  fnGetFlagIconData();
  fnGetDictsList('shop_after_sale_type');
})
</script>

<style lang="scss" scoped>
.after-sale-edit {
  box-sizing: border-box;
  position: relative;
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 0.4rem;
    background-color: var(--theme-green);
  }
  .confirm-box {
    background: #FFFFFF;
    border-radius: 8px;
    padding: 0.42rem 0.1rem 0 0.1rem;
    width: 100%;
    height: auto;
    font-size: 12px;
    color: #666666;
    line-height: 1.2;
    text-align: left;
    margin-bottom: 10px;
    .confirm-item {
      display: inline-block;
      vertical-align: top;
      width: calc(100% / 3);
      height: auto;
      text-align: center;
      padding: 0 2px;
      padding-bottom: 10px;
      h3 {
        color: #000000;
        margin-bottom: 7px;
      }
      p {
        min-height: 30px;
      }
    }
  }
  .after-sale-content {
    position: relative;
    z-index: 3;
    background-color: #F4F8FB;
    border-radius: 0.49rem 0.49rem 0 0;
    min-height: 1rem;
    // max-height: calc(100vh - env(safe-area-inset-bottom) - 46px);
    // overflow-y: auto;
    box-sizing: border-box;
    padding: 0.28rem 0.21rem;
  }
  .after-sale-box {
    margin-bottom: 0.21rem;
    background: #FFFFFF;
    border-radius: 0.14rem;
    padding: 0.28rem 20px;
    .title-box {
      font-weight: 600;
      font-size: 0.28rem;
      color: #000000;
      line-height: 1.2;
      text-align: left;
      margin-bottom: 0.28rem;
    }
    &.padding-none {
      padding-left: 0;
      padding-right: 0;
      .title-box {
        padding-left: 20px;
        padding-right: 20px;
      }
    }
  }
}
</style>
