import { langStringDefault } from "./lang/index";
import {QuestDialog} from "./quests";
import { HOSPITAL_TELEPORT_DIMENSION } from "./teleport.system";

export interface StaticNpcItem {
    x: number;
    y: number;
    z: number;
    h: number;
    d?: number;
    name: string;
    model: string;
    anim: string | [string, string];
    dialog?: QuestDialog;
    role?:string;
}



const autoschool: QuestDialog = [langStringDefault("static.npc.81631766f87ef56daf719e0a66dde51b"), { // 🈶 "Hello! I`m a teacher at our driving school, you can read the ONYX state rules with me by selecting the desired section, then go to Lui and take the exam, good luck!"
    answers: [langStringDefault("static.npc.5274369a33f49b42ff71c29f9ca41d6e"), langStringDefault("static.npc.b9b51ded5b193df92c8f3b8b3d07aad7"), langStringDefault("static.npc.5d27e51bd4dff00eab25aa878ad7cdf9"), langStringDefault("static.npc.299fcd16ee87a12daf03d4f5d7de71db"), langStringDefault("static.npc.e768951140581fd9d2c185ac04ccff58"), langStringDefault("static.npc.13f4d19bb7fcbd688c7b7ca35b82dfe3"), langStringDefault("static.npc.ca8c56efa64897b62ac603741d66567c")], // 🈶 "Traffic regulations"
    onAnswer: (index) => {

        if (index === 0) {
            return [langStringDefault("static.npc.a64f46dbd0bc52ce50d644b760afa562"), // 🈶 "Vehicles must move to the right. All road users, traffic organizers, and other persons must comply with the requirements of traffic regulations, be attentive and careful in traffic, and ensure the traffic rhythm to avoid hazards and damages."
                {
                    answers: [langStringDefault("static.npc.1788e3418b121f9719c15f5bb0a24668")], onAnswer: () => autoschool // 🈶 "I understand, thank you!"

                }]
        }
        if (index === 1) {
            return [langStringDefault("static.npc.4572fae929c458137dde62ac7bf29872"), // 🈶 "It is only possible to take driving lessons with a car or motorcycle from the age of 16. Before driving, changing direction, turning (U-turn), and stopping, the driver is obliged to indicate the direction with turn signals. Drivers are required to give way to a vehicle with blue flashing lights and a special audible signal when approaching, to ensure the unimpeded passage of said vehicle. When a vehicle with the right wheels climbs onto an unpaved and wet curb, there is a risk of skidding due to the different traction of the right and left wheels on the road. It is advisable to bring the car back onto the road by gently turning the steering wheel without changing speed, i.e. without braking, in this situation. If you brake in this situation, the vehicle may skid."
                {
                    answers: [langStringDefault("static.npc.5d2f5cbc88223683eacd37f917e85550")], onAnswer: () => autoschool // 🈶 "I understand, thank you!"

                }]

        }
        if (index === 2) {
            return [langStringDefault("static.npc.3ffcb83c0ed021746c5190d68de5b89d"), // 🈶 "Before starting, rearranging, turning (U-turn), and stopping, the driver is required to indicate the corresponding direction with light signals. When changing lanes, the driver must give way to vehicles traveling on the road without changing direction. The driver must give way to vehicles on the right side of the road when reversing at the same time as vehicles traveling on the opposite side of the road. The driver must give way to vehicles and pedestrians traveling on the road when leaving the road, and when leaving the road - to pedestrians and cyclists whose path he crosses."
                {
                    answers: [langStringDefault("static.npc.32feddc7112700e285320db1e04b3ce3")], onAnswer: () => autoschool // 🈶 "I understand, thank you!"

                }]
        }
        if (index === 3) {
            return [langStringDefault("static.npc.349cbb96640073eea597900a006c965f"), // 🈶 "The round traffic light signals have the following meanings: GREEN SIGNAL allows traffic; GREEN FLASHING SIGNAL allows traffic and informs you that a prohibited signal will soon be activated. YELLOW flashing signal allows traffic and informs you that there is an unregulated intersection or pedestrian crossing and warns of hazards; RED signal, including flashing, prohibits traffic."
                {
                    answers: [langStringDefault("static.npc.56875c2df35ffdc82cef06761423ce1a")], onAnswer: () => autoschool // 🈶 "I understand, thank you!"

                }]
        }
        if (index === 4) {
            return [langStringDefault("static.npc.a479e2c6172365f40d3c0f8aa592d992"), // 🈶 "Before you start overtaking, you must ensure that: the driver of the vehicle in front on the same lane has not signaled a left turn; the lane intended for oncoming traffic is sufficiently clear for overtaking; no one is overtaking your vehicle. it is prohibited for the driver of the vehicle to be overtaken to prevent overtaking by increasing speed or other means."
                {
                    answers: [langStringDefault("static.npc.ef5c1ab1527887560e13624b157581b8")], onAnswer: () => autoschool // 🈶 "I understand, thank you!"

                }]
        }
        if (index === 5) {
            return [langStringDefault("static.npc.5bfbd387f1aa6151c43a66f6e639be2b"), // 🈶 "White and yellow lines - can be continuous or broken, single or double. They are used to separate lanes and traffic flows. Yellow lines - Separate lanes of traffic traveling in opposite directions. A single yellow line may also separate the right edge of the curb on a highway. White lines - Separate lanes of traffic traveling in the same direction. A single yellow line may also separate the right edge of the curb on a highway. Broken single yellow line - Keep to the right of the line unless overtaking the vehicle ahead. You may cross the broken yellow line only to safely overtake vehicles ahead, and when crossing an intersection where road markings indicate this. Broken solid double yellow line - A solid yellow line to the right of the broken yellow line means that overtaking on the opposite lane is prohibited in this section (except for safe left turns at intersections, for going straight at intersections where road markings indicate a directional arrow on your lane "Traffic only"). If the broken yellow line is to the right of the solid yellow line, you may overtake the vehicle ahead and take your lane (even if you cross the solid yellow line). Double yellow line - Overtaking is prohibited on this section of road. It is prohibited to cross the double yellow line except for safely crossing intersections, if prescribed by the corresponding road markings. Broken white line - It is used to separate lanes of traffic in one direction. It is allowed to cross the broken white line when it is safe."
                {
                    answers: [langStringDefault("static.npc.df4f910d333beb386520ea4ea4409317")], onAnswer: () => autoschool // 🈶 "I understand, thank you!"

                }]
        }
        if (index === 6) {
            return [langStringDefault("static.npc.047f2c63d386778d11b8c6b3dab85e64"), // 🈶 "In darkness and poor visibility conditions, regardless of road lighting, as well as in tunnels, the following lights must be turned on on a moving vehicle: on all motor vehicles - headlights with high or low beam, on bicycles - headlights or lights, on wagons - lights (if available); - High beam must be switched to low beam: in residential areas, if the road is lit; when oncoming traffic is at a distance of at least 150 m in front of the vehicle, and also at a greater distance if the driver of the oncoming vehicle indicates the need for it by regularly switching the headlights; in all other cases, to avoid the possibility of dazzling both oncoming and passing drivers."
                {
                    answers: [langStringDefault("static.npc.7c89539dd41f16a1ba452ccbeff975a7")], onAnswer: () => autoschool // 🈶 "I understand, thank you!"

                }]
        }
    }
}];

