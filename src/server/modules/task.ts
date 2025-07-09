import {
    DRUG_ITEM,
    DRUG_NPC_TASK,
    DRUG_POS_LIST,
    DRUG_TASK_COUNT, DRUG_TASK_FRACTION_MONEY_PERCENT,
    DRUG_TASK_REWARD, FRACTION_LIST_TASKS_NPC, NPCTaskItemVehicle, VEHICLE_EVACUATION_NPC
} from "../../shared/tasks";
import {system} from "./system";
import {colshapeHandle, colshapes} from "./checkpoints";
import {NpcSpawn} from "./npc";
import {menu} from "./menu";
import {inventory} from "./inventory";
import {CustomEvent} from "./custom.event";
import {Vehicle} from "./vehicles";
import {HousesTeleportsList} from "../../shared/houses";
import {houses} from "./houses";
import {MoneyChestClass} from "./money.chest";
import { langStringDefault } from "../../shared/lang";



export let vehTaskData = new Map<number, {count: number, reward: number, returnNeed?: Vector3Mp, cooldown: number, points: NPCTaskItemVehicle['positions'], npc: number, task: number}>();

export let getGpsMissionVehs = (player: PlayerMp) => {

    const user = player.user;
    if(!user) return;
    if(!vehTaskData.has(user.id)) return;
    const points = Vehicle.toArray().filter(veh => veh.isMission && veh.missionType == 'fractionVehicleDeliver' && veh.missionOwner == user.id).map(veh => veh.position);
    if(points.length === 0) return;
    user.setWaypointBlips(points.map(q => { // 🈶 "Transport"
        return {
            x: q.x,
            y: q.y,
            name: langStringDefault("task.getGpsMissionVehs.waypointname"), // 🈶 "Transport"
            shortRange: false,
            type: 225,
            color: 59,
            distDestroy: 15
        }
    }))
}

mp.events.add("playerEnterVehicle", (player:PlayerMp, vehicle) => { // 🈶 "You cannot sit in this vehicle"
    const user = player.user;
    if (!player.user) return;
    if(!vehicle.isMission) return;
    if(vehicle.missionOwner !== user.id) return player.notify(player.user.LangString("task.enterVeh.mission"), 'error'); // 🈶 "You cannot sit in this vehicle"
    if(vehicle.missionType == 'fractionVehicleDeliver'){
        const data = vehTaskData.get(user.id);
        if(!data || !data.count) {
            user.leaveVehicle()
            return player.notify(player.user.LangString("task.enterVeh.mission"), 'error'); // 🈶 "You cannot sit in this vehicle"
        }
        const cfg = FRACTION_LIST_TASKS_NPC[data.npc].tasks[data.task];
        if(!cfg) return player.notify(player.user.LangString("task.enterVeh.cfg"), 'error'); // 🈶 "You cannot interact with this TC"
        if(cfg.returnPoint){
            user.setWaypoint(cfg.returnPoint.x, cfg.returnPoint.y, cfg.returnPoint.z);
            player.notify(player.user.LangString("task.enterVeh.cfgReturn"), 'info') // 🈶 "Go to your destination"
        } else {
            player.notify(player.user.LangString("task.enterVeh.cfgReturn2"), 'error') // 🈶 "Evacuate vehicles through the interaction menu"
        }
    }
});

