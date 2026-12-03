/** Addon-owned channels only; vendor desktop APIs are left intact. */
import { app, BrowserWindow, ipcMain, shell } from 'electron';
import * as path from 'node:path';
import * as cryptoStore from './cryptoStore';
import { createModelManager } from './modelManagement';
import { createModelActions } from './modelActions';

function parseSafeExternalUrl(rawUrl: unknown): string {
  const value = typeof rawUrl === 'string' ? rawUrl.trim() : '';
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error('Invalid usage URL');
  }
  if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password) {
    throw new Error('Invalid usage URL');
  }
  return parsed.toString();
}

export function registerCustomModelHandlers(): void {
  const manager = createModelManager(path.join(app.getPath('home'), '.gemini', 'antigravity'), cryptoStore, (url) =>
    shell.openExternal(url),
  );
  const handle = (channel: string, action: (...args: unknown[]) => unknown) => {
    ipcMain.handle(channel, async (_event, ...args) => {
      try {
        return await action(...args);
      } catch (error) {
        if (channel === 'storage:get-custom-models' || channel === 'storage:export-custom-models') throw error;
        const status = (error as { status?: number }).status;
        return { success: false, error: (error as Error).message, ...(status ? { status } : {}) };
      }
    });
  };
  for (const [channel, action] of Object.entries(createModelActions(manager))) handle(channel, action);
  let usageWindow: InstanceType<typeof BrowserWindow> | undefined;
  handle('storage:open-usage-window', (rawUrl: unknown, rawTitle?: unknown) => {
    const url = parseSafeExternalUrl(rawUrl);
    const title = typeof rawTitle === 'string' && rawTitle.trim() ? rawTitle.trim() : 'Provider Usage & Quotas';
    const electronRuntime = require('electron') as {
      screen?: { getPrimaryDisplay: () => { workArea: { x: number; y: number; width: number; height: number } } };
    };
    const workArea = electronRuntime.screen?.getPrimaryDisplay?.().workArea || { x: 0, y: 0, width: 1280, height: 800 };
    const width = Math.min(480, Math.max(360, Math.floor(workArea.width * 0.32)));
    const height = Math.min(680, Math.max(460, Math.floor(workArea.height * 0.72)));
    const x = workArea.x + workArea.width - width - 16;
    const y = workArea.y + workArea.height - height - 16;
    if (usageWindow && !usageWindow.isDestroyed()) {
      usageWindow.setTitle(title);
      usageWindow.setBounds({ x, y, width, height });
      void Promise.resolve(usageWindow.loadURL(url)).catch(() => {});
      if (usageWindow.isMinimized?.()) usageWindow.restore();
      usageWindow.show();
      usageWindow.focus();
      return { success: true };
    }
    usageWindow = new BrowserWindow({
      width,
      height,
      x,
      y,
      title,
      autoHideMenuBar: true,
      webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
    });
    usageWindow.webContents?.setWindowOpenHandler?.(({ url: nextUrl }) => {
      try {
        const safe = parseSafeExternalUrl(nextUrl);
        void Promise.resolve(shell.openExternal(safe)).catch(() => {});
      } catch {
        // Ignore unsafe popup protocols
      }
      return { action: 'deny' };
    });
    usageWindow.on('closed', () => {
      usageWindow = undefined;
    });
    void Promise.resolve(usageWindow.loadURL(url)).catch(() => {});
    return { success: true };
  });
}
