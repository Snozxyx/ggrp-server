import { LangString } from "../../modules/lang";
import React, { Component } from "react";

import "./style.less";
import {
  ANIMS_LIST,
  getPurchaseableModelForAnim,
  WALKING_STYLES,
} from "../../../shared/anim";
import test from "./assets/test.gif";
import anims from "./assets/items/*.gif";

import closeIcon from "./assets/closeIcon.svg";
import statusRed from "./assets/status-red.svg";
import statusGreen from "./assets/status-green.svg";
import favourite from "./assets/favorite.svg";
import social from "./assets/social.svg";
import services from "./assets/services.svg";
import dance from "./assets/dance.svg";
import poses from "./assets/poses.svg";
import sit from "./assets/sit.svg";
import speach from "./assets/speach.svg";
import dances from "./assets/dances.svg";
import joy from "./assets/joy.svg";
import searchIcon from "./assets/searchIcon.svg";
import noneFavourite from "./assets/favoriteO.svg";
import assets from "./assets/*.svg";
import { CustomEvent } from "../../modules/custom.event";
import { CEF } from "../../modules/CEF";
import classNames from "classnames";
import { langData } from "../../../shared/lang";

type AnimArrayItem = { id: string; name: langData; catid: string };

export class Animations extends Component<
  {},
  {
    activeCat: string;
    array: AnimArrayItem[];
    favourite: {
      catid: string;
      animid: string;
    }[];
    purchased: number[];
  }
