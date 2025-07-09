import { langStringDefault } from "../../lang/index";
import { ClothReward, CoinsReward, ExpReward, InventoryItemReward, LuckyWheelReward, MoneyReward, RewardRarity, VehicleReward, VipReward } from "../rewards";
import { IBattlePassSeason } from "../season";
import { FarmTaskConfig, FishingTaskConfig, HuntTaskConfig, JobTaskConfig } from "../tasks";

export const JULY_SEASON: IBattlePassSeason = {
    id: "july-season",
    name: langStringDefault("battlePass.seasons.july.d26bcd5b80c3f8acc678d57be0dc6aca"), // 🈶 "July Season"
    levelExp: 1001,
    everyDayExp: {
        time: 5,
        exp: 250
    },
    levelPrice: 250,
    endTime: 1743465600,
    battlePassCost: 4000,
    discount: {
        expires: 1659517200,
        specialPrice: 3000

    },
    rewards:[
        new LuckyWheelReward("Glücksrad Drehung", RewardRarity.COMMON, 'fortune', false),
        new VehicleReward('R820', RewardRarity.LEGENDARY, 'r820', true, 'r820'),
        new CoinsReward("Coins", RewardRarity.COMMON, 'coins1', false, 100),
        new VipReward("Vip Ruby", RewardRarity.COMMON, 'vipR0', false, 'Ruby', 7),
        new ExpReward("Exp", RewardRarity.COMMON, 'exp', false, 3),
        new ClothReward("Gucci Traningsanzug", RewardRarity.RARE, 'eba522a6', 'fbcfdc94', true, 'Gucci Traningsanzug - M', 'Gucci Traningsanzug - F', 'Standard', 'Standard'),
        new CoinsReward("Coins", RewardRarity.COMMON, 'coins1', false, 100),
        new LuckyWheelReward("Glücksrad Drehung", RewardRarity.COMMON, 'fortune', false),
        new InventoryItemReward("Gold camouflage", RewardRarity.RARE, 'camo1', false, 1604, 1),
        new VipReward("VIP Diamond", RewardRarity.COMMON, 'vipD0', false, 'Diamond', 3),
        new MoneyReward("Money.", RewardRarity.COMMON, 'money1', false, 25000),
        new ClothReward("Nike Teck", RewardRarity.RARE, '4863a3c6', '4863a3c6', true, 'Nike Teck - M', 'Nike Teck - M', 'Standard', 'Standard'),
        new CoinsReward("Coins", RewardRarity.COMMON, 'coins1', false, 100),
        new MoneyReward("Money.", RewardRarity.COMMON, 'money1', false, 30000),
        new VipReward("VIP Sapfire", RewardRarity.COMMON, 'vipS0', false, 'Sapfire', 7),
        new LuckyWheelReward("Glücksrad Drehung", RewardRarity.COMMON, 'fortune', false),
        new ExpReward("Exp", RewardRarity.COMMON, 'exp', false, 3),
        new ClothReward("Superman Oberteil", RewardRarity.RARE, 'a3eb79bf', 'a3eb79bf', true, 'Superman Oberteil - M', 'Superman Oberteil - M', 'Standard', 'Standard'),
        new CoinsReward("Coins", RewardRarity.COMMON, 'coins1', false, 100),
        new VehicleReward('GSX1000', RewardRarity.LEGENDARY, 'gsx1000', true, 'gsx1000'),
        new MoneyReward("Money.", RewardRarity.COMMON, 'money1', false, 30000),
        new ExpReward("Exp", RewardRarity.COMMON, 'exp', false, 6),
        new MoneyReward("Money.", RewardRarity.COMMON, 'money1', false, 30000),
        new ClothReward("Moncler Jacke", RewardRarity.RARE, 'bb93536', 'bb93536', true, 'Moncler Jacke - M', 'Moncler Jacke - M', 'Standard', 'Standard'),
        new CoinsReward("Coins", RewardRarity.COMMON, 'coins1', false, 100),
        new VipReward("VIP Sapfire", RewardRarity.COMMON, 'vipS0', false, 'Sapfire', 5),
        new ExpReward("Exp", RewardRarity.COMMON, 'exp', false, 6),
        new MoneyReward("Money.", RewardRarity.COMMON, 'money0', false, 15000),
        new LuckyWheelReward("Glücksrad Drehung", RewardRarity.COMMON, 'fortune', false),
        new ClothReward("Harry Potter Mantel", RewardRarity.RARE, 'dfbb208d', 'dfbb208d', true, 'Harry Potter Mantel - M', 'Harry Potter Mantel - M', 'Standard', 'Standard'),
        new VipReward("VIP Sapfire", RewardRarity.COMMON, 'vipS0', false, 'Sapfire', 5),
        new ExpReward("Exp", RewardRarity.COMMON, 'exp', false, 6),
        new CoinsReward("Coins", RewardRarity.COMMON, 'coins1', false, 100),
        new MoneyReward("Money.", RewardRarity.COMMON, 'money0', false, 17000),
        new InventoryItemReward("Gold camouflage", RewardRarity.RARE, 'camo1', false, 1604, 1),
        new ClothReward("Adidas Shorts", RewardRarity.RARE, 'b1078e3e', 'b1078e3e', true, 'Adidas Shorts - M', 'Adidas Shorts - M', 'Standard', 'Standard'),
        new ExpReward("Exp", RewardRarity.COMMON, 'exp', false, 3),
        new CoinsReward("Coins", RewardRarity.COMMON, 'coins1', false, 50),
        new CoinsReward("Coins", RewardRarity.COMMON, 'coins1', false, 50),
        new LuckyWheelReward("Glücksrad Drehung", RewardRarity.COMMON, 'fortune', false),
        new MoneyReward("Money.", RewardRarity.COMMON, 'money0', false, 10000),
        new ClothReward("Weißes Holster", RewardRarity.LEGENDARY, 'ed5fa471', 'ed5fa471', false, 'Zweibeiniges Holster Weiss - M', 'Zweibeiniges Holster Weiss - F', 'Zweibeiniges Holster Weiss - M', 'Zweibeiniges Holster Weiss - F'),
        new VipReward("VIP Sapfire", RewardRarity.COMMON, 'vipS0', false, 'Sapfire', 3),
        new ExpReward("Exp", RewardRarity.COMMON, 'exp', false, 3),
        new ClothReward("Nice Hose", RewardRarity.RARE, 'a51883d9', 'a51883d9', true, 'Nice Hose - M', 'Nice Hose - M', 'Standard', 'Standard'),
        new VipReward("VIP Diamond", RewardRarity.COMMON, 'vipD1', false, 'Diamond', 3),
        new MoneyReward("Money.", RewardRarity.COMMON, 'money0', false, 10000),
        new ClothReward("Gucci Hose", RewardRarity.RARE, 'ffe07024', 'a6ac8d65', true, 'Gucci Hose - M', 'Gucci Hose - F', 'Standard', 'Standard'),



        new ExpReward("Exp", RewardRarity.COMMON, 'exp', false, 3),
        new CoinsReward("Coins", RewardRarity.COMMON, 'coins0', false, 50),
        new VehicleReward('Frogger', RewardRarity.LEGENDARY, 'frogger', true, 'frogger'),
        new MoneyReward("Money.", RewardRarity.COMMON, 'money0', false, 10000),
        new LuckyWheelReward("Glücksrad Drehung", RewardRarity.COMMON, 'fortune', false),
        new ClothReward("Gucci Schuhe", RewardRarity.RARE, 'd43d72a4', 'd43d72a4', true, 'Gucci Schuhe - M', 'Gucci Schuhe - F', 'Standard', 'Standard'),



        new ExpReward("Exp", RewardRarity.COMMON, 'exp', false, 6),
        new CoinsReward("Coins", RewardRarity.COMMON, 'coins0', false, 50),
        new MoneyReward("Money", RewardRarity.COMMON, 'money0', false, 10000),
        new MoneyReward("Money", RewardRarity.COMMON, 'money0', false, 10000),
        new CoinsReward("Coins", RewardRarity.COMMON, 'coins0', false, 50),
        new ClothReward("Kurzes Kleid mit Gürtel", RewardRarity.RARE, 'ed7162b0', 'ed7162b0', false, 'Kurzes Kleid mit Gürtel - F', 'Kurzes Kleid mit Gürtel - F', 'Standard', 'Standard'),


        new VipReward("Vip Ruby", RewardRarity.COMMON, 'vipR0', false, 'Ruby', 7),
        new CoinsReward("Coins", RewardRarity.COMMON, 'coins0', false, 50),
        new VipReward("Vip Ruby", RewardRarity.COMMON, 'vipR0', false, 'Ruby', 7),
        new MoneyReward("Money.", RewardRarity.COMMON, 'money0', false, 10000),
        new LuckyWheelReward("Glücksrad Drehung", RewardRarity.COMMON, 'fortune', false),
        new ClothReward("Nice Tanktop", RewardRarity.RARE, '28c65cee', '28c65cee', false, 'Nice Tanktop - F', 'Nice Tanktop - F', 'Standard', 'Standard'),


        new ExpReward("Exp", RewardRarity.COMMON, 'exp', false, 6),
        new CoinsReward("Coins", RewardRarity.COMMON, 'coins0', false, 50),
        new InventoryItemReward("Fireworks", RewardRarity.RARE, 'fire1', false, 868, 3),
        new MoneyReward("Money", RewardRarity.COMMON, 'money0', false, 11000),
        new InventoryItemReward("Fireworks", RewardRarity.RARE, 'fire1', false, 868, 3),
        new ClothReward("Collage Outfit", RewardRarity.RARE, 'd5047760', 'd5047760', false, 'Collage Outfit - F', 'Collage Outfit - F', 'Standard', 'Standard'),



        new ExpReward("Exp", RewardRarity.COMMON, 'exp', false, 5),
        new MoneyReward("Money.", RewardRarity.COMMON, 'money0', false, 11000),
        new MoneyReward("Money.", RewardRarity.COMMON, 'money0', false, 11000),
        new CoinsReward("Coins", RewardRarity.COMMON, 'coins0', false, 50),
        new LuckyWheelReward("Glücksrad Drehung", RewardRarity.COMMON, 'fortune', false),
        new ClothReward("Rock mit Kniestrümpfen", RewardRarity.RARE, 'fab38a62', 'fab38a62', false, 'Rock mit Kniestrümpfen - F', 'Rock mit Kniestrümpfen - F', 'Standard', 'Standard'),





        new InventoryItemReward("Armadillo beetle potion", RewardRarity.RARE, 'z1', false, 10003, 2),
        new CoinsReward("Coins", RewardRarity.COMMON, 'coins0', false, 50),
        new InventoryItemReward("Armadillo beetle potion", RewardRarity.RARE, 'z2', false, 10009, 3),
        new InventoryItemReward("Armadillo beetle potion", RewardRarity.RARE, 'z2', false, 10009, 3),
        new ExpReward("Exp", RewardRarity.COMMON, 'exp', false, 6),
        new ClothReward("Hot Pants mit Kniestrümpfen", RewardRarity.RARE, '4adacdf1', '4adacdf1', false, 'Hot Pants mit Kniestrümpfen - F', 'Hot Pants mit Kniestrümpfen - F', 'Standard', 'Standard'),







        new VipReward("VIP Diamond", RewardRarity.COMMON, 'vipD0', false, 'Diamond', 7),
        new ExpReward("Exp", RewardRarity.COMMON, 'exp', false, 12),
        new ExpReward("Exp", RewardRarity.COMMON, 'exp', false, 12),
        new CoinsReward("Coins", RewardRarity.COMMON, 'coins0', false, 100),
        new LuckyWheelReward("Glücksrad Drehung", RewardRarity.COMMON, 'fortune', false),
        new ClothReward("Squid Game Outfit", RewardRarity.LEGENDARY, 'b6d1efc5', 'b6d1efc5', false, 'Squid Game Outfit - F', 'Squid Game Outfit - F', 'Standard', 'Standard'),





        new MoneyReward("Money.", RewardRarity.RARE, 'money2', false, 20000),
        new MoneyReward("Money.", RewardRarity.RARE, 'money2', false, 20000),
        new ExpReward("Exp", RewardRarity.COMMON, 'exp', false, 3),
        new VipReward("Veep Ruby", RewardRarity.COMMON, 'vipR0', false, 'Ruby', 7),
        new VipReward("VIP Diamond", RewardRarity.COMMON, 'vipR1', false, 'Diamond', 7),
        new ClothReward("Flocken Brille", RewardRarity.LEGENDARY, 'a20f19d3', 'a20f19d3', false, 'Flocken Brille - M', 'Flocken Brille - F', 'Standard', 'Standard'),



        new MoneyReward("Money.", RewardRarity.RARE, 'money3', false, 50000),
        new MoneyReward("Money.", RewardRarity.RARE, 'money3', false, 50000),
        new CoinsReward("Coins", RewardRarity.COMMON, 'coins0', false, 900),
        new VehicleReward('Panamera', RewardRarity.LEGENDARY, 'Panamera', true, 'panamera17turbo')

    ],
    globalTasks:[
        new JobTaskConfig(-1, langStringDefault("battlePass.seasons.july.209fbdddfc3ba3fa0d6491d7406e0ae5"), langStringDefault("battlePass.seasons.july.6e710c26d9dc8e73cc347271f1189f0f"), 2000, 1700, "electric" ), // 🈶 "Work as an electrician"
        new JobTaskConfig(-1, langStringDefault("battlePass.seasons.july.ea7f721edb88764c2873495e412fb4c5"), langStringDefault("battlePass.seasons.july.7e09808504c990d06cb74920b62670de"), 700, 1700, "bus" ), // 🈶 "Work as a driver"
        new FishingTaskConfig(-1, langStringDefault("battlePass.seasons.july.aeba26c192357ae491a05f01e904a5fd"), langStringDefault("battlePass.seasons.july.326ad241365649ed0ca5029b4162aabb"), 150, 1700, 9210 ), // 🈶 "Catch fish"
        new HuntTaskConfig(-1, langStringDefault("battlePass.seasons.july.ca0ff4fdb89bb123b4ff1b299a2a713c"), langStringDefault("battlePass.seasons.july.c90f8ee0483c8572de3559f878c7dc8b"), 80, 1700, 830 ), // 🈶 "Hunt"
        new FarmTaskConfig(-1, langStringDefault("battlePass.seasons.july.5ad959b34d70dfe4dbc4c1b3976510f3"), langStringDefault("battlePass.seasons.july.5da38b9d6711f1e709d135ecdd219781"), 2000, 1700, 7000, true ), // 🈶 "Work on the farm"
        new JobTaskConfig(-1, langStringDefault("battlePass.seasons.july.c02f336edf90799c06c1b31f558ee3b2"), langStringDefault("battlePass.seasons.july.d06528319753a9614ba71d3cf947af12"), 500, 1700, "collector" ), // 🈶 "Work as an inkastar"
        new JobTaskConfig(-1, langStringDefault("battlePass.seasons.july.e9c911bde7792257142ab1f6f10a46cb"), langStringDefault("battlePass.seasons.july.4a8b0a5314997b4b22f61d1557721ff4"), 1200, 1700, "apartmentRepair" ), // 🈶 "Build an apartment"
        new JobTaskConfig(-1, langStringDefault("battlePass.seasons.july.60f359ca63337f12a88601d5743142b3"), langStringDefault("battlePass.seasons.july.efa8fe64e25c22b0471b17fd3e046440"), 100, 1700, "diving" ), // 🈶 "Work as a diver"
        new FarmTaskConfig(-1, langStringDefault("battlePass.seasons.july.7c74bf6c6afbf40b6fb185e6c68da206"), langStringDefault("battlePass.seasons.july.4eeba5fc63be8d3c2a10ecd5fed0e6be"), 2000, 1700, 7021, false ), // 🈶 "Work on the farm"
        new HuntTaskConfig(-1, langStringDefault("battlePass.seasons.july.6d62d9ab93f36b2178595ad19072dc60"), langStringDefault("battlePass.seasons.july.c42bde8bbacb220f0717daae2c2a9f01"), 80, 1700, 831 ), // 🈶 "Hunt"
    ],
    basicTasks:[
        new JobTaskConfig(0, langStringDefault("battlePass.seasons.july.98f67b9095111a2338bda2612d7127b4"), langStringDefault("battlePass.seasons.july.f5d62dcfd893538cbe3843a1879075e0"), 60, 450, "electric" ), // 🈶 "Work as an electrician"
        new JobTaskConfig(1, langStringDefault("battlePass.seasons.july.83a2d5f85ce2cd79a5a7278475a5814e"), langStringDefault("battlePass.seasons.july.469a90264d288c9b86883f71c7e4a82b"), 30, 450, "bus" ), // 🈶 "Work as a driver"
        new FishingTaskConfig(2, langStringDefault("battlePass.seasons.july.658cf5716ed09819300b757cae0fcbcf"), langStringDefault("battlePass.seasons.july.b862487fe6c9e399bf02e1d966ecca7e"), 18, 450, 9210 ), // 🈶 "Catch fish"
        new HuntTaskConfig(3, langStringDefault("battlePass.seasons.july.26afdc809e5914403f361721e3817ee9"), langStringDefault("battlePass.seasons.july.a63da355a2047e1ed7c9aaebf9403648"), 5, 450, 830 ), // 🈶 "Hunt"
        new FarmTaskConfig(4, langStringDefault("battlePass.seasons.july.d8848106c56fff91725065efe636f5ff"), langStringDefault("battlePass.seasons.july.b1250a2438c3c9dbe10056cc2ae4adc2"), 40, 450, 7000, true ), // 🈶 "Work on the farm"
        new JobTaskConfig(5, langStringDefault("battlePass.seasons.july.49490fa0b4a294c1c68d8522c3c9f1ee"), langStringDefault("battlePass.seasons.july.e4d3d91b13bb89695c05a596fdb5a457"), 10, 450, "taxi" ), // 🈶 "Work as a taxi driver"
        new JobTaskConfig(6, langStringDefault("battlePass.seasons.july.1b129a8a7a83f2566fce21ce22336607"), langStringDefault("battlePass.seasons.july.285ee8c6725ab86f8694536b53bd0a99"), 15, 450, "collector" ), // 🈶 "Work as an inkastar"
        new JobTaskConfig(7, langStringDefault("battlePass.seasons.july.32bb4192b7b5ffd9dbc82ce8d10dbce6"), langStringDefault("battlePass.seasons.july.383a061aebcfb7004a5832297959346e"), 40, 450, "apartmentRepair" ), // 🈶 "Build an apartment"
        new JobTaskConfig(8, langStringDefault("battlePass.seasons.july.c7c7f4ac1505ac593fcd3dbc69896dde"), langStringDefault("battlePass.seasons.july.fd63d815f66007a7962b266115570397"), 5, 450, "diving" ), // 🈶 "Work as a diver"
        new FarmTaskConfig(9, langStringDefault("battlePass.seasons.july.6157d1ff51b8bc5cb954ea1962cc8cb7"), langStringDefault("battlePass.seasons.july.80eee5a7847f1c8528ed673fcb6f8bb7"), 45, 450, 7001, true ), // 🈶 "Work on the farm"
        new FarmTaskConfig(10, langStringDefault("battlePass.seasons.july.be27b3beb7d6b15ca68203c3fded57de"), langStringDefault("battlePass.seasons.july.1e1860797e7fc128d54b64f3c28f44e4"), 30, 450, 7021, false ), // 🈶 "Work on the farm"
        new HuntTaskConfig(11, langStringDefault("battlePass.seasons.july.d186dac430e9a5552a3c402fa428b17c"), langStringDefault("battlePass.seasons.july.6bb401de36a7cc6166ab4b82176c450b"), 2, 450, 831 ), // 🈶 "Hunt"
        new FarmTaskConfig(12, langStringDefault("battlePass.seasons.july.4e1910441b6fe19d5f4934f34dff2cad"), langStringDefault("battlePass.seasons.july.74d136d4c855b5adb429b6c401c74cda"), 90, 450, 7002, true ), // 🈶 "Work on the farm"
        new FarmTaskConfig(12, langStringDefault("battlePass.seasons.july.fc70613f5eea67ca023f246192fc2ee4"), langStringDefault("battlePass.seasons.july.acbbdd114335e0227d4cc5638e94e7bc"), 80, 450, 7022, false ), // 🈶 "Work on the farm"
        new FarmTaskConfig(13, langStringDefault("battlePass.seasons.july.50d8db28c6cbe74edbfa2eaba82650f0"), langStringDefault("battlePass.seasons.july.1802175893112e474cf6370c28f73f41"), 60, 450, 7003, true ), // 🈶 "Work on the farm"
        new FarmTaskConfig(14, langStringDefault("battlePass.seasons.july.ff5211b7cb92b513392d4ead109ed827"), langStringDefault("battlePass.seasons.july.b869408f1ea5d72fcdfb3149c1f33ea7"), 32, 450, 7023, false ), // 🈶 "Work on the farm"
        new FarmTaskConfig(15, langStringDefault("battlePass.seasons.july.99f8e4c483680d33a9c0c47175cfe150"), langStringDefault("battlePass.seasons.july.66a2dd311cdc78990ea8392b36aef1bf"), 43, 450, 7004, true ), // 🈶 "Work on the farm"
        new FarmTaskConfig(16, langStringDefault("battlePass.seasons.july.fb50e13912b1964ca7b673c799c4012c"), langStringDefault("battlePass.seasons.july.60b4ccf2d5227b1a7158e1d6413935d1"), 54, 450, 7024, false ), // 🈶 "Work on the farm"
        new FarmTaskConfig(17, langStringDefault("battlePass.seasons.july.5622ae5bf42d1b1e079b5095ee58e2b9"), langStringDefault("battlePass.seasons.july.4031c82b3b332c36a5dfe9bae84d5967"), 58, 450, 7005, true ), // 🈶 "Work on the farm"
        new FarmTaskConfig(18, langStringDefault("battlePass.seasons.july.f0e16ad449ff5f37b55934f14e9855af"), langStringDefault("battlePass.seasons.july.9586885deb80c69e846009a2dd92ebee"), 56, 450, 7025, false ), // 🈶 "Work on the farm"
        new FarmTaskConfig(19, langStringDefault("battlePass.seasons.july.bf2f5cd278164076e9cc962017f3d710"), langStringDefault("battlePass.seasons.july.0236df07bfe78dc686b4822f6194b77b"), 55, 450, 7006, true ), // 🈶 "Work on the farm"
        new FarmTaskConfig(20, langStringDefault("battlePass.seasons.july.be225d3731ce1b3c767cc7243b5d584e"), langStringDefault("battlePass.seasons.july.7fab2647b0602543ef6937b46e6947d7"), 50, 450, 7026, false ), // 🈶 "Work on the farm"
        new FarmTaskConfig(21, langStringDefault("battlePass.seasons.july.7ecb7b2bbd4478dbb4b33ea66916a701"), langStringDefault("battlePass.seasons.july.4662a08ff03aa6b1b91de9d8b687ed4c"), 70, 450, 7007, true ), // 🈶 "Work on the farm"
        new FarmTaskConfig(22, langStringDefault("battlePass.seasons.july.cf440e43ad56b8ddf484e65ca01e8652"), langStringDefault("battlePass.seasons.july.e3355b1cbe4546aa8ed0f290200be16a"), 45, 450, 7027, false ), // 🈶 "Work on the farm"
        new FarmTaskConfig(23, langStringDefault("battlePass.seasons.july.1d41e7be18cd92d8946e5fb01dc881b2"), langStringDefault("battlePass.seasons.july.50e54c1f1c6828bcfc04405b6e0abd58"), 49, 450, 7008, true ), // 🈶 "Work on the farm"
        new FarmTaskConfig(24, langStringDefault("battlePass.seasons.july.4edd77ca1a7f3cd8e0d6643b8fa5d59a"), langStringDefault("battlePass.seasons.july.6233d57146e46838aaee1a7795d5be16"), 36, 450, 7028, false ), // 🈶 "Work on the farm"
        new FarmTaskConfig(25, langStringDefault("battlePass.seasons.july.679af96929fe769f4949dae82f92ed6a"), langStringDefault("battlePass.seasons.july.caa86e5bdf215bc5d5af27831e260e10"), 37, 450, 7010, true ), // 🈶 "Work on the farm"
        new FarmTaskConfig(26, langStringDefault("battlePass.seasons.july.b00fd79ed22de77956fff29e5dc94c81"), langStringDefault("battlePass.seasons.july.03ab1afe2f0fe88228cab62a2d4da305"), 35, 450, 7030, false ), // 🈶 "Work on the farm"
        new FarmTaskConfig(27, langStringDefault("battlePass.seasons.july.7dea55a7ccef69fccb5827d8ee1ac016"), langStringDefault("battlePass.seasons.july.405e83131b36c8260dc5d39e05d69799"), 40, 450, 9101, true ), // 🈶 "Work on the farm"
        new FarmTaskConfig(28, langStringDefault("battlePass.seasons.july.c8c77cfc0e4af60f8fc9028243e57818"), langStringDefault("battlePass.seasons.july.54ffc1b96f6ee53484038618e11d9392"), 40, 450, 9000, false ), // 🈶 "Work on the farm"
        new HuntTaskConfig(29, langStringDefault("battlePass.seasons.july.24583b71e1ac0628f88e7aee97c66786"), langStringDefault("battlePass.seasons.july.0d024468c8b2bf715fdb945b1f267e0d"), 2, 450, 832 ), // 🈶 "Hunt"
        new HuntTaskConfig(30, langStringDefault("battlePass.seasons.july.702425d79840c1907d5ae9f96c97fdae"), langStringDefault("battlePass.seasons.july.e578d160f4af9006e2f98480d235a8d7"), 4, 450, 833 ), // 🈶 "Hunt"
        new HuntTaskConfig(31, langStringDefault("battlePass.seasons.july.3907fedd5d113ffe7eac726290bc372c"), langStringDefault("battlePass.seasons.july.d32e253564670563e04daed5fac4644f"), 2, 450, 834 ), // 🈶 "Hunt"
        new HuntTaskConfig(32, langStringDefault("battlePass.seasons.july.24fbbd754226b1d9f1f594b8777c4e45"), langStringDefault("battlePass.seasons.july.e978c38cf43f99d1b34aa04a3bd720c8"), 3, 450, 835 ), // 🈶 "Hunt"
        new HuntTaskConfig(33, langStringDefault("battlePass.seasons.july.3ad464a6bfaf05aa84183a1c3804b79a"), langStringDefault("battlePass.seasons.july.d4b29462d8fea59a5ab7c87648396ccf"), 2, 450, 836 ), // 🈶 "Hunt"
        new FishingTaskConfig(34, langStringDefault("battlePass.seasons.july.7ab7cd558f79a554a87a80a717437861"), langStringDefault("battlePass.seasons.july.3676703883a3c01587cd38f8e6612844"), 18, 450, 9210 ), // 🈶 "Catch fish"
        new FishingTaskConfig(35, langStringDefault("battlePass.seasons.july.1dcc7471f243d7da3aeebb762edc71ad"), langStringDefault("battlePass.seasons.july.d7434dc8c52b2f5e40842cc18d9d274a"), 5, 450, 9212 ), // 🈶 "Catch fish"
        new FishingTaskConfig(36, langStringDefault("battlePass.seasons.july.8b9522dd3bde11484353742a8ce11191"), langStringDefault("battlePass.seasons.july.a591ca6fffdf69155fcc72262abd4811"), 18, 450, 9210 ), // 🈶 "Catch fish"
        new FishingTaskConfig(37, langStringDefault("battlePass.seasons.july.c602b163c742b7fd1a523d6083c68746"), langStringDefault("battlePass.seasons.july.7faf0d3e4638a8e448c7c3b3196b2d18"), 5, 450, 9212 ), // 🈶 "Catch fish"
        new JobTaskConfig(38, langStringDefault("battlePass.seasons.july.74260dcfbda8b57a6fcdf09de8e15923"), langStringDefault("battlePass.seasons.july.7564cce7c2241a63c98bd0037ba54a0d"), 10, 450, "trucker" ), // 🈶 "Work as a trucker"
        new JobTaskConfig(39, langStringDefault("battlePass.seasons.july.78f335d3a16039fe19859658918559a8"), langStringDefault("battlePass.seasons.july.a4939006a82fb1f27966812688684b3b"), 10, 450, "firefighter" ), // 🈶 "Work as a firefighter"
        new JobTaskConfig(40, langStringDefault("battlePass.seasons.july.8edc7a2c139fe48f3846a3a3db2ab848"), langStringDefault("battlePass.seasons.july.8edc7a2c139fe48f3846a3a3db2ab848"), 40, 450, "garden" ), // 🈶 "Work in the garden"
        new JobTaskConfig(41, langStringDefault("battlePass.seasons.july.61ac5678f896327fdc298edb4dcd2c4c"), langStringDefault("battlePass.seasons.july.fc09f2f98413a4c5996a85ce37065432"), 50, 450, "cleaning" ), // 🈶 "Window washer"
        new JobTaskConfig(42, langStringDefault("battlePass.seasons.july.e65923eaecc7f70da23e564fee659642"), langStringDefault("battlePass.seasons.july.e65923eaecc7f70da23e564fee659642"), 40, 450, "builder" ), // 🈶 "Work on the construction site"
    ],
    randomExp: {
        exp: 400,
        hour: 19,
        minute: 0
    }
}