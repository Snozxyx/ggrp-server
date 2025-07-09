import { langStringDefault } from "../../../../../../shared/lang";
import {registerDialog} from "../../../../advancedNpc/dialogs/dialogs";
import {
    NEW_YEAR_ARIEL_NPC_NAME,
    NEW_YEAR_SANTA_NPC_NAME,
    NEW_YEAR_SIXTH_QUEST_ID
} from "../../../../../../shared/events/newYear/quests.config";
import {QuestStart} from "../../../../advancedQuests/dialogsExtensions/questStart";
import {EventTriggerAnswer} from "../../../../advancedNpc/dialogs/impl/EventTriggerAnswer";
import {TALK_WITH_NPC_EVENT} from "../../../../advancedQuests/impl/MultiStepQuest/talkWithNpcQuestStep";

registerDialog({ // 🈶 "Hey, New Year is coming soon. Hooray! Hooray!"
    id: "new-year-quest-6-dialog-1",
    characterName: NEW_YEAR_SANTA_NPC_NAME,
    nodes: [
        {
            id: 0,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.457f5a8b3afd75d16b723ce223f87e82")}, // 🈶 "Hey, New Year is coming soon. Hooray! Hooray!"

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.85e3f3cb7499609dd52d60ef206c96f7"), toNode: 1}, // 🈶 "Yes, I will soon be sleeping in a salad."
            ]
        },
        {
            id: 1,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.2e47da307a310b7ea007250cba36b77e")}, // 🈶 "Don`t make it up, for the New Year, a maximum glass of children`s champagne."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.5fd41b14430ea6d1065fe86e967de3ce"), toNode: 2}, // 🈶 "Okay, I agree. Sounds bad."
            ]
        },
        {
            id: 2,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.f03d855f9ab64dddf1055ee89b0c6888")}, // 🈶 "Listen, you`ve probably never seen real beauty."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.b77f58f9d36060b30e2ef111eb41ca0b"), toNode: 3}, // 🈶 "Well, there is such a moment. Sometimes there are sad moments before the holidays."
            ]
        },
        {
            id: 3,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.c100e7ff9efbb29e0fc741711879b541")}, // 🈶 "There`s nothing wrong with that. We all sometimes catch such sad moments in our lives."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.2df10b113485168a7cd9e8517075f0ce"), toNode: 4}, // 🈶 "So what? What now?"
            ]
        },
        {
            id: 4,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.acbbd2abbc329499c75c4e5917462eaa")}, // 🈶 "Nothing, that`s exactly what. New Year should be spent in a good and cozy environment. These can be either friends or family. Then no problems can get you."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.d67c24b130b3327bc1e9bc0ea37d39d6"), toNode: 5}, // 🈶 "Okay, maybe you`re right."
            ]
        },
        {
            id: 5,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.9e75ac488655d75b16a7fa1b36ee0ab2")}, // 🈶 "Of course I`m right. Understand, millions come and go, happiness is not in them. The most important thing in the world will always be your loved ones, no matter if they are near or far."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.f1a2d35cd33ea0e5f9ee316e0bc792ba"), toNode: 6}, // 🈶 "You should never turn your back on your family, even if they turned their back on you."
            ]
        },
        {
            id: 6,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.c2a4ea7cb7cb451edd986eeceda26d2e")}, // 🈶 "Okay, let me help you understand what real beauty is. Go to my friend, she loves to meditate."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.6f55967dee2a7a1619f8f3b6fb0c4de9"), isExit:true, onReply: new QuestStart(NEW_YEAR_SIXTH_QUEST_ID)}, // 🈶 "OK."
            ]
        },
    ]
})

registerDialog({ // 🈶 "*Eyes closed, making strange noises*"
    id: "new-year-quest-6-dialog-2",
    characterName: NEW_YEAR_ARIEL_NPC_NAME,
    nodes: [
        
        {
            id: 7,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.b53e77543ef711485a8986079196be9d")}, // 🈶 "*Eyes closed, making strange noises*"

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.9d2ea683f2680dd1bc9c43dfe33e824b"), toNode: 8}, // 🈶 "Where did you come from?"
                {text: langStringDefault("sixth.quest.dialogs.4c50ca54b99ba723b4558658e7e8f3d6"), toNode: 8}, // 🈶 "Cool shorts, former Levis jeans. Simple makeup."
            ]
        },
        {
            id: 8,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.ab76daa2f4cb659ae755636e04603e3c")}, // 🈶 "The flakes fly up, everywhere is magic and light."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.a620fee2de9f5778667b29d45945f715"), toNode: 9}, // 🈶 "What, are you alone here? Hi, let`s go to the Parade of Planets. I`ll give you a warm scarf, it`s cold in space."
            ]
        },
        {
            id: 9,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.d2c0bb829b004f20494f882e8fb17f09")}, // 🈶 "And we meet the dawn, wrapped in clouds."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.e41e73be6b735bd4cb5ffe664e1ed8d2"), toNode: 10}, // 🈶 "Cool track, right?"
            ]
        },
        {
            id: 10,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.7dc4e0825cdff9486cdcb0bd26db3fe4")}, // 🈶 "I agree with you, but how are you?"

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.d2e54b142027f2bf6b962c14a362d24d"), toNode: 11}, // 🈶 "I`m here from Santa, he wanted to show me what beauty means."
            ]
        },
        {
            id: 11,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.437b052c6c78713d73d741252b5434f7")}, // 🈶 "Beauty is not what surrounds us, but what is inside us."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.ac2ba6ee083c583104e35be8c384ded5"), toNode: 12}, // 🈶 "In fact, that`s the way it is."
            ]
        },
        {
            id: 12,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.e4c12a8e48ba4862af8e38edd71f2937")}, // 🈶 "Many do not know how to appreciate a person for his deeds or for his inner world."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.d3059bdc7227da5b203089b8daf0cdc6"), toNode: 13}, // 🈶 "Most often, everyone looks at appearance, but this is only an addition to real beauty."
            ]
        },
        {
            id: 13,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.54b4a49c5e34f0ff422ab805fe09b3e0")}, // 🈶 "Yes, you know everything yourself, there is one way to consolidate your thoughts in your mind. Approach the ledge and try to reconnect with nature."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.177f34254c3f9f49960cd2776ef0c587"), isExit:true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT)}, // 🈶 "I`ll try."
            ]
        }
    ]
})

