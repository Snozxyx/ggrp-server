import {inventory} from '../../inventory';
import {colshapes} from '../../checkpoints'
import {CustomEvent} from '../../custom.event';
import {
    FAMILY_REQUEST_CARGO_AMOUNT,
    FAMILY_REQUEST_CARGO_PRICE,
    FAMILY_TIMEOUT_AFTER_CARGO_REQUEST,
    FamilyTasks,
    FamilyTasksInterface,
    FamilyTasksLoading
} from '../../../../shared/family';
import {inventoryShared, OWNER_TYPES} from "../../../../shared/inventory";
import {User} from "../../user";
import {Vehicle} from "../../vehicles";

import './cargobattle'
import {system} from "../../system";
import {isABike, isAHeli, isAMotorcycle, isAPlane} from "../../../../shared/vehicles";
import {NpcSpawn} from "../../npc";
import {menu} from "../../menu";


let quests = FamilyTasks

mp.events.add({
    'playerDeath': (p) => findAndDeleteQuestBox(p),
    'playerQuit': (p) => findAndDeleteQuestBox(p),
})

CustomEvent.registerCef('family:tasks:setGPS', (player:PlayerMp, name:string) => {
    if(!player.user || !player.user.family) return;
    const quest = player.user.family.hourQuests.find(hq => hq.name == name)
    if(!quest) return;
    if(quest.type == 0) {
        const pos = FamilyTasksLoading[0].carRegisterCoords[0]
        player.user.setWaypoint(pos.x, pos.y, pos.z)
    }
})

const findAndDeleteQuestBox = (player: PlayerMp, nobox = false) => {
    if(!mp.players.exists(player) || !player.user) return;
    const user = player.user
    const findItem = user.haveItem(864)
    if(findItem || nobox) {
        if(findItem) inventory.deleteItem(findItem)
        if(user.walkingWithObject) user.walkingWithObject = false
        CustomEvent.triggerClient(player, 'family:outBox')
        if(!player.vehicle) player.stopAnimation()
    }
}

mp.events.add("playerEnterVehicle", (player: PlayerMp, vehicle: VehicleMp, seat: number) => { // 🈶 "There is a family load in the car that does not belong to your family"
    if(!mp.players.exists(player)) return;
    if(seat) return;
    if(!vehicle.familyQuest || !player.user || !player.user.family) return;
    if(!Vehicle.getInventory(vehicle).find(i => i.item_id == 864)) return;
    if(vehicle.familyQuestFamilyID && vehicle.familyQuestFamilyID != player.user.family.id) return player.notify(player.user.LangString("family.notYourShipment")); // 🈶 "There is a family load in the car that does not belong to your family"
    CustomEvent.triggerClient(player, 'family:quest:setBlip', vehicle.familyQuest.importCoords[0])
    player.notify(player.user.LangString("family.carLoaded")) // 🈶 "The car is loaded with a family. The unloading point is marked on the map."
})


