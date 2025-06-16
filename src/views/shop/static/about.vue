<template>
  <div class="com-static-box">
    <NavBarView :title="$t('static.aboutMedWishStr')"></NavBarView>
    <div class="pages-about-content">
      <div class="top-image-cont">
        <img src="@/assets/images/static/about.jpg" alt="medical equipment supplier" title="medical equipment supplier" />
      </div>
      <div class="pages-about-cont">
        <div class="top-card-cont">
          <div class="top-card-box">
            <div class="icon">
              <i class="transition-3 icon-shop icon-shop-entangle"></i>
            </div>
            <h3>Our Vision</h3>
            <p>Be a health ambassador</p>
          </div>
          <div class="top-card-box">
            <div class="icon">
              <i class="transition-3 icon-shop icon-shop-medal"></i>
            </div>
            <h3>Our Mission</h3>
            <p>Make Medical Care Easier</p>
          </div>
        </div>
        <div class="center-cont">
          <h3 style="cursor: pointer;" @click="fnOenLink">About MedWish.com</h3>
          <h5>
            Medwish.com provides one-stop solution for hospitals worldwide, including a full range of solutions for products, logistics, payments,
            financing, construction, and after-sales support.Become the world's most valuable medical industry platform and realize our dream of
            "making medical care easier"!
          </h5>
          <div style="text-align: center;">
            <div class="center-box">
              <div class="icon">
                <i class="transition-3 icon-shop icon-shop-earth"></i>
              </div>
              <h3>150+</h3>
              <p>Countries</p>
            </div>
            <div class="center-box">
              <div class="icon">
                <i class="transition-3 icon-shop icon-shop-cross"></i>
              </div>
              <h3>2500+</h3>
              <p>Hospitals</p>
            </div>
            <div class="center-box">
              <div class="icon">
                <i class="transition-3 icon-shop icon-shop-ubox"></i>
              </div>
              <h3>10k+</h3>
              <p>SKUs</p>
            </div>
          </div>
        </div>
        <div class="bottom-cont">
          <h3>Our Values and Behaviors</h3>
          <div style="text-align: center;">
            <div class="com-column-box">
              <div class="bottom-box">
                <div class="top-box-cont">
                  <h3>Customer Focus, <br />People Oriented</h3>
                  <!-- <p>
                    Based on the position of the company, the team and the individual, clearly identify the corresponding internal and external
                    customers, and always stand together with the customers, "hand in hand, go forward", to be the health ambassador to make medical
                    care easier.
                  </p> -->
                  <p>
                    We identify and align with customers, partnering with clients to make medical care easier. Customer-centricity drives every
                    process to deliver exceptional experiences. Through open, inclusive engagement with clients, colleagues, and partners, we advance
                    shared goals with mutual respect.
                  </p>
                </div>
                <div class="bom-box-cont">
                  <img src="@/assets/images/static/aboutjpg1.png" alt="" />
                </div>
                <div class="bom-box-cont-fixed">
                  <img src="@/assets/images/static/aboutjpg1.png" alt="" />
                </div>
              </div>
              <div class="bottom-box">
                <div class="top-box-cont">
                  <h3>Being Honest <br />and Trust</h3>
                  <!-- <p>
                    We maintain openness internally and respect our peers externally, treating customers with integrity. Taking mutual benefit and
                    win-win cooperation to support the creation of a positive medical ecosystem.
                  </p> -->
                  <p>
                    Internally, we encourage open collaboration and shared ideas ,and maintain candid yet respectful dialogue. Foster
                    cross-departmental trust and goal-driven collaboration. Externally, We engage peers with respect, serve customers with integrity,
                    and champion win-win partnerships to build a positive medical ecosystem.
                  </p>
                </div>
                <div class="bom-box-cont">
                  <img src="@/assets/images/static/aboutjpg2.jpg" alt="" />
                </div>
                <div class="bom-box-cont-fixed">
                  <img src="@/assets/images/static/aboutjpg2.jpg" alt="" />
                </div>
              </div>
            </div>
            <div class="com-column-box">
              <div class="bottom-box">
                <div class="top-box-cont">
                  <h3>Being Innovative <br />and Agile</h3>
                  <!-- <p>
                    We are committed to technological innovation, organizational innovation, and business model exploration, continuously improving
                    our competitiveness to adapt to the rapidly changing market environment.
                  </p> -->
                  <p>
                    Drive innovation in technology, organization, and business models to sustain competitive excellence in dynamic markets. Embrace
                    uncertainty with optimism, transforming change into opportunity. Explore possibilities, learn continuously, and pursue optimal
                    solutions across broader horizons.
                  </p>
                </div>
                <div class="bom-box-cont">
                  <img src="@/assets/images/static/aboutjpg3.jpg" alt="" />
                </div>
                <div class="bom-box-cont-fixed">
                  <img src="@/assets/images/static/aboutjpg3.jpg" alt="" />
                </div>
              </div>
              <div class="bottom-box">
                <div class="top-box-cont">
                  <h3>Proactive and <br />Accountable</h3>
                  <!-- <p>
                    We possess a sense of initiative and curiosity in our work, with positive and optimistic attitude, keep continuously improvement
                    to enhance overall organizational effectiveness.
                  </p> -->
                  <p>
                    We pursue growth with curiosity and optimism, elevating both individual capabilities and collective performance. Grounding actions
                    in reality, Result-oriented, responsible for work, do not escape from problems, have the courage to face and solve, and complete
                    each task with quality and quantity.
                  </p>
                </div>
                <div class="bom-box-cont">
                  <img src="@/assets/images/static/aboutjpg4.jpg" alt="" />
                </div>
                <div class="bom-box-cont-fixed">
                  <img src="@/assets/images/static/aboutjpg4.jpg" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import NavBarView from "@/views/common/wrap/navBar.vue";
