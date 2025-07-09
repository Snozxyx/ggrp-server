import { langStringDefault } from "../../../../../../shared/lang";
import {registerDialog} from "../../../../advancedNpc/dialogs/dialogs";
import {
    HALLOWEEN_GHOSTBUSTER_NPC_NAME, HALLOWEEN_GHOSTS_QUEST_ID,
    HALLOWEEN_GHOSTS_QUEST_NPC_NAME
} from "../../../../../../shared/events/halloween.config";
import {QuestStart} from "../../../../advancedQuests/dialogsExtensions/questStart";
import {EventTriggerAnswer} from "../../../../advancedNpc/dialogs/impl/EventTriggerAnswer";
import {TALK_WITH_NPC_EVENT} from "../../../../advancedQuests/impl/MultiStepQuest/talkWithNpcQuestStep";
import {DateCondition} from "../../../../advancedNpc/dialogs/impl/dateCondition";

const HALLOWEEN_GHOSTS_QUEST_AVAILABLE_DATE = new Date(2021, 11, 3, 9);

registerDialog({ // 🈶 "I thought you wouldn`t come back, what do you want again?"
    id: "halloween-quest-2-dialog-1",
    characterName: HALLOWEEN_GHOSTBUSTER_NPC_NAME,
    nodes: [
        {
            id: 26,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.db144200cddd7c1e490e3b5e47a716ec") }, // 🈶 "I thought you wouldn`t come back, what do you want again?"
            ],
            answers: [
                {
                    text: langStringDefault("ghosts.quest.dialogs.28a9a0bc3643c732a6cea7fdb196f264"), // 🈶 "Yes, I thought so too, but you know I`ve rethought a lot."
                    toNode: 27
                    // toNode: new DateCondition(HALLOWEEN_GHOSTS_QUEST_AVAILABLE_DATE, 27, 900)
                }
            ]
        },

        {
            id: 900,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.f477e42e1d4df6263f6fdf8cfc480d9c") }, // 🈶 "Listen, come back later. I`m really busy right now"
                { text: langStringDefault("ghosts.quest.dialogs.1f17b1224ec55a30c10bdda0d38be84e") }, // 🈶 "Actually, I`ll be able to continue with you around the 3rd."
                { text: langStringDefault("ghosts.quest.dialogs.3d6f900953e4e326443d6070f45b9ea3") }, // 🈶 "For now, you can go fishing or drive a bus, I don`t know. Not just catching ghosts"
                { text: langStringDefault("ghosts.quest.dialogs.1824e30b84cd6a0be60ae0fb68ee1920") } // 🈶 "No problem?"
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.1a02ebaad84eb4ba12ffef85ef2f8640"), isExit: true } // 🈶 "Okay, okay. I`ll come back later"
            ]
        },

        {
            id: 27,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.269a19fcda083ee6ff544c5c885d6f32") }, // 🈶 "Go on, say you want to paint your nails and shout phrases related to the Elders inside."
                { text: langStringDefault("ghosts.quest.dialogs.fdcf86b5a29595eb22f3400ee25be7c8") }, // 🈶 "Can you get to the point? I`m busy."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.789a7c6dd98f021d108bf0447ced67d5"), toNode: 28 } // 🈶 "No, seriously. At first, I treated you with distrust, but now I want to help you. Are there any tasks or should I take a gun and stand guard?"
            ]
        },
        {
            id: 28,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.f6973ebbef4be81f26f56fed6458428f") }, // 🈶 "Stop making me laugh, these ghosts are not surprised by firearms. We need to move on to something more serious."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.a7d28611e2d6ad71253a923721191fa7"), toNode: 29 } // 🈶 "RPG? Tanks? Howitzers? Helicopter?"
            ]
        },
        {
            id: 29,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.95bda0cf59bf535797124eb604239508") }, // 🈶 "Are you really laughing? Say it`s a prank and somewhere there`s a hidden camera filming me."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.39a52e745482816cf427748ea7d44ac4"), toNode: 30 } // 🈶 "I really don`t know, I`ve only held firearms in my hands."
            ]
        },
        {
            id: 30,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.7329ea593a1c523f6e59be97a7111f66") }, // 🈶 "Haha, okay. Have you heard of a dematerializing blaster?"
                { text: langStringDefault("ghosts.quest.dialogs.0fcfe7570f8d9dc9576c963c5dfce486") }, // 🈶 "A thing that can send this dirt back to its otherworldly world."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.a2a5be830a5113d3a00b9f65d7054505"), toNode: 31 } // 🈶 "No, where can I buy it? Amazon, Ozon, Wildberries, Delivery Club?"
            ]
        },
        {
            id: 31,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.5cc21db1e2a229ae638957964b9dc2b5") }, // 🈶 "Stop asking stupid questions! At the moment, science allows such things to be made by yourself. Do you know how?"
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.285ff979129d6fd19a96f61916bce1d8"), toNode: 32 } // 🈶 "Well, you need to get the right materials, go to the machine and in a couple of seconds, everything will be ready."
            ]
        },
        {
            id: 32,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.c7d43da4b5b00be753ce3bb0ece182e3") }, // 🈶 "You`re really dumb, let`s do this... Find me a blueprint and I`ll help you with the weapon."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.fc41385d00878c294d8b745946746e7d"), isExit: true, onReply: new QuestStart(HALLOWEEN_GHOSTS_QUEST_ID) } // 🈶 "Okay, I`ll be back soon."
            ]
        },
    ]
});

