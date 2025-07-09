import { LangString } from "../../modules/lang";
import React, {Component} from "react";
import {CustomEvent} from "../../modules/custom.event";
import "./style.less"
import {CEF} from "../../modules/CEF";
import {CustomEventHandler} from "../../../shared/custom.event";
import Select from "react-select"
import Draggable from "react-draggable";
import {system} from "../../modules/system";

const choices = [
    {id: "stats", name: LangString("components.AdminPanel.index.042d211bd3d98f98c41e9add6b7b3716"), needTime: false, needReason: false, needOnline: false}, // 🈶 "Information"
    {id: "choice", name: LangString("components.AdminPanel.index.698a3e70f8e2181cca81f2b100458b76"), needTime: false, needReason: false, needOnline: false}, // 🈶 "Additional actions"
    {id: "ban", name: LangString("components.AdminPanel.index.93ee63360b90714f8e347e210d8f042d"), needTime: true, needReason: true, needOnline: false}, // 🈶 "Ban a character"
    {id: "aban", name: LangString("components.AdminPanel.index.7aa8dbd7b1b9bebb848ef880b9ca015c"), needTime: true, needReason: true, needOnline: false}, // 🈶 "Ban your account"
    {id: "kick", name: LangString("components.AdminPanel.index.573ee69af6d3a88400aacfad3e665cda"), needTime: false, needReason: true, needOnline: true}, // 🈶 "Kick"
    {id: "kill", name: LangString("components.AdminPanel.index.759b3ade88f0a775b8762ead6e5ddbb6"), needTime: false, needReason: false, needOnline: true}, // 🈶 "Kill"
    {id: "fullhp", name: LangString("components.AdminPanel.index.c03c39ec5b7b7409c4f160d7422f704d"), needTime: false, needReason: false, needOnline: true}, // 🈶 "Healing"
    //{id: 'jail', name: 'Деморган', needTime: true, needReason: true, needOnline: false},
    {id: "cmute", name: LangString("components.AdminPanel.index.91f1b9f5471d862a1a828b48bcbea743"), needTime: true, needReason: true, needOnline: true}, // 🈶 "Text mute"
    {id: "vmute", name: LangString("components.AdminPanel.index.4571d51e6434bd1e7432db8eca6fdd92"), needTime: true, needReason: true, needOnline: true}, // 🈶 "Voice mute"
    {id: "freeze", name: LangString("components.AdminPanel.index.e2dc4d2e41888dff60ee8ce656671eec"), needTime: false, needReason: false, needOnline: true}, // 🈶 "Freeze"
    {id: "tp", name: LangString("components.AdminPanel.index.2441aa560c9e7407e0a091c9b97cb76d"), needTime: false, needReason: false, needOnline: true}, // 🈶 "TP to the target"
    {id: "tpm", name: LangString("components.AdminPanel.index.017019ed0fde16bbf5e98c6173f7d51d"), needTime: false, needReason: false, needOnline: true}, // 🈶 "TP for yourself"
    {id: "sp", name: LangString("components.AdminPanel.index.1508864b03c221c37090dff31bce736f"), needTime: false, needReason: false, needOnline: true}, // 🈶 "Watch"
    {id: "cuff", name: LangString("components.AdminPanel.index.cfe0d269d0d776e1b39428073da405f1"), needTime: false, needReason: false, needOnline: true}, // 🈶 "Handcuffs"

]