const router = useRouter();
//
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
const { cmef_sample_book } = toRefs<any>(proxy?.useDict("cmef_sample_book"));
//
const fnOenLink = () => {
  if(cmef_sample_book.value && cmef_sample_book.value?.length > 0 && cmef_sample_book.value[0]?.label) {
    window.open(cmef_sample_book.value[0]?.label)
  }
}
</script>

<style lang="scss" scoped>
:deep.pages-about-content {
  background: rgba(250, 250, 250, 0.5);
  .top-image-cont {
    width: 100%;
    img {
      width: 100%;
      height: auto;
      display: block;
    }
  }
  .pages-about-cont {
    width: 1200px;
    margin: 0 auto;
  }
  .top-card-cont {
    text-align: center;
    margin-top: -95px;
    .top-card-box {
      display: inline-block;
      vertical-align: top;
      margin: 0 15px;
      margin-bottom: 20px;
      width: 391px;
      height: 190px;
      overflow: hidden;
      background: #FFFFFF;
      box-shadow: 0px 13px 19px 0px rgba(0,0,0,0.1);
      box-sizing: border-box;
      padding: 35px 40px;
      .icon {
        width: 100%;
        text-align: left;
        i {
          font-size: 48px;
          color: var(--theme-green);
        }
      }
      h3 {
        margin-top: 10px;
        font-weight: 900;
        font-size: 24px;
        color: #252B42;
        line-height: 1.34;
        text-align: left;
        text-transform: capitalize;
      }
      p {
        margin-top: 10px;
        font-weight: 500;
        font-size: 20px;
        color: #737373;
        line-height: 1.1;
        text-align: left;
        text-transform: capitalize;
      }
    }
  }
  .center-cont {
    padding: 80px 0;
    &>h3 {
      margin-bottom: 12px;
      font-weight: 900;
      font-size: 36px;
      color: #252B42;
      line-height: 1.58;
      text-align: center;
    }
    &>h5 {
      width: 73%;
      margin: 0 auto;
      margin-bottom: 37px;
      font-weight: 500;
      font-size: 14px;
      color: #737373;
      line-height: 1.72;
      text-align: center;
    }
    .center-box {
      display: inline-block;
      vertical-align: top;
      margin: 0 18px;
      margin-top: 20px;
      box-sizing: border-box;
      padding: 30px 10px;
      width: 331px;
      height: 209px;
      overflow: hidden;
      background: #FFFFFF;
      box-shadow: 0px 5px 10px rgba(0, 0, 0, 0.05);
      .icon {
        width: 100%;
        text-align: center;
        i {
          font-size: 48px;
          color: var(--theme-green);
        }
      }
      h3 {
        margin-top: 10px;
        font-weight: 900;
        font-size: 40px;
        color: #252B42;
        line-height: 1.43;
        text-align: center;
      }
      p {
        margin-top: 10px;
        font-weight: bold;
        font-size: 16px;
        color: #737373;
        line-height: 1.5;
        text-align: center;
      }
    }
  }
  .bottom-cont {
    padding: 28px 0 132px 0;
    &>h3 {
      margin-bottom: 4px;
      font-weight: 900;
      font-size: 36px;
      color: #252B42;
      line-height: 1.58;
      text-align: center;
    }
    .com-column-box {
      display: inline-block;
      vertical-align: top;
    }
    .bottom-box {
      display: inline-block;
      vertical-align: top;
      margin: 0 22.5px;
      margin-top: 20px;
      width: 232px;
      height: auto;
      overflow: hidden;
      background: #FFFFFF;
      box-shadow: 0px 5px 10px rgba(0, 0, 0, 0.05);
      .top-box-cont {
        width: 100%;
        height: 290px;
        overflow: hidden;
        box-sizing: border-box;
        padding: 30px 23px 0 30px;
        h3 {
          margin-bottom: 15px;
          font-weight: bold;
          font-size: 16px;
          color: #252B42;
          line-height: 1.5;
          text-align: left;
        }
        p {
          font-weight: 400;
          font-size: 12px;
          color: #737373;
          line-height: 1.3;
          text-align: left;
        }
      }
      .bom-box-cont,
      .bom-box-cont-fixed {
        background-color: #dbe2d0;
        width: 100%;
        height: 138px;
        overflow: hidden;
        img {
          width: 100%;
          height: auto;
          display: block;
        }
      }
      .bom-box-cont-fixed {
        display: none;
      }
    }
  }
}
@media (max-width: 1200px) {
  :deep.pages-about-content {
    .pages-about-cont {
      width: 100%;
    }
  }
}
@media (max-width: 850px) {
  :deep.pages-about-content {
    .top-card-cont {
      margin-top: 60px;
      .top-card-box {
        width: calc(100% - 96px);
      }
    }
    .center-cont>h5 {
      width: 90%;
    }
  }
}
@media (max-width: 1120px) {
  :deep.pages-about-content {
    .bottom-cont {
      padding-left: 22.5px;
      padding-right: 22.5px;
    }
    .bottom-cont .com-column-box {
      display: flex;
    }
    .bottom-cont .bottom-box {
      flex: 1;
      width: 100%;
      position: relative;
      .top-box-cont {
        height: auto;
        padding-bottom: 38px;
      }
      .bom-box-cont,
      .bom-box-cont-fixed {
        width: 100%;
        height: auto;
      }
      .bom-box-cont {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        width: 100%;
      }
      .bom-box-cont-fixed {
        display: block;
        opacity: 0;
      }
    }
  }
}
@media (max-width: $winW) {
  :deep.pages-about-content {
    .top-image-cont {
      display: none !important;
    }
    .center-cont .center-box {
      width: calc(100% - 64px);
      margin-left: 15px;
      margin-right: 15px;
    }
    .top-card-cont {
      margin-top: 0;
      padding-top: 2.8rem;
      padding-bottom: 0.3rem;
      background-image: url("@/assets/images/static/aboutWrap.png");
      background-position: top center;
      background-size: 100% auto;
      background-repeat: no-repeat;
      .top-card-box {
        padding: 26px 20px;
        height: auto;
      }
    }
    .top-card-cont .top-card-box h3 {
      font-size: 22px;
    }
    .top-card-cont .top-card-box p {
      font-size: 16px;
    }
    .center-cont {
      padding: 40px 0;
      h3 {
        font-size: 22px;
      }
      p {
        font-size: 14px;
      }
    }
    .center-cont > h5 {
      margin-bottom: 10px;
    }
    .bottom-cont {
      padding-top: 10px;
      padding-bottom: 40px;
      h3 {
        font-size: 22px;
      }
    }

  }
}
@media (max-width: 600px) {
  :deep.pages-about-content {
    .bottom-cont {
      padding-left: 0;
      padding-right: 0;
    }
    .bottom-cont .com-column-box {
      display: block;
    }
    .bottom-cont .bottom-box {
      width: calc(100% - 64px);
      margin-left: 15px;
      margin-right: 15px;
    }
  }
}
</style>