FRACTION_LIST_TASKS_NPC.map((npc, npcid) => { // 🈶 "You do not have tasks to pass the TC."
    npc.tasks.map((task, taskid) => { // 🈶 "You do not have tasks to pass the TC."
       if(task.type === "vehicle" && task.returnPoint){
           colshapes.new(new mp.Vector3(task.returnPoint.x, task.returnPoint.y, task.returnPoint.z), task.returnPoint.name, player => { // 🈶 "You do not have tasks to pass the TC."
               const user = player.user;
               if(!user) return;
               if(!vehTaskData.has(user.id)) return player.notify(player.user.LangString("task.npcTask.vehTaskData"), 'error'); // 🈶 "You do not have tasks to pass the TC."
               const veh = player.vehicle;
               if(!veh) return player.notify(player.user.LangString("task.npcTask.noveh", 'error'));
               if(!user.isDriver) return player.notify(player.user.LangString("task.npcTask.driver"), 'error'); // 🈶 "You should drive"
               if(veh.missionType != 'fractionVehicleDeliver') return player.notify(player.user.LangString("task.npcTask.mission"), 'error'); // 🈶 "This TC does not fit"
               if(veh.missionOwner != user.id) return player.notify(player.user.LangString("task.npcTask.mission2"), 'error'); // 🈶 "It is not up to you to deliver this TK"
               let data = vehTaskData.get(user.id);
               if(data.count <= 0) return player.notify(player.user.LangString("task.npcTask.count"), 'error'); // 🈶 "You have already handed over enough TCs"
               if(data.npc !== npcid) return player.notify(player.user.LangString("task.npcTask.npc"), 'error'); // 🈶 "ТC must be deposited elsewhere"
               if(data.task !== taskid) return player.notify(player.user.LangString("task.npcTask.task"), 'error'); // 🈶 "The vehicle must be parked elsewhere"
               data.count--;
               Vehicle.destroy(veh);
               if(data.count > 0){
                   vehTaskData.set(user.id, data);
               } else {
                   FRACTION_LIST_TASKS_NPC[data.npc].tasks[data.task].positions.push(...data.points)
                   if(data.returnNeed) {
                       user.setWaypoint(data.returnNeed.x, data.returnNeed.y, data.returnNeed.z, user.LangString("task.npcTask.return")); // 🈶 "Reward for vehicle handover"
                       return player.notify(player.user.LangString("task.npcTask.return.notify")); // 🈶 "Now you need to go back to get the reward"
                   } else {
                       user.addMoney(data.reward, true, user.LangString("task.npcTask.addMoney")); // 🈶 "Reward for handing over the vehicle to the task"
                       vehTaskData.set(user.id, data);
                       const ids = user.id;

                       setTimeout(() => {
                           vehTaskData.delete(user.id);
                       }, data.cooldown * 60000)
                   }
               }
           }, {
               type: task.returnPoint.type,
               radius: task.returnPoint.r,
               drawStaticName: "scaleform"
           })
       }
    });
    new NpcSpawn(npc.pos, npc.heading, npc.model, npc.name, player => {
        const user = player.user;
        if(!user) return;
        if(npc.fraction && !npc.fraction.includes(user.fraction)) return player.notify(player.user.LangString("task.npcTask.npc.faction"), 'error'); // 🈶 "No access"
        if(npc.rank && user.rank < npc.rank) return player.notify(player.user.LangString("task.npcTask.npc.rank", npc.rank), 'error');

        const m = menu.new(player, npc.name);

        let data = vehTaskData.get(user.id);
        npc.tasks.map((task, taskid) => { // 🈶 "Collect the award"
            if(data && data.count === 0 && data.npc === npcid && data.task === taskid){
                m.newItem({ // 🈶 "Collect the award"
                    name: task.name,
                    more: player.user.LangString("task.npcTask.npc.menu.item1.more"), // 🈶 "Collect the award"
                    onpress: () => {
                        m.close()
                        let data = vehTaskData.get(user.id);
                        if(data && data.count === 0 && data.npc === npcid && data.task === taskid){
                            data.count = -1
                            user.addMoney(data.reward, true, user.LangString("task.npcTask.npc.menu.item1.addMoney")); // 🈶 "Reward for handing over the vehicle to the task"
                            vehTaskData.set(user.id, data);
                            const ids = user.id;

                            setTimeout(() => {
                                vehTaskData.delete(user.id);
                            }, data.cooldown * 60000)
                        } else {
                            player.notify(player.user.LangString("task.npcTask.npc.menu.item1.err"), 'error'); // 🈶 "You have already received an award or did not complete a task"
                        }
                    }
                })
            } else {
                m.newItem({ // 🈶 "There are currently no free spaces to complete the task"
                    name: task.name,
                    desc: task.desc,
                    more: `$${system.numberFormat(task.reward)}`,
                    onpress: () => {
                        if(task.positions.length < task.count) return player.notify(player.user.LangString("task.npcTask.npc.menu.item2.notify"), 'error'); // 🈶 "There are currently no free spaces to complete the task"
                        if(vehTaskData.has(user.id)) return player.notify(player.user.LangString("task.npcTask.npc.menu.item2.task"), 'error'); // 🈶 "You cannot accept a new assignment at this time"
                        let points: typeof task.positions = [];
                        for(let z = 0; z < task.count; z++){
                            const i = system.randomArrayElementIndex(task.positions);
                            points.push(task.positions[i])
                            task.positions.splice(i, 1);
                        }

                        points.map(pos => {
                            const veh = Vehicle.spawn(system.randomArrayElement(task.models), new mp.Vector3(pos.x, pos.y, pos.z), pos.h, 0, false, true);
                            veh.isMission = true;
                            veh.missionType = 'fractionVehicleDeliver';
                            veh.missionOwner = user.id;
                            veh.deliverPos = task.returnPoint
                        })



                        player.notify(player.user.LangString("task.npcTask.npc.menu.item2.notify2"), 'error'); // 🈶 "The mission was successfully completed. Go to the points indicated on the navigator"
                        vehTaskData.set(user.id, {count: task.count, reward: task.reward, returnNeed: task.returnToNpc ? npc.pos : null, cooldown: task.cooldown, points, npc: npcid, task: taskid});
                        getGpsMissionVehs(player)
                    }
                })
            }

        })

        m.open();

    })
})




//
//
//
//
// class Task {
//     owner: PlayerMp;
//     config: typeof FRACTION_LIST_TASKS_NPC[number]['tasks'][number];
//     constructor(owner: PlayerMp, config: typeof FRACTION_LIST_TASKS_NPC[number]['tasks'][number]){
//         this.owner = owner;
//         this.config = config;
//
//     }
// }

let missionIds = 0;

let drugTaskPoints: Vector3Mp[] = [...DRUG_POS_LIST];
const getDrugPoint = () => {
    const index = system.randomArrayElementIndex(drugTaskPoints)
    const req = [...drugTaskPoints][index];
    drugTaskPoints.splice(index, 1);
    return req;
}
let npcTaskList = new Map<number, colshapeHandle[]>();

