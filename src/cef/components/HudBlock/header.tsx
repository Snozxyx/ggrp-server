import "./header.less";
import React, { Component } from "react";
import svgs from "./images/svg/*.svg";
import { HudQuestClass } from "./quest";
import { CEF } from "../../modules/CEF";
import { CustomEvent } from "../../modules/custom.event";
import iconsItems from "../../../shared/icons/*.png";
import { system } from "../../modules/system";
import { JailMission } from "./JailMission";
import { StorageAlertData } from "../../../shared/alertsSettings";
import Flag from "./images/svg/Flag";
import Logo from "./images/svg/Logo";
import AdminLogo from "./images/svg/AdminLogo";
import Donate from "./images/svg/Donate";
import { LangString, currentLang } from "../../modules/lang";
import "./style.css";
import Logo2 from "./logo.svg"

export class HudHeaderClass extends Component<
  {
    alertsData: StorageAlertData;
  },
  {
    date?: string;
    online?: number;
    isAdmin?: boolean;
    realHour?: number;
    realMinutes?: number;
    weapon?: {
      magazines: number[];
      weapon: number;
      ammo: number;
      maxMagazine: number;
    };
  }
> {
  constructor(props: any) {
    super(props);

    this.state = {};

    CustomEvent.register(
      "hud:data",
      (
        date: string,
        time1: string,
        time2: string,
        online: number,
        isAdmin: boolean,
        id: number,
        realHour: number,
        realMinutes: number
      ) => {
        this.setState({ date, online, isAdmin, realHour, realMinutes });
        CEF.setId(id);
        CEF.setAdmin(isAdmin);
      }
    );

    CustomEvent.register(
      "hud:weapon",
      (weapon: {
        magazines: number[];
        weapon: number;
        ammo: number;
        maxMagazine: number;
      }) => {
        this.setState({ weapon });
      }
    );

    CustomEvent.register("hud:ammo", (ammo: number) => {
      if (!this.state.weapon) return;
      this.setState({ weapon: { ...this.state.weapon, ammo } });
    });
  }

  get totalMagazineAmmo() {
    if (!this.state.weapon) return 0;
    let sum = 0;
    this.state.weapon.magazines.map((q) => (sum += q));
    return sum;
  }
  render() {
    return (
      <div className="hud-top-right">
      <div data-v-f24a0ae4="" className="hud-shadow" style={{ zIndex: -1 }} ></div>
  
      <div data-v-f24a0ae4="" className="online column-block align-end" >
        <div data-v-f24a0ae4="" className="online__logo row-block" >
          <div data-v-f24a0ae4="" className="is-x2" >
            <span data-v-f24a0ae4="" className="x2__text">x2</span>
          </div>
          <img data-v-f24a0ae4="" src={Logo2} alt="" />
        </div>
  
        <div data-v-f24a0ae4="" className="server-info row-block align-center" >
          <div data-v-f24a0ae4="" className="online-text row-block align-center" >
            <span data-v-f24a0ae4="" className="online-text__title">Online:</span>
            <span data-v-f24a0ae4="" className="online-text__text">{this.state.online}</span>
          </div>
          <div data-v-f24a0ae4="" className="server-id align-center row-block no-flag" >
          <span data-v-f24a0ae4="" className="server-id__text" style={{ textTransform: "uppercase" }}>
            {currentLang}
          </span>
          </div>
        </div>
  
        <div data-v-f24a0ae4="" className="player-id" >
          <span data-v-f24a0ae4="" className="player-id__text-1">ID: |</span>
          <span data-v-f24a0ae4="" className="player-id__text-2">{CEF.id}</span>
        </div>
        <div data-v-f24a0ae4="" className="player-id" >
          <span data-v-f24a0ae4="" className="player-id__text-1">
          {this.state.realHour < 10 ? "0" : ""}
          {this.state.realHour}:{this.state.realMinutes < 10 ? "0" : ""}
          {this.state.realMinutes}</span>
          <span data-v-f24a0ae4="" className="player-id__text-2">{this.state.date}</span>
        </div>
        <div data-v-ffb4dc5a="" data-v-f24a0ae4="" className="default kill-list column-block align-end" ></div>
      </div>


        
        {/* <div className="hud-main-x2donate">
          <Donate />
          <span>DONATE</span>
        </div> */}
      
        {this.state.weapon ? (
          <div className="hud-main-weapon">
            <img
              src={iconsItems["Item_" + this.state.weapon.weapon]}
              width="24"
              height="24"
            />
            <div className="hud-main-weapon-ammos">
              <span>{this.state.weapon.ammo}</span>
              <span>{this.totalMagazineAmmo}</span>
            </div>
          </div>
        ) : null}
        <JailMission />
        <HudQuestClass alertsData={this.props.alertsData} />
      </div>
      //   <div className="hud-top-right">
      //     <div className="hud-main-info">
      //       <div className="hud-main-info-date">
      //         <p className="p-date">{this.state.date}</p>
      //       </div>
      //       <div className="hud-main-info-extra">
      //         <div className="hud-mount-user">
      //           <img src={svgs["user-hud"]} width="24" height="24" />
      //           <div className="text-wrap">
      //             <p>{this.state.online}</p>
      //             <p>1 500</p>
      //           </div>
      //         </div>
      //         {this.state.isAdmin ? <p className="p-admin">admin</p> : <></>}
      //         <p className="p-id">
      //           id <span>{CEF.id}</span>
      //         </p>
      //         <div className="mini-logo">
      //           <img src={svgs["mini-logo"]} width="24" height="24" />
      //           <img src={svgs["ru"]} className={"mini-logo__ru"} alt="" />
      //           <div className="mini-logo__line" />
      //           <div className="server-number">1</div>
      //         </div>
      //       </div>
      //       <p className="p-time">
      //         {this.state.realHour < 10 ? "0" : ""}
      //         {this.state.realHour}:{this.state.realMinutes < 10 ? "0" : ""}
      //         {this.state.realMinutes}
      //       </p>
      //     </div>
      //     <div>X2 Donate</div>
      //     {this.state.weapon ? (
      //       <div className="magazine-gun">
      //         {/*<div className="fullness-magazine-wrap">*/}
      //         {/*    {system.sortArray([...this.state.weapon.magazines], "ASC").map(magazine => {*/}
      //         {/*        if(!magazine) return <div className="fullness-magazine-item empty" />*/}
      //         {/*        if(magazine === this.state.weapon.maxMagazine) return <div className="fullness-magazine-item full" />*/}
      //         {/*        return <div className="fullness-magazine-item half" />*/}
      //         {/*    })}*/}
      //         {/*</div>*/}
      //         <div className="magazine-wrapper">
      //           <div className="bullets-wrap">
      //             <img src={svgs["bullets"]} width="24" height="24" />
      //           </div>
      //           <div className="nums-wrap">
      //             <p className="p-big">{this.state.weapon.ammo}</p>
      //             <p className="p-of">{this.totalMagazineAmmo}</p>
      //           </div>
      //           <div className="img-gun-wrap">
      //             <img
      //               src={iconsItems["Item_" + this.state.weapon.weapon]}
      //               width="24"
      //               height="24"
      //             />
      //           </div>
      //         </div>
      //       </div>
      //     ) : (
      //       <></>
      //     )}
      //     <JailMission />
      //     <HudQuestClass alertsData={this.props.alertsData} />
      //   </div>
    );
  }
}
