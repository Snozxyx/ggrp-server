import {UserDatingEntity, UserEntity} from "./typeorm/entities/user";
import crypto from 'crypto';
import {AccountEntity} from "./typeorm/entities/account";
import {CustomEvent} from "./custom.event";
import {personageLoginData} from "../../shared/login.state";
import {AlertType, DEFAULT_ALERT_TIME} from "../../shared/alert";
import {guiNames} from "../../shared/gui";
import {CharacterSkinData} from "../../shared/character";
import {permissions} from "../../shared/permissions";
import {weather} from "./weather";
import {
    ARMOR_ITEM_ID,
    CONTAINERS_DATA, CUFFS_ITEM_ID, CUFFS_KEY_ITEM_ID,
    getBaseItemNameById,
    getItemName,
    InventoryEquipList, inventoryShared,
    OWNER_TYPES, SCREWS_DESTROYER_ITEM_IDS, SCREWS_ITEM_ID
} from "../../shared/inventory";
import {inventory} from "./inventory";
import {FileLogType, MyData} from "../../shared/log";
import {menu} from "./menu";
import {system} from "./system";
import {food_max, water_max} from "../../shared/survival";
import {houses} from "./houses";
import {Vehicle} from "./vehicles";
import {Family} from "./families/family";
import {getInteriorHouseById, interriorPointData} from "../../shared/inrerriors";
import {dress} from "./customization";
import {
    bankCardMax,
    DEFAULT_VEHICLE_PLAYER_LIMIT,
    DONATE_MONEY_NAMES,
    DONATE_SLOT_PERSONAGE_COST,
    GIVE_MONEY_PER_DAY,
    GIVE_MONEY_PER_TASK,
    MEDIA_PROMOCODE,
    PLAYTIME_MONEY,
    PLAYTIME_TIME,
    PLAYTIME_TYPE
} from "../../shared/economy";
import {CLOTH_VARIATION_ID_MULTIPLER, ClothData, GloveClothData} from "../../shared/cloth";
import {business} from "./business";
import {RpHistoryEntity} from "./typeorm/entities/rp_history";
import {getJobData, getJobName, getLevelByExp, JobId, jobsList} from "../../shared/jobs";
import {BankHistoryEntity} from "./typeorm/entities/bank_history";
import {CRIME_ROBBERY_COOLDOWN, FACTION_ID} from "../../shared/fractions";
import {
    ADMIN_PRISON_COORD,
    CUFF_LEAVE_JAIL_MINUTES,
    CUFF_LEAVE_WARN_DAYS,
    JAIL_MINUTES_PER_STAR,
    PRISON_DATA
} from "../../shared/jail";
import {ANTICHEAT_TYPE, AntiCheatUserData} from "../../shared/anticheat";
import {ItemEntity} from "./typeorm/entities/inventory";
import {UdoTypeBase} from "../../shared/licence";
import {getVipConfig, VIP_TARIFS, VipId} from "../../shared/vip";
import {getMaxExpLevel, LEVEL_MONEY_REWARD_MULTIPLER} from "../../shared/payday";
import {gui} from "./gui";
import {colshapes} from "./checkpoints";
import {raceCarsEntity, raceRegisteredPlayers, raceSelectedCars} from "./race";
import {duels} from "./duels";
import { IFish, RODS } from "../../shared/fish";
import {getIllConfig, ILL_SYSTEM_STEP, illData, IllId} from "../../shared/ill";
import {NoSQLbase} from "./nosql";
import {QUEST_SPAWN_ITEM} from "../../shared/quests";
import {BarberData, NAILS_COMPONENT_ID, nailsConfig} from "../../shared/barbershop";
import {PARKING_CARS_PLAYER_MAX} from "../../shared/parking";
import {MINIGAME_TYPE} from "../../shared/minigame";
import {RESTORE_CODE_LIFETIME} from "../../shared/restore.account";
import {Mail} from "./mail";
import {BankHistoryItem} from "../../shared/atm";
import { getIp, incrementAuthCounter } from "./web";
import {cmute, syncMutePlayer} from "./admin";
import {safeZones} from "../../shared/savezone";
import {saveEntity} from "./typeorm";
import {zoneControlData} from "./gangwar";
import {DeathMath} from "./deadmatch";
import {StorageAlertData} from "../../shared/alertsSettings";
import {syncDeathId} from "./survival";
import {dialogSystem} from "./chat";
import {FamilyTasks} from "../../shared/family";
import {CargoBattleFamilyQuest} from "./families/quests/cargobattle";
import {
    CAR_FOR_PLAY_REWARD_MAX,
    LEVEL_FOR_PLAY_REWARD_MAX,
    MINUTES_FOR_PLAY_REWARD_MAX
} from "../../shared/reward.time";
import {ConstructionSystem} from "./construction";
import {CONSTRUCTION_REGISTER_POS} from "../../shared/construction";
import {BlackListEntity} from "./typeorm/entities/blacklist";
import {WarehouseEntity} from "./typeorm/entities/warehouse";
import {BAG_ATTACH, BagAttachData} from "../../shared/bag";
import {tablet} from "./tablet";
import {UserAchiev} from "./usermodule/achieve";
import {UserAnimation} from "./usermodule/animation";
import {UserQuest} from "./usermodule/quest";
import {getX2Param, UserStatic} from "./usermodule/static";
import {userPayDay} from "./usermodule/payday";
import {UserLicense} from "./usermodule/license";
import {UserWeapon} from "./usermodule/weapon";
import {getGpsMissionVehs} from "./task";
import {nonHiddenMasksIds} from "../../shared/masks";
import {PayData, PayType} from "../../shared/pay";
import {DeathMathLobby} from "./gungame";
import {isPlayerInActiveSafeZone} from "./safezone";
import {BizWar} from "./bizwar";
import {MiningStats} from "./mining";
import {SendUpdate} from "../../shared/GameVisualElement";
import {ExchangeServerData} from "./inventory.exchange";
import {UserQuestManager} from "./advancedQuests/userQuestManager";
import { UserStats } from './usermodule/stats'
import {UserBattlePassManager} from "./battlePass/userBattlePassManager";
import {COMMAND_EVENT_DIMENSION} from "../../shared/adminEvents/commandEvent/config";
import {ISLAND_BATTLE_DIMENSION} from "../../shared/islandBattle";
import {ISanitationSort} from "../../shared/jobs/sanitation/sort";
import {furniture} from "./houses/furniture";
import {fractionCfg} from "./fractions/main";
import {lscConfig} from "./businesses/lsc";
import {IPrisonData} from "../../shared/prison/IPrisonData";
import {PRISON_SPAWN_POSITIONS} from "../../shared/prison/config";
import {prison} from "./prison";
import {IPrisonTask} from "../../shared/prison/IPrisonTask";
import { AnimParam } from "../../shared/anim";
import { getAllLangs, langData, langString, langStringDefault, langType } from "../../shared/lang";
import { DEFAULT_SELECTED_LANG } from "../../shared/lang/default";