const OnQuestObjectSetOwner = (id:number, newOwnerType:OWNER_TYPES, newOwnerID:number, oldOwnerType:OWNER_TYPES, oldOwnerID:number)  => {
    if (!oldOwnerID) return;
    const item = inventory.get(id)
    let takingAnim = false
    if (item && item.item_id == 864) {
        if ((newOwnerType == OWNER_TYPES.VEHICLE || newOwnerType == OWNER_TYPES.VEHICLE_TEMP || newOwnerType == OWNER_TYPES.FRACTION_VEHICLE) && (oldOwnerType == OWNER_TYPES.PLAYER)) {
            if(takingAnim) return;
            const player = User.get(oldOwnerID)
            player.notify('Du hast die Kiste ins Auto gebracht', 'success')
            findAndDeleteQuestBox(player, true)
        }
        if ((oldOwnerType == OWNER_TYPES.VEHICLE || oldOwnerType == OWNER_TYPES.VEHICLE_TEMP || oldOwnerType == OWNER_TYPES.FRACTION_VEHICLE) && (newOwnerType == OWNER_TYPES.PLAYER)) {
            const player = User.get(newOwnerID)
            if(!player.user) return
            let veh:VehicleMp = null
            if(oldOwnerType == OWNER_TYPES.VEHICLE) veh = Vehicle.get(oldOwnerID) ? Vehicle.get(oldOwnerID).vehicle : null
            if(oldOwnerType == OWNER_TYPES.VEHICLE_TEMP) veh = Vehicle.getByTmpId(oldOwnerID);
            if(oldOwnerType ==  OWNER_TYPES.FRACTION_VEHICLE) veh = Vehicle.getByCarageCarId(oldOwnerID) || null
            if(!veh || !veh.familyQuest) return player.notify('error - contact deni');
            player.user.familyCargoType = FamilyTasks.findIndex(ft => ft.name == veh.familyQuest.name && ft.type == veh.familyQuest.type && ft.desc == veh.familyQuest.desc)
            takingAnim = true
            player.user.playAnimationWithResult(["anim@heists@box_carry@", "idle"], 1, player.user.LangString("family.getBox"), player.heading).then(status => { // 🈶 "Get the box"
                takingAnim = false
                if(!status) return;
                if(!mp.players.exists(player)) return;
                if(!player.user.haveItem(864)) return;
                player.notify(`Quest: ${veh.familyQuest.name}`, 'success')
                giveFamilyQuestCargo(player)
            })
        }
    }
}

CustomEvent.register('inventory:updateowner', OnQuestObjectSetOwner)

CustomEvent.registerClient('family:quest:veryOut', (player) => {
    findAndDeleteQuestBox(player)
    player.notify('Du hast die Box verloren', 'info')
    player.user.family.cargo += inventoryShared.get(864) ? inventoryShared.get(864).base_weight / 1000 : 10
})

CustomEvent.registerCef('family:tasks', (player, task, isActive) => { // 🈶 "You are now taking part in a family assignment"
    if(!mp.players.exists(player) || !player.user) return;
    if(isActive) {
        player.user.active_family_quest = task+1
        player.notify(player.user.LangString("family.takePart"), 'info') // 🈶 "You are now taking part in a family assignment"
    }
    else player.user.active_family_quest = 0
});


export const registerFamilyCargoVehicle = (player:PlayerMp) => {
    const user = player.user
    if(!user) return;
    if(!user.family) return player.notify(player.user.LangString("family.beFam")) // 🈶 "You must be part of the family"
    const quest = user.getActiveFamilyQuest(0);
    if(!quest) return player.notify(player.user.LangString("family.wTablet"), 'error') // 🈶 "You have not activated the family assignment on the tablet"
    const vehicle = player.vehicle;
    if(!vehicle || player.seat != 0) return player.notify(player.user.LangString("family.driveCar"), 'error') // 🈶 "You must drive the vehicle"
    if(isABike(vehicle.modelname) || isAMotorcycle(vehicle.modelname) || isAPlane(vehicle.modelname) || isAHeli(vehicle.modelname)) return player.notify(player.user.LangString("family.cantRegCar")) // 🈶 "You cannot register this vehicle"
    if(vehicle.familyQuestFamilyID && vehicle.familyQuestFamilyID != user.family.id) return player.notify(player.user.LangString("family.zugelassen"), 'error') // 🈶 "The car is registered to deliver the load to another family"
    if(Vehicle.getInventory(vehicle).find(i => i.item_id == 864)) return player.notify(player.user.LangString("family.alreadyBox"), 'error') // 🈶 "There is already a load in the vehicle. You must take it with you"
    vehicle.familyQuestFamilyID = user.family.id;
    vehicle.familyQuest = quest
    player.notify(player.user.LangString("family.assignMach"), 'success'); // 🈶 "The family's loader for the job is assigned"
}


