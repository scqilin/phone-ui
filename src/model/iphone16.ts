// iPhone16 机型实现，固定宽高、灵动岛等特殊结构
import type { PhoneUIOptions } from '../phone-ui';


// 机型参数映射
const iphone16Presets: Record<string, any> = {
  'iphone16':      { width: 393, height: 852 },
  'iphone16plus':  { width: 430, height: 932 },
  'iphone16pro':   { width: 402, height: 874 },
  'iphone16promax':{ width: 440, height: 956 }
};
const basePreset = {
  borderRadius: 44,
  frameWidth: 6,
  buttonWidth: 3,
  frameColor: '#111',
  screenColor: '#fff',
  showButtons: true,
  powerButtonHeight: 90,
  volumeButtonHeight: 40,
  muteButtonHeight: 30
};

export const renderIphone16 = (options: PhoneUIOptions) => {
  const type = (options.phoneType || '').toLowerCase().replace(/\s+/g, '');
  const preset = iphone16Presets[type] || iphone16Presets['iphone16'];
  const config = { ...basePreset, ...preset, ...options, width: preset.width, height: preset.height };
  const container = config.container;
  container.className = 'phone-ui-container-scqilin';
  const frameWidth = config.frameWidth;
  const phoneWidth = config.width + frameWidth * 2;
  const phoneHeight = config.height + frameWidth * 2;
  const borderRadius = config.borderRadius;
  const buttonWidth = config.buttonWidth;
  container.style.width = phoneWidth + 'px';
  container.style.height = phoneHeight + 'px';
  container.style.borderRadius = borderRadius + 'px';
  container.style.background = config.frameColor;
  container.style.padding = frameWidth + 'px';
  // 灵动岛结构
  container.innerHTML = `
    <div class="phone-ui-screen">
      <div class="phone-ui-island" style="position:absolute;left:50%;top:20px;transform:translateX(-50%);width:110px;height:30px;background:#222;border-radius:16px;"></div>
    </div>
    <div class="phone-ui-power"></div>
    <div class="phone-ui-mute"></div>
    <div class="phone-ui-volume phone-ui-volume-up"></div>
    <div class="phone-ui-volume phone-ui-volume-down"></div>
  `;
  const screen = container.querySelector('.phone-ui-screen') as HTMLElement;
  screen.style.width = config.width + 'px';
  screen.style.height = config.height + 'px';
  screen.style.borderRadius = borderRadius - frameWidth + 'px';
  screen.style.background = config.screenColor;
  const show = config.showButtons !== false;
  const power = container.querySelector('.phone-ui-power') as HTMLElement;
  const mute = container.querySelector('.phone-ui-mute') as HTMLElement;
  const volUp = container.querySelector('.phone-ui-volume-up') as HTMLElement;
  const volDown = container.querySelector('.phone-ui-volume-down') as HTMLElement;
  power.style.display = show ? 'block' : 'none';
  power.style.top = '260px';
  power.style.right = -buttonWidth + 'px';
  power.style.width = buttonWidth + 'px';
  power.style.height = config.powerButtonHeight + 'px';
  power.style.background = config.frameColor;
  mute.style.display = show ? 'block' : 'none';
  mute.style.top = '180px';
  mute.style.left = -buttonWidth + 'px';
  mute.style.width = buttonWidth + 'px';
  mute.style.height = config.muteButtonHeight + 'px';
  mute.style.background = config.frameColor;
  volUp.style.display = show ? 'block' : 'none';
  volUp.style.top = '240px';
  volUp.style.left = -buttonWidth + 'px';
  volUp.style.width = buttonWidth + 'px';
  volUp.style.height = config.volumeButtonHeight + 'px';
  volUp.style.background = config.frameColor;
  volDown.style.display = show ? 'block' : 'none';
  volDown.style.top = '300px';
  volDown.style.left = -buttonWidth + 'px';
  volDown.style.width = buttonWidth + 'px';
  volDown.style.height = config.volumeButtonHeight + 'px';
  volDown.style.background = config.frameColor;
};
