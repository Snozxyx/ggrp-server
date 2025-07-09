import { langStringDefault } from "../../../../../shared/lang";
import {HouseEntity} from "../../../typeorm/entities/houses";
import {CustomEvent} from "../../../custom.event";
import {houses} from "../../../houses";
import {createRobberyCheckpoints} from "./robbering";
import {Family} from "../../family";
import {FamilyReputationType} from "../../../../../shared/family";
import {MinGovFamilyLevel, PicklockBrokeChance, PicklockItemId} from "./config";
import {system} from "../../../system";
import {inventory} from "../../../inventory";
import {setHouseRobbingNow} from "./index";
import { User } from "../../../user"
import {fractionCfg} from "../../../fractions/main";

export function createCrackPoint(player: PlayerMp, house: HouseEntity) {
    CustomEvent.triggerClient(player, "jobs:houseCracking:createCrackpoint", new mp.Vector3(house.x, house.y, house.z));
}

CustomEvent.registerClient("jobs:houseCracking:enterCrackpoint", crackHouse);
async function crackHouse(player: PlayerMp) {
    if (!player.user || !player.housesCrackerData) {
        return;
    }

    const house = player.housesCrackerData.house;
    if (!house.opened) {
        if (inventory.getItemsCountById(player, PicklockItemId) < 1) {
            player.notify(player.user.LangString("cracking.d0f2533c5ff40843e15d30a463840108"), "error"); // 🈶 "You don`t have the necessary lockpicks to break this door."
            return;
        }

        if (!player.housesCrackerData.isRobberyNotified) {
            sendRobberyNotifications(player, house);
        }

        const isSuccess = await CustomEvent.callClient(player, "jobs:houseCracking:startMinigame", house.name);

        if (!isSuccess) {
            inventory.deleteItemsById(player, PicklockItemId, 1);
            player.notify(player.user.LangString("cracking.c808ed47df46d10e5dec6387ff0cf2bd"), "error"); // 🈶 "Hacking failed, you can try again"
            return;
        }

        if (tryBrokePlayerPicklock(player)) {
            player.notify(player.user.LangString("cracking.d99eaae59a8c50009dfc378a7274ab2a")); // 🈶 "You successfully picked the lock, but while you got the picklock, the lock was broken"
        }
    }

    createRobberyCheckpoints(player, house);
    houses.enterHouse(player, house);
    CustomEvent.triggerClient(player, "jobs:houseCracking:destroyCrackPoint");

    setHouseRobbingNow(player.dbid, house.id);
}

function sendRobberyNotifications(player: PlayerMp, house: HouseEntity) {
    mp.players.toArray().filter(u => u.user?.fractionData?.police).forEach(user => { // 🈶 "We received a report of a home burglary. We have it on the map"
        user.notify(user.user.LangString("cracking.22634d338f054129aa44f4500c163725"), "warning") // 🈶 "We received a report of a home burglary. We have it on the map"
    })

    player.housesCrackerData.govRobberyBlip = system.createDynamicBlip(`robbery_${house.id}`, 1, 3, // 🈶 "Trespassing"
        { x: house.x, y: house.y, z: house.z }, langStringDefault("cracking.3d0ce83486b4aef519656e47651279b8"), { // 🈶 "Trespassing"
            fraction: fractionCfg.policeFactions,
            shortRange: false
        });

    player.housesCrackerData.isRobberyNotified = true;
}

function tryBrokePlayerPicklock(player: PlayerMp) : boolean {
    if (Math.random() > PicklockBrokeChance) {
        return false;
    }

    inventory.deleteItemsById(player, PicklockItemId, 1);
    return true;
}