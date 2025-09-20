import { IBattlePassSeason } from "../season";
import { langStringDefault } from "../../lang/index";
import {
  CoinsReward,
  ExpReward,
  InventoryItemReward,
  LuckyWheelReward,
  MoneyReward,
  RewardRarity,
  VipReward,
} from "../rewards";
import { FarmTaskConfig, FishingTaskConfig, HuntTaskConfig, JobTaskConfig } from "../tasks";

// New Battle Pass season: March
// Note: No ClothReward or VehicleReward entries are included as requested.
export const MARCH_SEASON: IBattlePassSeason = {
  id: "march-season",
  name: "March Season",
  levelExp: 1001,
  everyDayExp: {
    time: 5,
    exp: 250,
  },
  levelPrice: 250,
  // Placeholder end time (UTC: 2025-12-01T00:00:00Z). Adjust as needed.
  endTime: 1764547200,
  battlePassCost: 4000,
  discount: {
    // 0 => no active discount by default
    expires: 0,
    specialPrice: 3000,
  },
  rewards: [
    new LuckyWheelReward("Wheel Spin", RewardRarity.COMMON, "fortune", false),
    new CoinsReward("Coins", RewardRarity.COMMON, "coins1", false, 100),
    new VipReward("VIP Ruby", RewardRarity.COMMON, "vipR0", false, "Ruby", 7),
    new ExpReward("Exp", RewardRarity.COMMON, "exp", false, 3),
    new MoneyReward("Money", RewardRarity.COMMON, "money1", false, 25000),
    new CoinsReward("Coins", RewardRarity.COMMON, "coins1", false, 100),
    new LuckyWheelReward("Wheel Spin", RewardRarity.COMMON, "fortune", false),
    new InventoryItemReward("Fireworks", RewardRarity.RARE, "fire1", false, 868, 3),
    new VipReward("VIP Diamond", RewardRarity.COMMON, "vipD0", false, "Diamond", 3),
    new MoneyReward("Money", RewardRarity.COMMON, "money1", false, 30000),
    new ExpReward("Exp", RewardRarity.COMMON, "exp", false, 6),
    new CoinsReward("Coins", RewardRarity.COMMON, "coins1", false, 100),
    new MoneyReward("Money", RewardRarity.COMMON, "money0", false, 15000),
    new InventoryItemReward("Beetle Potion", RewardRarity.RARE, "z1", false, 10003, 2),
    new InventoryItemReward("Beetle Potion", RewardRarity.RARE, "z2", false, 10009, 3),
    new VipReward("VIP Sapphire", RewardRarity.COMMON, "vipS0", false, "Sapfire", 5),
    new ExpReward("Exp", RewardRarity.COMMON, "exp", false, 6),
    new MoneyReward("Money", RewardRarity.COMMON, "money0", false, 17000),
    new CoinsReward("Coins", RewardRarity.COMMON, "coins0", false, 50),
    new ExpReward("Exp", RewardRarity.COMMON, "exp", false, 12),
  ],
  globalTasks: [
    new JobTaskConfig(
      -1,
      "Electric Task",
      "Complete electric task",
      2000,
      1700,
      "electric"
    ),
    new JobTaskConfig(
      -1,
      "Bus Task",
      "Complete bus task",
      700,
      1700,
      "bus"
    ),
    new FishingTaskConfig(
      -1,
      "Fishing Task",
      "Complete fishing task",
      150,
      1700,
      9210
    ),
    new HuntTaskConfig(
      -1,
      "Hunt Task",
      "Complete hunt task",
      80,
      1700,
      830
    ),
    new FarmTaskConfig(
      -1,
      "Farm Task",
      "Complete farm task",
      2000,
      1700,
      7000,
      true
    ),
    new JobTaskConfig(
      -1,
      "Collector Task",
      "Complete collector task",
      500,
      1700,
      "collector"
    ),
    new JobTaskConfig(
      -1,
      "Repair Task",
      "Complete repair task",
      1200,
      1700,
      "apartmentRepair"
    ),
  ],
  basicTasks: [
    new JobTaskConfig(
      0,
      "Electric Task",
      "Complete electric task",
      60,
      450,
      "electric"
    ),
    new JobTaskConfig(
      1,
      "Bus Task",
      "Complete bus task",
      30,
      450,
      "bus"
    ),
    new FishingTaskConfig(
      2,
      "Fishing Task",
      "Complete fishing task",
      18,
      450,
      9210
    ),
    new HuntTaskConfig(
      3,
      "Hunt Task",
      "Complete hunt task",
      5,
      450,
      830
    ),
    new FarmTaskConfig(
      4,
      "Farm Task",
      "Complete farm task",
      40,
      450,
      7000,
      true
    ),
  ],
  randomExp: {
    exp: 400,
    hour: 19,
    minute: 0,
  },
};
