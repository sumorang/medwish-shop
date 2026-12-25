import { parseTime } from '@/utils/ruoyi';

/**
 * 表格时间格式化
 */
export const formatDate = (cellValue: string) => {
  if (cellValue == null || cellValue == '') return '';
  const date = new Date(cellValue);
  const year = date.getFullYear();
  const month = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1;
  const day = date.getDate() < 10 ? '0' + date.getDate() : date.getDate();
  const hours = date.getHours() < 10 ? '0' + date.getHours() : date.getHours();
  const minutes = date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes();
  const seconds = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds();
  return year + '-' + month + '-' + day + ' ' + hours + ':' + minutes + ':' + seconds;
};

/**
 * @param {number} time
 * @param {string} option
 * @returns {string}
 */
export const formatTime = (time: string, option: string) => {
  let t: number;
  if (('' + time).length === 10) {
    t = parseInt(time) * 1000;
  } else {
    t = +time;
  }
  const d: any = new Date(t);
  const now = Date.now();

  const diff = (now - d) / 1000;

  if (diff < 30) {
    return '刚刚';
  } else if (diff < 3600) {
    // less 1 hour
    return Math.ceil(diff / 60) + '分钟前';
  } else if (diff < 3600 * 24) {
    return Math.ceil(diff / 3600) + '小时前';
  } else if (diff < 3600 * 24 * 2) {
    return '1天前';
  }
  if (option) {
    return parseTime(t, option);
  } else {
    return d.getMonth() + 1 + '月' + d.getDate() + '日' + d.getHours() + '时' + d.getMinutes() + '分';
  }
};

/**
 * @param {string} url
 * @returns {Object}
 */
export const getQueryObject = (url: string) => {
  url = url == null ? window.location.href : url;
  const search = url.substring(url.lastIndexOf('?') + 1);
  const obj: { [key: string]: string } = {};
  const reg = /([^?&=]+)=([^?&=]*)/g;
  search.replace(reg, (rs, $1, $2) => {
    const name = decodeURIComponent($1);
    let val = decodeURIComponent($2);
    val = String(val);
    obj[name] = val;
    return rs;
  });
  return obj;
};

/**
 * @param {string} input value
 * @returns {number} output value
 */
export const byteLength = (str: string) => {
  // returns the byte length of an utf8 string
  let s = str.length;
  for (let i = str.length - 1; i >= 0; i--) {
    const code = str.charCodeAt(i);
    if (code > 0x7f && code <= 0x7ff) s++;
    else if (code > 0x7ff && code <= 0xffff) s += 2;
    if (code >= 0xdc00 && code <= 0xdfff) i--;
  }
  return s;
};

/**
 * @param {Array} actual
 * @returns {Array}
 */
export const cleanArray = (actual: Array<any>) => {
  const newArray = [] as any;
  for (let i = 0; i < actual.length; i++) {
    if (actual[i]) {
      newArray.push(actual[i]);
    }
  }
  return newArray;
};

/**
 * @param {Object} json
 * @returns {Array}
 */
export const param = (json: any) => {
  if (!json) return '';
  return cleanArray(
    Object.keys(json).map((key) => {
      if (json[key] === undefined) return '';
      return encodeURIComponent(key) + '=' + encodeURIComponent(json[key]);
    })
  ).join('&');
};

/**
 * @param {string} url
 * @returns {Object}
 */
export const param2Obj = (url: string) => {
  const search = decodeURIComponent(url.split('?')[1]).replace(/\+/g, ' ');
  if (!search) {
    return {};
  }
  const obj: any = {};
  const searchArr = search.split('&');
  searchArr.forEach((v) => {
    const index = v.indexOf('=');
    if (index !== -1) {
      const name = v.substring(0, index);
      const val = v.substring(index + 1, v.length);
      obj[name] = val;
    }
  });
  return obj;
};

/**
 * @param {string} val
 * @returns {string}
 */
export const html2Text = (val: string) => {
  const div = document.createElement('div');
  div.innerHTML = val;
  return div.textContent || div.innerText;
};

/**
 * Merges two objects, giving the last one precedence
 * @param {Object} target
 * @param {(Object|Array)} source
 * @returns {Object}
 */
export const objectMerge = (target: any, source: any | any[]) => {
  if (typeof target !== 'object') {
    target = {};
  }
  if (Array.isArray(source)) {
    return source.slice();
  }
  Object.keys(source).forEach((property) => {
    const sourceProperty = source[property];
    if (typeof sourceProperty === 'object') {
      target[property] = objectMerge(target[property], sourceProperty);
    } else {
      target[property] = sourceProperty;
    }
  });
  return target;
};

