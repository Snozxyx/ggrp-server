import {FractionsEntity} from "../typeorm/entities/fractions";
import {CustomEvent} from "../custom.event";
import {IFractionDTO} from "../../../shared/fractions/IFractionDTO";
import {FRACTION_RIGHTS, IFractionRank} from "../../../shared/fractions/ranks";
import {Fraction} from "./Fraction";
import {system} from "../system";
import {dbconnection} from "../typeorm";

class FractionsManager {
    public fractionsList: FractionsEntity[] = []
    public fractionsDTOs: IFractionDTO[] = []
    private initPromise: Promise<void> | null = null;

    constructor() {
        CustomEvent.registerClient("client:fractions-config:init", this.clientInit);
        // Don't auto-initialize here, wait for explicit call
    }

    private clientInit = (player: PlayerMp) => {
        this.fractionsDTOs.forEach(el => {
            CustomEvent.triggerClient(player, 'client:fractions-config:load', el);
        })
    }

    private syncClients(item: IFractionDTO) {
        mp.players.forEach(player => {
            CustomEvent.triggerClient(player, 'client:fractions-config:update', item);
        })
    }

    private async init() {
        // Ensure database connection is available
        if (!dbconnection || !dbconnection.isConnected) {
            console.log('Database not ready, retrying fractions initialization in 1 second...');
            setTimeout(() => this.init(), 1000);
            return;
        }

        try {
            const result = await FractionsEntity.find({});

            if (!result) return;

            this.fractionsList = result;

            this.fractionsList.forEach(el => {
                const dto: IFractionDTO = {
                    id: el.fractionId,
                    name: el.name,
                    desc: el.desc,
                    icon: el.icon,
                    gos: el.gos,
                    police: el.police,
                    government: el.government,
                    mafia: el.mafia,
                    gang: el.gang,
                    ranks: el.ranks.map(el => el.name),
                    moneybase: 400,
                    salaries: el.ranks.map(el => el.salary),
                    color: el.color,
                    blipgangcolor: el.blipgangcolor,
                    codes: el.codes,
                    spawn: el.spawn,
                    armour_male: el.armour_male,
                    armour_female: el.armour_female,
                    armour_male_small: el.armour_male_small,
                    armour_female_small: el.armour_female_small,
                    armorName: el.armorName
                }

                this.fractionsDTOs.push(dto);
            });

            console.log(`Loaded ${this.fractionsList.length} fractions`)
        } catch (error) {
            console.error('Error loading fractions:', error);
            // Retry after 2 seconds if there's an error
            setTimeout(() => this.init(), 2000);
        }
    }

    public async initialize(): Promise<void> {
        if (this.initPromise) {
            return this.initPromise;
        }

        this.initPromise = this.init();
        return this.initPromise;
    }

    public getFractionRanks(fractionId: number): IFractionRank[] {
        const item = this.fractionsList.find(el => el.fractionId === fractionId);

        if (!item) return [];

        return item.ranks;
    }

    public setFractionRanks(fractionId: number, items: IFractionRank[]) {
        const item = this.fractionsList.find(el => el.fractionId === fractionId);
        const fractionDtoItem = this.fractionsDTOs.find(el => el.id === fractionId);

        if (!item || !fractionDtoItem) return;

        item.ranks = items;
        fractionDtoItem.ranks = items.map(el => el.name);

        item.save().then(() => {
            this.syncClients(fractionDtoItem);
        });
    }
}

/** Faction manager (link to database) **/
const manager = new FractionsManager();
/** Object for data extraction **/
export const fraction = new Fraction(manager.fractionsList);
/** Storing timeouts for changing ranks in factions **/
const timeouts = new Map<number, number>();
/** Export manager for initialization **/
export { manager as fractionsManager };

CustomEvent.registerCef('fraction:getRights', (player: PlayerMp) => {
    if (!player.user || !player.user.fraction) return [];

    return fraction.getRightsForRank(player.user.fraction, player.user.rank);
})

// Old system (rotten)