export class AdminPanelComponent extends Component<{}, {
    /** Legt den Anzeigestatus fest. Nützlich, wenn du die Komponente nicht nur einschalten, sondern auch einige Daten vom Client oder Server empfangen musst, um sie anzuzeigen */
    show: boolean,
    id: number,
    players: [number, string][],
    data?:[string, any][]
    /** Пример каких либо данных */
    choice: typeof choices[number]["id"],
    choiceTime: string,
    inputTime: number,
    inputReason: string,
    spam?:boolean
    inSp?:boolean
}> {
    /** Dies ist unser Ereignis, über das die Schnittstelle Daten vom Client oder Server empfangen kann */
    private ev: CustomEventHandler;
    private ev2: CustomEventHandler;

    constructor(props: any) {
        super(props);
        this.state = {
            inputReason: "",
            choiceTime: "m",
            inputTime: 0,
            id: 0,
            players: CEF.test ? [
                [10, "Xander Test"],
                [11, "Xander Test 1"],
                [12, "Xander Test 2"],
                [13, "Xander Test 3"],
            ] : [],
            /** Der Standardwert ist CEF.test. true ist, wenn wir im Browser sind und die Schnittstelle prüfen.*/
            show: false,
            choice: choices[0].id,
            inSp: CEF.test
        }
        // Falls erforderlich, können Sie ein Ereignis deklarieren, um Daten vom Client oder Server zu empfangen.
        this.ev = CustomEvent.register("admin:panel:show", (status: boolean, players: [number, string][], id: number) => {
            this.setState({
                id: id ? id : this.state.id,
                show: status,
                players: players || [],
                data: !id || this.state.id === id ? this.state.data : null,
                inSp: !!id ? true : this.state.inSp,
            })
        })
        this.ev2 = CustomEvent.register("admin:panel:stats:data", (id: number, data:[string, any][]) => {
            if(this.state.id !== id) return;
            this.setState({data})
        })
    }

    get choice(){
        return choices.find(q => q.id === this.state.choice)
    }

    componentWillUnmount() {
        // Wir löschen das Ereignis, wenn die Komponente entladen wird, wenn diese Komponente erneut aufgerufen wird, wird das Ereignis erneut erzeugt
        if (this.ev) this.ev.destroy()
        if (this.ev2) this.ev2.destroy()
    }

    get searchParams() {
        return [...this.state.players.map((q, i) => {
            return {value: `${q[0]}`, label: `[${q[0]}] ${q[1]}`}
        }), {value: "OFFLINE", label: "OFFLINE", disabled: true}]
    }

    get searchTime() {
        return [
            {value: "m", label: LangString("components.AdminPanel.index.821ca4b80776e27a3a347d8383033156")}, // 🈶 "Minutes"
            {value: "h", label: LangString("components.AdminPanel.index.360b1e04b4ed4a386782b44d6e04b45a")}, // 🈶 "Hours"
            {value: "d", label: LangString("components.AdminPanel.index.3d15f58ad244ce2ec1c77b0c81435bd1")}, // 🈶 "Days"
        ]
    }

    ioOnline(){
        return this.state.players && this.state.players.find(q => q[0] === this.state.id)
    }

    render() {
        // Пока мы не получили данные через ивент (либо мы не тестируем интерфейс через браузер) мы не будем отображать интерфейс
        if (!this.state.show) return <></>;
        // Тут уже идёт return самого интерфейса (с примером некоторых данных об игроке, которые уже хранятся в интерфейсах без необходимости их дополнительного получения через ивенты)
        return <Draggable handle=".title">
            <div className={"admin_panel_block"}>
                <h2 className={"title"}>{LangString("components.AdminPanel.index.d962b09da4806d4f8a9cece80d8a9e1a")}</h2> // 🈶 "❌ MISSING"
                {this.state.inSp ? <button className={"choiceButton"} onClick={e => {
                    e.preventDefault()
                    CustomEvent.triggerClient("admin:spectate:stop", true, false)
                    this.setState({inSp: false})
                }}>{LangString("components.AdminPanel.index.144854b7451f46a7a021585962488ef0")}</button> : <></>} // 🈶 "❌ MISSING"
                <Select onChange={e => {
                    const id = parseInt((e as any).value)
                    this.setState({id: isNaN(id) ? 0 : id, data: this.state.id === id ? this.state.data : null});
                }} classNamePrefix={"user_role"}
                        value={this.searchParams.find(q => q.value == this.state.id.toString() || q.value === "OFFLINE")}
                        options={this.searchParams}/>
                        ID: <input type="number" className={"choiceButton"} value={this.state.id} onChange={e => {
                            e.preventDefault();
                            this.setState({id: e.currentTarget.valueAsNumber, data: this.state.id === e.currentTarget.valueAsNumber ? this.state.data : null})
                        }} /><br/>
                {choices.map(choice => {
                    if(choice.needOnline && !this.ioOnline()) return <></>;
                    return <button className={`choiceButton ${this.choice.id === choice.id ? "selected" : ""}`} key={choice.id} onClick={e => {
                        e.preventDefault()
                        this.setState({choice: choice.id})
                    }}>{choice.name}</button>
                })}
                <br/>
                {this.choice ? <>


                    {this.choice.needTime ? <>
                        <button className={"choiceButton"} disabled={true}>⌛</button>
                        {this.searchTime.map(q => {
                            return <button key={`admin_panel_time_${q.value}`} className={`choiceButton ${this.state.choiceTime === q.value ? "selected" : ""}`} onClick={e => {
                                e.preventDefault()
                                this.setState({choiceTime: q.value})
                            }}>{q.label}</button>
                        })}



                        <input className={"choiceButton"} type="number" min={0} max={600} step={1} value={this.state.inputTime} onChange={e => {
                        e.preventDefault();
                        this.setState({inputTime: e.currentTarget.valueAsNumber})
                    }} /></> : <></>}


                    {this.choice.needReason ? <textarea className={"choiceButton textarea"} placeholder={LangString("components.AdminPanel.index.0eab852c6ae3451f5a9b2e1d7130b11c")} value={this.state.inputReason} onChange={e => { // 🈶 "Specify the reason"
                        e.preventDefault()
                        this.setState({inputReason: e.currentTarget.value})
                    }}/> : <></>}
                </> : <></>}

                <div className={"stats"}>
                    <div className={"stats_title"}>{LangString("components.AdminPanel.index.fe9f515e4daabe3ba2be6dc98623ea21")}</div> // 🈶 "❌ MISSING"
                    <div className={"stats_item"}>
                        <div>{LangString("components.AdminPanel.index.f0e67255839904c26313ae393f6d22f9")}</div> // 🈶 "❌ MISSING"
                        <div>{this.ioOnline() ? "ONLINE" : "OFFLINE"}</div>
                    </div>
                    {this.state.data ? this.state.data.map((q, i) => {
                        return <div className={"stats_item"} key={`stats_item_${i}`}>
                            <div>{q[0]}</div>
                            <div>{q[1]}</div>
                        </div>
                    }) : <></>}
                </div>

                {this.state.id && this.choice ? <button className={"choiceButton press"} onClick={e => {
                    e.preventDefault()
                    if(this.state.spam) return CEF.alert.setAlert("error", LangString("components.AdminPanel.index.a0c888109535d28615401af239107c1f")) // 🈶 "❌ MISSING"
                    if(this.choice.needReason && this.state.inputReason?.length < 3) return CEF.alert.setAlert("error", LangString("components.AdminPanel.index.a2459305c5b7a87cf98bf88666050793")) // 🈶 "❌ MISSING"
                    if(this.choice.needTime && (!this.state.inputTime || this.state.inputTime < 0)) return CEF.alert.setAlert("error", LangString("components.AdminPanel.index.33b5a35d8175b88a363b8cf5d9f399e6")) // 🈶 "❌ MISSING"
                    this.setState({spam: true});
                    setTimeout(() => {
                        this.setState({spam: false});
                    }, 1000)
                    CEF.triggerChatCommand("adminPanel", this.choice.id, `${this.state.id}`, this.state.choiceTime, this.state.inputTime.toString(), ...(this.state.inputReason.split(" ").map(q => system.filterInput(q))))
                }}>{LangString("components.AdminPanel.index.9c041f5617557f966393e932e5454527")}</button> : <></>} // 🈶 "❌ MISSING"
            </div>
        </Draggable>;
    }
}