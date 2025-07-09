import { LangString } from "../../../../modules/lang";
import React from "react";
import "./style.less";

import svg from "../../assets/*.svg";
import png from "../../assets/*.png";
import bigBrands from "../../assets/bigBrands/*.png"

const Rules = (props: {hide: () => void}) => {
    return <div className="monopolyRules">

        <div className="monopolyRules-gradient monopolyRules-gradient__top"/>
        <div className="monopolyRules-gradient monopolyRules-gradient__bottom"/>

        <div className="monopolyRules-header">
            <div className="monopolyRules-header__title">
                {LangString("components.Monopoly.components.Rules.Rules.948d8eeeaec86532fc152626aa1f9e0b")} // 🈶 "Game rules"
            </div>
            <div className="monopolyRules-header-close" onClick={props.hide}>
                <div>{LangString("components.Monopoly.components.Rules.Rules.89d4278f69f6951fa09aa1e4c0c3dce6")}</div> // 🈶 "Close"
                <img src={svg["close"]} alt=""/>
            </div>
        </div>

        <div className="monopolyRules-text">
            {LangString("components.Monopoly.components.Rules.Rules.01c5396ef9c092d010c83e1dc5034d0d")} // 🈶 "1. Players take turns rolling the dice and making the corresponding number of moves on the playing field (if
            the dice show the same numbers, the player gets the right to another move)."
            <br/><br/>
            {LangString("components.Monopoly.components.Rules.Rules.f472cd90b78ed87e40509d400272a05a")} // 🈶 "2. When standing on a company field, a player
            can buy it if the company is free; and if the company belongs to another player, the player must pay the
            rental fee for visiting this field according to the rules (the rental amount is indicated on the field
            label). 3. When visiting a field with events, the player is instructed to follow the event that fell to him
            (For example, receive money, pay income tax, or participate in teleportation testing)."
            <br/><br/>
            {LangString("components.Monopoly.components.Rules.Rules.a373f5d21844a72f6ea5b25426099cdc")} // 🈶 "4. In the game, all companies belong to different industries (for example, banks or clothing), there can be
            from two to three companies in one industry. On the playing field, companies in the same industry are usually
            located next to each other and have a label of the same color. The player who owns all the companies in one
            industry becomes a monopolist. Thus, each player must strive to acquire not just fields, but fields of one
            industry in order to develop."
            <br/><br/>
            {LangString("components.Monopoly.components.Rules.Rules.e14e3a581107582cdac800e6d9f1cb97")} // 🈶 "5. A player can end up in jail, for example, by landing on the `Arrest` field or throwing three doubles in a
            row. You can get out of jail either by paying money or by throwing a double (three attempts are given for
            this option)"
        </div>

    </div>
}

export default Rules;