const COMBAT_BLOCK_TIME_S = 5;

mp.events.add('playerJoin', (player: PlayerMp) => {
    player.dimension = 10000 + player.id;
    player.setVariable("customHealth", player.health);
});

CustomEvent.registerClient('clearcurrentWeapon', player => {
    player.setVariable('currentWeapon', null);
})

CustomEvent.registerClient('anticheatNotify', (player, status: boolean) => {
    player.anticheatNotify = status;
})

CustomEvent.registerClient('gpsMarkSyncRequest', (player, pos: Vector3Mp) => {
    if(!player.user || !pos.x) return;
    if(!player.vehicle || player.user.isDriver) return;
    const driver = player.vehicle.getOccupant(0)
    if(!driver || !driver.user) return;
    menu.accept(driver, driver.user.LangString('user.gpsMarkSyncRequest', player.user.id)
    , 'small').then(status => {
        if(!status) return;
        driver.user.setWaypoint(pos.x, pos.y, pos.z, 'Passagier-Tag', true)
    })
})

CustomEvent.registerClient('damage:updateCombatBlock', (player) => {
    if (!mp.players.exists(player) || !player.user) {
        return;
    }

    player.user.lastCombatTimeMs = system.timestampMS;
});

CustomEvent.registerClient('admin:server:setLang', (player, lang: number) => {
    if (!mp.players.exists(player) || !player.user) {
        return;
    }
    const res = getAllLangs()[lang]
    if(res)
    player.user.lang = res;
});

