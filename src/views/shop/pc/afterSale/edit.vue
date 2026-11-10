<template>
  <div class="after-sale-pc-edit">
    <div class="after-sale-box">
      <div class="title-box">Order Information</div>
      <div class="order-detail-top">
        <el-row :gutter="0">
          <el-col :span="8">
            <div class="top-box">
              <h3>Order.No</h3>
              <p>{{ dialogStore?.dialogPares?.afterSaleObj?.orderCode || '' }}</p>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="top-box">
              <h3>PI NO.</h3>
              <p>{{ dialogStore?.dialogPares?.afterSaleObj?.piNo || '' }}</p>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="top-box">
              <h3>Create Time</h3>
              <p>{{ dialogStore?.dialogPares?.afterSaleObj?.createTime || '' }}</p>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>
    <div class="after-sale-box">
      <div class="title-box">After-Sale Information</div>
      <div class="com-form-box after-sale-cont">
        <el-form ref="myinfoRef" :model="myInfoForm" :rules="myInfoRules" label-position="top">
          <el-form-item prop="types" label="Type:">
            <el-checkbox-group v-model="myInfoForm.types" size="large">
              <el-checkbox-button v-for="dict in shop_after_sale_type" :key="dict.value" :label="dict?.value">
                {{ dict?.label }}
              </el-checkbox-button>
            </el-checkbox-group>
          </el-form-item>
          <!--  -->
          <el-form-item prop="orderItemIds" label="Products:">
            <el-select v-model="myInfoForm.orderItemIds" multiple placeholder=" " size="large" style="width: 100%">
              <el-option
                v-for="item in dialogStore?.dialogPares?.afterSaleObj?.orderItems || []"
                :key="item?.orderItemId"
                :label="item?.productModel"
                :value="item.orderItemId"
              />
            </el-select>
          </el-form-item>
          <el-form-item prop="nameplateUrls" label="Product Label:">
            <imageUpload v-model="myInfoForm.nameplateUrls" :limit="9" :fileSize="30" />
          </el-form-item>
          <el-form-item prop="underWarrantyStatus" label="During Warranty Period:">
            <el-switch v-model="myInfoForm.underWarrantyStatus" size="large" />
          </el-form-item>
          <el-form-item prop="descriptionUrls" label="Upload pic:">
            <imageUpload v-model="myInfoForm.descriptionUrls" :limit="9" :fileSize="30" />
          </el-form-item>
          <el-form-item prop="descriptionContent" label="Product Problem Description:">
            <el-input v-model="myInfoForm.descriptionContent" :rows="3" type="textarea" show-word-limit maxlength="1000" />
          </el-form-item>
          <el-form-item prop="contactNation" label="Nation:">
            <el-select v-model="myInfoForm.contactNation" size="large" filterable clearable placeholder=" " style="width: 100%">
              <el-option v-for="item in flagIconList" :key="item.countryId" :label="item.countryEnglishName" :value="item.countryEnglishName">
                <span class="flag-icon" :class="'flag-icon-' + item?.countryDomainName?.toLowerCase()"></span> {{ item?.countryEnglishName }}
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item prop="contactCity" label="Regional/City:">
            <el-input v-model="myInfoForm.contactCity" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
          </el-form-item>
          <el-form-item prop="contactAddress" label="Consignee Address:">
            <el-input v-model="myInfoForm.contactAddress" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
          </el-form-item>
          <el-form-item prop="contactName" label="Contact Name:">
            <el-input v-model="myInfoForm.contactName" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
          </el-form-item>
          <el-form-item prop="contactPhone" label="Contact Number:">
            <el-input
              v-model="myInfoForm.contactPhone"
              type="text"
              size="large"
              auto-complete="off"
              placeholder="Please add a prefix to your phone number. ps:(+86)189xxxxxxxx"
            ></el-input>
          </el-form-item>
        </el-form>
      </div>
    </div>
    <div class="btn-box sale-btn-box">
      <van-button class="com-van-btn round-four freedom" type="primary" size="large" plain @click.prevent="dialogStore?.closeDialog()">
        {{ proxy?.$commonTitObj?.common?.cancelText || '' }}
      </van-button>
      <van-button class="com-van-btn round-four freedom" type="primary" size="large" @click.prevent="fnSave">
        {{ proxy?.$commonTitObj?.common?.saveText || '' }}
      </van-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import { getFlagIconData } from '@/api/shop/flagIcon'
