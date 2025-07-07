// Lang file ready
import Discord from "discord.js";

const client = new Discord.Client();

function getCorrectOnline() {
    return { online: mp.players.toArray().length, maxplayers: mp.config.maxplayers }
}
/*if(mp.config.announce){
    const adminNotifyHook = new Discord.WebhookClient('681570762255237142', 'TU1rOAb3qv7DVkNvWezV9wnlyDzzAG4SO4lHwyEbawDhAlhbnQbVB37ALd_jSt1esTsq')
    const needOnline = 50;
    setInterval(() => {
        const players = mp.players.toArray().length;
        if(players < needOnline) return;
        const admins = mp.players.toArray().filter(q => q.user && !q.user.afk && q.user.admin_level > 0 && q.user.admin_level < 6).length
        if(admins == 0){
            adminNotifyHook.send(`@here Achtung! Auf dem Server sind ${players} Spieler, Administratoren sind nicht auf dem Server. Bitte komm rein`)
        }
    }, 15 * 60000)
}
*/