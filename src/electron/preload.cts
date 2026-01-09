import electron from "electron";

electron.contextBridge.exposeInMainWorld("electron", {
  sendTrpcEvent: (param) => electron.ipcRenderer.invoke("trpc", param),
} satisfies Window["electron"]);
