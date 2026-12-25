<template>
  <div class="start-cont">
    <div class="start-box">
      <div class="start-left">
        <div class="box">
          <h6 style="font-style: italic;">Make Medical Care</h6>
          <div class="eas">
            <h3 style="font-style: italic; font-weight: bold;">Easier.</h3>
          </div>
          <p style="font-size: 0.6em;"><br /></p>
          <p>
            <el-icon><Bottom /></el-icon>
          </p>
          <p style="font-size: 0.6em;"><br /></p>
          <div class="eas big">
            <h3 style="font-weight: bold;">MedWish.com 3.0</h3>
          </div>
          <h5>让医疗更简单</h5>
          <p style="font-size: 1.6em;"><br /></p>
          <p style="font-style: italic; font-size: 0.5em;display: flex;justify-content: flex-start;align-items: center;color: #008016;">
            <el-icon><Timer /></el-icon> 2024.08.16 11:28
          </p>
          <div class="btn" @click="router.push('/index')">
            Officially Launch<el-icon><ArrowRightBold /></el-icon>
          </div>
        </div>
      </div>
      <div class="start-right">
        <img src="@/assets/images/zanshi/right.png" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter();
</script>

<style lang="scss" scoped>
.start-cont {
  width: 100vw;
  min-height: 100vh;
  height: auto;
  background: radial-gradient(circle, #F2FBF6 50%, #C8FADD 200%);
  position: relative;
  font-size: calc(100vw / 19.2);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  .start-box {
    position: relative;
    overflow: hidden;
    padding: 1em 0 1.6em 0;
  }
  .start-left {
    float: left;
    max-width: 40%;
    margin-left: 12.5%;
    // margin-top: 1.86em;
    // margin-bottom: 1em;
    // margin-top: 0.5em;
    // margin-bottom: 0.8em;
    .box {
      font-size: 0.64em;
      line-height: 1.2;
      color: #000;
      text-align: left;
      h5 {
        font-size: 0.68em;
        line-height: 1.5;
      }
    }
    .eas {
      position: relative;
      z-index: 1;
      * {
        position: relative;
        z-index: 3;
      }
      &::before {
        content: "";
        position: absolute;
        z-index: 0;
        bottom: 0;
        left: 0.5em;
        width: 3.5em;
        height: 0.5em;
        background: linear-gradient( 90deg, #0DE3AC 0%, #98E05F 100%);
      }
      &.big {
        &::before {
          width: 8.6em;
        }
      }
    }
    .btn {
      cursor: pointer;
      display: inline-flex;
      justify-content: center;
      align-items: center;
      background: rgba(6,192,111,0.47);
      border-radius: 5em;
      font-weight: 600;
      font-size: 0.43em;
      line-height: 2.3;
      color: #008016;
      text-align: left;
      padding: 0 1em 0 1.3em;
      i {
        margin-left: 3.8em;
      }
    }
  }
  .start-right {
    position: absolute;
    bottom: -1em;
    right: 0;
    width: 60%;
    img {
      width: 100%;
    }
  }
}
</style>