/**
 * @param {HTMLElement} element
 * @param {string} className
 */
export const toggleClass = (element: HTMLElement, className: string) => {
  if (!element || !className) {
    return;
  }
  let classString = element.className;
  const nameIndex = classString.indexOf(className);
  if (nameIndex === -1) {
    classString += '' + className;
  } else {
    classString = classString.substring(0, nameIndex) + classString.substring(nameIndex + className.length);
  }
  element.className = classString;
};

/**
 * @param {string} type
 * @returns {Date}
 */
export const getTime = (type: string) => {
  if (type === 'start') {
    return new Date().getTime() - 3600 * 1000 * 24 * 90;
  } else {
    return new Date(new Date().toDateString());
  }
};

/**
 * @param {Function} func
 * @param {number} wait
 * @param {boolean} immediate
 * @return {*}
 */
export const debounce = (func: any, wait: number, immediate: boolean) => {
  let timeout: any, args: any, context: any, timestamp: any, result: any;

  const later = function () {
    // 据上一次触发时间间隔
    const last = +new Date() - timestamp;

    // 上次被包装函数被调用时间间隔 last 小于设定时间间隔 wait
    if (last < wait && last > 0) {
      timeout = setTimeout(later, wait - last);
    } else {
      timeout = null;
      // 如果设定为immediate===true，因为开始边界已经调用过了此处无需调用
      if (!immediate) {
        result = func.apply(context, args);
        if (!timeout) context = args = null;
      }
    }
  };

  return (...args: any) => {
    context = this;
    timestamp = +new Date();
    const callNow = immediate && !timeout;
    // 如果延时不存在，重新设定延时
    if (!timeout) timeout = setTimeout(later, wait);
    if (callNow) {
      result = func.apply(context, args);
      context = args = null;
    }
    return result;
  };
};

/**
 * This is just a simple version of deep copy
 * Has a lot of edge cases bug
 * If you want to use a perfect deep copy, use lodash's _.cloneDeep
 * @param {Object} source
 * @returns {Object}
 */
export const deepClone = (source: any) => {
  if (!source && typeof source !== 'object') {
    throw new Error('error arguments', 'deepClone' as any);
  }
  const targetObj: any = source.constructor === Array ? [] : {};
  Object.keys(source).forEach((keys) => {
    if (source[keys] && typeof source[keys] === 'object') {
      targetObj[keys] = deepClone(source[keys]);
    } else {
      targetObj[keys] = source[keys];
    }
  });
  return targetObj;
};

/**
 * @param {Array} arr
 * @returns {Array}
 */
export const uniqueArr = (arr: any) => {
  return Array.from(new Set(arr));
};

/**
 * @returns {string}
 */
export const createUniqueString = (): string => {
  const timestamp = +new Date() + '';
  const num = (1 + Math.random()) * 65536;
  const randomNum = parseInt(num + '');
  return (+(randomNum + timestamp)).toString(32);
};

/**
 * Check if an element has a class
 * @param ele
 * @param {string} cls
 * @returns {boolean}
 */
export const hasClass = (ele: HTMLElement, cls: string): boolean => {
  return !!ele.className.match(new RegExp('(\\s|^)' + cls + '(\\s|$)'));
};

/**
 * Add class to element
 * @param ele
 * @param {string} cls
 */
export const addClass = (ele: HTMLElement, cls: string) => {
  if (!hasClass(ele, cls)) ele.className += ' ' + cls;
};

/**
 * Remove class from element
 * @param ele
 * @param {string} cls
 */
export const removeClass = (ele: HTMLElement, cls: string) => {
  if (hasClass(ele, cls)) {
    const reg = new RegExp('(\\s|^)' + cls + '(\\s|$)');
    ele.className = ele.className.replace(reg, ' ');
  }
};

/**
 * @param {string} path
 * @returns {Boolean}
 */
export const isExternal = (path: string) => {
  return /^(https?:|http?:|mailto:|tel:)/.test(path);
};

// 数组去空
export const removeEmptyValues = (arr: any) => {
  return arr.filter(function (value) {
    return value !== null && value !== undefined && value !== '' && value !== 0;
  });
};