export class User extends UserStatic {
    lang: langType = DEFAULT_SELECTED_LANG
    
    LangString(key: langData, ...args: (number | string | boolean)[]){
        return langString(this.lang, key, ...args);
    }

    get candyCount() {
        return this.entity.candyCount;
    }

    set candyCount(amount: number) {
        this.entity.candyCount = amount;
        //CustomEvent.triggerCef(this.player, 'hud:updateCandy', amount);
    }

    get lollipops(): number {
        return this.entity.lollipops;
    }

    set lollipops(amount: number) {
        this.entity.lollipops = amount;
        CustomEvent.triggerCef(this.player, 'hud:updateLollipops', amount);
    }

    lastSmoke: number = 0;
    vapeInHand: number = null;
    sanitationSquad: number = null;
    sanitationSort: ISanitationSort | null = null;
    sanitationTrashBag: boolean = false;

    wheelPrize: number = null
    antiBlockEnterVehicle: boolean = false;
    haveDiverMission: boolean = false;

    get prison(): IPrisonData | null {
        if (!this.entity.prison) return null;
        return JSON.parse(this.entity.prison);
    }

    set prison(data: IPrisonData | null) {
        this.entity.prison = data === null ? null : JSON.stringify(data);
    }

    prisonLastEat: number = null;
    prisonLastDrink: number = null;

    giveLollipops(amount: number) {
        if (amount < 0) {
            throw new Error('Amount cant be less then 0')
        }

        this.lollipops = this.lollipops + amount;
    }

    takeLollipops(amount: number) {
        if (amount < 0) {
            throw new Error('Amount cant be less then 0')
        }

        amount = amount > this.lollipops ? this.lollipops : amount;
        this.lollipops = this.lollipops - amount;
    }

    giveCandies(amount: number) {
        if (amount < 0) {
            throw new Error('Amount cant be less then 0')
        }

        this.candyCount = this.candyCount + amount;
    }

    takeCandies(amount: number) {
        if (amount < 0) {
            throw new Error('Amount cant be less then 0')
        }

        amount = amount > this.candyCount ? this.candyCount : amount;
        this.candyCount = this.candyCount - amount;
    }

    stats: UserStats

    deathTimeEnd?: number;

    exchangeData: ExchangeServerData;

    afterLoginEvents:(()=>void)[] = [];

    nextDonateRoulleteDrop: number | undefined = undefined; 
    
    achiev: UserAchiev

    get is_media(){
        return this.vipData && this.vipData.media
    }
    
    lastFamilyActions: [number, number][] = [];// ID Ð´ÐµÐ¹ÑÑ‚Ð²Ð¸Ñ, Ð²Ñ€ÐµÐ¼Ñ Ð¸ÑÐ¿Ð¾Ð»ÑŒÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ

    socket: Socket;

    get socketId(){
        return this.socket?.id;
    }

    private attachListData: (string | [string, ...number[]])[] = [];
    get attachList(){
        return this.attachListData
    }
    set attachList(val){
        this.attachListData = val && val.length ? val : [];
        this.attachSync();
    }
    addAttachment = (id: string) => {
        if(this.attachList.includes(id)) return;
        this.attachList = [...this.attachList, id]
    }
    removeAttachment = (id: string) => {
        if(!this.attachList.includes(id)) return;
        let old = [...this.attachList]
        old.splice(old.findIndex(q => q === id), 1)
        this.attachList = [...old]
    }

