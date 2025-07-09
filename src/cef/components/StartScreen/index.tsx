import { LangString, currentLang } from "../../modules/lang";
import React, { Component } from "react";
import "./style.less";
import png from "./*.png";
import svg from "./*.svg";
import { CEF } from "../../modules/CEF";
import { START_DIALOG } from "../../../shared/rules";
import { CustomEvent } from "../../modules/custom.event";

export class GreetingScreenClass extends Component<{}, {}> {
  componentWillUnmount() {
    CEF.playSound(`${currentLang}.hudinfo`);
  }
  componentDidMount() {
    CEF.playSound(`okLogin`, 1);
  }
  render() {
    return (
      <div className="body-start">
        <div className="overflow">
          <div className="circle">
            <img src={svg["circle"]} width="24" height="24" />
          </div>
          <div className="drips-paint">
            <img src={png["drips-paint"]} alt="drips paint" />
          </div>
          <div className="start-wrapper">
            <div className="start-wrap">
              <div className="start-man">
                <img src={png["man"]} alt="man" />
              </div>
              <div className="rightside">
                <div className="text-wrap">
                  <div className="title-wrap">
                    <p>
                      {LangString( // 🈶 "Welcome"
                        "components.StartScreen.index.f13863f0476a5764ede405f10ce4bb21"
                      )}{" "}
                      <span>
                        {LangString( // 🈶 "Welcome"
                          "components.StartScreen.index.dae5334e6c7fddbf52156e7234dbc84b"
                        )}
                      </span>
                    </p>
                    <div className="logo-wrapper">
                      <p>
                        {LangString( // 🈶 "to"
                          "components.StartScreen.index.010d6f22adeed34917d25d1faef14793"
                        )}
                      </p>
                      <img src={svg["logo"]} />
                    </div>
                  </div>
                  <p className="descr">{START_DIALOG}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    CustomEvent.triggerServer("greeting:ok");
                    CEF.gui.setGui(null);
                  }}
                >
                  <p>
                    {LangString( // 🈶 "Then let`s get started!"
                      "components.StartScreen.index.dbc43be19104d4b3b5786b0e45b308dc"
                    )}
                  </p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