setTimeout(() => { // 🈶 "You do not have the authority to order a family shipment"
    FamilyTasksLoading.map(questSettings => { // 🈶 "You do not have the authority to order a family shipment"
        if (questSettings.type == 0) {
            questSettings.requestCargoNpc.map(coords => { // 🈶 "You do not have the authority to order a family shipment"
                new NpcSpawn(new mp.Vector3(coords.x, coords.y, coords.z), coords.h, coords.model, 'Buying cargo', player => {
                    const user = player.user;
                    if(!user || !user.family) return;
                    const family = user.family;
                    if(!family.isCan(user.familyRank, 'request_cargo')) return player.notify(player.user.LangString("family.youCannot")) // 🈶 "You do not have the authority to order a family shipment"
                    const m = menu.new(player, player.user.LangString("family.orderGoods"), ''); // 🈶 "Order freight for the family"
                    const lastRequestTime = family.lastCargoRequest ? system.timestamp - family.lastCargoRequest - FAMILY_TIMEOUT_AFTER_CARGO_REQUEST : 0
                    m.newItem({ // 🈶 "Buy a load for the family"
                        name: player.user.LangString("family.buyGoods"), // 🈶 "Buy a load for the family"
                        more: lastRequestTime<0 ? 'Nicht verfügbar' : '',
                        desc: lastRequestTime<0 ?
                            `in: ${system.secondsToString(lastRequestTime*-1)}` :
                            `order ${FAMILY_REQUEST_CARGO_AMOUNT} kg - $${system.numberFormat(FAMILY_REQUEST_CARGO_PRICE)}`,
                        onpress: item => {
                            if(family.lastCargoRequest && system.timestamp - family.lastCargoRequest < FAMILY_TIMEOUT_AFTER_CARGO_REQUEST) return;
                            m.close()
                            if(family.money < FAMILY_REQUEST_CARGO_PRICE) return player.notify(player.user.LangString("family.noMoney")) // 🈶 "There are not enough funds in the family account"
                            if(family.cargo + FAMILY_REQUEST_CARGO_AMOUNT > family.maximumCargoCount) return player.notify(player.user.LangString("family.storageFull")) // 🈶 "The family's warehouse is full and the load no longer fits."
                            family.removeMoney(FAMILY_REQUEST_CARGO_PRICE, player, player.user.LangString("family.buyGoodsHafen")) // 🈶 "Purchase of cargo in the port"
                            family.cargo += FAMILY_REQUEST_CARGO_AMOUNT
                            family.lastCargoRequest = system.timestamp
                            player.notify(`Du hast gekauft ${FAMILY_REQUEST_CARGO_AMOUNT} kg Ladung pro $${system.numberFormat(FAMILY_REQUEST_CARGO_PRICE)}`)
                        }
                    })
                    m.open();
                })
            })

            questSettings.carRegisterCoords.map(coords => {
                colshapes.new(new mp.Vector3(coords.x, coords.y, coords.z + 0.03),
                    `Start` ,
                    (player) => registerFamilyCargoVehicle(player),
                    {
                        drawStaticName: "scaleform",
                        type: 27,
                        radius: 4
                    }
                )
            })

            questSettings.loadingCoords.map(loadingCoords => { // 🈶 "You cannot receive the program while you are in the car"
                colshapes.new(new mp.Vector3(loadingCoords.x, loadingCoords.y, loadingCoords.z), "Familys - download", player => { // 🈶 "You cannot receive the program while you are in the car"
                    if(player.vehicle) return player.notify(player.user.LangString("family.sitCar"), 'error') // 🈶 "You cannot receive the program while you are in the car"
                    const user = player.user;
                    if (!user || !user.family) return;

                    let vehHere = false
                    let vehVeryClose = false
                    mp.vehicles.toArray().map(veh => {
                        if(vehHere) return;
                        if(veh.streamedPlayers.find(p => p == player)) {
                            if(veh.familyQuestFamilyID == player.user.family.id) {
                                if (system.distanceToPos(player.position, veh.position) <= 50.0) vehHere = true
                                if (system.distanceToPos(player.position, veh.position) <= 12.0) vehVeryClose = true
                            }
                        }
                    })
                    if(!vehHere) return player.notify(player.user.LangString("family.needVehNear")) // 🈶 "There must be a vehicle nearby that is licensed to deliver your family's goods"
                    if(vehVeryClose) return player.notify(player.user.LangString("family.vehVeryClose")) // 🈶 "Storage policy prohibits your family's vehicle from being near the loading area."

                    const item = user.haveItem(864)
                    const weight = inventoryShared.get(864) ? inventoryShared.get(864).base_weight / 1000 : 10
                    if(user.family.cargo < weight) return player.notify(player.user.LangString("family.notEWeight")) // 🈶 "There is not enough cargo in the family camp"
                    if (!item) {
                        user.playAnimationWithResult(["anim@heists@box_carry@", "idle"], 3, player.user.LangString("family.recBox"), player.heading).then(status => { // 🈶 "Get the box"
                            if (!status) return;
                            if(!mp.players.exists(player)) return;
                            if(user.family.cargo < weight) return player.notify(player.user.LangString("family.notEWeight")) // 🈶 "There is not enough cargo in the family camp"
                            user.family.cargo -= weight
                            giveFamilyQuestCargo(player)
                        })
                    }
                    else {
                        player.notify(player.user.LangString("family.returnedBox"), 'success') // 🈶 "You brought the box back to the warehouse"
                        user.family.cargo += weight
                        findAndDeleteQuestBox(player)
                    }
                }, {
                    radius: 1,
                    type: 27,
                    drawStaticName: "scaleform"
                })
            })
        }
    })
}, 10000)