registerDialog({ // 🈶 "Well, how is it? Did it work?"
    id: "new-year-quest-6-dialog-3",
    characterName: NEW_YEAR_ARIEL_NPC_NAME,
    nodes: [
        {
            id: 14,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.6ae66e00c87083c58c05b1dd2dfd312e")}, // 🈶 "Well, how is it? Did it work?"

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.7131f1db140c3dba487a260ed7978804"), toNode: 15}, // 🈶 "Yes, maybe something has changed in me. I still don`t understand what exactly."
            ]
        },
        {
            id: 15,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.45c20bc5656b54172687b17784bd2983")}, // 🈶 "It`s okay, now you have to do the real thing."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.6031ed16d737fc3730a05b0cb3dc96c3"), toNode: 16}, // 🈶 "And what exactly?"
            ]
        },
        {
            id: 16,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.2f693dddc837fb7ebb1836bf47c641cf")}, // 🈶 "We need to hunt boars."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.30d9570f43398bb9b4bb650b89a2898c"), toNode: 17}, // 🈶 "These boars again."
            ]
        },
        {
            id: 17,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.9e881b779d71d557c55e26dbb1ff0e6d")}, // 🈶 "Ahem.. Yes, I had to come up with something new, so Ariel gives this task."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.835d389d81cd8eedda3f21e87e0020bb"), isExit:true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT)}, // 🈶 "Okay, I`m off."
            ]
        },
    ]
})

registerDialog({ // 🈶 "Well, how is it, did it work?"
    id: "new-year-quest-6-dialog-4",
    characterName: NEW_YEAR_ARIEL_NPC_NAME,
    nodes: [
        
        {
            id: 18,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.d540a061a14c14d8f94f1872ef3a7f3e")}, // 🈶 "Well, how is it, did it work?"

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.6be40b5e38efb32a9d8d70cb647473ed"), toNode: 19}, // 🈶 "Of course, the boars couldn`t get away from me."
            ]
        },
        {
            id: 19,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.8b7e5735ace44adf6aa51e71ac13245e")}, // 🈶 "Great, that`s all. Return to Santa, he has a task for you."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.2981a714b2298da0cf4ac2c9f1589975"), isExit:true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT)}, // 🈶 "OK."
            ]
        },
    ]
})

