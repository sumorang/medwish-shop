<template>
  <!-- 城市合作伙伴 -->
  <NavBarView :title="$t('static.cityPartnerStr')"></NavBarView>
  <div class="city-partner-top">
    <div class="com-content top-content">
      <h3>Global City Partners Recruitment</h3>
      <p v-if="appStore.winW > $winW">
        CP is the City Partner who represents Medwish.com to sale and service hospital<br />
        equipment for the local clients and hospitals.
      </p>
      <p v-else>CP is the City Partner who represents Medwish.com to sale and service hospital equipment for the local clients and hospitals.</p>
      <div class="btn-cont">
        <div class="cursor btn-item plain" @click="router.push('/financing-services-form')">Apply Now</div>
      </div>
    </div>
  </div>
  <div class="city-partner-video">
    <div class="com-content">
      <iframe
        src="https://www.youtube.com/embed/HzgkEevcBwU"
        title="YouTube video player"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      ></iframe>
    </div>
  </div>
  <div class="city-partner-map">
    <div class="com-content">
      <div class="map-title">Find Your City Partner</div>
      <div class="img-box">
        <img src="@/assets/images/static/map.png" />
      </div>
    </div>
  </div>
  <div class="city-partner-bottom">
    <div class="com-content">
      <div class="clearfix bottom-item">
        <div class="left-box">
          <h3>What's the requirements?</h3>
          <p>1.Customer Nature: Distributor</p>
          <p>2.Minimum 2-year experienced in medical import-export industry</p>
          <p>3.A team, including salespersons, engineers, and technicians</p>
        </div>
        <div class="right-box">
          <img src="@/assets/images/static/requirement.jpg" />
        </div>
      </div>
      <div class="clearfix bottom-item">
        <div class="left-box">
          <img src="@/assets/images/static/banner_cp_business.jpg" />
        </div>
        <div class="right-box">
          <h3>What's benefit the “CP” can enjoy?</h3>
          <p>1.Exhibition support</p>
          <p>2.Financing services support</p>
          <p>3.After-sales service bonus</p>
          <p>4.Customer resources</p>
          <p>5.Hundreds of professional suppliers</p>
          <p>6.Training support</p>
          <p>7.Online promot</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import NavBarView from "@/views/common/wrap/navBar.vue";
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
const appStore = useAppStore();
const userStore = useUserStore();
const router = useRouter();
</script>

<style lang="scss" scoped>
.city-partner-top {
  padding: 30px 15px;
  background: url(@/assets/images/static/banner_cp_background.jpg) center no-repeat;
  background-size: cover;
  font-size: 24px;
  line-height: 1.1;
  color: #fff;
  text-align: left;
  h3 {
    font-size: 32px;
    font-weight: bold;
    line-height: 1.2;
    color: #fff;
    margin-top: 10px;
    margin-bottom: 5px;
  }
  p {
    padding: 6px 0;
    font-size: 18px;
    line-height: 1.1;
    color: #fff;
  }
  .btn-cont {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin: 0 auto;
    padding-bottom: 10px;

    .btn-item {
      margin-top: 10px;
      width: 154px;
      height: 68px;
      box-sizing: border-box;
      padding: 20px;
      border: 2px solid #eb4427;
      background-color: #eb4427;
      font-size: 20px;
      line-height: 24px;
      color: #fff;
      text-align: center;
      border-radius: 8px;

      &.plain {
        background-color: transparent;
        border-color: #fff;
      }
    }
  }
}
.city-partner-video {
  padding: 20px 15px;
  background: url(@/assets/images/static/bg_homepage1.jpg) center no-repeat;
  background-size: cover;
  iframe {
    display: block;
    margin: 0 auto;
    max-width: 100%;
    width: 100%;
    height: 320px;
  }
}
.city-partner-map {
  background-color: #bdd1e2;
  padding: 40px 15px 20px;
  .map-title {
    font-size: 24px;
    line-height: 1.2;
    color: #000;
    text-align: center;
    padding-bottom: 10px;
    position: relative;
    &::after {
      content: "";
      display: block;
      position: absolute;
      left: 50%;
      bottom: 0;
      margin-left: -25px;
      width: 50px;
      height: 2px;
      background-color: #000;
    }
  }
  .img-box {
    padding-top: 10px;
  }
  img {
    width: 100%;
    height: auto;
  }
}
.city-partner-bottom {
  padding: 20px 15px 0;
  background-color: #fff;
  font-size: 12px;
  line-height: 1.2;
  color: #000;
  text-align: left;
  .bottom-item {
    padding-bottom: 20px;
    h3 {
      padding: 20px 0 10px;
      font-size: 20px;
      font-weight: bold;
    }
    p {
      padding: 2px 0;
      &:last-child {
        margin-bottom: 10px;
      }
    }
    img {
      width: 100%;
      height: auto;
    }
    .left-box,
    .right-box {
      width: 100%;
    }
  }
}

@media (min-width: $winW) {
  .com-content {
    width: 1440px;
    max-width: calc(100% - 40px);
    margin: 0 auto;
  }
  .city-partner-top {
    padding: 70px 15px;
    h3 {
      font-size: 42px;
      margin-top: 20px;
      margin-bottom: 10px;
    }
    p {
      font-size: 24px;
    }
    .btn-cont {
      flex-direction: row;
      justify-content: flex-start;
      .btn-item {
        margin-top: 30px;
        margin-left: 0;
        margin-right: 20px;
      }
    }
  }
  .city-partner-video {
    padding: 40px 15px;
    iframe {
      width: 960px;
      height: 540px;
    }
  }
  .city-partner-bottom {
    padding: 40px 15px 0;
    font-size: 24px;
    .bottom-item {
      padding-bottom: 40px;
      h3 {
        font-size: 32px;
      }
      p {
        &:last-child {
          margin-bottom: 0;
        }
      }
      .left-box {
        float: left;
        width: calc(50% - 13px);
      }
      .right-box {
        float: right;
        width: calc(50% - 13px);
      }
    }
  }
}
</style>
