import { langStringDefault } from "../../../../../../shared/lang";
import {registerDialog} from "../../../../advancedNpc/dialogs/dialogs";
import {
    NEW_YEAR_FIFTH_QUEST_FIRST_LINE_ID,
    NEW_YEAR_FIFTH_QUEST_ID, NEW_YEAR_FIFTH_QUEST_SECOND_LINE_ID,
    NEW_YEAR_MEGATRON_NPC_NAME,
    NEW_YEAR_SANTA_NPC_NAME
} from "../../../../../../shared/events/newYear/quests.config";
import {QuestStart} from "../../../../advancedQuests/dialogsExtensions/questStart";
import {EventTriggerAnswer} from "../../../../advancedNpc/dialogs/impl/EventTriggerAnswer";
import {TALK_WITH_NPC_EVENT} from "../../../../advancedQuests/impl/MultiStepQuest/talkWithNpcQuestStep";
import {MultiAnswer} from "../../../../advancedNpc/dialogs/impl/MultiAnswer";

registerDialog({ // 🈶 "Six six. Darling, hey ho."
    id: "new-year-quest-5-dialog-1",
    characterName: NEW_YEAR_SANTA_NPC_NAME,
    nodes: [
        {
            id: 1,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.3ce3b2cf98eab5b840ee6fa0a3ec1ea3")} // 🈶 "Six six. Darling, hey ho."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.c9cc0726b20845d7363639279654aa0d"), toNode: 2} // 🈶 "What fell on the table."
            ]
        },
        {
            id: 2,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.6aa18bc594c64dd45b54cf89200a2b6b")} // 🈶 "Ahem... What was I talking about. Are you ready for new adventures?"
            ],
            answers: [
                {
                    text: langStringDefault("fifth.quest.dialogs.96368cc113a92068691b9b97c223dcde"), // 🈶 "Of course, let`s have fewer translations and introductions to your weird friends this time."
                    toNode: 3
                }
            ]
        },
        {
            id: 3,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.52c7772b6e525d891d5f804277ef4c6b")} // 🈶 "Okay, fine. This time you`ll have to give a piece of New Year`s mood."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.bb442d45073b3ab41dd503a4c2502f68"), toNode: 4} // 🈶 "Ahem... and how, for example."
            ]
        },
        {
            id: 4,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.fcbd23295457d2570ee6a9900da5caea")}, // 🈶 "I`ll introduce you to my good friend who once owned the TV tower in Los Santos."
                {text: langStringDefault("fifth.quest.dialogs.ca8aaade5b02ecd60324620faf4fd26b")} // 🈶 "He knows how to generate the right signal and send it to the newsmen."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.764899eb431179f436f5105174959a2f"), toNode: 5} // 🈶 "Okay, but you understand I don`t have an education. I might mess it up."
            ]
        },
        {
            id: 5,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.7fe76d79e4b95614df416842ad996ae7")} // 🈶 "It`s okay."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.6bceef860ea797377a875e4df01139e1"), isExit: true, onReply: new QuestStart(NEW_YEAR_FIFTH_QUEST_ID)} // 🈶 "Then I`m off."
            ]
        }
    ]
})