registerDialog({ // 🈶 "*Pretends to be busy*"
    id: "new-year-quest-6-dialog-5",
    characterName: NEW_YEAR_SANTA_NPC_NAME,
    nodes: [
        {
            id: 20,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.8ed7b36fde731b204678d13fe5d92151")}, // 🈶 "*Pretends to be busy*"

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.a29b8678c201763dc6c3bdf0927383a8"), toNode: 21}, // 🈶 "Hi, how are you?"
            ]
        },
        {
            id: 21,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.fc8abb0dbd2d654f6d9703e27ae00115")}, // 🈶 "Hooo, I`ve been waiting for you. Tell me, how is Ariel?"

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.fe494f5cc4359a11a4be0d6ab1d27b10"), toNode: 22}, // 🈶 "That will be fine, she helped me a little. I looked at the beautiful views of our state."
            ]
        },
        {
            id: 22,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.d118d0e7c39306207645713aad804498")}, // 🈶 "This is very good, you need to do something for me. Soon they will exchange sweets for cool prizes, we need to prepare."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.37dfe70682d4c8b7c9819c820d8f17b2"), toNode: 23}, // 🈶 "What do I need to do?"
            ]
        },
        {
            id: 23,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.958a40cc2f0f36c5997f66e2ea6488b3")}, // 🈶 "You need to set up transport routes in the city."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.b8eb1bdc156b0fc126c8ca89bf3cb48b"), toNode: 24}, // 🈶 "Bus driver?"
            ]
        },
        {
            id: 24,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.81519774fad4eedf5b98a5df46f4c8ee")}, // 🈶 "Exactly"

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.50d29c229d51457a5fe4e8e26b6e731b"), isExit:true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT)}, // 🈶 "Okay, I understand."
            ]
        },
    ]
})

registerDialog({ // 🈶 "*Draws a picture on a small piece of paper*"
    id: "new-year-quest-6-dialog-6",
    characterName: NEW_YEAR_SANTA_NPC_NAME,
    nodes: [
        
        {
            id: 25,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.fb11728d31dac718dcb54bab9a6585ae")}, // 🈶 "*Draws a picture on a small piece of paper*"

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.121ee86359eb724dcf24512b8e04e1b0"), toNode: 26}, // 🈶 "Fuh… it was hard."
            ]
        },
        {
            id: 26,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.c158825b655e743d3c8f6098e0cf08d7")}, // 🈶 "Well, listen, I don`t think working was ever easy."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.10078b0c7e510ce03132863eb13083c0"), toNode: 27}, // 🈶 "In fact."
            ]
        },
        {
            id: 27,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.b4069b463097af2148daa85fde44b3e7")}, // 🈶 "Now there is one last task for you. You will have to guess the last word."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.a0b84253f9c1836975ab5651459439ac"), toNode: 28}, // 🈶 "Again your riddles."
            ]
        },
        {
            id: 28,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.e8acbc277ce2af6a02a0401d46d02715")}, // 🈶 "Listen carefully. There is a park opposite this building, almost no one walks there. There is also a large parking lot."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.5bd036aca9940f89b80aecbdfd06eb41"), toNode: 29}, // 🈶 "In winter on bare rubber, you can drift. You have already been there in the last quest."
            ]
        },
        {
            id: 29,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.19cd4ac4d58d1e3648bb28f3d9e95f3c")}, // 🈶 "The building is used to observe and monitor various objects and phenomena on Earth and in space."
                {text: langStringDefault("sixth.quest.dialogs.f5f0aea8bbcfd774335d1b2914964752")}, // 🈶 "Your task is to tell my friend the first word in the name of this building."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.dc96f144ea61ad460b0e732c7b35fb00"), isExit:true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT)}, // 🈶 "Okay, I got it."
            ]
        },
    ]
})

registerDialog({ // 🈶 "Well, how is it, did it work?"
    id: "new-year-quest-6-dialog-7",
    characterName: NEW_YEAR_SANTA_NPC_NAME,
    nodes: [
        {
            id: 30,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.2cc3e405754700ff70a2b1878b872114")}, // 🈶 "Well, how is it, did it work?"

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.83d19a04a8f9c5a60b901acc3a14fd01"), toNode: 31}, // 🈶 "What do you think?"
            ]
        },
        {
            id: 31,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.d77ada32ca9d49c371156a95a43fa121")}, // 🈶 "Of course it worked."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.cd91ffa8076f9c64cb9cb6a505515fa1"), toNode: 32}, // 🈶 "Okay, is there anything else for me?"
            ]
        },
        {
            id: 32,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.0486ad9574be1a503553b2df368da60f")}, // 🈶 "No, that`s all."

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.72eea6fec18fc07711f89caee6ffbd5f"), toNode: 33}, // 🈶 "The story ends?"
            ]
        },
        {
            id: 33,
            npcReplies: [
                {text: langStringDefault("sixth.quest.dialogs.d9cf9a8bb44c2a2ba2b292de9a9fa2ef")}, // 🈶 "Everything ends sometime. On behalf of the entire Onyx RolePlay team, I would like to wish you a Happy New Year. Thank you for going through all this."
                {text: langStringDefault("sixth.quest.dialogs.5d04e896300bb2c633e3980783d3faee")}, // 🈶 "May the year of the Tiger 2022 bring you all that you have long dreamed of! We wish you a fabulously happy life and success in all your endeavors and undertakings!"
                {text: langStringDefault("sixth.quest.dialogs.007ae861b5ad596eb1b30512ba87e665")}, // 🈶 "May the New Year`s miracle knock on your door and bring you a sea of ​​joy, positivity and goodness! Surround yourself only with good people, appreciate every moment of life and fill it with everything that brings you pleasure!"

            ],
            answers: [
                {text: langStringDefault("sixth.quest.dialogs.16de114e9c72fd81405a5fe1c9f53aa8"), isExit:true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT)}, // 🈶 "Thank you for these quests."
                {text: langStringDefault("sixth.quest.dialogs.5f9b746e710cd7db3ac92090aceaa1c1"), isExit:true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT)}, // 🈶 "Quests are not very good, but everything else is top notch."
                {text: langStringDefault("sixth.quest.dialogs.9b9c6425448fdd39d52da8c8fd085796"), isExit:true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT)}, // 🈶 "And we would also like to wish you a Happy New Year. Thanks!"
            ]
        },
    ]
})