import { LangString } from "../../../../modules/lang";
import React from "react";
import "./style.less";

import svg from "../../assets/*.svg";

const GameOver = () => {
    return <div className="monopoly-gameOver">

        <div className="monopoly-gameOver-gradient gameOver-gradient__top"/>
        <div className="monopoly-gameOver-gradient gameOver-gradient__bottom"/>

        <img src={svg["arrows"]} className="monopoly-gameOver__arrows" alt=""/>

        <div className="monopoly-gameOver__title">{LangString("components.Monopoly.components.GameOver.GameOver.3439b03b1e5e494e6cf6e65d12648499")}</div> // 🈶 "Game over!"
        <div className="monopoly-gameOver__text">
            {LangString("components.Monopoly.components.GameOver.GameOver.cb9d221f7325b3aecf3d55beabc56a7d")} <br/> // 🈶 "You`re out of money."
            {LangString("components.Monopoly.components.GameOver.GameOver.d7a63448b52dc8941ca9ac7b678c34ce")} // 🈶 "You can stay to watch the game or leave"
        </div>

        <div className="monopoly-gameOver-buttons">
            <div className="monopoly-gameOver-buttons__left">{LangString("components.Monopoly.components.GameOver.GameOver.fc516857f71c7bcab06f0c8cf94961c4")}</div> // 🈶 "Stay"
            <div className="monopoly-gameOver-buttons__right">{LangString("components.Monopoly.components.GameOver.GameOver.4237cf892b504fd553e1e1f6958454b4")}</div> // 🈶 "Exit"
        </div>


    </div>
}

export default GameOver;