import { afterSaleAdd } from '@/api/shop/common';
import { FlagIconInfo } from '@/api/types';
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
const { shop_after_sale_type } = toRefs<any>(proxy?.useDict('shop_after_sale_type'));
//
const myInfoForm = ref({
  types: [],
  orderItemIds: [],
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
  contactNation: [{ required: true, trigger: 'change', message: proxy?.$commonTitObj?.common?.selectHint || '' }],
  descriptionContent: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  contactCity: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  contactAddress: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  contactPhone: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  contactName: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
};
// 下拉框
// 所有国家list
const flagIconList = ref<FlagIconInfo[]>([]);
  const fnGetFlagIconData = async () => {
  const { data } = await getFlagIconData();
  flagIconList.value = data || [];
}
// 保存
const myinfoRef = ref();
const fnSave = () => {
  myinfoRef.value?.validate(async (valid: boolean) => {
    if(valid) {
      Toast.loading({
        className: 'hierarchy',
        duration: 0,
        forbidClick: true,
        // message: "loading...",
      });
      afterSaleAdd({
        ...myInfoForm.value,
        types: myInfoForm.value?.types.join(','),
        orderItemIds: myInfoForm.value?.orderItemIds.join(','),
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
    }
  });
}

onMounted(() => {
  fnGetFlagIconData();
})
</script>

<style lang="scss" scoped>
.after-sale-pc-edit {
  box-sizing: border-box;
  padding: 0 20px 25px;
  .after-sale-box {
    box-sizing: border-box;
    padding-top: 22px;
    padding-bottom: 10px;
    .title-box {
      box-sizing: border-box;
      padding: 3px 0;
      padding-left: 14px;
      font-weight: 600;
      font-size: 18px;
      color: #000000;
      line-height: 21px;
      position: relative;
      margin-bottom: 16px;
      &::before {
        content: "";
        display: block;
        position: absolute;
        top: 0;
        left: 0;
        width: 5px;
        height: 28px;
        background-color: var(--theme-green);
      }
    }
  }
}
:deep.after-sale-cont {
  .el-checkbox-button {
    margin-right: 9px;
    margin-bottom: 9px;
    .el-checkbox-button__inner {
      border: 1px solid #999999;
      border-radius: 5px;
      color: #666666;
    }
    &:hover {
      .el-checkbox-button__inner {
        border-color: var(--theme-green);
        color: var(--theme-green);
      }
    }
    &.is-checked {
      .el-checkbox-button__inner {
        border-color: var(--theme-green);
        background-color: var(--theme-green);
        color: #fff;
      }
    }
  }
  .el-switch {
    --el-switch-on-color: var(--theme-green);
  }
}
.sale-btn-box {
  margin-top: 10px;
  text-align: right;
  font-size: 0;
  .com-van-btn {
    min-width: 180px;
    margin-right: 10px;
    &:last-child {
      margin-right: 0;
    }
  }
}
.order-detail-top {
  padding: 24px 0;
  background: #F6F6F6;
  font-size: 16px;
  color: #000000;
  line-height: 18px;
  text-align: center;
  .top-box {
    box-sizing: border-box;
    padding: 0 5px;
  }
  h3 {
    font-size: 16px;
    color: #666666;
    line-height: 18px;
    text-align: center;
    margin-bottom: 14px;
  }
}
</style>
