import Phaser from 'phaser';

export interface ButtonOptions {
  readonly width?: number;
  readonly height?: number;
  readonly backgroundColor?: number;
  readonly hoverColor?: number;
  readonly textColor?: string;
  readonly fontSize?: string;
  readonly onClick?: () => void;
}

const DEFAULTS = {
  width: 240,
  height: 64,
  backgroundColor: 0x1f2937,
  hoverColor: 0x374151,
  textColor: '#f9fafb',
  fontSize: '24px',
} as const;

export class Button extends Phaser.GameObjects.Container {
  private readonly background: Phaser.GameObjects.Rectangle;
  private readonly label: Phaser.GameObjects.Text;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    text: string,
    options: ButtonOptions = {},
  ) {
    super(scene, x, y);

    const width = options.width ?? DEFAULTS.width;
    const height = options.height ?? DEFAULTS.height;
    const baseColor = options.backgroundColor ?? DEFAULTS.backgroundColor;
    const hoverColor = options.hoverColor ?? DEFAULTS.hoverColor;

    this.background = scene.add.rectangle(0, 0, width, height, baseColor);
    this.background.setOrigin(0.5);
    this.background.setInteractive({ useHandCursor: true });

    this.label = scene.add.text(0, 0, text, {
      fontFamily: 'Arial, sans-serif',
      fontSize: options.fontSize ?? DEFAULTS.fontSize,
      color: options.textColor ?? DEFAULTS.textColor,
    });
    this.label.setOrigin(0.5);

    this.add([this.background, this.label]);

    this.background.on(Phaser.Input.Events.POINTER_OVER, () => {
      this.background.setFillStyle(hoverColor);
    });
    this.background.on(Phaser.Input.Events.POINTER_OUT, () => {
      this.background.setFillStyle(baseColor);
    });

    if (options.onClick) {
      const handler = options.onClick;
      this.background.on(Phaser.Input.Events.POINTER_DOWN, handler);
      this.once(Phaser.GameObjects.Events.DESTROY, () => {
        this.background.off(Phaser.Input.Events.POINTER_DOWN, handler);
      });
    }

    scene.add.existing(this);
  }

  setText(text: string): this {
    this.label.setText(text);
    return this;
  }
}
