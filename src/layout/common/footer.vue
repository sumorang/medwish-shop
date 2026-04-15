<template>
  <!-- pc端尾部 -->
  <div class="clearfix footer-box">
    <div class="footer-cont">
      <div class="clearfix footer-nav-box">
        <div class="footer-nav-item">
          <div class="title-box">Medwish.com Project Services</div>
          <div class="cursor transition-3 link-box" @click="router.push('/financing-services')">Medwish.com Financing Services</div>
          <template v-for="dict in shop_article_type" :key="dict?.value">
            <div class="cursor transition-3 link-box" @click="fnNewsNavClick(dict)" v-if="!(dict?.elTagClass == 'two')">
              {{ dict?.label }}
            </div>
          </template>
        </div>
        <div class="footer-nav-item">
          <div class="title-box">Buy on Medwish.com</div>
          <router-link to="/profiles-add" target="_blank" class="cursor transition-3 link-box">Register</router-link>
          <div class="cursor transition-3 link-box" @click="router.push('/privacy-policy')">Privacy Policy</div>
          <div class="cursor transition-3 link-box" @click="router.push('/transaction-rules')">Transaction Rules</div>
          <div class="cursor transition-3 link-box" @click="router.push('/certifications')">Certifications</div>
          <div class="cursor transition-3 link-box" @click="router.push('/shipping-policy')">Shipping Policy</div>
        </div>
        <div class="footer-nav-item">
          <div class="title-box">Platform Information</div>
          <div class="cursor transition-3 link-box" @click="router.push('/about-medwish')">About Medwish.com</div>
          <div class="cursor transition-3 link-box" @click="router.push('/contact-us')">Contact Us</div>
          <div class="cursor transition-3 link-box" @click="router.push('/pntellectual-property-policy')">Intellectual Property Policy</div>
          <div class="cursor transition-3 link-box" @click="router.push('/logistics-terms')">Logistics Terms</div>
          <div class="cursor transition-3 link-box" @click="router.push('/terms-and-conditions')">Terms & Conditions</div>
          <div class="cursor transition-3 link-box" @click="router.push('/return-and-refund-policy')">Return and Refund Policy</div>
        </div>
      </div>
      <div class="submit-box">
        <div class="title-box">Get social</div>
        <div class="clearfix social-box">
          <div class="social-btn" @click="fnGoUrl(proxy?.comLinkOutObj[2]?.dictValue)">
            <i class="icon-shop icon-shop-bot-f"></i>
          </div>
          <div class="social-btn" @click="fnGoUrl(proxy?.comLinkOutObj[3]?.dictValue)">
            <i class="icon-shop icon-shop-bot-photo"></i>
          </div>
          <div class="social-btn" @click="fnGoUrl(proxy?.comLinkOutObj[4]?.dictValue)">
            <i class="icon-shop icon-shop-bot-x"></i>
          </div>
          <div class="social-btn" @click="fnGoUrl(proxy?.comLinkOutObj[5]?.dictValue)">
            <i class="icon-shop icon-shop-bot-in"></i>
          </div>
          <div class="social-btn" @click="fnGoUrl(proxy?.comLinkOutObj[6]?.dictValue)">
            <i class="icon-shop icon-shop-bot-video"></i>
          </div>
        </div>
        <div class="title-box">we accept</div>
        <div class="btn-img">
          <img src="@/assets/images/pc/bot-pay.png" />
        </div>
      </div>
      <div style="clear: both; padding-top: 36px;"></div>
      <el-divider></el-divider>
      <div class="footer-text">
        <span class="footer-text-img">
          <img src="@/assets/images/pc/logoLogin.png" />
        </span>
        © 2018 - 2024 Medwish.com. All rights reserved.
        <div class="footer-dropdown-btn">
          <el-dropdown>
            <span class="el-dropdown-link">
              English
              <el-icon class="el-icon--right">
                <arrow-down />
              </el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item>English</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter();
//
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
const { shop_article_type } = toRefs<any>(proxy?.useDict("shop_article_type"));
// 文章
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
  }
}
// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}
</script>

<style scoped lang="scss">
.footer-box {
  background-color: #F9F9F9;
  box-sizing: border-box;
  padding: 36px 0 15px;
  .footer-cont {
    width: 1266px;
    max-width: 96%;
    margin: 0 auto;
  }
  .footer-nav-box {
    float: left;
    width: calc(100% - 180px);
  }
  .title-box {
    cursor: pointer;
    font-weight: bold;
    font-size: 14px;
    color: #000000;
    line-height: 20px;
    margin-bottom: 8px;
    text-transform: capitalize;
    word-break: break-all;
  }
  .submit-box {
    float: right;
    // width: 593px;
    width: 168px;
    .title-box {
      margin-bottom: 12px;
    }
  }
  .footer-nav-item {
    float: left;
    // min-width: 114px;
    width: 30%;
    box-sizing: border-box;
    padding-right: 30px;
    height: auto;
    // margin-right: 50px;
    font-size: 12px;
    color: rgba(0,0,0,0.6);
    line-height: 20px;
    text-align: left;
    &:first-child {
      width: 40%;
    }
    &:last-child {
      margin-right: 0;
    }
    .link-box {
      text-transform: capitalize;
      margin-bottom: 4px;
      font-size: 14px;
      color: rgba(0,0,0,0.6);
      line-height: 20px;
      text-align: left;
      &:hover {
        color: var(--theme-green);
        font-size: 14px;
        margin-left: -10px;
      }
    }
  }
  .footer-text {
    clear: both;
    font-size: 12px;
    color: rgba(0,0,0,0.6);
    line-height: 36px;
    text-align: left;
  }
}
.social-box {
  padding-bottom: 20px;
  .social-btn {
    cursor: pointer;
    float: left;
    width: 24px;
    height: 24px;
    background: #1890FF;
    overflow: hidden;
    margin-right: 10px;
    margin-bottom: 10px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    i {
      font-size: 18px;
      color: #fff;
    }
    &:last-child {
      margin-right: 0;
    }
  }
}
.btn-img {
  img {
    width: 100%;
  }
}
.footer-text-img {
  display: block;
  float: left;
  width: 190px;
  img {
    width: 100%;
  }
}
:deep.footer-dropdown-btn {
  float: right;
  height: 32px;
  box-sizing: border-box;
  border-radius: 4px;
  border: 1px solid var(--theme-green);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 10px;
  .el-dropdown .el-dropdown-link {
    color: var(--theme-green) !important;
  }
}
</style>
