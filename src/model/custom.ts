// 通用自定义机型实现，支持自定义宽高、按钮位置等
import type { PhoneUIOptions } from '../phone-ui';

export const renderCustomPhone = (config: PhoneUIOptions) => {
  const container = config.container;
  container.className = 'phone-ui-container-scqilin';
  const frameWidth = config.frameWidth || 6;
  const phoneWidth = (config.width || 402) + frameWidth * 2;
  const phoneHeight = (config.height || 874) + frameWidth * 2;
  const borderRadius = config.borderRadius || 44;
  const buttonWidth = config.buttonWidth || 3;
  container.style.width = phoneWidth + 'px';
  container.style.height = phoneHeight + 'px';
  container.style.borderRadius = borderRadius + 'px';
  container.style.background = config.frameColor || '#111';
  container.style.padding = frameWidth + 'px';
  container.innerHTML = `
    <div class="phone-ui-screen"></div>
    <div class="phone-ui-power"></div>
    <div class="phone-ui-mute"></div>
    <div class="phone-ui-volume phone-ui-volume-up"></div>
    <div class="phone-ui-volume phone-ui-volume-down"></div>
  `;
  const screen = container.querySelector('.phone-ui-screen') as HTMLElement;
  screen.style.width = (config.width || 402) + 'px';
  screen.style.height = (config.height || 874) + 'px';
  screen.style.borderRadius = borderRadius - frameWidth + 'px';
  screen.style.background = config.screenColor || '#fff';
  const show = config.showButtons !== false;
  const power = container.querySelector('.phone-ui-power') as HTMLElement;
  const mute = container.querySelector('.phone-ui-mute') as HTMLElement;
  const volUp = container.querySelector('.phone-ui-volume-up') as HTMLElement;
  const volDown = container.querySelector('.phone-ui-volume-down') as HTMLElement;
  power.style.display = show ? 'block' : 'none';
  power.style.top = '260px';
  power.style.right = -buttonWidth + 'px';
  power.style.width = buttonWidth + 'px';
  power.style.height = (config.powerButtonHeight || 90) + 'px';
  power.style.background = config.frameColor || '#111';
  mute.style.display = show ? 'block' : 'none';
  mute.style.top = '180px';
  mute.style.left = -buttonWidth + 'px';
  mute.style.width = buttonWidth + 'px';
  mute.style.height = (config.muteButtonHeight || 30) + 'px';
  mute.style.background = config.frameColor || '#111';
  volUp.style.display = show ? 'block' : 'none';
  volUp.style.top = '240px';
  volUp.style.left = -buttonWidth + 'px';
  volUp.style.width = buttonWidth + 'px';
  volUp.style.height = (config.volumeButtonHeight || 40) + 'px';
  volUp.style.background = config.frameColor || '#111';
  volDown.style.display = show ? 'block' : 'none';
  volDown.style.top = '300px';
  volDown.style.left = -buttonWidth + 'px';
  volDown.style.width = buttonWidth + 'px';
  volDown.style.height = (config.volumeButtonHeight || 40) + 'px';
  volDown.style.background = config.frameColor || '#111';
};
