// phone-ui.ts
// 原生 TypeScript 手机外观组件主入口
// 支持多机型配置
const PHONE_UI_STYLE_ID = "__phone_ui_global_style__";
if (!document.getElementById(PHONE_UI_STYLE_ID)) {
  const style = document.createElement("style");
  style.id = PHONE_UI_STYLE_ID;
  style.textContent = `
    .phone-ui-container-scqilin {
      position: relative;
      box-sizing: border-box;
      box-shadow: 0 0 0 1px rgba(0,0,0,0.2);
      overflow: visible;
          .phone-ui-screen {
            position: relative;
            overflow: hidden;
          }
          .phone-ui-power, .phone-ui-mute, .phone-ui-volume {
            position: absolute;
            background: inherit;
            border-radius: 2px;
          }
          .phone-ui-power {
            right: 0;
            border-radius: 0 2px 2px 0;
          }
          .phone-ui-mute {
            left: 0;
            border-radius: 2px 0 0 2px;
          }
          .phone-ui-volume {
            left: 0;
            border-radius: 2px 0 0 2px;
          }
    }

  `;
  document.head.appendChild(style);
}

export interface PhoneUIOptions {
  container: HTMLElement;
  phoneType?: "iphone16" | string;
  width?: number;
  height?: number;
  borderRadius?: number;
  frameWidth?: number;
  buttonWidth?: number;
  frameColor?: string;
  screenColor?: string;
  showButtons?: boolean;
  powerButtonHeight?: number;
  volumeButtonHeight?: number;
  muteButtonHeight?: number;
  // 未来可扩展更多机型参数
}


import { renderCustomPhone } from './model/custom';
import { renderIphone16 } from './model/iphone16';

export const createPhoneUI = (options: PhoneUIOptions) => {
  const type = (options.phoneType || '').toLowerCase().replace(/\s+/g, '');
  if ([
    'iphone16',
    'iphone16plus',
    'iphone16pro',
    'iphone16promax'
  ].includes(type)) {
    renderIphone16(options);
    return;
  }
  // 未来可扩展更多机型
  // ...
  // 默认自定义机型
  renderCustomPhone(options);
};