    get inventoryAttachSync(){
        return this.weaponClass.inventoryAttachSync
    }

    hasAttachment = (id: string)  => {
        return this.attachList.includes(id)
    }

    private attachSync = () => {
        if(!this.exists) return;
        this.player.setVariable('attachObjects', this.attachList)
    }


    brTeam: number;

    readonly entity: UserEntity
    private anticheatData: AntiCheatUserData
    private ent_spam_protect: boolean;
    readonly player: PlayerMp;
    readonly account: AccountEntity;

    private inventoryPasswordStorage = new Map<string, number>()
    tempData: {
        oldpos?: {
            x: number;
            y: number;
            z: number;
            h: number;
            d: number;
        },
        /** Ð˜Ð³Ñ€Ð¾Ðº Ð½ÐµÐ´Ð°Ð²Ð½Ð¾ Ð»Ð¾Ð²Ð¸Ð» Ñ€Ñ‹Ð±Ñƒ, Ð¸ ÐºÐ°ÐºÐ¾Ðµ Ñ‚Ð¾ Ð²Ñ€ÐµÐ¼Ñ Ñ€Ñ‹Ð±Ð°Ñ‡Ð¸Ñ‚ÑŒ Ð½Ðµ ÑÐ¼Ð¾Ð¶ÐµÑ‚ Ñ„Ð¸Ð·Ð¸Ñ‡ÐµÑÐºÐ¸. Ð’ Ð¾Ð±Ñ‰ÐµÐ¼ Ð·Ð°Ñ‰Ð¸Ñ‚Ð° Ð¾Ñ‚ Ñ‡Ð¸Ñ‚Ð¾Ð² */
        fishing?: boolean
        fishToCatch?: number
    }
    readonly lastEnterPosition: { x: number; y: number; z: number; h: number; d: number };

    get chatMuted() {
        if (!this.exists) return null;
        return this.player.getVariable('muted:chat') ? cmute.get(this.id) : null
    }
    /** Ð˜Ð³Ñ€Ð¾Ðº Ð½ÐµÐ´Ð°Ð²Ð½Ð¾ Ð¾Ñ‚Ð¿Ñ€Ð°Ð²Ð»ÑÐ» Ð·Ð°Ð¿Ñ€Ð¾Ñ (TENCODE Ð¸Ð»Ð¸ Ð²Ñ‹Ð·Ð¾Ð² ÑÐ»ÑƒÐ¶Ð±Ñ‹) */
    sendDispatch = false;
    lastDispatch = -1
    answerDispatch = false;
    spectatePos: [number, number, number, number]
    private get currentWeaponData(){
        return this.weaponClass.currentWeaponData
    }
    private set currentWeaponData(val){
        this.weaponClass.currentWeaponData = val;
    }
    load: boolean;
    save_wait: boolean;
    private grab_money_data = 0;
    private grab_item_data: {id: number, amount: number}[] = [];
    private box_game_owner = false;
    /** Ð Ð°Ð±Ð¾Ñ‚Ð°ÐµÑ‚ Ñ‚Ð°ÐºÑÐ¸ÑÑ‚Ð¾Ð¼ */
    taxiJob = false;
    /** ÐÑ€ÐµÐ½Ð´Ð¾Ð²Ð°Ð½Ñ‹Ð¹ Ð² Ñ‚Ð°ÐºÑÐ¾Ð¿Ð°Ñ€ÐºÐµ Ñ‚Ñ€Ð°Ð½ÑÐ¿Ð¾Ñ€Ñ‚ */
    taxiCar: VehicleMp;
    rodInHandId: number = 0;

    killedByPolice: PlayerMp

    lastReanimationTime: number = 0;
    // deathWantedReason: string
    // deathWantedLevel: number