export const giveFamilyQuestCargo = (player:PlayerMp) => {
    const user = player.user;
    if (!user) return;
    if(player.vehicle) return player.notify(player.user.LangString("family.leaveVeh"), 'error') // 🈶 "You cannot receive the program while you are in the car"
    CustomEvent.triggerClient(player, 'family:getBox')
    player.user.walkingWithObject = true
    player.user.playAnimation([["anim@heists@box_carry@", "idle"]], true, true)
    if(!user.haveItem(864)) {
        user.giveItem(864, true, true).then(r => { // 🈶 "Take the crate to the vehicle intended for the family"
            player.notify(player.user.LangString("family.bringKiste"), 'info') // 🈶 "Take the crate to the vehicle intended for the family"
        })
    }
}


export const exportFamilyQuestCargo = (player:PlayerMp, quest:FamilyTasksInterface) => {
    const user = player.user;
    if (!user) return;
    if(!user.haveItem(864) || user.familyCargoType == -1) return;
    user.familyCargoType = -1
    player.notify(`+${quest.scores} family-points`, 'success')
    user.familyScores += quest.scores
    user.family.addPoints(quest.scores)
    user.family.money += quest.money
    // user.family.addMoney(quest.money, player,`Сдал коробку на склад`)
    findAndDeleteQuestBox(player)
}

quests.map((quest,id) => { // 🈶 "You can't bring this box here because it's for another job."
    if (quest.type == 0) {

        
        quest.importCoords.map(importPos => { // 🈶 "You can't bring this box here because it's for another job."
            colshapes.new(new mp.Vector3(importPos.x, importPos.y, importPos.z), "Unload", player => { // 🈶 "You can't bring this box here because it's for another job."
                const user = player.user;
                if (!user) return;
                if(!user.haveItem(864) || user.familyCargoType == -1) return;
                if(user.familyCargoType != id) return player.notify(player.user.LangString("family.wrongBox"), 'error') // 🈶 "You can't bring this box here because it's for another job."
                user.playAnimationWithResult(["anim@heists@box_carry@", "idle"], 2, player.user.LangString("family.beladungBox"), player.heading).then(status => { // 🈶 "Loading the box"
                    if(!status) return;
                    if(!mp.players.exists(player)) return;
                    exportFamilyQuestCargo(player, quest)
                })
            }, {
                radius: 1,
                type: 27,
                drawStaticName: "scaleform"
            })
        })
    }
})