const lcnmaff: QuestDialog = [langStringDefault("static.npc.da0adb793e991a4f19402c11d179d99d"), { // 🈶 "Hello, I`ll tell you what you can do at the winery:"
    answers: [langStringDefault("static.npc.39bd63fa90c3a41496cc689ecdff9b10"), langStringDefault("static.npc.11d4f16c5d8cca936d245338220febdb"), langStringDefault("static.npc.68ad4a052bfe24623ffdbd23377b3048"), langStringDefault("static.npc.5a67eeb0be624e759a0d8033a2880c08")], // 🈶 "Grape harvest"
    onAnswer: (index) => {

        if (index === 0) {
            return [langStringDefault("static.npc.357d16cbcc829139ed8f086f179f35ad"), // 🈶 "The grape plantation is marked with a marker on the map. For each bush collected, you will receive 1 grape fruit."
                {
                    answers: [langStringDefault("static.npc.07c37673e124412756be320bec559397")], onAnswer: () => lcnmaff // 🈶 "I understand. Thank you."
                }]
        }
        if (index === 1) {
            return [langStringDefault("static.npc.0068da1321bd21e1cffbaac97e076e7e"), // 🈶 "After collecting enough fruits, you need to press the grapes in a special hangar, which you can find on the map near Paleto Bay."
                {
                    answers: [langStringDefault("static.npc.b73b88fc0fb669fdfcec4ec9784c5872")], onAnswer: () => lcnmaff // 🈶 "I understand. Thank you."
                }]
        }
        if (index === 2) {
            return [langStringDefault("static.npc.b5c30641a2b5b04a59127c5edb4d75a1"), // 🈶 "If you have obtained grape juice after pressing, you need to distill it into wine. The distillery is also located next to the hall where you received grape juice."
                {
                    answers: [langStringDefault("static.npc.5d066020602597d96567ed66dfcb5498")], onAnswer: () => lcnmaff // 🈶 "I understand. Thank you."
                }]
        }
        if (index === 3) {
            return [langStringDefault("static.npc.8a1b97a5b5e8f7d7ec5fd83b9c55c5ab"), // 🈶 "Once you have wine bottles after distillation, you can sell them to one of 3 merchants. You can find these merchants on the map, they are marked with a purple man. The price of each merchant changes every hour, so if you want to sell your products cheaper, you need to drive around. After the sale, part of the amount goes into the safe of your company and part into your hands."
                {
                    answers: [langStringDefault("static.npc.3b9dd94715bf20f6cbeaa80beb6c30ee")], onAnswer: () => lcnmaff // 🈶 "I understand. Thank you."
                }]

        }
    }
}];

