import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.mygreenpath.planner",
  appName: "MyGreenPath",
  webDir: "out",
  server: {
    androidScheme: "https",
  },
};

export default config;
