<template>
  <!-- 断网情况 -->
  <div class="noInternet">
    <img src="@/assets/images/icon_connection@2x.png" />
    <h5>Oops, No Internet Found!</h5>
    <p>There is a connection error. Please check your <br />connection and try again</p>
  </div>
</template>

<style lang="scss" scoped>
.noInternet {
  box-sizing: border-box;
  padding-top: 3rem;
  padding-bottom: 20px;
  font-size: 12px;
  color: #666666;
  line-height: 1.6;
  text-align: center;
  img {
    display: block;
    width: 62%;
    margin: 0 auto;
    margin-bottom: 33px;
  }
  h5 {
    font-size: 21px;
    line-height: 1.3;
    margin-bottom: 8px;
  }
}
@media (min-width: $winW) {
  .noInternet {
    width: 1200px;
    max-width: 96%;
    margin: 0 auto;
    padding-top: 80px;
    padding-bottom: 120px;
  }
}
</style>