registerDialog({ // 🈶 "*Smokes a wet cigarette*"
    id: "new-year-quest-5-dialog-2",
    characterName: NEW_YEAR_MEGATRON_NPC_NAME,
    nodes: [
        {
            id: 6,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.940fd113da5010234a28cc9b191e6469")} // 🈶 "*Smokes a wet cigarette*"
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.7ec9fe2075e15b31ab217b360a719ed0"), toNode: 7} // 🈶 "HEY, dude. How are you?"
            ]
        },
        {
            id: 7,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.774365c8cd98283cd6d86a891d98e75e")} // 🈶 "I`M MEGATRON, NOT A DUDE."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.43e8edb670022f3e12e3f46adabc756a"), toNode: 8} // 🈶 "What?"
            ]
        },
        {
            id: 8,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.101647cabf28e38bd15e4ade7837816c")} // 🈶 "Listen, I`m not going to talk to you. I`m leaving."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.81e57dbceeb0c22f1ce23df3fec6c711"), toNode: 9}, // 🈶 "Yes, get lost."
                {text: langStringDefault("fifth.quest.dialogs.eb18c09bdb9c634b4f24ac219dcb7da4"), toNode: 10} // 🈶 "No, okay. Megatron, I have a request for you."
            ]
        },
        {
            id: 9,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.c5ded4f9d75c92b19a2f494ef0a6e1d5")} // 🈶 "Yes, I`m leaving."
            ],
            answers: [
                {
                    text: langStringDefault("fifth.quest.dialogs.e0a13047d2c6ee1b678d84b41e897a10"), isExit: true, onReply: new MultiAnswer( // 🈶 "You sent yourself away."
                        new EventTriggerAnswer(TALK_WITH_NPC_EVENT),
                        new QuestStart(NEW_YEAR_FIFTH_QUEST_FIRST_LINE_ID))
                }
            ]
        },
        {
            id: 10,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.adbc7e8d6d6edd3d99d333a41c3f205a")}, // 🈶 "That`s better."
                {text: langStringDefault("fifth.quest.dialogs.294168d15cb78d4f93f39c1c1ab305e7")}, // 🈶 "Listen to me."
                {text: langStringDefault("fifth.quest.dialogs.12e7bf0abf01292c655a6203c7ab85e2")} // 🈶 "I love being called the great Megatron."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.e47b6ff8df70314600b3719287614177"), toNode: 11} // 🈶 "Okay, great Megatron. I need help."
            ]
        },
        {
            id: 11,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.0ea9252318699efec7d14dfd089ad629")} // 🈶 "Spill it."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.3dd31faaf3f2ef22d193830f55adaf8d"), toNode: 12} // 🈶 "Just like that?"
            ]
        },
        {
            id: 12,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.a4db73f0c95c5a90b4f6d2bd45d58b63")} // 🈶 "I mean the question, you fool."
            ],
            answers: [
                {
                    text: langStringDefault("fifth.quest.dialogs.47da2f7646137c21564b977bb4dc78e1"), // 🈶 "Okay. I need you to talk to the Weazel News editors, they should pass my announcement."
                    toNode: 13
                }
            ]
        },
        {
            id: 13,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.33cc03557eb3e5112f05b71f708ade59")} // 🈶 "Okay, then buy me what I`ve always wanted."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.63bec3d6b4f4e1784e23b0f4e9350a92"), toNode: 14} // 🈶 "What else to buy."
            ]
        },
        {
            id: 14,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.f8b90e11eb4e6ce46a3b2011598e2c3d")} // 🈶 "Here`s the list, quickly go."
            ],
            answers: [
                {
                    text: langStringDefault("fifth.quest.dialogs.fb8ac6d8da6420a68921e5911adb06a9"), // 🈶 "Like a rocket, great Megatron. *sighs*"
                    isExit: true,
                    onReply: new MultiAnswer(new EventTriggerAnswer(TALK_WITH_NPC_EVENT), new QuestStart(NEW_YEAR_FIFTH_QUEST_SECOND_LINE_ID))
                }
            ]
        }
    ]
})

registerDialog({ // 🈶 "*Pretends to be busy*"
    id: "new-year-quest-5-line-1-dialog-1",
    characterName: NEW_YEAR_SANTA_NPC_NAME,
    nodes: [
        {
            id: 1,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.09dfef713d61de9c6beccd83830a28cb")} // 🈶 "*Pretends to be busy*"
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.c2a8ab25872c18d967b8761cc15d7f3b"), toNode: 2} // 🈶 "Hey, I`ve had enough. I don`t want to talk to insane people in your circle."
            ]
        },
        {
            id: 2,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.03371f88472f1b64cbcf19d85be9f444")} // 🈶 "You didn`t agree with Bill?"
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.e7fbce86839ba01e1d37e9fd41508edd"), toNode: 3} // 🈶 "Did anyone agree before me?"
            ]
        },
        {
            id: 3,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.fd2151d15a5b5e5193187dc39ef8350f")} // 🈶 "Yes, well, never mind. If you didn`t succeed, then go to one of the towers yourself."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.fc73db2556b6e86dc448e0a9e31be6f1"), toNode: 4} // 🈶 "Okay."
            ]
        },
        {
            id: 4,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.2b44dd5ede158e71b549b3856c2a0305")} // 🈶 "There seems to be a guard there, but he often sleeps."
            ],
            answers: [
                {
                    text: langStringDefault("fifth.quest.dialogs.483b12bf12b63ba78a514f9bcf6ce702"), // 🈶 "Okay, I`ll do my best."
                    isExit: true,
                    onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT)
                }
            ]
        }
    ]
})

registerDialog({ // 🈶 "Good job, now you`ve spread all the good mood."
    id: "new-year-quest-5-line-1-dialog-2",
    characterName: NEW_YEAR_SANTA_NPC_NAME,
    nodes: [
        {
            id: 1,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.85cef8d2be328e2c4c74eb0e589f62bc")} // 🈶 "Good job, now you`ve spread all the good mood."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.72d46817a1e0f6488c38ed59bfc1fe60"), toNode: 2} // 🈶 "Is that all?"
            ]
        },
        {
            id: 2,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.0daa8974d9450a7c78804053a02bc376")} // 🈶 "No. Now you need to provide light to the houses of our city."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.3530fbe07b111adbad7514bec736d7d6"), toNode: 3} // 🈶 "Work as an electrician."
            ]
        },
        {
            id: 3,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.378ae53d0fe7f0b3027edd7dbac01eab")} // 🈶 "What did you think?"
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.6432d7dcc908f0239dfe6cb2ce378122"), isExit: true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT)} // 🈶 "Okay, I`m going."
            ]
        }
    ]
})

