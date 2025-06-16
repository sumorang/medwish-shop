<template>
  <div class="hospital-projects-register-content">
    <div class="com-nav-img-box">
      <img src="@/assets/images/static/hospitalProjectsRegister.jpg" />
    </div>
    <div class="hospital-projects-register-top">
      <div class="hospital-cont">
        <h3 class="hospital-title">ABOUT US</h3>
        <p>
          MedWish.com is dedicated to empowering overseas hospitals by providing one-stop solutions for departmental procurement, including
          <span style="color:#008016">ICU room, general wards, operating rooms, obstetrics and gynecology, laboratories, radiology,</span> and more.
          Currently, MedWish.com has served 1,500 overseas medical institutions, including comprehensive hospitals, specialized hospitals, field
          hospitals, clinics, and others, such as the CMH Hospital in Pakistan, the Rehabilitation Hospital in Thailand, and the Negative Pressure
          Isolation Ward Hospital in Hong Kong. In the next decade, MedWish.com aims to serve 6,000 medical institutions globally, and will have
          after-sales service outlets in 70% of cities worldwide.
        </p>
      </div>
    </div>
    <div class="hospital-projects-register-advantages">
      <div class="hospital-cont">
        <h3 class="hospital-title">OUR ADVANRAGES</h3>
        <div class="advantages-box">
          <div class="advantages-item">
            <h3>One-Stop Shop for Medical Equipment</h3>
            <p>
              MedWish.com is a global B2B marketplace that provides one-stop online shopping, logistics, quality inspection, insurance, payment and
              after-sales service of medical equipment 10,000 + products, factories and 1,500 hospitals.
            </p>
          </div>
          <div class="advantages-item">
            <h3>Financing Services</h3>
            <p>For all the purchasing orders on Medwish.com, we provide two types of financing services, order financing, and project financing.</p>
          </div>
          <div class="advantages-item">
            <h3>New Hospital Projects Services</h3>
            <p>
              At present, Medwish.com serves more than 10,000 clinics and hospitals, and our after-sales service network has covered more than 30
              countries around the world.
            </p>
          </div>
        </div>
        <div class="btn-box">
          <van-button
            color="#438efc"
            class="com-van-btn round freedom"
            type="primary"
            size="large"
            @click="router.push('/hospital-projects-register-form')"
          >
            {{ $t('common.contactUsStr') }}
          </van-button>
        </div>
      </div>
    </div>
    <div class="hospital-projects-register-cases">
      <div class="hospital-cont">
        <h3 class="hospital-title">PROJECT CASES</h3>
        <div class="cases-box">
          <div class="clearfix cases-item">
            <div class="img">
              <img src="@/assets/images/static/cases1.jpg" />
            </div>
            <div class="text-box">
              <h3>New Hospital Turnkey Project In Vietnam</h3>
              <p>
                In 2010,Medwish.com finished this hospital turnkey project in VietnamThis hospital is a big group company,which is very famous in
                Vetnam.It is a high-class general hospital with 350 hospital beds.They wanted to purchase the whole OBGYN room equipment for their
                branch hospital.Medwish.com delivered electric hospital beds,gynecology successfully...
              </p>
            </div>
          </div>
          <div class="clearfix cases-item">
            <div class="img">
              <img src="@/assets/images/static/cases2.jpg" />
            </div>
            <div class="text-box">
              <h3>New Hospital Construction Project in Sri Lankan</h3>
              <p>
                The Sri Lankan Ministry of Health awarded Medwish.com the contract for the design,construction,and equipment of a 600-bed general
                hospital that willl house more than 150 nurses and doctors.There are more than 20,000m2 in the main building and over 10,000m2 in the
                accommodations.Contact Medwish.com for more details and project for you....
              </p>
            </div>
          </div>
          <div class="clearfix cases-item">
            <div class="img">
              <img src="@/assets/images/static/cases3.jpg" />
            </div>
            <div class="text-box">
              <h3>New Healthcare Facility Construction Project of Private Hospitals in Zimbabwe</h3>
              <p>
                Medwish.com played a vital role in the construction of two new hospitals for Zimbabwe.The company provided medical care,trauma
                services to individuals of the destination communities.Contact Medwish.com for more details and project for your Customized Hospital
                Solutions.
              </p>
            </div>
          </div>
          <div class="clearfix cases-item">
            <div class="img">
              <img src="@/assets/images/static/cases4.jpg" />
            </div>
            <div class="text-box">
              <h3>Contact Medwish.com for more details and project for your Customized Hospital</h3>
              <p>
                Solutions.The Medwish.com team was proud to supply the United Arab Emirates with a state-of-the-art medical facility that replaced
                their old one.The 180-bed hospital is able to provide diagnosis,treatment as well as rehabilitation services throughout their...
              </p>
            </div>
          </div>
          <div class="clearfix cases-item">
            <div class="img">
              <img src="@/assets/images/static/cases5.jpg" />
            </div>
            <div class="text-box">
              <h3>50 Units of Manual Hospital Beds Project in Pakistan</h3>
              <p>
                In 2022,we were fortunate to negotiate an order for a public hospital with a Pakistan distributor in early March.We got the demand for
                50 manual hospital beds and 15 electric hospital beds late in October.After restarting from the holiday,Medwish.com worked over time
                to complete the products on time and inspects them before leavling the factory to ensure...
              </p>
            </div>
          </div>
          <div class="clearfix cases-item">
            <div class="img">
              <img src="@/assets/images/static/cases6.jpg" />
            </div>
            <div class="text-box">
              <h3>New Hospital Turnkey Project In Vietnam</h3>
              <p>
                Hospital opened its doors to the public.The 56,000-square-foot facility houses 40 beds for patients recovering from strokes,brain
                injuries,amputations,and other medical conditions.Contact Medwish.com for more details and project for your Customized Hospital
                Solutions.
              </p>
            </div>
          </div>
        </div>
        <div class="btn-box">
          <van-button
            color="#438efc"
            class="com-van-btn round freedom"
            type="primary"
            size="large"
            @click="router.push('/hospital-projects-register-form')"
          >
            {{ $t('common.contactUsStr') }}
          </van-button>
        </div>
      </div>
    </div>
    <div class="hospital-projects-register-video">
      <div class="hospital-cont">
        <h3 class="hospital-title">VIDEO</h3>
        <!-- 轮播 -->
        <HospitalProjectsRegisterSwiper :appStoreWinW="appStore.winW" :bannerList="shop_news_hospital_video || []"></HospitalProjectsRegisterSwiper>
        <div class="video-info">Do you want to build a new hospital? Contact us and we will assist you！</div>
        <div class="btn-box">
          <van-button
            color="#438efc"
            class="com-van-btn round freedom"
            type="primary"
            size="large"
            @click="router.push('/hospital-projects-register-form')"
          >
            {{ $t('common.contactUsStr') }}
          </van-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import HospitalProjectsRegisterSwiper from "./components/hospitalProjectsRegisterSwiper.vue";
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
const router = useRouter();

