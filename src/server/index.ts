import {warehouses} from "./modules/warehouse";
import {JobDress} from "./modules/job.dress";
import fs from 'fs';
import {initDatabaseConnection} from "./modules/typeorm"
import {loadVehicleConfigs, Vehicle} from './modules/vehicles'
import {inventory} from './modules/inventory'
import {business} from './modules/business'
import {houses} from './modules/houses';
import {dress} from './modules/customization';
import {system} from './modules/system';
import './modules/'
import {fractionChest} from "./modules/chest";
import {FractionGarage} from "./modules/fraction.garages";
import {fractionChestOrder} from "./modules/chest.order";
import {MoneyChestClass} from "./modules/money.chest";
import {race} from "./modules/race";
import {duels} from "./modules/duels";
import {fetchIp} from "./modules/web";
import {loadAdsDB} from "./modules/main";
import {loadGangZone} from "./modules/gangwar";
import {Family} from './modules/families/family';
import {loadAllVotes} from "./modules/vote";
import {Logs} from "./modules/logs";
import {loadTop3Drifters} from "./modules/drift";
import {marketItemsDb} from "./modules/market/marketItemsDb";
import {promocodes1x} from "./modules/onetimePromocodes";
import { initLogsDatabaseConnection } from './modules/typeorm/logs'
import {loadConfig} from "./modules/businesses/lsc";
import { langStringDefault } from "../shared/lang";
import { fractionsManager } from "./modules/fractions/main";

const chalk = require('chalk');
const os = require('os');

const version = 'v3.14.159'; 
const pcName = os.hostname(); 
const currentLang = langStringDefault;

process.env.TZ = 'Europe/Berlin'
process.env.TZ = 'Europe/Berlin'
mp.events.delayInitialization = true;


console.log(chalk.bold.magentaBright(`
    ██████╗ ███╗   ██╗██╗   ██╗██╗  ██╗
   ██╔═══██╗████╗  ██║╚██╗ ██╔╝╚██╗██╔╝
   ██║   ██║██╔██╗ ██║ ╚████╔╝  ╚███╔╝ 
   ██║   ██║██║╚██╗██║  ╚██╔╝   ██╔██╗ 
   ╚██████╔╝██║ ╚████║   ██║   ██╔╝ ██╗
    ╚═════╝ ╚═╝  ╚═══╝   ╚═╝   ╚═╝  ╚═╝
`));

console.log(chalk.blueBright(`
  ONYX Version: ${chalk.cyanBright(version)}
  Rework by: ${chalk.greenBright('Snozxyx (github.com/snozxyx)')}
  Licensed to: ${chalk.yellowBright(pcName)}
  Your current server-language is set to: ${chalk.redBright(currentLang)}
  Enjoy and report all bugs to their corresponding devs.
`));

setTimeout(() => {
  console.log(chalk.gray('starting onyx-server...'));
}, 3000);

system.debug.success('[SYSTEM] loading serverside-modules')

initLogsDatabaseConnection()

initDatabaseConnection().then(async (q) => {
    await houses.load();
    if (fs.existsSync('./client_packages/dress.json.js')){
        system.debug.debug(`[Clothes] remove dress.json.js in client_packages to avoid errors (!)`);
        fs.unlinkSync('./client_packages/dress.json.js');
    } else {
        system.debug.debug(`[Clothes] no dress-config found, creating one.`);
    }
    await loadConfig()
    await dress.load();
    await business.load();
    await fetchIp()
    system.debug.success('Loading the basic modules required before initialization');    if(!mp.config.announce) mp.events.delayInitialization = false;
    await inventory.load();
    await loadVehicleConfigs()
    await Vehicle.spawnPlayersVehicles();
    await FractionGarage.loadAll()
    await MoneyChestClass.loadAll()
    await race.loadAll()
    await duels.loadAll()
    await JobDress.loadAll()
    await loadAdsDB()
    await fractionsManager.initialize()
    await Family.load();
    await fractionChest.loadAll()
    await fractionChestOrder.loadAll()
    await loadAllVotes()
    await warehouses.loadAll()
    await Logs.loadAll()
    await loadTop3Drifters()
    await marketItemsDb.init();
    await promocodes1x.load();
    loadGangZone()
    
    // Initialize Admin Panel Integration
    setTimeout(() => {
        console.log(chalk.blueBright('🔗 Initializing Admin Panel Integration...'));
        // AdminPanelIntegration.init() is called automatically in the module
    }, 5000);
    
    system.debug.success('Alle Module sind geladen');
    system.debug.success('--------------------');
    if (mp.config.announce) mp.events.delayInitialization = false;
});