    /** ÐžÐ±Ñ€Ð°Ð±Ð¾Ñ‚ÐºÐ° Ð¸Ð³Ñ€Ð¾ÐºÐ° Ð¿Ñ€Ð¸ Ð²Ñ‹Ñ…Ð¾Ð´Ðµ Ñ ÑÐµÑ€Ð²ÐµÑ€Ð° Ð¸Ð»Ð¸ ÑÐ¼ÐµÑ€Ñ‚Ð¸. */

    get vehicle_limit() {
        return this.entity.vehicles_limit
    }
    
    set vehicle_limit(val) {
        this.entity.vehicles_limit = val;
        this.save();
    }
    addVehicleLimit = () => {
        this.vehicle_limit = this.vehicle_limit + 1;
    }

    get current_vehicle_limit() {
        return this.entity.vehicles_limit + DEFAULT_VEHICLE_PLAYER_LIMIT
    }

    deadLeaveEvent = () => {
        this.grab_money_shop = 0
        const pos = this.player ? this.player.position : null;
        const dimension = this.player ? this.player.dimension : 0;
        if (pos) {
            if (this.grab_money) {
                const sum = this.grab_money;
                let pick = false;
                const shape = colshapes.new(pos, this.LangString('user.deadLeaveEvent', system.numberFormat(this.grab_money)), target => { // 🈶 "You cannot pick up a bag of money"
                    const targetuser = target.user;
                    if (!targetuser) return;
                    const targetFraction = targetuser.fractionData;
                    if (!targetFraction || targetFraction.id === 16) return target.notify(targetuser.LangString('user.deadLeaveEvent.errfaction'), "error"); // 🈶 "You cannot pick up a bag of money"
                    targetuser.playAnimationWithResult(['anim@heists@money_grab@duffel', 'loop'], 15, targetuser.LangString("user.deadLeaveEvent.anim"), target.heading, MINIGAME_TYPE.MONEY).then(status => { // 🈶 "Pick up money"
                        if (!status) return;
                        if (!mp.players.exists(target)) return;
                        if (pick) return target.notify(targetuser.LangString("user.deadLeaveEvent.anim.pick"), "error"); // 🈶 "The bag has already been picked up"
                        targetuser.grab_money += sum;
                        pick = true;
                        if (shape) shape.destroy();
                    })

                }, {
                    type: 29,
                    dimension,
                    color: [0, 255, 255, 60],
                    radius: 3
                })
                setTimeout(() => {
            if (!this.isValid()) return; // Skip if player is no longer valid
                    if (pick) return;
                    pick = true;
                    if (shape) shape.destroy();
                }, 10 * 60000)
                this.grab_money = 0;
            }

            if (this.grab_item && this.grab_item.length > 0) {
                const items = [...this.grab_item];
                let pick = false;
                const shape = colshapes.new(pos, target => target.user.LangString("user.deadLeaveEvent.colshape"), target => { // 🈶 "Bag with things"
                    const targetuser = target.user;
                    if (!targetuser) return;
                    const targetFraction = targetuser.fractionData;
                    if (!targetFraction || targetFraction.id === 16) return target.notify(targetuser.LangString("user.deadLeaveEvent.colshape.faction"), "error"); // 🈶 "You cannot pick up a bag of money"
                    targetuser.playAnimationWithResult(['anim@heists@money_grab@duffel', 'loop'], 20, targetuser.LangString('user.deadLeaveEvent.colshape.anim'), target.heading).then(status => { // 🈶 "Pack"
                        if (!status) return;
                        if (!mp.players.exists(target)) return;
                        if (pick) return target.notify(targetuser.LangString("user.deadLeaveEvent.colshape.anim.pick"), "error"); // 🈶 "The bag has already been picked up"
                        items.map(q => targetuser.giveGrabItem(q.id, q.amount))
                        pick = true;
                        if (shape) shape.destroy();
                    })

                }, {
                    type: 30,
                    dimension,
                    color: [0, 255, 255, 60],
                    radius: 2
                })
                setTimeout(() => {
            if (!this.isValid()) return; // Skip if player is no longer valid
                    if (pick) return;
                    pick = true;
                    if (shape) shape.destroy();
                }, 10 * 60000)
                this.grab_item = null;
            }


        }
        //? Ð“Ð¾Ð½ÐºÐ¸
        const inRace = raceRegisteredPlayers.findIndex(q => q === this.player);
        if (inRace > -1) {
            raceRegisteredPlayers.splice(inRace, 1)
        }
        raceSelectedCars.delete(this.id);
        if (raceCarsEntity.has(this.id) && mp.vehicles.exists(raceCarsEntity.get(this.id))) {
            raceCarsEntity.get(this.id).destroy();
        }
        raceCarsEntity.delete(this.id);
    }

