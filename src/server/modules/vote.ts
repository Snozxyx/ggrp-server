import {VOTE_POS} from "../../shared/vote";
import {colshapes} from "./checkpoints";
import {menu} from "./menu";
import {LEVEL_PERMISSIONS} from "../../shared/level.permissions";
import {VoteEntity, VoteList} from "./typeorm/entities/vote";
import {system} from "./system";

let votes = new Map<number, VoteEntity>();


export const loadAllVotes = () => {
    return new Promise(resolve => {
        VoteEntity.find().then(items => {
            items.map(item => {
                votes.set(item.id, item)
            })
            resolve(null)
        })
    })
}

colshapes.new(VOTE_POS, player => { // 🈶 "Polling station"
    return player.user?.LangString("vote.colshape") // 🈶 "Polling station"
}, (player) => {
    const user = player.user;
    if(!user) return;
    if(user.level < LEVEL_PERMISSIONS.VOTE) return player.notify(player.user.LangString("vote.colshape.errlevel", LEVEL_PERMISSIONS.VOTE), "error");
    const m = menu.new(player, user.LangString("vote.menu.title")); // 🈶 "Polling station"



    if([...votes].length > 0) m.newItem({name: user.LangString("vote.menu.list")}) // 🈶 "~b~List of votes"
    else m.newItem({name: user.LangString("vote.menu.list2")}); // 🈶 "No votes are currently underway"

    votes.forEach(item => { // 🈶 "Completed"
        m.newItem({ // 🈶 "Completed"
            name: item.name,
            more: `${item.end < system.timestamp ? user.LangString("vote.menu.tm1") : user.LangString("vote.menu.tm2", system.timeStampString(item.end))}`, // 🈶 "Completed"
            desc: user.LangString("vote.menu.desc", system.timeStampString(item.start)),
            onpress: () => {
                openVote(player, item);
            }
        })
    })

    if(user.hasPermission("admin:vote")){

        m.newItem({ // 🈶 "~b~Create a vote"
            name: user.LangString("vote.menu.admin"), // 🈶 "~b~Create a vote"
            onpress: () => {

                let name: string;
                let variants: string[] = [];
                let hours = 24;

                const z = () => {
                    const s = menu.new(player, user.LangString("vote.menu.admin.submenu.title")); // 🈶 "Create a ballot"
                    s.newItem({ // 🈶 "Title"
                        name: user.LangString("vote.menu.admin.submenu.item1"), // 🈶 "Title"
                        more: name || user.LangString("vote.menu.admin.submenu.item1.more"), // 🈶 "The following is required"
                        onpress: () => {
                            menu.input(player, user.LangString("vote.menu.admin.submenu.item1.input"), name || "", 30, "text").then(n => { // 🈶 "Enter a name"
                                if(!n) return;
                                name = n;
                                z();
                            })
                        }
                    })
                    s.newItem({ // 🈶 "How many hours will it last"
                        name: user.LangString("vote.menu.admin.submenu.item2"), // 🈶 "How many hours will it last"
                        more: hours,
                        desc: user.LangString("vote.menu.admin.submenu.item2.desc", system.timeStampString(system.timestamp + (hours * 60 * 60))),
                        onpress: () => {
                            menu.input(player, user.LangString("vote.menu.admin.submenu.item2.input"), hours, 10, "int").then(n => { // 🈶 "Enter the number of hours"
                                if(!n) return;
                                if(isNaN(n) || n < 0 || n > 10000) return;
                                hours = n;
                                z();
                            })
                        }
                    })
                    s.newItem({ // 🈶 "Add an option"
                        name: user.LangString("vote.menu.admin.submenu.item3"), // 🈶 "Add an option"
                        onpress: () => {
                            menu.input(player, user.LangString("vote.menu.admin.submenu.item3.input"), "", 20, "text").then(n => { // 🈶 "Enter an option"
                                if(!n) return;
                                if(variants.includes(n)) return player.notify(user.LangString("vote.menu.admin.submenu.item3.input.err"), "error"); // 🈶 "This option has already been added"
                                variants.push(n);
                                z();
                            })
                        }
                    })
                    variants.map((variant, i) => { // 🈶 "Option deleted"
                        s.newItem({ // 🈶 "Option deleted"
                            name: variant,
                            onpress: () => {
                                variants.splice(i, 1)
                                player.notify(user.LangString("vote.menu.admin.submenu.rm"), "error") // 🈶 "Option deleted"
                                z();
                            }
                        })
                    })
                    s.newItem({ // 🈶 "~b~Start"
                        name: user.LangString("vote.menu.admin.submenu.item4"), // 🈶 "~b~Start"
                        onpress: () => {
                            menu.accept(player).then(status => { // 🈶 "Specify the name"
                                if(!status) return;
                                if(!name) return player.notify(user.LangString("vote.menu.admin.submenu.item4.errname"), "error") // 🈶 "Specify the name"
                                if(variants.length < 2) return player.notify(player.user.LangString("vote.menu.admin.submenu.item4.errlen"), "error") // 🈶 "Specify at least 2 options"
                                menu.close(player)
                                let vote = new VoteEntity()
                                vote.name = name;
                                vote.closed = 0;
                                vote.start = system.timestamp
                                vote.end = vote.start + (hours * 60 * 60)
                                vote.variants = variants;
                                vote.variants_res = new Array(variants.length).fill(0)
                                vote.save().then(itm => { // 🈶 "The vote is now open"
                                    votes.set(itm.id, itm);
                                    player.notify(user.LangString("vote.menu.admin.submenu.item4.save"), "success"); // 🈶 "The vote is now open"
                                })
                            })
                        }
                    })
                    s.open()
                }

                z();
            }
        })

    }

    m.open();
}, {
    type: 27,
    drawStaticName: "scaleform"
})

