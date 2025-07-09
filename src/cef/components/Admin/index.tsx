import { LangString } from "../../modules/lang";
import React, {Component} from "react";
import {CustomEvent} from "../../modules/custom.event";
import "./style.less"

import svg from "../../assets/images/svg/*.svg";
import {CEF} from "../../modules/CEF";
import {getMaxExpLevel} from "../../../shared/payday";
import {getVipConfig, VipId} from "../../../shared/vip";
import {system} from "../../modules/system";
import {getJobName, JobId} from "../../../shared/jobs";
import { fractionCfg } from "../../modules/fractions";

export class AdminDataSpectateBlock extends Component<{}, {
    history: number[];
    opened: boolean;
    openFullStat?: boolean;
    id?:number;
    name?:string;
    fraction?:number;
    rank?:number;
    warns?:number;
    ping?:number;
    level?:number;
    exp?:number;
    admin?:number;
    helper?:boolean;
    bank?:number;
    money?:number;
    coins?:number;
    job?:JobId;
    vip?:[VipId, number];
}> {


    constructor(props: any) {
        super(props);
        this.state = {
            history: [],
            opened: CEF.test && !CEF.testGui,
        }

        CustomEvent.register("admin:spectate", (id: number, name: string, fraction: number, rank: number, warns: number, ping: number, level: number, exp: number, admin: number, helper: any, bank: number, money: number, coins: number, job: any, vip: any) => {
            this.state.history.splice(this.state.history.findIndex(q => q === id), 1);
            this.setState({ opened: true, name, id, fraction, rank, warns, ping, level, exp, admin, helper, bank, money, coins, vip, job, history: [...this.state.history, id] })
        })
        CustomEvent.register("admin:spectate:stop", () => {
            this.close(true)
        })
    }

    close(ev = false, returnMe = true, tpHim = false, id?: number){
        this.setState({openFullStat: false, opened: false, history: []})
        if(!ev)CustomEvent.triggerClient("admin:spectate:stop", returnMe, tpHim, id)
    }

    componentWillUnmount() {

    }



    render() {
        if (!this.state.opened) return <></>;
        return <section className="admin-follow-wrapper">
            <button className="af-close-follow" onClick={e => {
                e.preventDefault()
                this.close();
            }}>
                <img src={svg["close"]} alt="" />
            </button>
            <div className="af-top-follow-user">
                <div className="flex-line">
                    <button className="arrow-short arrow-left-icon" onClick={e => {
                        e.preventDefault()
                        const index = this.state.history.findIndex(q => q === this.state.id);
                        if(index <= 0) return;
                        CEF.triggerChatCommand("sp", `${this.state.history[index - 1]}`);

                    }}><img src={svg["arrow-left"]} alt="" /></button>
                    <button className="arrow-short arrow-right-icon"  onClick={e => {
                        e.preventDefault()
                        const index = this.state.history.findIndex(q => q === this.state.id);
                        if(index <= 0) return;
                        CustomEvent.triggerServer("admin:spectate:next", this.state.id, this.state.history)

                    }}><img src={svg["arrow-right"]} alt="" /></button>
                </div>
                <p><small>{LangString("components.Admin.index.92501366e13e9771ab9ff5f90082baa0")}</small></p> // 🈶 "Keep an eye on"
                <p className="title-main">{this.state.name}</p>
                <p className="af-follow-id"><i/>{this.state.id}<i/></p>
            </div>
            <div className="af-info-user">
                <p className="title-main tr mb16">{LangString("components.Admin.index.2c75e9a3419c79f486605245aaa564aa")}</p> // 🈶 "Information"
                <ul className="info-list mb24">
                    <li>
                        <p>{LangString("components.Admin.index.d0d2d6f4f877f07481751a56c0cb89d4")}</p> // 🈶 "Level"
                        <p><strong>{this.state.level}</strong> <span>({this.state.exp}/{getMaxExpLevel(this.state.level)})</span></p>
                    </li>
                    {this.state.fraction ? <>
                        <li>
                            <p>{LangString("components.Admin.index.675c79bf5b9f234314bcb90a0645374a")}</p> // 🈶 "Organization"
                            <p><strong>{fractionCfg.getFractionName(this.state.fraction)}</strong></p>
                        </li>
                        <li>
                            <p>{LangString("components.Admin.index.9e91f3bfd72e4815c9333fd7299ec6cd")}</p> // 🈶 "Position"
                            <p><strong>{fractionCfg.getRankName(this.state.fraction, this.state.rank)}</strong></p>
                        </li>
                    </> : <></>}
                </ul>
                {/*<button className="easy-button">*/}
                {/*    <p>Prüfen Sie die Registrierungsdaten</p>*/}
                {/*</button>*/}
                <button className="easy-button" onClick={e => {
                    e.preventDefault()
                    this.setState({openFullStat: !this.state.openFullStat})
                }}>
                    <p>{LangString("components.Admin.index.e7be9f4f80d37a405788230dd3618b8c")}</p> // 🈶 "Complete statistics"
                </button>
            </div>
            <div className="af-buttons-left-bottom">
                <div className="flex-line flex-left">
                    <button className="easy-button" onClick={e => {
                        e.preventDefault()
                        this.close(false, true, true, this.state.id)
                    }}>
                        <p>{LangString("components.Admin.index.2b516556feffd6b6e712b49032e284ae")}</p> // 🈶 "TP for yourself"
                    </button>
                    <button className="easy-button" onClick={e => {
                        e.preventDefault()
                        this.close(false, false, false, this.state.id)
                    }}>
                        <p>{LangString("components.Admin.index.2e17e67375374a929c7ea84115a27f17")}</p> // 🈶 "TP to it"
                    </button>
                    <button className="easy-button" onClick={e => {
                        e.preventDefault()
                        CEF.triggerChatCommand("fullhp", `${this.state.id}`)
                    }}>
                        <p>{LangString("components.Admin.index.af93f606aa6d556baa683e5ae72aace6")}</p> // 🈶 "Issue an HP"
                    </button>
                    <button className="easy-button" onClick={e => {
                        e.preventDefault()
                        CEF.triggerChatCommand("kill", `${this.state.id}`)
                    }}>
                        <p>{LangString("components.Admin.index.36e07baedd8b43dad42cb55b9ed05fc9")}</p> // 🈶 "Kill"
                    </button>
                </div>
                <div className="flex-line flex-left">
                    <button className="easy-button" onClick={e => {
                        e.preventDefault()
                        CEF.triggerChatCommand("cmute", `${this.state.id}`)
                    }}>
                        <p>{LangString("components.Admin.index.49fac6a06e8c2301bb6f80e67938019f")}</p> // 🈶 "Text Mut"
                    </button>
                    <button className="easy-button" onClick={e => {
                        e.preventDefault()
                        CEF.triggerChatCommand("vmute", `${this.state.id}`)
                    }}>
                        <p>{LangString("components.Admin.index.3b31fec57c9751c5e8c5a843f56e271d")}</p> // 🈶 "Voice Mut"
                    </button>
                    <button className="easy-button" onClick={e => {
                        e.preventDefault()
                        CEF.triggerChatCommand("jail", `${this.state.id}`)
                    }}>
                        <p>{LangString("components.Admin.index.50a21a34d49f46afb42f80dcc1adb60c")}</p> // 🈶 "Demorgan"
                    </button>
                </div>
                <div className="flex-line flex-left">
                    <button className="easy-button" onClick={e => {
                        e.preventDefault()
                        CEF.triggerChatCommand("ban", `${this.state.id}`)
                    }}>
                        <p>{LangString("components.Admin.index.d1ab9f820aeaefc8584ba83c7ee052aa")}</p> // 🈶 "Give character ban"
                    </button>
                    <button className="easy-button" onClick={e => {
                        e.preventDefault()
                        CEF.triggerChatCommand("aban", `${this.state.id}`)
                    }}>
                        <p>{LangString("components.Admin.index.20931f7de9c5e28a1e6d3160e2076f04")}</p> // 🈶 "Ban the account"
                    </button>
                </div>
                {/*<div className="flex-line flex-left">*/}
                {/*    <button className="easy-button">*/}
                {/*        <p>Подкинуть вверх</p>*/}
                {/*    </button>*/}
                {/*    <button className="easy-button">*/}
                {/*        <p>Подкинуть вниз</p>*/}
                {/*    </button>*/}
                {/*    <button className="easy-button">*/}
                {/*        <p>Перевернуть</p>*/}
                {/*    </button>*/}
                {/*</div>*/}
            </div>
            {this.state.openFullStat ? <div className="af-all-stat">
                <ul className="info-list info-list-short mb32">
                    {/*<li>*/}
                    {/*    <p>Дата регистрации</p>*/}
                    {/*    <p><strong>01/01/1970 03:00</strong></p>*/}
                    {/*</li>*/}
                    {/*<li>*/}
                    {/*    <p>Дата авторизации</p>*/}
                    {/*    <p><strong>01/01/1970 03:00</strong></p>*/}
                    {/*</li>*/}
                    {this.state.vip ? <li>
                        <p>VIP</p>
                        <p><strong>{getVipConfig(this.state.vip[0]).name} {LangString("components.Admin.index.889948637b8cefa9f200a3e93b5aa8da")} {system.timeStampString(this.state.vip[1])}</strong></p> // 🈶 "before"
                    </li> : <></>}
                    {this.state.coins ? <li><p>{LangString("components.Admin.index.aeb574aa01ab0a9d5a872390988dd82a")}</p><p><strong>${system.numberFormat(this.state.coins)}</strong></p></li> : <></>} // 🈶 "Coins"
                    {this.state.money ? <li><p>{LangString("components.Admin.index.041b694fad2d848bfbcfd32040fbd917")}</p><p><strong>${system.numberFormat(this.state.money)}</strong></p></li> : <></>} // 🈶 "Cash"
                    {this.state.bank ? <li><p>{LangString("components.Admin.index.795e2f8a403ca36918ac5b72c1efae3a")}</p><p><strong>${system.numberFormat(this.state.bank)}</strong></p></li> : <></>} // 🈶 "Bank balance"
                    {this.state.job ? <li><p>{LangString("components.Admin.index.5d81c8a156dacb12ca56bc0acfe773ac")}</p><p><strong>{getJobName(this.state.job)}</strong></p></li> : <></>} // 🈶 "Work"
                    {this.state.ping ? <li><p>{LangString("components.Admin.index.89435a55852198c435079ebe3e181ec9")}</p><p><strong>{this.state.ping}ms</strong></p></li> : <></>} // 🈶 "Ping"
                    {this.state.warns ? <li><p>{LangString("components.Admin.index.82f9aca2bc3306ae9f6a7f31fd53a8ce")}</p><p><strong>{this.state.warns}</strong></p></li> : <></>} // 🈶 "Warns"
                    {this.state.admin || this.state.helper ? <li>
                        <p>{LangString("components.Admin.index.1b12cb066a690011a6466cec3c3173a5")}</p> // 🈶 "Manager/Assistant"
                        <p><strong>{this.state.admin ? this.state.admin : LangString("components.Admin.index.dddcb452562810a099c18b2e0f37c05b")}/{this.state.helper ? LangString("components.Admin.index.2c80b742c541448d5426f68c8c896664") : LangString("components.Admin.index.dddcb452562810a099c18b2e0f37c05b")}</strong></p> // 🈶 "No"
                    </li> : <></>}
                </ul>
            </div> : <></>}
        </section>;
    }
}

