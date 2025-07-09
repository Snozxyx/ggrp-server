import {CustomEvent} from "./custom.event";
import {TELEPORT_CONFIG} from "../../shared/teleport.system";

CustomEvent.registerClient("teleport:go", (player, confid: number, index: number) => { // 🈶 "You do not have enough money to pay"
    const user = player.user;
    if(!user) return;
    const conf = TELEPORT_CONFIG[confid];
    if(conf.oneway && !index) return;

    if(conf.cost && user.money < conf.cost) return player.notify(player.user.LangString("teleport.cost"), "error"); // 🈶 "You do not have enough money to pay"

    if(conf.cost) user.removeMoney(conf.cost, true, player.user.LangString("teleport.reason", conf.name));
    const pos = conf.points[index];
    if(conf.vehicle) user.teleportVeh(pos.x, pos.y, pos.z, pos.h, pos.d != -1 ? pos.d : player.dimension);
    else user.teleport(pos.x, pos.y, pos.z, pos.h, pos.d != -1 ? pos.d : player.dimension);
});