import { LangString } from "../../../../modules/lang";
import React, {useEffect} from "react";
import "./style.less";

import png from "../../assets/*.png";
import svg from "../../assets/*.svg";

import bigBrands from "../../assets/bigBrands/*.png";
import brands from "../../assets/brands/*.png";
import bonuses from "../../assets/bonuses/*.svg";
import cards from "../../assets/cards/*.png";
import dice from "../../assets/dice/*.svg";
import figurines from "../../assets/figurines/*.svg"
import {IMonopolyPlayerDTO} from "../../../../../shared/boardGames/monopoly/playerDTO";
import {systemUtil} from "../../../../../shared/system";
import {FIELD_ID_TO_HINT, FIRM_ID_TO_CARD_COLOR, PLAYER_IDX_TO_IMAGE} from "../../config";
import {CEF} from "../../../../modules/CEF";
import {CustomEvent} from "../../../../modules/custom.event";

const LeftSide = (props: { players: IMonopolyPlayerDTO[], currentPlayerId: number, lastFieldId: number }) => {
    const getCurrentPlayer = () => props.players.find(p => p.id == props.currentPlayerId) ?? props.players[0]

    return <div className="monopoly-leftSide">

        <div className="monopoly-leftSide-exit" >
            <div onClick={() => {
                CustomEvent.triggerServer("monopoly:playerLeft")
                CEF.gui.setGui(null)
            }}>{LangString("components.Monopoly.components.LeftSide.LeftSide.513e1f8aec4c064b013db73dcdeb2fd0")}</div> // 🈶 "ESC"
            {LangString("components.Monopoly.components.LeftSide.LeftSide.e3b6c5d591aab508ca0f576921f7c892")} // 🈶 "Leave"
        </div>

        <div className="monopoly-leftSide__title">
            {LangString("components.Monopoly.components.LeftSide.LeftSide.bc43561307cffada7ed36a9947dfd33b")} // 🈶 "All participants"
            <div>{props.players.length}{LangString("components.Monopoly.components.LeftSide.LeftSide.60400f689885f565e349e3fd32acdead")}</div> // 🈶 "/4"
        </div>

        <div className="monopoly-leftSide-block leftSide-block__red">
            <div className="monopoly-leftSide-block__image">
                <img src={figurines[`${PLAYER_IDX_TO_IMAGE.get(props.players.indexOf(getCurrentPlayer()))}`]} alt=""/>
            </div>
            <div className="monopoly-leftSide-block-information">

                <div className="monopoly-leftSide-block-information-status">
                    <div className="monopoly-leftSide-block-information-status__number">
                        {LangString("components.Monopoly.components.LeftSide.LeftSide.5342c9ef2e3c929dae780a88c770c9ed")} {props.players.indexOf(getCurrentPlayer()) + 1} // 🈶 "Player"
                    </div>
                    <div className="monopoly-leftSide-block-information-status__action">
                        {LangString("components.Monopoly.components.LeftSide.LeftSide.58924f088cdc250c6dd9aade95ad097e")} // 🈶 "Rolling"
                    </div>
                </div>

                <div className="monopoly-leftSide-block-information__name">
                    {getCurrentPlayer().name}
                </div>

                <div className="monopoly-leftSide-block-information__money">
                    <img src={svg["wallet"]} alt=""/>
                    {systemUtil.numberFormat(getCurrentPlayer().balance)}
                </div>

            </div>
        </div>
        {props.lastFieldId != 0 && <div>
            <div className="monopoly-leftSide__title">
                {LangString("components.Monopoly.components.LeftSide.LeftSide.89358bc53bcac643d72656b3953c9aa1")} // 🈶 "Landed on:"
            </div>

            <div className="monopoly-leftSide-position">
                <div className="monopoly-leftSide-position-left monopoly-leftSide-position-left">
                    <div className="monopoly-leftSide-position-left__block">
                        <div/>
                    </div>
                    {FIELD_ID_TO_HINT.get(props.lastFieldId)?.title ?? LangString("components.Monopoly.components.LeftSide.LeftSide.86757f8cf1643f6db7360f9fdb383ba6")} // 🈶 "Firm"
                </div>
                <div className="monopoly-leftSide-position-text">
                    {FIELD_ID_TO_HINT.get(props.lastFieldId)?.desc ?? LangString("components.Monopoly.components.LeftSide.LeftSide.c19be41e21d6301805ea3dee770ca09e")} // 🈶 "Gets the opportunity to buy a firm"
                </div>
            </div>
        </div>}


        <hr/>

        <div className="monopoly-leftSide-list">

            {props.players.map((p, idx) => { // 🈶 "Player"
                return <div className="monopoly-leftSide-block">
                    <div className="monopoly-leftSide-block__image">
                        <img src={figurines[`${PLAYER_IDX_TO_IMAGE.get(idx)}`]} alt=""/>
                    </div>
                    <div className="monopoly-leftSide-block-information">

                        <div className="monopoly-leftSide-block-information-status">
                            <div className="monopoly-leftSide-block-information-status__number">
                                {LangString("components.Monopoly.components.LeftSide.LeftSide.f916c95b5ab109710b208987afc95daf")} {idx + 1} // 🈶 "Player"
                            </div>
                            <div className="monopoly-leftSide-block-information-status__action">
                                {p.id == props.currentPlayerId ? LangString("components.Monopoly.components.LeftSide.LeftSide.8a22f26577a71d0a8c91e73b45f21d77") : LangString("components.Monopoly.components.LeftSide.LeftSide.44878898a59c6922265f09de6816066c")} // 🈶 "Rolling"
                            </div>
                        </div>

                        <div className="monopoly-leftSide-block-information__name">
                            {p.name}
                        </div>

                        <div className="monopoly-leftSide-block-information__money">
                            <img src={svg["wallet"]} alt=""/>
                            ${systemUtil.numberFormat(p.balance)}
                        </div>

                    </div>

                    <hr/>

                    <div className="monopoly-leftSide-block-cards">
                        {LangString("components.Monopoly.components.LeftSide.LeftSide.77f1ef87bd0058622e2dae242ceaa6d3")} // 🈶 "Cards:"
                        {p.ownedFirmIds.map(id => {
                            return <div className={`monopoly-leftSide-block-cards-${FIRM_ID_TO_CARD_COLOR.get(id)}`}/>
                        })}
                    </div>
                </div>

            })}

        </div>

    </div>
}

export default LeftSide