> {
  input: any = React.createRef();

  constructor(props: any) {
    super(props);

    this.state = {
      activeCat: "fav",
      array: [],
      favourite: [],
      purchased: [],
    };

    CustomEvent.register(
      "anim:setFavourite",
      (
        favourite: {
          catid: string;
          animid: string;
        }[]
      ) => {
        this.setState({ ...this.state, favourite });
      }
    );

    CustomEvent.callServer("anim:getPurchased").then((purchased: number[]) => {
      if (!purchased) return;
      this.setState({
        purchased,
      });
    });
  }

  componentDidMount() {
    this.getList();
  }

  changeCat(category: string) {
    this.setState({ activeCat: category });

    if (category === "pos") {
      return;
    }

    this.getList(category);
  }

  getList(name: string = undefined) {
    let arr: AnimArrayItem[] = [],
      cat: string = name === undefined ? this.state.activeCat : name;

    if (cat === "fav") {
      this.state.favourite.map((item) => {
        if (this.isFavourite(item.animid)) {
          const category = ANIMS_LIST.find((cat) =>
            cat.anims.find((an) => an.id === item.animid)
          );

          if (!category) return;

          const data = category.anims.find((anim) => anim.id === item.animid);

          if (!data) return;
          arr.push({ id: item.animid, name: data.name, catid: category.id });
        }
      });
    } else if (this.input.current.value === "") {
      const data = ANIMS_LIST.find((q) => q.id === cat);
      if (data) {
        const anims = data.anims;
        anims.forEach((anim) => {
          arr.push({ id: anim.id, name: anim.name, catid: data.id });
        });
      }
    } else {
      ANIMS_LIST.forEach((data) => {
        const anims = data.anims;
        anims.forEach((anim) => {
          arr.push({ id: anim.id, name: anim.name, catid: data.id });
        });
      });

      arr = arr.filter((el) =>
        LangString(el.name)
          .toLowerCase()
          .includes(this.input.current.value.toLowerCase())
      );
    }

    this.setState({ array: arr });
  }

  startAnim(value: string) {
    CustomEvent.triggerClient("anim:play", value);
  }

  changeWalkingStyle(styleIndex: number) {
    CustomEvent.triggerServer("anim:changeWalkingStyle", styleIndex);
  }

  setFavourite(catId: string, animId: string) {
    CustomEvent.triggerClient("anim:switchFavourite", catId, animId);
  }

  close() {
    CEF.gui.setGui(null);
  }

  stopAnim() {
    CustomEvent.triggerClient("anim:stopPlaying");
  }

  isFavourite(id: string): boolean {
    const purchaseableModel = getPurchaseableModelForAnim(id);
    if (purchaseableModel) {
      return (
        this.state.favourite.some((item) => item.animid === id) &&
        this.state.purchased.includes(purchaseableModel.id)
      );
    }
    return this.state.favourite.some((item) => item.animid === id);
  }

  isAnimAvailable(name: string): boolean {
    const purchaseableModel = getPurchaseableModelForAnim(name);
    if (purchaseableModel) {
      return this.state.purchased.includes(purchaseableModel.id);
    }
    return true;
  }

  getAnimationsPage() {
    return (
      <>
        <div className="animation-right__search">
          <img src={searchIcon} alt="" />
          <input
            type="text"
            ref={this.input}
            onChange={() => this.getList()}
            placeholder={LangString( // 🈶 "Search ..."
              "components.Animations.Animations.76a2506d7dfcb10629248e349eb84e18"
            )}
          />
        </div>
        <div className="animation-right-content">
  {this.state.array.map((el, key) => { // 🈶 "The animation is available in the battle pass"
    return (
      <div
        className={classNames("animation-right-content-block", {
          "animation-right-content-block__blocked":
            !this.isAnimAvailable(el.id),
        })}
        key={key}
        onMouseEnter={(e) => {
          const video = e.currentTarget.querySelector('video');
          if (video) video.play();
        }}
        onMouseLeave={(e) => {
          const video = e.currentTarget.querySelector('video');
          if (video) {
            video.pause(); 
            video.currentTime = 0; 
          }
        }}
      >
        {!this.isAnimAvailable(el.id) && (
          <div className="animation-right-content-block__blocked-text">
            {LangString( // 🈶 "The animation is available in the battle pass"
              "components.Animations.Animations.45a3c68a1435d10fe1c148d72bbb9f2d"
            )}
          </div>
        )}
        <video
          src={CEF.getAnimsURL(LangString(el.name))}
          alt=""
          loading="lazy"
          className="animation-right-content-block__stop"
          onClick={() => this.startAnim(el.id)}
          loop
          muted
          style={{ pointerEvents: "all" }}
        />
        <img
          src={this.isFavourite(el.id) ? favourite : noneFavourite}
          alt=""
          style={{ pointerEvents: "all" }}
          onClick={() => this.setFavourite(el.catid, el.id)}
        />
        <span>{LangString(el.name)}</span>
      </div>
    );
  })}
</div>
      </>
    );
  }

  getWalkingStylesPage() {
    return (
      <>
        <div className="animation-right-content">
          {WALKING_STYLES.map((el, index) => {
            return (
              <div className="animation-right-content-block" key={index}>
                <img
                  src={CEF.getAnimsURL(el.id)}
                  alt=""
                  loading="lazy"
                  className="animation-right-content-block__stop"
                  onClick={() => this.changeWalkingStyle(index)}
                  style={{ pointerEvents: "all" }}
                />
                <span>{LangString(el.name)}</span>
              </div>
            );
          })}
        </div>
      </>
    );
  }

  render() {
    return (
      <div className="animation">
        <div className="closeButton" onClick={() => this.close()}>
          <div>
            <img src={closeIcon} alt="" />
          </div>
          {LangString( // 🈶 "Close"
            "components.Animations.Animations.74587a8938f141c681e4281fde790f2f"
          )}
        </div>

        <div className="stopButton" onClick={() => this.stopAnim()}>
          <div>
            {LangString( // 🈶 "F10"
              "components.Animations.Animations.48144d52b7d32ff7a3e1014c49bba107"
            )}
          </div>
          {LangString( // 🈶 "Stop animation"
            "components.Animations.Animations.c62fdfaa24f8c553f26e9b2fe31ac8e8"
          )}
        </div>

        <div className="animation-left">
          <div
            className={`animation-left__button ${
              this.state.activeCat === "fav" ? "animation-active" : ""
            }`}
            onClick={() => this.changeCat("fav")}
          >
            <img src={favourite} alt="" />
            {LangString( // 🈶 "Favorites"
              "components.Animations.Animations.656d8af159a02bcd80fb03aec9331491"
            )}
          </div>
          {ANIMS_LIST.map((cat) => {
            return (
              <div
                className={`animation-left__button ${
                  this.state.activeCat === cat.id ? "animation-active" : ""
                }`}
                onClick={() => this.changeCat(cat.id)}
              >
                <img src={assets[cat.img]} alt="" />
                {LangString(cat.name)}
              </div>
            );
          })}
          <div
            className={`animation-left__button ${
              this.state.activeCat === "pos" ? "animation-active" : ""
            }`}
            onClick={() => this.changeCat("pos")}
          >
            <img src={poses} alt="" />
            {LangString( // 🈶 "Walking styles"
              "components.Animations.Animations.41339e335e798a68abec0a9705c1d77f"
            )}
          </div>
        </div>

        <div className="animation-right">
          {this.state.activeCat === "pos"
            ? this.getWalkingStylesPage()
            : this.getAnimationsPage()}
        </div>
      </div>
    );
  }
}
