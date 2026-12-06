import type { Orientation, ViewportSize } from './layout-types';

export function getOrientation(size: ViewportSize): Orientation {
  return size.width >= size.height ? 'landscape' : 'portrait';
}

export function fitInside(
  content: ViewportSize,
  container: ViewportSize,
): { readonly scale: number; readonly width: number; readonly height: number } {
  if (content.width <= 0 || content.height <= 0) {
    return { scale: 0, width: 0, height: 0 };
  }

  const scale = Math.min(
    container.width / content.width,
    container.height / content.height,
  );

  return {
    scale,
    width: content.width * scale,
    height: content.height * scale,
  };
}

export function isSmallScreen(size: ViewportSize, threshold = 600): boolean {
  return Math.min(size.width, size.height) < threshold;
}
