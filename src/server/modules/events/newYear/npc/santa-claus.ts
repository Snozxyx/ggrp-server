import { langStringDefault } from "../../../../../shared/lang";
import {ServerNpc} from "../../../advancedNpc";
import {registerDialog} from "../../../advancedNpc/dialogs/dialogs";
import {
    NEW_YEAR_SANTA_NPC_ID,
    NEW_YEAR_SANTA_NPC_NAME,
    NEW_YEAR_SANTA_NPC_PARAMETERS
} from "../../../../../shared/events/newYear/quests.config";

export function SpawnSantaNPC() {
    const DEFAULT_SANTA_DIALOG_ID = "new-year-santa-dialog-default";

    const SantaNPC = new ServerNpc(NEW_YEAR_SANTA_NPC_ID, NEW_YEAR_SANTA_NPC_PARAMETERS, DEFAULT_SANTA_DIALOG_ID);

    mp.objects.new(
        mp.joaat("on_ny_claus"),
        new mp.Vector3(
            1674.33, 3685.19, 33.40
        ),
        {
            dimension: 0,
            rotation: new mp.Vector3(0, 0, NEW_YEAR_SANTA_NPC_PARAMETERS.Heading)
        }
    )

    registerDialog({ // 🈶 "Why are you here again? Leave me alone, I have other people to work with besides you."
        id: DEFAULT_SANTA_DIALOG_ID,
        characterName: NEW_YEAR_SANTA_NPC_NAME,
        nodes: [
            {
                id: 0,
                npcReplies: [
                    { text: langStringDefault("santa-claus.c9c5a6a660a25feced51ccca106ea01d") } // 🈶 "Why are you here again? Leave me alone, I have other people to work with besides you."
                ],
                answers: [
                    { text: langStringDefault("santa-claus.ac7797a26b2b5a96713399c1aa29beed"), isExit: true } // 🈶 "Good enough"
                ]
            }
        ]
    });
}