registerDialog({ // 🈶 "*Looks questioningly at you*"
    id: "halloween-quest-2-dialog-2",
    characterName: HALLOWEEN_GHOSTS_QUEST_NPC_NAME,
    nodes: [
        {
            id: 33,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.d0a69e3745583dd9a511e5901a232b41") }, // 🈶 "*Looks questioningly at you*"
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.71fd16cdff7668870fc40b4f5c08605e"), toNode: 34 } // 🈶 "Hey man, do you know if anyone works in this diner."
            ]
        },
        {
            id: 34,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.f28fd53002723ac3311adc8eafb652ec") }, // 🈶 "Yes, do you want to eat?"
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.798e89f1ce5fb00fbc6087ce3ef1f40a"), toNode: 35 } // 🈶 "No, I`m looking for someone who knows about hype things."
            ]
        },
        {
            id: 35,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.6d9cbdf6feba55799d5893902679096a") }, // 🈶 "What? I don`t understand a thing."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.389ed4bea3d798cdd49390ae431acc04"), toNode: 36 } // 🈶 "Well, I found some guy, says he catches someone, ghosts and all."
            ]
        },
        {
            id: 36,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.ff4b48c77bee1344bb8b1d7b264a1096") }, // 🈶 "So you`re one of us, what do you want?"
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.8f229e2e5a2e1fa1a44717096d509c44"), toNode: 37 } // 🈶 "He told me to find some blueprint, do you know who to contact about this?"
            ]
        },
        {
            id: 37,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.ee586901cd8202a7811f1e211dcc9207") }, // 🈶 "You won`t believe it, me. I`m a draughtsman with experience, actually an engineer. I model weapons for the guys for their tough work."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.2c6d493b26c8857df0055c420069270f"), toNode: 38 } // 🈶 "Tough work? Is it really true?"
            ]
        },
        {
            id: 38,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.e146cbbcfa8dc7cf3fc355672f3d8667") }, // 🈶 "Of course, it`s true, don`t you remember what week it is now? The week of otherworldly power, the evil spirits appear and try to take over this world."
                { text: langStringDefault("ghosts.quest.dialogs.eb9332964ec840fc8cd53f81b3cec94a") }, // 🈶 "Okay, I won`t burden you, take your blueprint and get lost."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.e4cbb550ccea6add552df1c03a7ddb7b"), toNode: 39 } // 🈶 "Thank you very much, I hope we meet again and talk about interesting topics!"
            ]
        },
        {
            id: 39,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.81eecbad5b3a781314e122c84ac2f2e3") }, // 🈶 "I hope not."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.24500ae11fe602103784cf9ef8fb39bc"), isExit: true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT) } // 🈶 "Got it..."
            ]
        },
    ]
});