mp.events.add('playerQuit', player => {
    const user = player.user;
    if (!user) return;
    if (npcTaskList.has(user.id)) npcTaskList.delete(user.id);
})

DRUG_NPC_TASK.map(npc => { // 🈶 "Accept the assignment"
    new NpcSpawn(npc.pos, npc.heading, npc.model, npc.name, player => {
        const user = player.user;
        if(!user) return;
        if(npc.fraction && !npc.fraction.includes(user.fraction)) return;
        if(npc.rank && user.rank < npc.rank) return;

        const m = menu.new(player, npc.name);

        m.newItem({ // 🈶 "Accept the assignment"
            name: user.LangString("task.npcTask.drug.npc.menu.item1"), // 🈶 "Accept the assignment"
            onpress: () => {
                if(npcTaskList.has(user.id)) return player.notify(user.LangString("task.npcTask.drug.npc.menu.item1.has"), 'error'); // 🈶 "You have already accepted the assignment"
                const drugsInInventoryCount = inventory.getItemsCountById(player, DRUG_ITEM.item_id);
                if(drugsInInventoryCount < DRUG_TASK_COUNT) return player.notify(player.user.LangString("task.npcTask.drug.npc.menu.item1.hasCnt", DRUG_TASK_COUNT, DRUG_ITEM.name, npc.errorCountString ? `. ${npc.errorCountString}` : ''), 'error');
                if(drugTaskPoints.length < DRUG_TASK_COUNT) return player.notify(player.user.LangString("task.npcTask.drug.npc.menu.item1.limit"), 'error'); // 🈶 "There are currently no open tasks."
                const uid = user.id;
                let shapes:colshapeHandle[] = []
                let count = parseInt(`${DRUG_TASK_COUNT}`);
                let posList:[number, number, number, number][] = []
                const sendPos = (target: PlayerMp) => {
                    CustomEvent.triggerClient(target, 'task:getDrugPoints', posList)
                }
                for(let q = 0; q < DRUG_TASK_COUNT; q++){
                    const point = getDrugPoint()
                    posList.push([q, point.x, point.y, point.z])
                    const shape = colshapes.new(point, player => player.user.LangString("task.npcTask.drug.npc.menu.item1.shape"), target => { // 🈶 "Bookmark"
                        const utarget = target.user;
                        if(!utarget) return;
                        if(utarget.id !== uid) return target.notify(target.user.LangString("task.npcTask.drug.npc.menu.item1.shape.uid"), 'error'); // 🈶 "You cannot bookmark this place"
                        const myItem = utarget.allMyItems.find(q => q.item_id === DRUG_ITEM.item_id && q.count >= DRUG_ITEM.default_count);
                        if(!myItem) return target.notify(target.user.LangString("task.npcTask.drug.npc.menu.item1.shape.myItem", DRUG_ITEM.name), 'error');

                        inventory.deleteItemsById(target, DRUG_ITEM.item_id, 1);

                        utarget.playAnimation([["random@domestic", "pickup_low"]], true)
                        drugTaskPoints.push(point)
                        count--;
                        posList.splice(posList.findIndex(s => s[0] === q), 1);
                        sendPos(target);
                        shape.destroy()

                        utarget.addMoney(DRUG_TASK_REWARD, false, utarget.LangString("task.npcTask.drug.npc.menu.item1.shape.addMoney")); // 🈶 "Job price"
                        const fractionMoneySafe = MoneyChestClass.getByFraction(user.fraction);
                        fractionMoneySafe.money += DRUG_TASK_REWARD * DRUG_TASK_FRACTION_MONEY_PERCENT / 100;

                        if(count) target.notify(target.user.LangString("task.npcTask.drug.npc.menu.item1.shape.count", count));
                        else {

                            target.notify(target.user.LangString("task.npcTask.drug.npc.menu.item1.shape.allDone"), 'success'); // 🈶 "All tasks completed"
                            npcTaskList.delete(user.id);
                        }
                    }, {
                        type: 27,
                        drawStaticName: "scaleform",
                        predicate: colshapePredicatePlayer => colshapePredicatePlayer === player
                    });
                    shapes.push(shape)
                }
                player.notify(player.user.LangString("task.npcTask.drug.npc.menu.item1.jobTaken"), 'error'); // 🈶 "Assignment successfully taken. Go to the points indicated on the navigator"
                sendPos(player)
                npcTaskList.set(user.id, shapes)
            }
        })


        m.open()
    })
})


// VEHICLE_EVACUATION_NPC.map(npc => {
//     new NpcSpawn(npc.pos, npc.heading, npc.model, npc.name, player => {
//         const user = player.user;
//         if(!user) return;
//         if(npc.fraction && !npc.fraction.includes(user.fraction)) return;
//         if(npc.rank && user.rank < npc.rank) return;

//         const m = menu.new(player, npc.name);

//         m.newItem({
//             name: 'Взять задание',
//             onpress: () => {

//             }
//         })


//         m.open()
//     })
// })
