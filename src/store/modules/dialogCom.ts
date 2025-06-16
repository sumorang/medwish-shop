export const useDialogStore = defineStore(
  'dialogCom',
  () => {
    const dialogVisible = ref(false as boolean);
    const dialogTitle = ref('' as string);
    const dialogClass = ref('' as string);
    const dialogRouter = ref('' as string);
    const dialogWidth = ref('900px' as string);
    const dialogPares = ref({} as any);
    const dialogCount = ref(0 as number);
    const dialogParesParent = ref({} as any);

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
      dialogVisible.value = false;
      dialogTitle.value = '';
      dialogClass.value = '';
      dialogRouter.value = '';
      dialogWidth.value = '900px';
      dialogPares.value = {};
      dialogCount.value++;
      dialogParesParent.value = pares || {};
    };
    const closedDialog = () => {
      dialogWidth.value = '900px';
    };
    /* 公共弹框方法 */
    const fnDialogComTermsConditions = () => {
      openDialog({
        title: 'terms conditions',
        class: 'com-dialog-box com-dialog-title com-dialog-pull',
        router: 'termsConditionsView',
        width: '80%',
        pares: {
          dialogFlag: true
        }
      });
    };
    const fnDialogComPrivacyPolicy = () => {
      openDialog({
        title: 'privacy policy',
        class: 'com-dialog-box com-dialog-title com-dialog-pull',
        router: 'privacyPolicyView',
        width: '80%',
        pares: {
          dialogFlag: true
        }
      });
    };

    return {
      dialogVisible,
      dialogTitle,
      dialogClass,
      dialogRouter,
      dialogWidth,
      dialogPares,
      dialogCount,
      openDialog,
      closeDialog,
      closedDialog,
      fnDialogComTermsConditions,
      fnDialogComPrivacyPolicy
    };
  },
  {
    persist: {
      key: 'dialogCom'
    }
  }
);

export default useDialogStore;