const { proxy } = getCurrentInstance() as ComponentInternalInstance;
const { shop_news_hospital_video } = toRefs<any>(proxy?.useDict("shop_news_hospital_video"));
</script>

<style lang="scss" scoped>
.hospital-title {
  padding: 10px 0;
  font-size: 40px;
  line-height: 1.2;
  color: #000;
  text-align: center;
  text-transform: uppercase;
}
.hospital-cont {
  width: 1440px;
  max-width: 96%;
  margin: 0 auto;
  box-sizing: border-box;
  padding: 40px 20px 30px;
}
.btn-box {
  text-align: center;
  .com-van-btn {
    min-width: 230px;
  }
}
//
.hospital-projects-register-top {
  background: url(@/assets/images/static/bg_homepage1.jpg) center no-repeat;
  background-size: cover;
  font-size: 16px;
  line-height: 1.4;
  color: #333;
  text-align: center;
  .hospital-cont {
    width: 1050px;
    max-width: 96%;
  }
  p {
    padding: 6px 0;
  }
}
.hospital-projects-register-advantages {
  .advantages-box {
    padding-top: 30px;
    text-align: center;
    font-size: 0;
  }
  .advantages-item {
    display: inline-block;
    vertical-align: top;
    width: 360px;
    max-width: 33%;
    box-sizing: border-box;
    padding: 0 15px 30px;
    font-size: 16px;
    line-height: 1.4;
    color: #333;
    text-align: center;
    h3 {
      font-size: 21px;
      line-height: 1.1;
      color: var(--theme-green);
      margin-bottom: 10px;
      min-height: 47px;
    }
  }
}
@media (max-width: $winW) {
  .hospital-projects-register-advantages {
    .advantages-item {
      width: 100%;
      max-width: 100%;
      h3 {
        min-height: 0;
      }
    }
  }
}
.hospital-projects-register-cases {
  background: #f6f9fc;
  .cases-box {
    padding-top: 20px;
    text-align: center;
    font-size: 0;
  }
  .cases-item {
    display: inline-block;
    vertical-align: top;
    width: 540px;
    max-width: 50%;
    box-sizing: border-box;
    padding: 0 15px 30px;
    font-size: 12px;
    line-height: 1.2;
    color: #333;
    text-align: left;
    h3 {
      font-size: 15px;
      line-height: 1.2;
    }
    .img {
      float: left;
      margin-right: 12px;
      width: 46%;
      height: 185px;
      background-color: #fff;
      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    }
  }
}
@media (max-width: $winW) {
  .hospital-projects-register-cases {
    .cases-item {
      width: 100%;
      max-width: 100%;
      padding-left: 0;
      padding-right: 0;
      .img {
        float: none;
        width: 100%;
        margin: 0;
        margin-bottom: 10px;
        height: auto;
      }
    }
  }
}
.hospital-projects-register-video {
  background: url(@/assets/images/static/bg_homepage1.jpg) center no-repeat;
  background-size: cover;
  .video-info {
    font-size: 24px;
    line-height: 1.1;
    font-weight: bold;
    color: rgb(34, 34, 34);
    text-align: center;
    padding: 40px 0 12px;
  }
}
</style>