const rmmaff: QuestDialog = [langStringDefault("static.npc.247d076c644810a3b99d2b9a0782e7cc"), { // 🈶 "Hello, I`ll tell you what you can do at work at the golf club:"
    answers: [langStringDefault("static.npc.14fd27f7be729748aa7870d1c4fb802d"), langStringDefault("static.npc.86b75b5a418cd87e0a9afea86a9bf911"), langStringDefault("static.npc.7b894964ce7a5f9c6371e965fc075201"),], // 🈶 "Leaf collection"
    onAnswer: (index) => {

        if (index === 0) {
            return [langStringDefault("static.npc.b8170c47b2277102224a302592f13e37"), // 🈶 "Throughout the golf club house, there are areas where leaves need to be collected."
                {
                    answers: [langStringDefault("static.npc.b386ef663c9b94c477d656b30baa65db")], onAnswer: () => rmmaff // 🈶 "I understand. Thank you."
                }]
        }
        if (index === 1) {
            return [langStringDefault("static.npc.e1485e0767f4db4c3939b2771d574b96"), // 🈶 "Once you have collected enough leaves, you can take them to a recycling plant to turn them into biofuel. The recycling plant is located near Sandy Shores and is marked on the map as a green canister."
                {
                    answers: [langStringDefault("static.npc.b20b8a8395123b1d5b89b36d9701e247")], onAnswer: () => rmmaff // 🈶 "I understand. Thank you."
                }]
        }
        if (index === 2) {
            return [langStringDefault("static.npc.78dd12562765000a51562eb399a47dc9"), // 🈶 "Once you have processed your leaves into biofuel, you can sell them to one of 3 merchants. You can find these merchants on the map, they are marked with a purple gecko. The price of each merchant changes every hour. So if you want to sell your products cheaper, you need to drive around. After the sale, part of the amount goes into the safe of your company and part into your hands."
                {
                    answers: [langStringDefault("static.npc.3d2fc0977ac9eb4d18f505511097f2aa")], onAnswer: () => rmmaff // 🈶 "I understand. Thank you."
                }]
        }
    }
}];