// url slug
export const fnGetSlug = (str: any) => {
  if (!str) return '';
  return String(str)
    .trim()
    .toLowerCase()
    .replace(/&/g, ' and ') // 必须 ----- "a&b" → "a and b"
    .replace(/[\/\s]+/g, '-') // 必须 ----- 斜杠/任意空白串 → 单个连字符
    .replace(/[^a-z0-9-]+/g, '-') // 可选 ----- 其余字符串删除或者-
    .replace(/-{2,}/g, '-') // 必须 ----- 合并连续连字符
    .replace(/^-+|-+$/g, ''); // 必须 ----- 去掉首尾连字符
  // let resStr = '';
  // if (str) {
  //   str = str.split(' ');
  //   str = removeEmptyValues(str);
  //   str = str.join('-');
  //   str = str.split('&');
  //   str = str.join('and');
  //   str = str.split('/');
  //   str = removeEmptyValues(str);
  //   str = str.join('-');
  //   resStr = str.toLowerCase();
  // }
  // return resStr;
};

/**
 * 图片加水印
 */
export const fnWatermarkImg = (imageSrc: any, watermarkText: any, callback: any) => {
  // 暂时不显示水印
  if (imageSrc && imageSrc.indexOf('https://medwish.oss-us-west-1.aliyuncs.com') !== -1) {
    callback(imageSrc + '?x-oss-process=style/watermark');
  } else {
    callback(imageSrc);
  }
  // callback(imageSrc);
  return;
  if (imageSrc) {
    // if (imageSrc?.indexOf('https://medwish.oss-us-west-1.aliyuncs.com') !== -1) {
    //   // 后端添加水印
    //   callback(imageSrc + '?x-oss-process=style/watermark');
    // } else {
    //   callback(imageSrc + '?x-oss-process=style/watermark');
    //   return;
    // 前端添加水印
    watermarkText = watermarkText || 'MedWish.com';
    const img = new Image();
    img.src = imageSrc;
    img.crossOrigin = 'Anonymous'; // 跨域
    // img.setAttribute('crossOrigin', 'Anonymous');
    img.setAttribute('crossOrigin', 'anonymous');
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');

      if (ctx) {
        // 绘制原始图片
        ctx.drawImage(img, 0, 0, img.width, img.height);
        // 设置水印样式
        const minDimension = Math.min(img.width, img.height);
        const fontSize = Math.floor(minDimension / 8);
        ctx.font = fontSize + 'px Arial bold';
        ctx.fillStyle = 'rgba(0, 128, 22, 0.2)'; // 白色半透明
        // ctx.textAlign = 'center';
        // ctx.textBaseline = 'bottom';
        // ctx.fillText(watermarkText, canvas.width - 200, canvas.height - 10);
        //
        ctx.save(); // 保存当前的绘图状态
        ctx.translate((img.width / 8) * 1, (img.height / 8) * 5); // 将坐标原点移动到水印文字位置
        ctx.rotate(-Math.PI / 8); // 旋转45度（弧度制）- 4
        ctx.fillText(watermarkText, 0, 0);
        ctx.restore(); // 恢复之前保存的绘图状态
        // let resultText = fnBespread(img.width, img.height);
        // resultText.forEach(function (value) {
        //   ctx.save(); // 保存当前的绘图状态
        //   ctx.translate(value.x, value.y); // 将坐标原点移动到水印文字位置
        //   ctx.rotate(Math.PI / 4); // 旋转45度（弧度制）
        //   ctx.fillText(watermarkText, 0, 0);
        //   ctx.restore(); // 恢复之前保存的绘图状态
        // });
        // 第二次描边
        // ctx.strokeStyle = "rgba(18, 69, 155, 1)"; // 设置文字描边颜色
        // ctx.lineWidth = 2;
        // let resultText2 = fnBespread(img.width, img.height);
        // resultText2.forEach(function (value) {
        //   ctx.save(); // 保存当前的绘图状态
        //   ctx.translate(value.x, value.y); // 将坐标原点移动到水印文字位置
        //   ctx.rotate(Math.PI / 4); // 旋转45度（弧度制）
        //   ctx.strokeText(watermarkText, 0, 0); // 绘制水印文字
        //   ctx.restore(); // 恢复之前保存的绘图状态
        // });
      }

      // 将canvas转换为图片
      callback(canvas.toDataURL('image/png'));
    };
    img.onerror = () => {
      callback('');
    };
    // }
  } else {
    callback('');
  }
};
// 铺满
const fnBespread = (width: any, height: any) => {
  let result = [] as any;
  const rowCount = 5; // 水印文字的行数
  const colCount = 4; // 水印文字的列数
  const marginX = width / colCount; // 水印文字的水平间距
  const marginY = height / rowCount; // 水印文字的垂直间距
  for (let i = 0; i < rowCount; i++) {
    for (let j = 0; j < colCount; j++) {
      result.push({
        x: j * marginX,
        y: i * marginY
      });
    }
  }
  return result;
};
// 文件转为base64
export const fnFileToBase = (file: any) => {
  if (file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  } else {
    return null;
  }
};
// base64转为文件
export const fnBaseToFile = (base64: any) => {
  if (base64) {
    const arr = base64.split(',') as any;
    const mime = arr?.[0]?.match(/:(.*?);/)[1] as any; // 获取 MIME 类型
    const bstr = atob(arr[1]) as any; // 解码 Base64
    const n = bstr.length;
    const u8arr = new Uint8Array(n);

    for (let i = 0; i < n; i++) {
      u8arr[i] = bstr.charCodeAt(i);
    }

    // 创建 Blob 对象
    const blob = new Blob([u8arr], { type: mime }) as any;
    return new File([blob], 'image.png', { type: mime }); // 转换为 File 对象
  } else {
    return null;
  }
};
// 压缩图片
import ImageCompressor from 'image-compressor.js';
export const compressFile = (file: any) => {
  return new Promise((resolve, reject) => {
    const options = {
      success(result) {
        // 将压缩后的 Blob 转换为 File 对象（如果组件支持Blob则不用这一步）
        const compressedFile = new File([result], file.name, {
          type: file.type,
          lastModified: Date.now()
        });
        return resolve(compressedFile);
      },
      error(e) {
        return reject(e);
      }
    } as any;
    // 1-3MB
    if (file.size > 1 * 1024 * 1024 && file.size <= 3 * 1024 * 1024) {
      options.quality = 0.3; // 压缩质量
      options.convertSize = false; //不进行图像尺寸的调整
      options.checkOrientation = false; // 图片翻转，默认为false
    }
    // 3-4MB
    if (file.size > 3 * 1024 * 1024 && file.size <= 4 * 1024 * 1024) {
      options.quality = 0.25; // 压缩质量
      options.convertSize = false; //不进行图像尺寸的调整
      options.checkOrientation = false; // 图片翻转，默认为false
    }
    // 5-6MB
    if (file.size > 5 * 1024 * 1024 && file.size <= 6 * 1024 * 1024) {
      options.quality = 0.2; // 压缩质量
      options.convertSize = false; //不进行图像尺寸的调整
      options.checkOrientation = false; // 图片翻转，默认为false
    }
    // 6-7MB
    if (file.size > 6 * 1024 * 1024 && file.size <= 7 * 1024 * 1024) {
      options.quality = 0.15; // 压缩质量
      options.convertSize = false; //不进行图像尺寸的调整
      options.checkOrientation = false; // 图片翻转，默认为false
    }
    // 7-9MB
    if (file.size > 7 * 1024 * 1024 && file.size <= 9 * 1024 * 1024) {
      options.quality = 0.1; // 压缩质量
      options.convertSize = false; //不进行图像尺寸的调整
      options.checkOrientation = false; // 图片翻转，默认为false
    }
    new ImageCompressor(file, options);
  });
};
// 压缩图片 - 递归
export const compressFileRecursive = async (file: any, maxSize: number = 1 * 1024 * 1024, count: number = 0): Promise<any> => {
  try {
    const compressedFile = (await compressFile(file)) as any;
    if (compressedFile.size <= maxSize) {
      return compressedFile; // 如果压缩后的文件小于等于最大限制，返回结果
    } else {
      // 如果压缩后的文件仍然大于最大限制，递归调用
      if (count >= 10) {
        // 压缩10次后仍未达到要求则抛出错误
        return compressedFile;
      }
      count++;
      return await compressFileRecursive(compressedFile, maxSize, count);
    }
  } catch (error) {
    return file;
  }
};

// 点击复制
import { Toast } from 'vant';
export const copyText = (text) => {
  if (!text) return;
  // 调用 Clipboard API 的 writeText 方法
  navigator.clipboard
    .writeText(text)
    .then(() => {
      Toast({
        className: 'hierarchy',
        message: 'Copy successful.'
      });
    })
    .catch((err) => {
      Toast({
        className: 'hierarchy',
        message: 'Copy failed. Please do it manually.'
      });
    });
};
/**
 * routeData 跳转
 */
export const fnOpenRoute = (routeData: any) => {
  if (routeData) window.open(routeData?.href, '_blank');
};
