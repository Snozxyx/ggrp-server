import { LangString, langStringDefault } from "./lang";
import {user} from "./user";
import {healTimer} from "./survival";
import {inCasinoRoulette} from "./casino/roulette";
import {inDiceGame} from "./casino/dice";

const player = mp.players.local

let currentSetStatus: string;
let currentSetText: string;
export const discord = {
    get status(){
        return currentSetStatus
    },
    set status(val){
        currentSetStatus = val;  
        discord.update();
    },
    update(){
        let text:string;
        if (currentSetStatus) text = currentSetStatus;
        if(!text && !user.login) text = LangString("discord.fc274a5574c40b96e8138deb4cf6f9b8"); // 🈶 "in the login screen"
        if(!text && mp.game.ui.isPauseMenuActive()) text = LangString("discord.14e450fc3ded69ce113f9774b5c9a482"); // 🈶 "In the pause menu"
        if(!text && user.afk) text = "AFK";
        if(!text && user.isAdminNow()) text = LangString("discord.1e8cf78cbfadd0e7a6b8f4b7b1d856e6"); // 🈶 "Administrator"
        if (!text && (player.isSprinting() || player.isRunning())) text = LangString("discord.1ca1a8961dd650a773fb91950c05554b"); // 🈶 "is running"
        if (!text && user.dead) text = LangString("discord.f1983aab44b85eab7a4d6afe3541baed"); // 🈶 "is in a coma"
        if (!text && healTimer) text = LangString("discord.fa8ebf853d7e05d772ca05c98bffa8bf"); // 🈶 "is undergoing treatment"
        if (!text && inCasinoRoulette()) text = LangString("discord.558723b79d469690c6553bd57641bef1"); // 🈶 "is playing roulette in the casino"
        if (!text && inDiceGame()) text = LangString("discord.fd0ddcafd5d06b397f54deec2b0562b6"); // 🈶 "is playing dice"

        
        if(!text) text = LangString("discord.5ed4696006c37c7f24e3509e5677e897"); // 🈶 "is playing"
        if (text === currentSetText) return;
        currentSetText = text
        mp.discord.update("GG Roleplay", text);
    }
}

setInterval(() => {
    // Safety check to ensure the player exists
    if (!mp.players.local) return;
    discord.update();
}, 1000)