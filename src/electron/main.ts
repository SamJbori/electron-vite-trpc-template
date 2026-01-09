import { app, BrowserWindow } from "electron";
import { isDev } from "./util.js";
import { getPreloadPath, getUIPath, getIconPath } from "./pathResolver.js";
import dotenv from "dotenv";
import { registerTrpcIpcListener } from "./trpc.js";

dotenv.config();

app.whenReady().then(() => {
  const mainWindow = new BrowserWindow({
    // Shouldn't add contextIsolate or nodeIntegration because of security vulnerabilities
    webPreferences: {
      preload: getPreloadPath(),
    },
    icon: getIconPath(),
  });

  if (isDev()) {
    if (!process.env.PORT) {
      throw new Error("PORT env variable is not set");
    }
    console.log("Development mode detected");
    mainWindow.loadURL(`http://localhost:${process.env.PORT!}`);
  } else {
    mainWindow.loadFile(getUIPath());
  }

  registerTrpcIpcListener();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
