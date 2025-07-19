import { langStringDefault } from "../../../../shared/lang";
import {
    agencies,
    AGENCY_BLIP_COLOR,
    AGENCY_BLIP_NAME,
    AGENCY_BLIP_SPRITE, AGENCY_NPC_MODELS, cost, IAgencyData, IAgencyHouseDTO
} from "../../../../shared/houses/agency/config";
import {colshapes} from "../../checkpoints";
import {houses} from "../../houses";
import {HouseEntity} from "../../typeorm/entities/houses";
import {system} from "../../system";
import {CustomEvent} from "../../custom.event";
import {getInteriorGarageById, getInteriorHouseById, interriors} from "../../../../shared/inrerriors";
import {HousesTeleportsList} from "../../../../shared/houses";

class Agency {
    private freeHouses: HouseEntity[] = [];

    constructor() {
        this.spawn();

        setTimeout(() => {
            setInterval(this.updateFreeHousesHandler, 3000);
        }, 2500);

        CustomEvent.registerCef("agency:setBlip", this.setBlipHandler);
    }

    protected spawn(): void {
        const positions: Vector3Mp[] = [];

        agencies.map(el => {
            positions.push(el.position);

            mp.blips.new(AGENCY_BLIP_SPRITE, el.position, {
                color: AGENCY_BLIP_COLOR,
                shortRange: true,
                name: AGENCY_BLIP_NAME,
                scale: 1.5
            });

            mp.peds.new(
                mp.joaat(AGENCY_NPC_MODELS[Math.floor(Math.random() * AGENCY_NPC_MODELS.length)]),
                el.npcPosition,
                {
                    dynamic: false,
                    frozen: true,
                    invincible: true,
                    heading: el.npcHeading,
                    dimension: 0
                }
            );
        });

        colshapes.new(positions, player => player?.user?.LangString("index.162459397bbd39c6bb2fc706b4293c23") ?? langStringDefault("index.162459397bbd39c6bb2fc706b4293c23"), this.interactionHandler, { // 🈶 "Real estate agency"
            dimension: 0,
            radius: 1,
            color: [255, 255, 255, 255],
            type: 1
        });
    }

    private setBlipHandler = (player: PlayerMp, houseId: number) => {
        if (!player.user) return;

        const house = houses.get(houseId);

        if (player.user.money < cost)
            return player.notify(player.user.LangString("index.1dce53971c264e2b9796c7a80ec3e4af"), "error"); // 🈶 "You don`t have enough money"

        if (!house) return;

        player.user.log("houses", langStringDefault("index.b698f445c6c3e62150d9a25500d7d0b4", house.id));

        player.user.money = player.user.money - cost;

        let pos = new mp.Vector3(house.x, house.y, house.z);

        if (house.name.includes(langStringDefault("index.073566d7336f48289208a46ea21444e0"))) { // 🈶 "Apartment block"
            const h = HousesTeleportsList.find(el => el.name === house.name);

            if (h !== undefined) {
                pos = h.pos;
            }
        }

        player.user.setWaypointBlips([{ // 🈶 "Free house"
            x: pos.x,
            y: pos.y,
            name: langStringDefault("index.cfa9f6a35eb8129d231295710486f1c3"), // 🈶 "Free house"
            shortRange: true,
            color: 2,
            type: 492,
            distDestroy: 1
        }])
    }

    private updateFreeHousesHandler = () => {
        this.freeHouses = this.getHouses();
    }

    private getHouses(): HouseEntity[] {
        const array: HouseEntity[] = [];

        houses.data.forEach(el => {
            if (el.canPurchase && !el.userId && !el.familyId)
                array.push(el);
        })

        return array;
    }

    interactionHandler = (player: PlayerMp): void => {
        if (!player.user) return;

        const agency: IAgencyData = this.getAgency(player.position),
            houses: IAgencyHouseDTO[] = [];

        this.freeHouses.map(el => {
            const garageInterior = getInteriorGarageById(el.car_interrior);
            houses.push({
                id: el.id,
                name: el.name,
                repository: el.stock !== 0,
                garageSpaces: garageInterior && garageInterior.cars ?
                    garageInterior.cars.length : -1,
                stock: el.haveChest !== 0,
                interior: getInteriorHouseById(el.interrior).name,
                helicopter: el.air_x !== 0
            })
        })

        player.user.setGui("realEstateAgency");
        CustomEvent.triggerCef(player, "agency:setData", {
            name: agency.name,
            id: agency.id,
        });

        const arr = system.chunkArray(houses, 5);

        arr.forEach(el => {
            CustomEvent.triggerCef(player, "agency:addHouse", el);
        })
    }

    public getTimeForPurchase(): number {
        return system.timestamp + Math.floor(Math.random() * 59400 + 600)
    }

    private getAgency(pos: Vector3Mp) {
        let currentAgency: IAgencyData,
            lastDist: number = 9999;

        agencies.map(el => {
            const dist = system.distanceToPos(pos, el.position);

            if (dist < lastDist) {
                lastDist = dist;
                currentAgency = el;
            }
        })

        return currentAgency;
    }
}

export const agency = new Agency();