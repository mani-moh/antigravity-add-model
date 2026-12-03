"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerCustomModelHandlers = registerCustomModelHandlers;
/** Addon-owned channels only; vendor desktop APIs are left intact. */
const electron_1 = require("electron");
const path = __importStar(require("node:path"));
const cryptoStore = __importStar(require("./cryptoStore"));
const modelManagement_1 = require("./modelManagement");
const modelActions_1 = require("./modelActions");
function parseSafeExternalUrl(rawUrl) {
    const value = typeof rawUrl === 'string' ? rawUrl.trim() : '';
    let parsed;
    try {
        parsed = new URL(value);
    }
    catch {
        throw new Error('Invalid usage URL');
    }
    if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password) {
        throw new Error('Invalid usage URL');
    }
    return parsed.toString();
}
function registerCustomModelHandlers() {
    const manager = (0, modelManagement_1.createModelManager)(path.join(electron_1.app.getPath('home'), '.gemini', 'antigravity'), cryptoStore, (url) => electron_1.shell.openExternal(url));
    const handle = (channel, action) => {
        electron_1.ipcMain.handle(channel, async (_event, ...args) => {
            try {
                return await action(...args);
            }
            catch (error) {
                if (channel === 'storage:get-custom-models' || channel === 'storage:export-custom-models')
                    throw error;
                const status = error.status;
                return { success: false, error: error.message, ...(status ? { status } : {}) };
            }
        });
    };
    for (const [channel, action] of Object.entries((0, modelActions_1.createModelActions)(manager)))
        handle(channel, action);
    let usageWindow;
    handle('storage:open-usage-window', (rawUrl, rawTitle) => {
        const url = parseSafeExternalUrl(rawUrl);
        const title = typeof rawTitle === 'string' && rawTitle.trim() ? rawTitle.trim() : 'Provider Usage & Quotas';
        const electronRuntime = require('electron');
        const workArea = electronRuntime.screen?.getPrimaryDisplay?.().workArea || { x: 0, y: 0, width: 1280, height: 800 };
        const width = Math.min(480, Math.max(360, Math.floor(workArea.width * 0.32)));
        const height = Math.min(680, Math.max(460, Math.floor(workArea.height * 0.72)));
        const x = workArea.x + workArea.width - width - 16;
        const y = workArea.y + workArea.height - height - 16;
        if (usageWindow && !usageWindow.isDestroyed()) {
            usageWindow.setTitle(title);
            usageWindow.setBounds({ x, y, width, height });
            void Promise.resolve(usageWindow.loadURL(url)).catch(() => { });
            if (usageWindow.isMinimized?.())
                usageWindow.restore();
            usageWindow.show();
            usageWindow.focus();
            return { success: true };
        }
        usageWindow = new electron_1.BrowserWindow({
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
                void Promise.resolve(electron_1.shell.openExternal(safe)).catch(() => { });
            }
            catch {
                // Ignore unsafe popup protocols
            }
            return { action: 'deny' };
        });
        usageWindow.on('closed', () => {
            usageWindow = undefined;
        });
        void Promise.resolve(usageWindow.loadURL(url)).catch(() => { });
        return { success: true };
    });
}
//# sourceMappingURL=customIpc.js.map