registerDialog({ // 🈶 "Thank you for fixing your mistake on that tower)"
    id: "new-year-quest-5-line-1-dialog-3",
    characterName: NEW_YEAR_SANTA_NPC_NAME,
    nodes: [
        {
            id: 1,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.8cac965ccaea1333f027d6ebddb62c2a")} // 🈶 "Thank you for fixing your mistake on that tower)"
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.bdfb56ac1d4acca9d3fd73fd2d852cb6"), toNode: 2} // 🈶 "I knew you heard it from someone."
            ]
        },
        {
            id: 2,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.bfd795593cb105b961de125c989c6973")} // 🈶 "That guard wasn`t sleeping."
            ],
            answers: [
                {
                    text: langStringDefault("fifth.quest.dialogs.1ba7fb107889996fc44c961a3cb2046f"), // 🈶 "Okay, I`m not going to do anything else today. I`m tired."
                    isExit: true,
                    onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT)
                }
            ]
        }
    ]
})

registerDialog({ // 🈶 "What drives you, little man?"
    id: "new-year-quest-5-line-2-dialog-1",
    characterName: NEW_YEAR_MEGATRON_NPC_NAME,
    nodes: [
        {
            id: 1,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.dbd0da677b8b3c16cc0b7ec020c65ca8")}, // 🈶 "What drives you, little man?"
                {text: langStringDefault("fifth.quest.dialogs.28cb4ae5bf055f19bb330a21b2b46f08")}, // 🈶 "Fear or bravery?"
                {text: langStringDefault("fifth.quest.dialogs.b3098f6780a0d1f38c9cf895246a3a14")}, // 🈶 "Nowhere to run."
                {text: langStringDefault("fifth.quest.dialogs.dbd64cbbf06ad3e7f36b6e04ce720aca")} // 🈶 "Give me the spark, fool, and I`ll spare your life."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.bd62684e81b9d7ab4411647a56ede8cf"), toNode: 2} // 🈶 "Hey, I brought what you wanted."
            ]
        },
        {
            id: 2,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.0b1ea210e9ad85aeaf40c68af6cafb13")} // 🈶 "Okay, now your task is just to send a message to the editors on your tablet."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.a26795df821a94f74a31ff7fecac32b6"), isExit: true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT)} // 🈶 "Okay, I`m going to write."
            ]
        }
    ]
})

registerDialog({ // 🈶 "Good job, I saw the announcement."
    id: "new-year-quest-5-line-2-dialog-2",
    characterName: NEW_YEAR_SANTA_NPC_NAME,
    nodes: [
        {
            id: 1,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.988670d866dfffc284cfca1db8f671cf")} // 🈶 "Good job, I saw the announcement."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.8a9b838b333caba8b623545625396c8e"), toNode: 2} // 🈶 "Is that all?"
            ]
        },
        {
            id: 2,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.fbcf0705e1ce317c26cafcb25446705a")} // 🈶 "No, go help the country. Increase the crop."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.cf598738e271f92df7161be98edbdc30"), toNode: 3} // 🈶 "To the farm?"
            ]
        },
        {
            id: 3,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.ccb6abfb667545f443f69e46e3078408")} // 🈶 "Yes, dude. To the farm."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.1853df7d2d66cfe53f767019c0f8dc77"), isExit: true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT)} // 🈶 "Okay."
            ]
        }
    ]
})

registerDialog({ // 🈶 "Did you bring it?"
    id: "new-year-quest-5-line-2-dialog-3",
    characterName: NEW_YEAR_SANTA_NPC_NAME,
    nodes: [
        {
            id: 1,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.d83ce06dea182416a12f078ae92b51f1")} // 🈶 "Did you bring it?"
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.d5578c05eb761f0845e62c9dc0db2b48"), toNode: 2} // 🈶 "Yes, I collected everything."
            ]
        },
        {
            id: 2,
            npcReplies: [
                {text: langStringDefault("fifth.quest.dialogs.2f27f419c0b0fecbe2f766fd5f496a9f")} // 🈶 "Great, that`s all for now, come back later."
            ],
            answers: [
                {text: langStringDefault("fifth.quest.dialogs.e3097ecd72f9e8665af8b183fd61ad81"), isExit: true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT)} // 🈶 "Okay."
            ]
        }
    ]
})