registerDialog({ // 🈶 "How long do I have to wait?"
    id: "halloween-quest-2-dialog-3",
    characterName: HALLOWEEN_GHOSTBUSTER_NPC_NAME,
    nodes: [
        {
            id: 40,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.9e1bd4ed0893fdab36017842df890e96") }, // 🈶 "How long do I have to wait?"
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.420d237b5756850de67afeda477a330f"), toNode: 41 } // 🈶 "I tried to do it quickly. Here`s the blueprint you asked for."
            ]
        },
        {
            id: 41,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.853f01c509ca7189733ca8cc66c16764") }, // 🈶 "Damn! I forgot something. For this blaster, you also need energy modules, they are not far from that diner in the village."
                { text: langStringDefault("ghosts.quest.dialogs.956754597fbcbe35d80bf6d666e66e9f") }, // 🈶 "Find the hipster`s house, try to open the garage if he`s not home."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.7c79022cf9e57395bdff4a98c8b058f8"), toNode: 42 } // 🈶 "Will he give them to me himself or do I have to pay for it?"
            ]
        },
        {
            id: 42,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.6ae193a49ef04c79b03fff8fa5a98acf") }, // 🈶 "No need to pay, there`s an old man living there who doesn`t even remember his own name. He`s from Korea and spends his time watching a show about shrimp."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.f2d1133b7a341c2fc5e8df58bc4af8ab"), toNode: 43 } // 🈶 "Maybe it`s about a squid?"
            ]
        },
        {
            id: 43,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.6b0863cb616e1d1ef9c4c2065f2c1433") }, // 🈶 "Maybe, it doesn`t matter. Just go there and bring me the modules or I`ll drop everything and won`t do anything."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.6fbc88a19b3e2df4223283485c8ddf01"), isExit:true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT) } // 🈶 "Alright, I`ll be there soon!"
            ]
        },
    ]
});