export const fractionCfg = {
    get policeFactions() {
        return fractionCfg.list.filter(q => q.police).map(q => q.id)
    },
    get gangFactions() {
        return fractionCfg.list.filter(q => q.gang).map(q => q.id)
    },
    get mafiaFactions() {
        return fractionCfg.list.filter(q => q.mafia).map(q => q.id)
    },
    get gos() {
        return fractionCfg.list.filter(q => q.gos)
    },
    list: manager.fractionsDTOs,
    /** Search for faction configuration by its ID */
    getFraction: (fractionid: number) => {
        if (!fractionid || !manager.fractionsDTOs || manager.fractionsDTOs.length === 0) {
            return null;
        }
        return manager.fractionsDTOs.find(item => item.id == fractionid) || null;
    },
    /** Faction name */
    getFractionName: (fractionid: number) => {
        let data = fractionCfg.getFraction(fractionid)
        if (!data) return null;
        return data.name
    },
    /** Faction color */
    getFractionColor: (fractionid: number) => {
        let data = fractionCfg.getFraction(fractionid)
        if (!data) return "#fc0317";
        return data.color || "#fc0317"
    },
    /** Faction icon */
    getFractionIcon: (fractionid: number) => {
        let data = fractionCfg.getFraction(fractionid)
        if (!data) return null;
        return data.icon
    },
    /** Faction description */
    getFractionDesc: (fractionid: number) => {
        let data = fractionCfg.getFraction(fractionid)
        if (!data) return null;
        return data.desc
    },
    /** List of ranks */
    getFractionRanks: (fractionid: number) => {
        let data = fractionCfg.getFraction(fractionid)
        if (!data) return [];
        return data.ranks
    },
    /** Get leader rank */
    getLeaderRank: (fractionid: number) => {
        let data = fractionCfg.getFraction(fractionid)
        if (!data) return null;
        return data.ranks.length
    },
    getRankSalary: (fractionid: number, rank: number) => {
        let data = fractionCfg.getFraction(fractionid)
        if (!data) return 0;
        return data.salaries[rank - 1];
    },
    /** Get the rank of deputy leader */
    getSubLeaderRank: (fractionid: number) => {
        let data = fractionCfg.getFraction(fractionid)
        if (!data) return null;
        return data.ranks.length - 2
    },
    /** Whether a faction member is a leader */
    isLeader: (fractionid: number, rank: number) => {
        let data = fractionCfg.getFraction(fractionid)
        if (!data) return false;
        return data.ranks.length <= rank
    },
    /** Is a faction member a deputy leader */
    isSubLeader: (fractionid: number, rank: number) => {
        let data = fractionCfg.getFraction(fractionid)
        if (!data) return false;
        return (data.ranks.length - 1) <= rank
    },
    /** Allows you to find out whether the specified rank exists in the faction */
    isRankCorrect: (fractionid: number, rank: number) => {
        let data = fractionCfg.getFraction(fractionid)
        if (!data || !data.ranks[rank - 1]) return false;
        return true;
    },
    /** Allows you to find out whether the specified rank exists in the faction */
    getRankName: (fractionid: number, rank: number) => {
        let data = fractionCfg.getFraction(fractionid)
        if (!data) return null;
        if (!data.ranks[rank - 1]) return null;
        return data.ranks[rank - 1];
    },
    /** Calculating the money a faction member will earn */
    getPayDayMoney: (fractionid: number, rank: number) => {
        let data = fractionCfg.getFraction(fractionid)
        if (!data) return 0;
        return data.moneybase
        // + data.salaries * rank
    }
}

// Interactions with the tablet (mainly with the manager)

CustomEvent.registerCef('tablet:getRanks', (player: PlayerMp, fractionId: number) => {
    return manager.getFractionRanks(fractionId);
})

CustomEvent.registerCef('tablet:setRanks', (player: PlayerMp, ranks: IFractionRank[]) => {
    if (!player.user || !player.user.fraction || !fractionCfg.isLeader(player.user.fraction, player.user.rank)) return;
    if (!timeouts.has(player.user.fraction) || system.timestamp - timeouts.get(player.user.fraction) > 360) {
        timeouts.set(player.user.fraction, system.timestamp);
        manager.setFractionRanks(player.user.fraction, ranks);
        fraction.updateFractionsData(manager.fractionsList);
        player.notify('Changes saved successfully', 'success');
        player.user.log("tabletFraction", `Changed rank in fraction ${player.user.fraction}`)

    }else{
        player.notify('Bitte warte 5 Minuten.', 'error');
    }
})

CustomEvent.registerClient('fraction:haveDoorRights', (player: PlayerMp) => {
    if (!player.user || !player.user.fraction) return false;

    const result = fraction.getRightsForRank(player.user.fraction, player.user.rank);

    return result.includes(FRACTION_RIGHTS.DOORS);
})