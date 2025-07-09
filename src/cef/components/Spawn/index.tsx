import { LangString } from "../../modules/lang";
import React, {Component} from "react";
import {CustomEvent} from "../../modules/custom.event";
import "./style.less"
import svg from "./*.svg";
import png from "./*.png";
import {CEF} from "../../modules/CEF";
import {CustomEventHandler} from "../../../shared/custom.event";
import { fractionCfg } from "../../modules/fractions";

export class SpawnScreen extends Component<{}, {
    select: number,
    show: boolean,
    canSpawnHouse: boolean,
    haveHouse: boolean,
    haveFamily: boolean,
    haveFamilyHouse: boolean,
    fraction: number,
    nextSpawnTime: number,
}> {
    private ev: CustomEventHandler;
    constructor(props: any) {
        super(props);
        this.state = {
            select: 0,
            show: CEF.test,
            canSpawnHouse: CEF.test,
            haveHouse: CEF.test,
            haveFamily: CEF.test,
            haveFamilyHouse: false,
            fraction: 0,
            nextSpawnTime: 0,
        }


        this.ev = CustomEvent.register("spawn:select", (
            canSpawnHouse: boolean,
            haveHouse: boolean,
            haveFamily: boolean,
            haveFamilyHouse: boolean,
            fraction: number,
            nextSpawnTime: number,
        ) => {
            this.setState({ canSpawnHouse, haveHouse, haveFamily, haveFamilyHouse, fraction, nextSpawnTime, show: true})
        })



    }

    componentWillUnmount(){
        if(this.ev) this.ev.destroy();
    }

    select(type: number){
        CustomEvent.triggerServer("spawn:select", type);
        CEF.gui.setGui(null)
        
    }

    get canHouse(){
        return this.state.canSpawnHouse && this.state.haveHouse
    }

    get canFamily(){
        return this.state.canSpawnHouse && this.state.haveFamily && this.state.haveFamilyHouse
    }

    get canFraction(){
        return this.state.canSpawnHouse && this.state.fraction && fractionCfg.getFraction(this.state.fraction).spawn
    }

    get rejectTimeText(){
        return LangString("components.Spawn.index.37dde88055b0a67062fe3d44daebfe6e", this.state.nextSpawnTime)
    }

    render() {
        if(!this.state.show) return <></>;
        return <div className="overflow" style={{zIndex: 999999}}>
            <div className="spawn-grid">
                {/* {!this.state.home ? null: */}
                <div className={`spawn-item ${this.state.select !== 0 ? "" : "active"}${this.canHouse ? "" : "disabled"}`} onMouseEnter={e => {
                    if(!this.canHouse) return;
                    this.setState({select: 0});
                }} onClick={e => {
                    if(!this.canHouse) return;
                    this.select(0)
                }}>
                    <i className="spawn-bg"><img src={png["spawn-1"]} alt=""/></i>
                    <div className="bg-dark" />
                    <div className="spawn-content">
                        <div className="icon-wrap">
                            <img src={svg["home"]} />
                        </div>
                        <p className="big mb32" style={{opacity: !this.canHouse ? 0.8 : 1.0 }}><span>{LangString("components.Spawn.index.446cf2df4df8763e00ec976ec9d870c3")}</span> {LangString("components.Spawn.index.cc07619bc0aeae3924c2f8da19322dd7")}</p> // 🈶 "Spawn"
                        {!this.canHouse ? <p className="big-info">{!this.state.haveHouse ? LangString("components.Spawn.index.ac68f3bc70ea066d750330e7f541b6a5") : this.rejectTimeText}</p> : <></>} // 🈶 "You don`t have a house"
                    </div>
                    <div className="line-spawn" />
                </div>
                {/* } */}
                { !this.state.fraction ? null :
                <div className={`spawn-item ${this.state.select !== 1 ? "" : "active"}${this.canFraction ? "" : "disabled"}`} onMouseEnter={e => {
                    if(!this.canFraction) return;
                    this.setState({select: 1});
                }} onClick={e => {
                    if(!this.canFraction) return;
                    this.select(1)
                }}>
                    <i className="spawn-bg"><img src={png["spawn-2"]} alt=""/></i>
                    <div className="bg-dark" />
                    <div className="spawn-content">
                        <div className="icon-wrap">
                            <img src={svg["work"]} />
                        </div>
                        <p className="big mb32" style={{opacity: !this.canFraction ? 0.8 : 1.0 }}><span>{LangString("components.Spawn.index.c481251af7945ee6fc175d87c354b765")}</span> {LangString("components.Spawn.index.06fbd0a2bb27776a2de2a55d0221f4dd")}</p> // 🈶 "Appears"
                        {!this.canFraction ? <p className="big-info">{!(this.state.fraction && fractionCfg.getFraction(this.state.fraction).spawn) ? LangString("components.Spawn.index.c9a238e2b2a851baab886973e103c499") : this.rejectTimeText}</p> : <></>} // 🈶 "Your organization doesn`t have a spawn"
                    </div>
                    <div className="line-spawn" />
                </div>}
                { !this.state.haveFamily ? null :
                <div className={`spawn-item ${this.state.select !== 2 ? "" : "active"}${this.canFamily ? "" : "disabled"}`} onMouseEnter={e => {
                    if(!this.canFamily) return;
                    this.setState({select: 2});
                }} onClick={e => {
                    if(!this.canFamily) return;
                    this.select(2)
                }}>
                    <i className="spawn-bg"><img src={png["spawn-3"]} alt=""/></i>
                    <div className="bg-dark" />
                    <div className="spawn-content">
                        <div className="icon-wrap">
                            <img src={svg["fam-fist"]} />
                        </div>
                        <p className="big mb32" style={{opacity: !this.canFamily ? 0.8 : 1.0 }}><span>{LangString("components.Spawn.index.eecfc1109c8c4ea76f83fd9ebd243d4f")}</span> {LangString("components.Spawn.index.61f2438e8662160173b0e622a9826da6")}</p> // 🈶 "Appears"
                        {!this.canFamily ? <p className="big-info">{!this.state.haveFamilyHouse ? LangString("components.Spawn.index.8bc5da93b3bbea3b32bd3efd1dd6ad8a") : this.rejectTimeText}</p> : <></>} // 🈶 "Your family doesn`t have a home"
                    </div>
                    <div className="line-spawn" />
                </div>
                }
                <div className={`spawn-item ${this.state.select !== 3 ? "" : "active"}`} onMouseEnter={e => {
                    this.setState({select: 3});
                }}  onClick={e => {
                    this.select(3)
                }}>
                    <i className="spawn-bg"><img src={png["spawn-4"]} alt=""/></i>
                    <div className="bg-dark" />
                    <div className="spawn-content">
                        <div className="icon-wrap">
                            <img src={svg["location"]} />
                        </div>
                        <p className="big"><span>{LangString("components.Spawn.index.c333bed42535336e9f987cc80d9ec0d0")}</span> {LangString("components.Spawn.index.d9452a481ddbb97bfb72727c307395b5")}</p> // 🈶 "Appear in"
                    </div>
                    <div className="line-spawn" />
                </div>
            </div>
        </div>
    }





}
