import { langStringDefault } from "../../../../../../shared/lang";
import {registerDialog} from "../../../../advancedNpc/dialogs/dialogs";
import {
    NEW_YEAR_SANTA_NPC_NAME,
    NEW_YEAR_THIRD_QUEST_ID
} from "../../../../../../shared/events/newYear/quests.config";
import {QuestStart} from "../../../../advancedQuests/dialogsExtensions/questStart";
import {EventTriggerAnswer} from "../../../../advancedNpc/dialogs/impl/EventTriggerAnswer";
import {TALK_WITH_NPC_EVENT} from "../../../../advancedQuests/impl/MultiStepQuest/talkWithNpcQuestStep";

registerDialog({ // 🈶 "I eat all this, I have no choice."
    id: "new-year-quest-3-dialog-1",
    characterName: NEW_YEAR_SANTA_NPC_NAME,
    nodes: [
        {
            id: 0,
            npcReplies: [
                {text: langStringDefault("third.quest.dialogs.f834eda3dd3e403c4ca463df2e675242")} // 🈶 "I eat all this, I have no choice."
            ],
            answers: [
                {text: langStringDefault("third.quest.dialogs.60c388e484ff8f6e2c79d3400dd7d121"), toNode: 1} // 🈶 "Hey, are you some kind of rapper?"
            ]
        },
        {
            id: 1,
            npcReplies: [
                {text: langStringDefault("third.quest.dialogs.be33973a56f52f3ef52f63a501b25eea")} // 🈶 "Well, kind of. Oh, okay. Enough of this rap game for me. I`m going to hibernate for 6 years."
            ],
            answers: [
                {text: langStringDefault("third.quest.dialogs.d3018b6439d1c93f7f5cff56b725af60"), toNode: 2} // 🈶 "Uh, what about my lollipops?"
            ]
        },
        {
            id: 2,
            npcReplies: [
                {text: langStringDefault("third.quest.dialogs.454fa43fb894ef1c68eef07656d802c7")} // 🈶 "Do you love sweets?"
            ],
            answers: [
                {text: langStringDefault("third.quest.dialogs.f24f2357dd8788fbd01944522eb5862d"), toNode: 3} // 🈶 "Maybe that`s enough, I understand that you most likely opened that package. But maybe you should come up with something adequate here. Yes, yes, right in this dialogue."
            ]
        },
        {
            id: 3,
            npcReplies: [
                {text: langStringDefault("third.quest.dialogs.b50aa04a0d3b02ad9985cd10748884e3")} // 🈶 "Okay, listen to me. When something is said behind your back, it means you are ahead."
            ],
            answers: [
                {text: langStringDefault("third.quest.dialogs.ee7b7c72f98c14fe92ce3682b553c3f2"), toNode: 4} // 🈶 "In fact, listen."
            ]
        },
        {
            id: 4,
            npcReplies: [
                {text: langStringDefault("third.quest.dialogs.5aa318880f886021ba20d07bf67aa513")}, // 🈶 "Okay, it`s time to give you a task."
                {text: langStringDefault("third.quest.dialogs.ecd8843ff33b190c044a2c53a4b41c40")} // 🈶 "So, you need to understand what word I came up with."
            ],
            answers: [
                {text: langStringDefault("third.quest.dialogs.b5e8daa4ccb47ab974f3ecc562fd3613"), toNode: 5} // 🈶 "Are you kidding me?"
            ]
        },
        {
            id: 5,
            npcReplies: [
                {text: langStringDefault("third.quest.dialogs.63cf3551061d87d929aef7b6819a6bab")}, // 🈶 "Listen carefully."
                {text: langStringDefault("third.quest.dialogs.d73ab9f5733b4399089a7bddf82662d8")}, // 🈶 "I`m not the director, bro, I`m the boss."
                {text: langStringDefault("third.quest.dialogs.43e2f2776f132b92af1b3944973a688e")}, // 🈶 "They said this word, but after the opening of the center, demand only grew."
                {text: langStringDefault("third.quest.dialogs.e831d2299dcc9f4d189748301dab5497")}, // 🈶 "I can read indefinitely - an inverted eight."
                {text: langStringDefault("third.quest.dialogs.d962b5d0a59bfabc66baff4c40e40a55")} // 🈶 "But a long dachshund on a banner is kind of a spoiler."
            ],
            answers: [
                {text: langStringDefault("third.quest.dialogs.b4aecc493c8bc4a5488a88e1fb1f7460"), toNode: 6} // 🈶 "Is the spoiler a hint?"
            ]
        },
        {
            id: 6,
            npcReplies: [
                {text: langStringDefault("third.quest.dialogs.0353a103c729b91fbb39f7085f619711")} // 🈶 "Well yes. What did you think?"
            ],
            answers: [
                {text: langStringDefault("third.quest.dialogs.5f6ff7767aca0e3105ddc119c7281cd3"), toNode: 7} // 🈶 "Okay, I`ll go look."
            ]
        },
        {
            id: 7,
            npcReplies: [
                {text: langStringDefault("third.quest.dialogs.9ed20f0e88ff761988a844c7a1c0af95")} // 🈶 "Wait! You need to tell my friend at the post office this word."
            ],
            answers: [
                {text: langStringDefault("third.quest.dialogs.343feb1353baf6f3103642fbf3001ca4"), isExit: true, onReply: new QuestStart(NEW_YEAR_THIRD_QUEST_ID)} // 🈶 "Got it, I`ll go look."
            ]
        }
    ]
})

registerDialog({ // 🈶 "Well, how is it?"
    id: "new-year-quest-3-dialog-2",
    characterName: NEW_YEAR_SANTA_NPC_NAME,
    nodes: [
        {
            id: 8,
            npcReplies: [
                {text: langStringDefault("third.quest.dialogs.e44ad83530962111492aa301122fa83d")} // 🈶 "Well, how is it?"
            ],
            answers: [
                {text: langStringDefault("third.quest.dialogs.ee887b85fa0955e812a575df37c18d38"), toNode: 9} // 🈶 "The one who came up with such a task is either obsessed with music or just decided to mock."
            ]
        },
        {
            id: 9,
            npcReplies: [
                {text: langStringDefault("third.quest.dialogs.fe3f2ebfa94326fd3e4d5d2c8f9c86b8")} // 🈶 "I`m sure you leaked the answer."
            ],
            answers: [
                {text: langStringDefault("third.quest.dialogs.d2a7fc5da3cf42a17d0a5a17d29b2971"), toNode: 10} // 🈶 "Well, maybe, everything is possible."
            ]
        },
        {
            id: 10,
            npcReplies: [
                {text: langStringDefault("third.quest.dialogs.ecfee8d456e9bff102b73bcf732a64d4")} // 🈶 "Okay, enough logic puzzles for me."
            ],
            answers: [
                {text: langStringDefault("third.quest.dialogs.c74b72534e200b613fdd669aefcd4a66"), isExit: true, onReply: new EventTriggerAnswer(TALK_WITH_NPC_EVENT)} // 🈶 "See you"
            ]
        }
    ]
})