    /** Ð¡Ð¸Ð½Ñ…Ñ€Ð¾Ð½Ð¸Ð·Ð°Ñ†Ð¸Ñ ÑÑƒÐ¼ÐºÐ¸ Ð½Ð° Ð¸Ð³Ñ€Ð¾ÐºÐµ */
    sync_bag = () => {
        if (!this.exists) return;
        let need:BagAttachData;
        if (this.grab_money) need = BAG_ATTACH.grab_money;
        if (!need && this.grab_money_shop) need = BAG_ATTACH.grab_money_shop;
        if (!need && this.grab_item && this.grab_item.length > 0) need = BAG_ATTACH.grab_item;
        if (!need && this.gr6Money) need = BAG_ATTACH.gr6Money;
        if (!need && this.box_game_owner) need = BAG_ATTACH.box_game_owner;
        if (!need) {
            const inv = this.inventory
            
            if (this.entity.selectedBag && CONTAINERS_DATA.find(b => b.item_id === this.entity.selectedBag)?.bag_sync) {
                need = CONTAINERS_DATA.find(b => b.item_id === this.entity.selectedBag).bag_sync
            } else {
                CONTAINERS_DATA.filter(q => q.bag_sync).map(q => {
                    if (need) return;
                    if (inv.find(s => s.item_id === q.item_id))
                        need = q.bag_sync
                })
            }
        }

        if (need) this.player.setClothes(5, need.d, need.t, need.p);
        else this.player.setClothes(5, 0, 0, 2);
    }

    get illData() {
        return this.entity.ill
    }

    getIll = (id: IllId) => {
        return this.entity.ill[id] || 0;
    }

    setIll = (id: IllId, value: number) => {
        const cfg = illData.find(q => q.id === id);
        if (!cfg) return;
        if (value < 0) value = 0;
        if (cfg.max < value) value = cfg.max;
        let oldIll = {...this.entity.ill};
        oldIll[id] = value;
        this.entity.ill = oldIll;
    }

    addIll = (id: IllId, value: number) => {
        const cfg = illData.find(q => q.id === id);
        if (!cfg) return;
        if (this.getIll(id) >= cfg.critical) this.setIll(id, system.biggestNumber(cfg.critical, this.getIll(id) - value))
        else this.setIll(id, this.getIll(id) + value)
    }

    removeIll = (id: IllId, value: number) => {
        this.setIll(id, this.getIll(id) - value);
    }

    /** Ð¢Ð°Ð¹Ð¼ÐµÑ€ Ð¸ÑÐ¿Ð¾Ð»ÑŒÐ·Ð¾Ð²Ð°Ð½Ð¸Ñ Ð¼ÐµÐ´Ð¸ÐºÐ°Ð¼ÐµÐ½Ñ‚Ð¾Ð² Ð¸ Ð¿Ñ€Ð¾Ñ‡ÐµÐ³Ð¾ */
    pillUseCoolDown = new Map();

    get afk(): boolean {
        return !this.exists || !!this.player.getVariable('afk');
    }

