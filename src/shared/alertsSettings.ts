import { langStringDefault } from "./lang/index";
export const ALERTS_SETTINGS = {
    boxgame: langStringDefault("alertsSettings.649cad1437141cf38a2f5533c300f17b"), // 🈶 "Alerts for searching bags on the map"
    background: langStringDefault("alertsSettings.c5a6d29fbff4f807c179a8ed83e296ec"), // 🈶 "Initial Music"
    startVoice: langStringDefault("alertsSettings.0d695f77f0b3d99ba5c0838e875f5f63"), // 🈶 "Voice announcement"
    hudHotkeys: langStringDefault("alertsSettings.0cebed3499d01b10f5d690bc60b825a3"), // 🈶 "Hints in the skinny"
    opacityChat: langStringDefault("alertsSettings.85aa73ed64c894ea02d52a3ca0032b78"), // 🈶 "Hide an inactive chat room"
    questLines: langStringDefault("alertsSettings.0ffe2570016eb7461b7f06bf2610db06"), // 🈶 "Show the storyline"
    enableIntro: langStringDefault("alertsSettings.df177d54f951f175746ff0d268e6498e"), // 🈶 "Show intro on login"
    enableChat: langStringDefault("alertsSettings.77a14aebdf177d0e9b9873ca7f72dea3"), // 🈶 "Show text chat"
    hitMaker: langStringDefault("alertsSettings.aef48ac03a5f910a44267a0d0f1b4df8"), // 🈶 "Show damage display"
    personalHitMarker: langStringDefault("alertsSettings.6666909bbb801ceb24a84bacdc12285d") // 🈶 "Display damage taken"
}

export type StorageAlertData = Partial<Record<keyof typeof ALERTS_SETTINGS, boolean>>