export const useDialogStore = defineStore(
  'dialog',
  () => {
    const dialogVisible = ref(false as boolean);
    const dialogTitle = ref('' as string);
    const dialogClass = ref('' as string);
    const dialogRouter = ref('' as string);
    const dialogWidth = ref('900px' as string);
    const dialogPares = ref({} as any);
    const dialogCount = ref(0 as number);
    const dialogParesParent = ref({} as any);
    const isKeyboardOpen = ref(false as any); // 软键盘印象
    // 历史记录 - 作为二级弹框

    //
    const openDialog = (data: any): void => {
      dialogVisible.value = true;
      dialogTitle.value = data?.title || '';
      dialogClass.value = data?.class || '';
      dialogRouter.value = data?.router || '';
      dialogWidth.value = data?.width || '900px';
      dialogPares.value = data?.pares || {};
      dialogCount.value = 0;
      dialogParesParent.value = {};
    };
    const closeDialog = (pares: any = {}) => {
      if (isKeyboardOpen.value) {
        return;
      }
      dialogVisible.value = false;
      dialogTitle.value = '';
      dialogClass.value = '';
      dialogRouter.value = '';
      dialogWidth.value = '900px';
      dialogPares.value = {};
      dialogCount.value++;
      dialogParesParent.value = pares || {};
      //
      if (dialogPares.value?.dialogParentFlag) {
        if (dialogPares.value?.dialogParentFlag === 'login') {
          fnDialogLogin();
        } else if (dialogPares.value?.dialogParentFlag === 'register') {
          fnDialogRegister();
        } else if (dialogPares.value?.dialogParentFlag === 'forgot') {
          fnDialogForgot();
        }
      }
    };
    const closedDialog = () => {
      if (isKeyboardOpen.value) {
        return;
      }
      dialogWidth.value = '900px';
    };
    /* 常用弹框方法
     * dialogParentFlag - 父级是弹框 - 标识(login, register, forgot)
     */
    // 登录
    const fnDialogLogin = (pares: any = {}) => {
      openDialog({
        title: ' ',
        class: 'com-dialog-box especial',
        router: 'loginView',
        width: '500px',
        pares: {
          dialogFlag: true,
          ...(pares || {})
        }
      });
    };
    // 注册
    const fnDialogRegister = (pares: any = {}) => {
      openDialog({
        title: ' ',
        class: 'com-dialog-box',
        router: 'registerView',
        width: '500px',
        pares: {
          dialogFlag: true,
          ...(pares || {})
        }
      });
    };
    // 忘记密码
    const fnDialogForgot = (pares: any = {}) => {
      openDialog({
        title: ' ',
        class: 'com-dialog-box',
        router: 'forgotView',
        width: '500px',
        pares: {
          dialogFlag: true,
          ...(pares || {})
        }
      });
    };
    //
    const fnIsKeyboardOpen = (data: any = false) => {
      isKeyboardOpen.value = data || false;
    };

    return {
      dialogVisible,
      dialogTitle,
      dialogClass,
      dialogRouter,
      dialogWidth,
      dialogPares,
      dialogCount,
      dialogParesParent,
      isKeyboardOpen,
      openDialog,
      closeDialog,
      closedDialog,
      fnDialogLogin,
      fnDialogRegister,
      fnDialogForgot,
      fnIsKeyboardOpen
    };
  },
  {
    persist: {
      key: 'dialog'
    }
  }
);

export default useDialogStore;
