import type { Page } from '@playwright/test';

export interface FrameStats {
  frames: number;
  avg: number;
  max: number;
  over50: number;
}

/** Ralentiza la CPU (×rate) para que los tirones se vean como en un móvil modesto. */
export async function throttleCpu(page: Page, rate = 4): Promise<void> {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate });
}

/** Mide la duración de cada frame (requestAnimationFrame) mientras se ejecuta `action`. */
export async function measureFrames(page: Page, action: () => Promise<void>): Promise<FrameStats> {
  await page.evaluate(() => {
    const w = window as unknown as { __frames: number[]; __run: boolean };
    w.__frames = [];
    w.__run = true;
    let last = performance.now();
    const tick = (t: number) => {
      w.__frames.push(t - last);
      last = t;
      if (w.__run) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  await action();
  return page.evaluate(() => {
    const w = window as unknown as { __frames: number[]; __run: boolean };
    w.__run = false;
    const f = w.__frames.slice(1);
    const avg = f.reduce((a, b) => a + b, 0) / Math.max(1, f.length);
    return {
      frames: f.length,
      avg: Math.round(avg * 10) / 10,
      max: Math.round(Math.max(0, ...f)),
      over50: f.filter((x) => x > 50).length,
    };
  });
}

/** Scroll con la rueda del ratón: `steps` pasos de `dy` píxeles, esperando `wait` ms entre ellos. */
export async function wheel(page: Page, dy: number, steps: number, wait: number): Promise<void> {
  await page.mouse.move(200, 400);
  for (let i = 0; i < steps; i++) {
    await page.mouse.wheel(0, dy);
    await page.waitForTimeout(wait);
  }
}