    set afk(val) {
        if (!this.exists) return;
        this.player.setVariable('afk', val);
    }

    get grab_money() {
        return this.grab_money_data
    }

    set grab_money(val) {
        this.grab_money_data = val;
        this.sync_bag();
    }

    private grab_money_shop_data = 0
    get grab_money_shop() {
        return this.grab_money_shop_data
    }

    set grab_money_shop(val) {
        this.grab_money_shop_data = val;
        this.sync_bag();
    }


    get grab_item() {
        return this.grab_item_data || []
    }

    set grab_item(val) {
        if(!val) val = [];
        this.grab_item_data = val;
        this.sync_bag();
    }
    giveGrabItem = (id: number, amount: number = 1)=> {
        const items = [...this.grab_item];
        const item = items.find(q => q.id === id);
        if(item) item.amount += amount;
        else items.push({id, amount})
        this.grab_item = items;
    }


    get boxgame_owner() {
        return this.box_game_owner
    }

    set boxgame_owner(val) {
        this.box_game_owner = val;
        this.sync_bag();
    }

    get dbid() {
        return this.id
    }

    /** Ð¢ÐµÐºÑƒÑ‰Ð°Ñ Ð²Ð¸Ð¿ÐºÐ° */
    get vip() {
        return this.entity.vip
    }

    /** ÐžÐºÐ¾Ð½Ñ‡Ð°Ð½Ð¸Ðµ Ñ‚ÐµÐºÑƒÑ‰ÐµÐ¹ Ð²Ð¸Ð¿ÐºÐ¸ */
    get vip_end() {
        return this.entity.vip_end
    }

    /** Ð”Ð°Ð½Ð½Ñ‹Ðµ Ð¿Ð¾ Ñ‚ÐµÐºÑƒÑ‰ÐµÐ¹ Ð²Ð¸Ð¿ÐºÐµ */
    get vipData() {
        if (!this.vip) return null;
        if (system.timestamp > this.entity.vip_end) return null;
        const cfg = getVipConfig(this.vip);
        if (!cfg) return null;
        /** Ð¡Ñ€Ð¾Ðº Ð¾ÐºÐ¾Ð½Ñ‡Ð°Ð½Ð¸Ñ Ð²Ð¸Ð¿ÐºÐ¸ */
        const end = this.entity.vip_end;
        return {
            ...cfg, end
        }
    }

    giveVip = (vip: VipId, days: number) => {
        if (system.timestamp < this.entity.vip_end && this.vip === vip) this.entity.vip_end += days * 24 * 60 * 60
        else this.entity.vip_end = system.timestamp + (days * 24 * 60 * 60);
        this.entity.vip = vip;
        this.save();
        CustomEvent.triggerClient(this.player, "vip:data", this.vip, this.vip_end)

        this.updateUserInAllProperty();
        this.player.setVariable('vip', this.entity.vip);
    }

    removeVip = () => {
        this.entity.vip = null;
        this.entity.vip_end = 0;
        this.entity.save();
        CustomEvent.triggerClient(this.player, "vip:data", this.vip, this.vip_end)

        this.updateUserInAllProperty();
        this.player.setVariable('vip', this.entity.vip);
    }

    /**
     * ÐžÐ±Ð½Ð¾Ð²Ð¸Ñ‚ÑŒ UserEntity Ð² ÑÑƒÑ‰Ð½Ð¾ÑÑ‚ÑÑ…, Ð² ÐºÐ¾Ñ‚Ð¾Ñ€Ñ‹Ñ… ÐµÑÑ‚ÑŒ ÑÑÑ‹Ð»ÐºÐ° Ð½Ð° Ñ‚ÐµÐºÑƒÑ‰ÐµÐ³Ð¾ ÑÑ‚Ð¾Ð³Ð¾ Ð¿Ð¾Ð»ÑŒÐ·Ð¾Ð²Ð°Ñ‚ÐµÐ»Ñ
     */
    updateUserInAllProperty = () => {
        if (this.houseEntity) {
            this.houseEntity.user = this.entity;
        }

        if (this.warehouseEntity) {
            this.warehouseEntity.user = this.entity;
        }

        if (this.business) {
            this.business.user = this.entity;
        }

        this.myVehicles.forEach(vehicle => {
           vehicle.data.user = this.entity;
        });
    }