const carfamali: QuestDialog = [langStringDefault("static.npc.75513c99b10412e6f8ba44cdbeaaae1f"), { // 🈶 "I`ve come to work in the quarry. Can I help you?"
    answers: [langStringDefault("static.npc.267c49a191112b3048251de47f815413"), langStringDefault("static.npc.d9a40929d60e96e334b08068fb616652")], // 🈶 "Rock collection"
    onAnswer: (index) => {

        if (index === 0) {
            return [langStringDefault("static.npc.68762539d8dc428169019657d4265fb2"), // 🈶 "In the quarry area, there are spots where you can collect rocks. There are a total of 3 types of rocks - stone, silver, and gold."
                {
                    answers: [langStringDefault("static.npc.dc0f8f5833f2c6ba074a77f674e87dfa")], onAnswer: () => carfamali // 🈶 "I understand. Thank you."
                }]
        }
        if (index === 1) {
            return [langStringDefault("static.npc.e3a19b5a24b6f3ce7b769f08756e2225"), // 🈶 "After mining the rocks, you can sell them to the buyers. There are two fences, one at the construction site in Paleto, the other at the entrance to the port, each fence has a different price and it changes every hour. Stone rocks are the cheapest, silver and gold are more expensive, but the chance to get them is much lower."
                {
                    answers: [langStringDefault("static.npc.c230d1d038259e7fcc5adf0a767c06e2")], onAnswer: () => carfamali // 🈶 "I understand. Thank you."
                }]
        }
    }
}];






