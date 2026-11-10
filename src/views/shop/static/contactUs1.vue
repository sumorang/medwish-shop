<template>
  <div class="com-static-box">
    <NavBarView title="Contact Us"></NavBarView>
    <div class="com-pages-about">
      <div class="ino-need-help-wrap  ">
        <div class="ty-wysiwyg-content" data-ca-live-editor-object-id="0" data-ca-live-editor-object-type="">
          <ul class="ino-help-buttons">
            <li class="li-1"><span>Need Help?</span>Talk to our Experts!</li>
            <li class="li-2"><a href="tel:008613073336659">Give Us A Call</a></li>
            <li class="li-3"><a href="mailto:info@medwish.com">info@medwish.com</a></li>
            <!-- 外链 -->
            <li class="li-5"><a @click="router.push('/financing-services')">Financial Service</a></li>
          </ul>
        </div>
      </div>
      <div class="contact-main-content">
        <div class="cont left">
          <div><br /></div>
          <h2>Contact Us</h2>
          <!-- <div><br></div> -->
          <table style="font-size:18px;">
            <tbody>
              <!-- <tr>
                <td><br></td>
                <td><br></td>
              </tr> -->
              <tr>
                <td><strong>Email：</strong></td>
                <td @click="fnEmailOpen('info@medwish.com')">
                  <strong><a class="com-pages-link">info@medwish.com</a></strong>
                </td>
              </tr>
              <tr>
                <td><strong>Skype：</strong></td>
                <td><strong>vivianqian1991</strong></td>
              </tr>
              <tr>
                <td><strong>WhatsApp:</strong></td>
                <td><strong>+8613073336659</strong></td>
              </tr>
              <tr>
                <td><strong>Tel：</strong></td>
                <td>
                  <strong>
                    <a class="com-pages-link" href="tel:+862013073336659" title="+86 13073336659">0086 13073336659</a> /
                    <a class="com-pages-link" href="tel:008651256382825" title="0086-512-56382825">0086-512-56382825</a>&nbsp;
                  </strong>
                </td>
              </tr>
              <tr>
                <td><strong>Working hours：</strong></td>
                <td><strong>9 am &mdash; 6 pm Monday to Friday</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <!-- 表单 -->
        <div class="cont right message-form-cont">
          <MessageForm v-if="appStore.winW > proxy?.$winW" :key="refreshMessageFormPcIndex" @refreshMessageForm="refreshMessageForm"></MessageForm>
          <MessageFormWrap v-else :key="refreshMessageFormIndex" @refreshMessageForm="refreshMessageForm"></MessageFormWrap>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import NavBarView from "@/views/common/wrap/navBar.vue";
import MessageForm from './components/messageForm.vue';
import MessageFormWrap from './components/messageFormWrap.vue';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
const appStore = useAppStore();
const userStore = useUserStore();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

const refreshMessageFormIndex = ref(0);
const refreshMessageFormPcIndex = ref(0);
const refreshMessageForm = () => {
  refreshMessageFormIndex.value++;
  refreshMessageFormPcIndex.value++;
}
const fnEmailOpen = (email) => {
  if(email) {
    // ?subject=${encodeURIComponent('这个是邮件的主题')}&body=${encodeURIComponent('这个是邮件的正文')}
    window.open(`mailto:${encodeURIComponent(email)}`, '_blank');
  }
}
</script>

<style lang="scss" scoped>
.contact-main-content {
  display: flex;

  .cont {
    width: 50%;
  }
}

.com-pages-link:hover {
  text-decoration: none;
}

// 适配
@media (max-width: 850px) {
  .contact-main-content {
    display: block;

    .cont {
      width: 100%;

      &.right {
        margin-top: 30px;
      }
    }
  }

  .com-pages-about .ino-need-help-wrap .ino-help-buttons {
    display: block;
  }

  .com-pages-about .ino-need-help-wrap {
    margin-top: 0 !important;
  }

  .contact-main-content {
    padding-top: 0;
    padding-bottom: 0;
  }

  .ino-need-help-wrap .ino-help-buttons li {
    padding: 5px 0;

    a {
      margin: 0;
    }
  }
}

// 表单
.message-form-cont {
  padding: 30px 40px;
  padding: 10px 0 !important;
  border-radius: 8px;
  box-shadow: #c8d4e4 0px 0px 14px -4px;
}

@media (max-width: 450px) {
  .com-pages-about {
    overflow: visible;

    .contact-main-content {
      padding-left: 0;
      padding-right: 0;
    }
  }

  .message-form-cont {
    padding: 30px 20px;
  }
}
</style>