    /** Ð”Ð°Ð½Ð½Ñ‹Ðµ Ð¿Ð¾ Ð»Ð¸Ñ†ÐµÐ½Ð·Ð¸ÑÐ¼ Ð¸Ð³Ñ€Ð¾ÐºÐ° */
    get licenses() {
        return this.licenseClass.licenses
    }

    set licenses(val) {
        this.licenseClass.licenses = val;
    }

    /** ÐŸÑ€Ð¾Ð²ÐµÑ€ÐºÐ° Ð½Ð° Ð½Ð°Ð»Ð¸Ñ‡Ð¸Ðµ Ð°ÐºÑ‚Ð¸Ð²Ð½Ð¾Ð¹ Ð»Ð¸Ñ†ÐµÐ½Ð·Ð¸Ð¸ */
    get haveActiveLicense() {
        return this.licenseClass.haveActiveLicenseQ
    }

    /** ÐŸÑ€Ð¾Ð²ÐµÑ€ÐºÐ° Ð½Ð° Ð½Ð°Ð»Ð¸Ñ‡Ð¸Ðµ Ð°ÐºÑ‚Ð¸Ð²Ð½Ð¾Ð¹ Ð»Ð¸Ñ†ÐµÐ½Ð·Ð¸Ð¸ */
    get getLicense() {
        return this.licenseClass.getLicenseQ
    }

    /** Ð’Ñ‹Ð´Ð°Ñ‡Ð° Ð»Ð¸Ñ†ÐµÐ½Ð·Ð¸Ð¸ Ð½Ð° Ð¾Ð¿Ñ€ÐµÐ´ÐµÐ»Ñ‘Ð½Ð½Ñ‹Ð¹ ÑÑ€Ð¾Ðº Ð² Ð´Ð½ÑÑ… */
    get giveLicense() {
        return this.licenseClass.giveLicenseQ
    }

    /** Ð˜Ð·ÑŠÑÑ‚ÑŒ Ð»Ð¸Ñ†ÐµÐ½Ð·Ð¸ÑŽ Ñƒ Ð¸Ð³Ñ€Ð¾ÐºÐ° */
    get removeLicense() {
        return this.licenseClass.removeLicense
    }

    get giveDocument() {
        return this.licenseClass.giveDocument
    }

    get giveFakeDocument() {
        return this.licenseClass.giveFakeDocument
    }

    get giveDocumentData() {
        return this.licenseClass.giveDocumentData
    }

    get currentWeapon(){
        return this.weaponClass.currentWeapon
    }
    set currentWeapon(val){
        this.weaponClass.currentWeapon = val;
    }

    get syncAddonsWeapon(){
        return this.weaponClass.syncAddonsWeapon
    }
    get reloadCurrentWeapon(){
        return this.weaponClass.reloadCurrentWeapon
    }

    get currentWeaponSync(){
        return this.weaponClass.currentWeaponSync
    }



    get hotkeys(): [number, number, number, number, number] {
        const data: number[] = JSON.parse(this.entity.hotkeys);
        if (data.length !== 5) return [data[0], data[1], data[2], data[3], data[4]]
        return JSON.parse(this.entity.hotkeys)
    }

    set hotkeys(param) {
        this.entity.hotkeys = JSON.stringify(param)
    }

    get partner() {
        return this.entity.partnerId
    }
    set partner(val) {
        this.entity.partnerId = val;
        this.save();
    }

    get password() {
        return this.account.password
    }

    newPassword(password: string){
        this.account.password = account.hashPassword(password);
        this.account.save();
    }