export const STATIC_NPC_DATA: StaticNpcItem[] = [
    // bomj spawn
    { x: 666.79, y: -612.33, z: 18.35, h: 256, name: "", model: "a_m_o_acult_02", anim: ["amb@code_human_cower_stand@female@base", "base"] }, 
    { x: 666.98, y: -616.87, z: 18.33, h: 359, name: "", model: "a_m_m_afriamer_01", anim: ["amb@world_human_stand_guard@male@base", "base"] }, 
    { x: 671.68, y: -612.67, z: 18.72, h: 276, name: "", model: "a_m_o_beach_01", anim: ["", "base"] }, 
    { x: 673.47, y: -612.71, z: 18.85, h: 88, name: "", model: "u_m_m_bikehire_01", anim: ["", "base"] }, 
    { x: 685.41, y: -617.53, z: 19.65, h: 66, name: "", model: "a_c_cat_01", anim: ["", "base"] }, 
    { x: 684.74, y: -616.40, z: 19.62, h: 187, name: "", model: "a_m_m_indian_01", anim: ["", "base"] }, 
    { x: 692.42, y: -617.80, z: 20.12, h: 256, name: "", model: "a_m_m_eastsa_01", anim: ["", "base"] }, 
    { x: 695.50, y: -613.33, z: 20.54, h: 119, name: "", model: "a_c_chop", anim: ["", "base"] }, 
    { x: 700.95, y: -617.31, z: 18.84, h: 4, name: "", model: "a_c_husky", anim: ["", "base"] }, 
    // ghetto spawn
    { x: 20.14, y: -1300.51, z: 28.28, h: 205, name: "", model: "a_c_pug", anim: ["", "base"] },
    { x: 21.17, y: -1300.66, z: 29.19, h: 125, name: "", model: "ig_car3guy2", anim: ["", "base"] },
    { x: 8.21, y: -1300.84, z: 29.17, h: 85, name: "", model: "s_m_m_dockwork_01", anim: ["", "base"] },
    { x: 7.12, y: -1300.73, z: 29.18, h: 269, name: "", model: "s_m_y_dockwork_01", anim: ["", "base"] },
    { x: 21.01, y: -1312.66, z: 29.46, h: 15, name: "", model: "g_m_y_famfor_01", anim: ["", "base"] },
    { x: 22.04, y: -1311.54, z: 29.26, h: 145, name: "", model: "ig_g", anim: ["", "base"] },
    // police spawn
    { x: -1057.31, y: -868.33, z: 5.11, h: 38, name: "", model: "s_m_m_prisguard_01", anim: ["", "base"] },
    { x: -1068.41, y: -853.05, z: 4.87, h: 73, name: "", model: "s_f_y_cop_01", anim: ["", "base"] }, 
    { x: -1070.17, y: -853.82, z: 4.87, h: 330, name: "", model: "s_m_y_cop_01", anim: ["", "base"] },
    { x: -1070.16, y: -851.97, z: 4.87, h: 220, name: "", model: "csb_cop", anim: ["", "base"] },
    { x: -1068.14, y: -867.05, z: 4.87, h: 292, name: "", model: "s_m_y_hwaycop_01", anim: ["", "base"] },
    { x: -1067.71, y: -870.55, z: 4.92, h: 311, name: "", model: "s_m_y_ranger_01", anim: ["", "base"] },
    { x: -1047.52, y: -862.04, z: 4.92, h: 42, name: "", model: "s_f_y_ranger_01", anim: ["", "base"] }, 
    { x: -1067.31, y: -873.89, z: 4.36, h: 273, name: "", model: "a_c_husky", anim: ["", "base"] },
    // Аренды на начальных работах
    { x: -516.26, y: -1013.09, z: 23.45, h: 24, name: "", model: "cs_andreas", anim: ["", "base"] },
    { x: 2138.34, y: 4923.52, z: 41.04, h: 344, name: "", model: "cs_andreas", anim: ["", "base"] },
    { x: -1047.80, y: -874.36, z: 5.64, h: 168, name: "", model: "cs_andreas", anim: ["", "base"] },

    // Донат автосалон
    // { x: -796.91, y: -204.71, z: 37.25, h: 115, name: 'Наташа', model: "a_f_m_beach_01", anim: ["mini@strip_club@private_dance@part1", "priv_dance_p1"] },
    // { x: -799.12, y: -200.91, z: 37.25, h: 121, name: 'Таня', model: "s_f_y_stripper_01", anim: ["mini@strip_club@private_dance@part1", "priv_dance_p1"] },
    // Начальная работа сад
    { x: 2413.03, y: 4997.99, z: 46.63, h: 126, name: "", model: "u_m_y_mani", anim: ["", "base"] },
    // Стройка
    { x: -510.16, y: -1002.96, z: 23.55, h: 53, name: "", model: "s_m_m_gardener_01", anim: ["", "base"] },
    // Клининг служба
    {x: -1534.90, y: -453.81, z: 35.92, h: 317, name: "", model: "s_m_m_migrant_01", anim: ["", "base"]},
    // Гараж Тони
    {x: 1966.27, y: 5185.21, z: 47.88, h: 186, name: "", model: "ig_omega", anim: ["", "base"]},
    // EMS Быстрая выписка
    {x: 319.20, y: -574.70, z: 86.93, h: 295, name: langStringDefault("static.npc.2b84bab6c62e8de2f7223288a0b64888"), model: "s_f_y_scrubs_01", anim: ["", "base"]}, // 🈶 "Mishelka"
    {x: -251.92, y: 6335.87, z: 32.43, h: 172, name: langStringDefault("static.npc.5c28e7cd1df829589cd7228b3a8fb044"), model: "s_m_m_scientist_01", anim: ["", "base"]}, // 🈶 "Doctor"
    // Автошкола теория

    {
        x: -710.88,
        y: -1305.34,
        z: 5.11,
        h: 2,
        name: langStringDefault("static.npc.344555b269b7398aaf89dfeefa5b124a"), // 🈶 "Driving instructor"
        model: "u_m_m_bankman",
        anim: ["", "base"],
        dialog: autoschool
    },

    //Информации о заданиях у мафий
    {
        x: -1882.41, 
        y: 2050.37, 
        z: 140.99,
        h: 345,
        name: langStringDefault("static.npc.dbd1d42ce258f3679217b21949a81644"), // 🈶 "Informant"
        model: "cs_carbuyer",
        anim: ["", "base"],
        dialog: lcnmaff

    },
    {
        x: -1346.94, 
        y: 53.83, 
        z: 55.25, 
        h: 84,
        name: langStringDefault("static.npc.243e8cc61132c7cdc287bd165bed4fcb"), // 🈶 "Informant"
        model: "cs_carbuyer",
        anim: ["", "base"],
        dialog: rmmaff

    },
    // Информационный в карьере
    {
        x: 2952.68, 
        y: 2743.51, 
        z: 43.51, 
        h: 234,
        name: langStringDefault("static.npc.cd27d35f194a07fa06770897239098b8"), // 🈶 "Career officer"
        model: "mp_m_weed_01",
        anim: ["", "base"],
        dialog: carfamali

    },


    // Лицензии на транспорт
    {x: -777.06, y: -1323.23, z: 5.15, h: 145, name: langStringDefault("static.npc.d0bfae02cb727ad57106f69ce2dd0ff6"), model: "s_f_y_shop_mid", anim: ["", "base"]}, // 🈶 "Anna"
    {x: -1154.45, y: -2716.10, z: 19.89, h: 323, name: langStringDefault("static.npc.13bea5da0db5ecdf1c0c4ba6d1c8bf22"), model: "ig_stevehains", anim: ["", "base"]}, // 🈶 "Yukiteru"
    {x: 1697.49, y: 3594.95, z: 35.62, h: 10, name: langStringDefault("static.npc.ee1475cb1e7e008e382fac14f5c0cfd4"), model: "u_m_o_taphillbilly", anim: ["", "base"]}, // 🈶 "Roman"
    // Лиц на оружие
    {x: 440.96, y: -974.44, z: 30.69, h: 209, name: langStringDefault("static.npc.e01c1f46e8ad29052c533f9ed0a75203"), model: "s_f_y_cop_01", anim: "WORLD_HUMAN_STAND_IMPATIENT_UPRIGHT"}, // 🈶 "Lina"
    // Лиц на ТС
    {x: -699.28, y: -1311.65, z: 5.11, h: 47, name: langStringDefault("static.npc.f89f441676ee0c48b70b548be9dbe07e"), model: "ig_bestmen", anim: ["", "base"]}, // 🈶 "Venskiy"
    // Лицензии правительство
    {x: -537.79, y: -195.99, z: 38.23, h: 120, name: langStringDefault("static.npc.9e1f3b2a117dcd8f54443b3cd91e74ae"), model: "s_m_y_barman_01", anim: ["", "base"]}, // 🈶 "Ruslan"
    // Лицензии ПД
    {x: 450.23, y: -973.09, z: 30.69, h: 172, name: langStringDefault("static.npc.62913efc71c98de6117448de855ab0a3"), model: "cs_debra", anim: ["", "base"]}, // 🈶 "Elena"
    // Лицензии болька город
    {x: 327.50, y: -598.18, z: 28.79, h: 42, name: langStringDefault("static.npc.367ee6214c88d123e9623442774f7d9e"), model: "s_m_m_doctor_01", anim: ["", "base"]}, // 🈶 "Omar"
    // ШД сенди
    {x: 1858.53, y: 3698.14, z: 34.27, h: 117, name: langStringDefault("static.npc.77144d3c21b7bffaea38331522ce5a5a"), model: "s_m_y_sheriff_01", anim: ["", "base"]}, // 🈶 "Daniel"
    // ШД палето
    {x: -441.43, y: 6006.87, z: 31.72, h: 101, name: langStringDefault("static.npc.8790f46a11635abdc80113dc349d8130"), model: "s_f_y_sheriff_01", anim: ["", "base"]}, // 🈶 "Yuno"
    // Лицензия старая болька 1
    {x: 230.78, y: -1366.30, z: 39.53, h: 272, name: langStringDefault("static.npc.d3cd4f7f2875d3ba794696ca492f5feb"), model: "a_f_y_femaleagent", anim: ["", "base"]}, // 🈶 "Eva"
     // Лицензия старая болька 1
     // {x: 259.63, y: -1359.69, z: 24.54, h: 318, name: 'Artem', model: "s_m_m_doctor_01", anim: ['', 'base']},
     // Центр регистрации брака в Сенди
     {x: -328.12, y: 2798.04, z: 60.18, h: 289, name: "", model: "cs_priest", anim: ["", "base"]},
     // Армия
     {x: -2353.79, y: 3264.34, z: 32.81, h: 234, name: "", model: "s_m_y_armymech_01", anim: ["", "base"]},
     // Casino
     {x: 1088.05, y: 221.42, z: -49.20, h: 180, name: langStringDefault("static.npc.52d1e4db5981f358fa3e52f9a7fbfa8c"), model: "a_f_y_femaleagent", anim: "WORLD_HUMAN_STAND_IMPATIENT_UPRIGHT", d: 1}, // 🈶 "Natasha"
    // Больница, хирург
    {x: 300.02, y: -599.00, z: 43.26, h: 6, name: langStringDefault("static.npc.e60705d9392568a29d19fa4389c4e919"), model: "s_m_m_doctor_01", anim: "WORLD_HUMAN_CLIPBOARD_FACILITY"}, // 🈶 "Surgeon"
    // Удостоверение фиб
    {x: 2509.17, y: -444.64, z: 106.91, h: 323, name: langStringDefault("static.npc.d5e193cd97ff1528e17adfaea1e365b4"), model: "cs_barry", anim: "WORLD_HUMAN_CLIPBOARD_FACILITY"}, // 🈶 "Midas"
    // Центр регистрации брака в лос сантосе
    {x: -1669.04, y: -293.02, z: 52.62, h: 20, name: "", model: "cs_priest", anim: ["", "base"]},
    // Обследование ЕМС палето
    {x: -253.63, y: 6314.59, z: 32.43, h: 296, name: langStringDefault("static.npc.5fe277329754b7fb895cb1830bb432fb"), model: "s_m_m_doctor_01", anim: ["", "base"]}, // 🈶 "Surgeon"
    // Приемная больница в LS
    {x: 349.14, y: -587.48, z: 28.80, h: 247, name: langStringDefault("static.npc.a6c5f5cc7f31cec3a90a1537aca95a85"), model: "s_m_m_doctor_01", anim: ["", "base"]}, // 🈶 "Doctor"
    // WZ
    {x: -586.46, y: -921.22, z: 23.87, h: 133, name: langStringDefault("static.npc.ef0468080ccf86a241047a2fd8eb9e90"), model: "cs_barry", anim: ["", "base"]}, // 🈶 "Fedot"
    // Vito Andallini (Создание крайм семьи)
    {x: -799.55, y: 171.47, z: 72.30, h: 82, name: langStringDefault("static.npc.88511d257ba223525c7eabb365845626"), model: "cs_movpremmale", anim: "WORLD_HUMAN_SEAT_WALL"}, // 🈶 "Vito Andolini"
    // НПС на создании крайм семьи
    {x: -801.10, y: 169.04, z: 72.83, h: 13, name: "", model: "g_m_m_mexboss_01", anim: "WORLD_HUMAN_AA_SMOKE"},
    {x: -803.53, y: 178.50, z: 72.33, h: 173, name: "", model: "s_m_m_highsec_01", anim: "WORLD_HUMAN_SEAT_WALL"},
    {x: -800.18, y: 183.01, z: 72.61, h: 194, name: "", model: "s_f_m_maid_01", anim: ["amb@world_human_maid_clean@", "base"]},
    {x: -814.88, y: 177.71, z: 72.15, h: 20, name: "", model: "s_m_m_fiboffice_02", anim: ""},
    {x: -815.95, y: 180.50, z: 72.15, h: 201, name: "", model: "u_m_m_jewelsec_01", anim: ""},
    {x: -805.3, y: 178.75, z: 72.33, h: 198, name: "", model: "cs_martinmadrazo", anim: "WORLD_HUMAN_SEAT_WALL"},
    // Приемная больница в Sandy Shors
    {x: 1829.22, y: 3682.36, z: 34.27, h: 249, name: langStringDefault("static.npc.9c353ea960e3da3a70200b3f9ec716a7"), model: "s_m_m_doctor_01", anim: ["", "base"]}, // 🈶 "Doctor"
    // Лицензия палето
    {x: 1830.10, y: 3673.16, z: 34.27, h: 294, name: langStringDefault("static.npc.784c1bb14e8b7bf7183ed08629b8b679"), model: "s_m_m_doctor_01", anim: ["", "base"]}, // 🈶 "Doctor"
    //Лицензии палето
    {x: -250.25, y: 6311.43, z: 32.43, h: 3, name: langStringDefault("static.npc.c1deaf11209ce92fb5fb8d819acea692"), model: "s_m_m_doctor_01", anim: ["", "base"]}, // 🈶 "Doctor"
    // License city hospital
    {x: 304.24, y: -571.24, z: 86.93, h: 250, name: langStringDefault("static.npc.61e8787bf330b769dda5ae38c80c2266"), model: "s_m_m_doctor_01", anim: ["", "base"]}, // 🈶 "Doctor"

];