const openVote = (player: PlayerMp, item: VoteEntity) => {
    const user = player.user;
    if(!user) return;
    if(user.level < LEVEL_PERMISSIONS.VOTE) return player.notify(user.LangString("vote.colshape.errlevel", LEVEL_PERMISSIONS.VOTE), "error");
    VoteList.findOne({ // 🈶 "Polling station"
        where: {
            user: user.id,
            vote: item.id
        }
    }).then(myvote => {
        const m = menu.new(player, user.LangString("vote.menu.title"), item.name); // 🈶 "Polling station"

        m.newItem({ // 🈶 "Start voting"
            name: user.LangString("vote.menu.openVote.1"), // 🈶 "Start voting"
            more: system.timeStampString(item.start)
        })
        m.newItem({ // 🈶 "End of voting"
            name: user.LangString("vote.menu.openVote.2"), // 🈶 "End of voting"
            more: system.timeStampString(item.end)
        })
        m.newItem({ // 🈶 "Status"
            name: user.LangString("vote.menu.openVote.3"), // 🈶 "Status"
            more: (item.closed ? user.LangString("vote.menu.openVote.3.1") : (item.end < system.timestamp ? user.LangString("vote.menu.openVote.3.2") : user.LangString("vote.menu.openVote.3.3"))) // 🈶 "Completed earlier than planned"
        })
        const canVote = !item.closed && item.end > system.timestamp && !myvote;
        if(canVote){
            item.variants.map((variant, index) => { // 🈶 "You have already voted"
                m.newItem({ // 🈶 "You have already voted"
                    name: user.LangString("vote.menu.openVote.item", variant),
                    onpress: () => {
                        menu.close(player)
                        menu.accept(player, user.LangString("vote.menu.openVote.item.accept", variant)).then(status => { // 🈶 "You have already voted"
                            if(!status) return openVote(player, item);
                            VoteList.findOne({ // 🈶 "You have already voted"
                                where: {
                                    user: user.id,
                                    vote: item.id
                                }
                            }).then(status => {
                                if(status) return player.notify(user.LangString("vote.menu.openVote.item.accept.err"), "error"), openVote(player, item); // 🈶 "You have already voted"
                                let newVote = new VoteList();
                                newVote.user = user.id;
                                newVote.name = user.name;
                                newVote.vote = item.id;
                                newVote.variant = index;
                                newVote.save().then(() => { // 🈶 "You have successfully cast your vote"
                                    player.notify(user.LangString("vote.menu.openVote.item.accept.notify")) // 🈶 "You have successfully cast your vote"
                                    const q = [...item.variants_res]
                                    q[index]++;
                                    item.variants_res = q;
                                    openVote(player, item);
                                    item.save();
                                })
                            })
                        })
                    }
                })
            })
        } else if(myvote){
            m.newItem({ // 🈶 "My vote"
                name: user.LangString("vote.menu.openVote.myvote"), // 🈶 "My vote"
                more: item.variants[myvote.variant]
            })
        }

        m.newItem({ // 🈶 "Preliminary results"
            name: !item.closed && item.end > system.timestamp ? user.LangString("vote.menu.openVote.active") : user.LangString("vote.menu.openVote.inactive") // 🈶 "Preliminary results"
        })

        item.variants.map((name, index) => {
            m.newItem({
                name: name,
                more: item.variants_res[index]
            })
        })

        if(user.hasPermission("admin:vote")){
            m.newItem({ // 🈶 "Not when the voting deadline has expired"
                name: user.LangString((item.closed ? "vote.menu.openVote.admin.closed" : "vote.menu.openVote.admin.opened")),
                desc: user.LangString("vote.menu.openVote.admin.desc"), // 🈶 "Not when the voting deadline has expired"
                onpress: () => {
                    menu.accept(player).then(status => {
                        if(!status) return;
                        item.closed = item.closed === 1 ? 0 : 1
                        item.save().then(() => {
                            openVote(player, item);
                        })
                    })
                }
            })

            m.newItem({ // 🈶 "~r~Cancel the vote"
                name: user.LangString("vote.menu.openVote.admin2"), // 🈶 "~r~Cancel the vote"
                desc: user.LangString("vote.menu.openVote.admin2.desc"), // 🈶 "~r~Cancel the vote"
                onpress: () => {
                    menu.accept(player).then(status => { // 🈶 "Vote deleted"
                        if(!status) return;
                        menu.close(player)
                        votes.delete(item.id);
                        item.remove()
                        VoteList.find({vote: item.id}).then(list => VoteList.remove(list))
                        player.notify(user.LangString("vote.menu.openVote.admin2.notify"), "success") // 🈶 "Vote deleted"
                    })
                }
            })
        }

        m.open();
    })

}