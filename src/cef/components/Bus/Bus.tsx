import { LangString } from "../../modules/lang";
import React, {Component} from "react";
import "./style.less";

import png from "./assets/*.png"
import svg from "./assets/*.svg"
import {BUS_LEVELS, JobLevel} from "../../../shared/jobs/busman/config";
import {CustomEvent} from "../../modules/custom.event";
import {CustomEventHandler} from "../../../shared/custom.event";
import {CEF} from "../../modules/CEF";

export class Bus extends Component<{}, {
    exp: number,
    currentType: number | null
}> {
    eventHandler: CustomEventHandler;

    constructor(props: any) {
        super(props);

        this.state = {
            exp: 40,
            currentType: null
        }

        this.eventHandler = CustomEvent.register("busman:employerLoad", (exp: number, type: number | null) => {
            this.setState({...this.state, exp: Math.trunc(exp), currentType: type});
        });
    }

    public componentWillUnmount() {
        if (this.eventHandler) this.eventHandler.destroy();
    }

    close() {
        CEF.gui.setGui(null);
    }

    startWork(type: number) {
        CustomEvent.triggerServer("busman:startWork", type);
        this.close();
    }

    stopWork() {
        CustomEvent.triggerClient("busman:finishWork");
        this.close();
    }

    getButton(el: JobLevel): any {
        if (this.state.currentType === null) {
            if (this.state.exp < el.fromEXP) {
                return <div className="bus-content-boxes-block__accept">
                    <img src={svg["notAvailable"]} alt=""/> {LangString("components.Bus.Bus.900e101734503356cbef9df0e010b2e6")} // 🈶 "INVALID"
                </div>
            } else {
                return <div className="bus-content-boxes-block__proceed" onClick={() => this.startWork(el.index)}>
                    <img src={svg["helmetIcon"]} alt=""/> {LangString("components.Bus.Bus.9befb179c082f1f9b71fb1256efd4c4b")} // 🈶 "APPLY"
                </div>
            }
        } else {
            if (this.state.currentType === el.index) {
                return <div className="bus-content-boxes-block__accept" onClick={() => this.stopWork()}>
                    <img src={svg["checkMark"]} alt=""/> {LangString("components.Bus.Bus.00d20c4d023495ca79c863daf9e4882a")} // 🈶 "WITHDRAW"
                </div>
            } else {
                return <div className="bus-content-boxes-block__accept">
                    <img src={svg["notAvailable"]} alt=""/> {LangString("components.Bus.Bus.0e20a2954b5f8c9f437b55a3d50b2d5d")} // 🈶 "INVALID"
                </div>
            }
        }
    }

    render() {
        return <div className="bus">

            <div className="exit" onClick={() => this.close()}>
                <div className="exit__icon"><img src={svg["closeIcon"]} alt="#"/></div>
                <div className="exit__title">{LangString("components.Bus.Bus.7823b161b4ffa7a5b2b8f96dc19d3074")}</div> // 🈶 "Close"
            </div>

            <img src={svg["background"]} alt="" className="bus__background"/>

            <img src={png["bus"]} alt="" className="bus__bus"/>

            <div className="bus-content">

                <div className="bus-content__title">
                    {LangString("components.Bus.Bus.87916febbf7ddab0c5a19df776568346")} <br/> // 🈶 "Work"
                    {LangString("components.Bus.Bus.b68e85da8dadc78654a86942eb0bc148")} // 🈶 "Bus Driver"
                </div>

                <div className="bus-content__text">
                    {LangString("components.Bus.Bus.e993a6ed3987537d2d8a13a098cd749a")} // 🈶 "Welcome to the Bus Depot!"
                    <br/><br/>
                    {LangString("components.Bus.Bus.2ff806f331f0ba4e98ae1aba8d1e7505")} // 🈶 "To get started, choose any level and get to work.
                    Don`t forget to slow down before stopping."
                </div>

                <div className="bus-content__exp">
                    {LangString("components.Bus.Bus.1876194a48adfe074f847a709a9d8210")} <span> {this.state.exp} exp</span> // 🈶 "You have"
                </div>

                <div className="bus-content-boxes">
                    {
                        BUS_LEVELS.map((el, key) => { // 🈶 "Level"
                            return <div className="bus-content-boxes-block bus-active" key={key}>

                                <div className="bus-content-boxes-block__level">
                                    {el.index + 1} {LangString("components.Bus.Bus.741bdaf85c2112960a1c157163ca56fb")} <span>{LangString("components.Bus.Bus.c0d6326f3bc519f4e253561ea2dce06b")} {el.fromEXP} exp)</span> // 🈶 "Level"
                                </div>

                                <div className="bus-content-boxes-block__text">
                                    {LangString("components.Bus.Bus.b6cbca431bfdb2904091e4aad4821d75")} { el.index + 1 } {LangString("components.Bus.Bus.f501c55e5b25f3a3b86d489a47d15f29")} // 🈶 "Schedule"
                                </div>

                                <div className="bus-content-boxes-block__tag">
                                    {LangString("components.Bus.Bus.37101d0a50891d3efa9bfc4a731a986a")} {el.payment}$ // 🈶 "Payment"
                                </div>

                                {
                                    this.getButton(el)
                                }

                            </div>
                        })
                    }

                </div>

            </div>


        </div>
    }
}