registerDialog({ // 🈶 "So, how did it go?"
    id: "halloween-quest-2-dialog-4",
    characterName: HALLOWEEN_GHOSTBUSTER_NPC_NAME,
    nodes: [
        {
            id: 44,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.b982fef31e6c22bdb36b69cefd5918bd") }, // 🈶 "So, how did it go?"
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.d7954d9315a50a4d5545d31821a85ce1"), toNode: 45 } // 🈶 "Got what you needed, it`s heavy."
            ]
        },
        {
            id: 45,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.9463d452bd49be54c36ff80865b3e5f8") }, // 🈶 "Great, I`ll work on it in my spare time, now get lost."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.7d2c6adb2efbfe20536b3e29bd15a9f4"), toNode: 46 } // 🈶 "What do you mean? I wanted to get a gun, but I ended up running around the state looking for some nonsense and now you tell me to get lost? This isn`t serious!"
            ]
        },
        {
            id: 46,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.8c3e99a6b54cfdae36ffe6291858484c") }, // 🈶 "I just outplayed and destroyed you! Haha! Just kidding, let`s do this. You`ll need something else. To go on your first mission, learn to brew potions."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.67cad475676cb984bbdf42e7d8b6a40c"), toNode: 47 } // 🈶 "I already know how, you gave me a task."
            ]
        },
        {
            id: 47,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.a400c2798ffecdeb27003577b85663b8") }, // 🈶 "I know I did, but I had to come up with a logical conclusion. Ending the dialogue with `get lost` isn`t cool. So, bring me the Alpha potion."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.c1f13200a7778da005922e7b753c8c67"), isExit: true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT) } // 🈶 "Alright."
            ]
        },
    ]
});

registerDialog({ // 🈶 "Already?"
    id: "halloween-quest-2-dialog-5",
    characterName: HALLOWEEN_GHOSTBUSTER_NPC_NAME,
    nodes: [
        {
            id: 48,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.f6bf8b53cafa4dce93a4c2c462ce3b79") }, // 🈶 "Already?"
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.f54d7355caeb035226c35fd52efefb5f"), toNode:49 } // 🈶 "I brought it."
            ]
        },
        {
            id: 49,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.03d9540cb85f4f5d5dad1fdc1e077b25") }, // 🈶 "Great, see you in 15 minutes."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.9e6f3a9084b4455197c54135cc642f64"), isExit: true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT) } // 🈶 "Alright."
            ]
        },
    ]
});

registerDialog({ // 🈶 "*busy with something*"
    id: "halloween-quest-2-dialog-6",
    characterName: HALLOWEEN_GHOSTBUSTER_NPC_NAME,
    nodes: [
        {
            id: 50,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.52ec8f89c370aaa53f20d7fd0bb63d24") }, // 🈶 "*busy with something*"
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.98f4d3a0606e98afa982132c68568920"), toNode:51 } // 🈶 "So, am I on time?"
            ]
        },
        {
            id: 51,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.2543f180c0ec7e0463f4c6615c883160") }, // 🈶 "Yes, almost."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.12901bda62a127a85b8ad226c8048c6a"), toNode:52 } // 🈶 "What do you mean almost!"
            ]
        },
        {
            id: 52,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.31e8ec88544d905e53eb24c3af3f8357") }, // 🈶 "Everything is ready, but I didn`t manage to bring the car here."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.af17546d2368628f7cf66aa7c4048d9b"), toNode:53 } // 🈶 "What car?"
            ]
        },
        {
            id: 53,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.91025e7d7bc9b9e651e0e1b4e7b7bb3e") }, // 🈶 "The real Ghostbusters car!"
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.21ea0c385ff1eb549656b1642da95fda"), toNode:54 } // 🈶 "Okay, I`ll bring it myself!"
            ]
        },
        {
            id: 54,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.e5cc4e44373deb7df13a54957788c731") }, // 🈶 "I don`t need it, take your blaster and pick up the car at the nearby parking lot, here are the keys."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.92e2803433b28c0e880f0ab5f046361e"), toNode:55 } // 🈶 "Okay, great. What now?"
            ]
        },
        {
            id: 55,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.cc7f30680a9dee16002f581f6b18a4a8") }, // 🈶 "You`ll get a mission notification on the onboard computer. You need to catch 15 ghosts."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.8416572d38e545b144825fee2c438110"), toNode:56 } // 🈶 "So, am I cool now?"
            ]
        },
        {
            id: 56,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.b63259b241c796919e22f46e64fc16ae") }, // 🈶 "Cooler than cool! Now get lost quickly."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.87f81082b6407e258e5050c0a693108e"), isExit: true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT) } // 🈶 "Okay."
            ]
        },
    ]
});

registerDialog({ // 🈶 "So, how did it go? Did you defeat them all?"
    id: "halloween-quest-2-dialog-7",
    characterName: HALLOWEEN_GHOSTBUSTER_NPC_NAME,
    nodes: [
        {
            id: 0,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.67107e0ce9901c5935b691ccd978e8b5") } // 🈶 "So, how did it go? Did you defeat them all?"
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.2fbfdd94cfb1434ff3cfbfca6febd0bc"), toNode: 1 } // 🈶 "Yes, but I have a few questions."
            ]
        },
        {
            id: 1,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.248393867aaa754ab05a01713aef5efa") }, // 🈶 "Go ahead, I`m listening!"
                { text: langStringDefault("ghosts.quest.dialogs.577e074d00dce5b67709570e000b38b7") } // 🈶 "Well, what are you waiting for? Ask away."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.c62a771e3ddeabbc971977a6e5de3f86"), toNode: 100 }, // 🈶 "Look, I`m a fan of doing various tasks, I don`t even read what`s written here. What if I write some Easter egg here and no one even notices? Why?"
                { text: langStringDefault("ghosts.quest.dialogs.6ab225014223f692def3099aed04b1c3"), toNode: 2 } // 🈶 "Why am I doing all this? For candy? Did you know that sugar in such quantities can be harmful to the body, have you thought about that?"
            ]
        },
        {
            id: 100,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.5deca28907f174779ff48464fa49dea5") }, // 🈶 "Well, actually nobody cares, but someone thought through all these dialogues, voiced them in their head to make them fun."
                { text: langStringDefault("ghosts.quest.dialogs.57d0184444e5ac06e5d213415fd7a2e6") } // 🈶 "But you, yes you behind that screen, you might not care. Don`t be like that."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.03877d228ef6bb715cf6cd09208eae99"), toNode: 101 } // 🈶 "Alright, sorry. I`ll read the dialogues now."
            ]
        },
        {
            id: 101,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.8bead16f12d6c190de06afcd2d8122bc") } // 🈶 "Any other questions?"
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.04b3a61e3f43e8c4b3c370e8843deeb0"), toNode: 2 } // 🈶 "Why am I doing all this? For candy? Did you know that sugar in such quantities can be harmful to the body, have you thought about that?"
            ]
        },
        {
            id: 2,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.24000eee9287e0c02022f998de3315a0") }, // 🈶 "Sugar is indeed harmful, but you can get interesting things for these candies later."
                { text: langStringDefault("ghosts.quest.dialogs.9dd51085e282ddc7953de21b97a50227") }, // 🈶 "By the way, after the last quest, you can check out one of the unique backpacks."
                { text: langStringDefault("ghosts.quest.dialogs.e9aa41487ec7cebeaee9a9e24aa403ab") } // 🈶 "Did you notice that there were 2 choices here? Looks like a hint that quests will get harder over time."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.06a746f69715aac06504ed9eac4efa79"), toNode: 3 } // 🈶 "Looks like it)"
            ]
        },
        {
            id: 3,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.c7a5310ec09c8cc5bea906269c136a13") }, // 🈶 "Alright, back to business, you`ve completed a pretty tough task."
                { text: langStringDefault("ghosts.quest.dialogs.472f9e4d7419a4cee6e06b5be34316eb") } // 🈶 "Soon, on the 6th, I`m announcing a gathering!"
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.ce5af79c451f45330f1dda9f03026a62"), toNode: 4 } // 🈶 "So no one shows up?"
            ]
        },
        {
            id: 4,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.fc53af5f4596282379f2ec832f7e9682") } // 🈶 "If no one shows up, I`ll pay."
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.cdcc87f2629c0eb1e77f470106ae3157"), toNode: 5 } // 🈶 "You`re just a bot in a computer game, what emotions are you talking about?.."
            ]
        },
        {
            id: 5,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.eb35f459c337d320cab7e17a1f35ad9c") } // 🈶 "Are you sure?"
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.c5ef042e3482d88aa9ea018d08b5bfa2"), toNode: 6 } // 🈶 "You`re just a machine. Only an imitation of life. Can a robot compose a symphony? Can a robot turn a canvas into a masterpiece?"
            ]
        },
        {
            id: 6,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.91cabcc6b13b16a57853955e0cae0fb5") } // 🈶 "And you?"
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.1d10f26307e0b6eefb8b67332d5c58d1"), toNode: 7 } // 🈶 "Alright, I get it. So, what`s happening on the 6th?"
            ]
        },
        {
            id: 7,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.910c2f7d29356b8a1712747efa2cc77b") }, // 🈶 "You`ll find out soon, I can only recommend stocking up on supplies."
                { text: langStringDefault("ghosts.quest.dialogs.7710af589abb0e05fdd0bf28a48c8494") } // 🈶 "Weapons, for example, and bulletproof vests"
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.5caf0488830fce155419defc2119e8d2"), toNode: 8 } // 🈶 "Okay, will do boss. So, bye for now?"
            ]
        },
        {
            id: 8,
            npcReplies: [
                { text: langStringDefault("ghosts.quest.dialogs.5af0777f32de9c0d8cf978ab2ecd6129") } // 🈶 "Get lost!"
            ],
            answers: [
                { text: langStringDefault("ghosts.quest.dialogs.df877c64c9669c2be00c588602d3a9b6"), isExit: true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT) } // 🈶 "Fair enough"
            ]
        }
    ]
})
