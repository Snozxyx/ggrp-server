import { LangString } from "../../../../modules/lang";
import React, {useCallback, useEffect} from "react";
import "./style.less";

import svg from "../../assets/*.svg";
import brands from "../../assets/brands/*.png";
import {FIRM_ID_TO_BRAND_IMAGE, FIRM_ID_TO_COST} from "../../config";
import {CustomEvent} from "../../../../modules/custom.event";

const Drop = (props: {fieldId: number, hide: () => void}) => {
    const reject = useCallback(() => {
        CustomEvent.triggerServer("monopoly:buy:reject")
        props.hide()
    }, [])

    const confirm = useCallback(() => {
        CustomEvent.triggerServer("monopoly:buy:confirm")
        props.hide()
    }, [])

    useEffect(() =>  {
        const t = setTimeout(reject, 20000)
        return () => clearTimeout(t)
    }, [])

    return <div className="monopoly-drop">

        <div className="monopoly-drop-gradient monopoly-drop-gradient__top"/>
        <div className="monopoly-drop-gradient monopoly-drop-gradient__bottom"/>

        <img src={svg["arrows"]} className="monopoly-drop__arrows" alt=""/>

        <div className="monopoly-drop__title">{LangString("components.Monopoly.components.Drop.Drop.89302c233d333b3ab7a2a32d296dbe83")}</div> // 🈶 "You fell out"
        <img src={brands[`${FIRM_ID_TO_BRAND_IMAGE.get(props.fieldId)}`]} className={"monopoly-drop__image"} alt=""/>
        <div className="monopoly-drop__title">{LangString("components.Monopoly.components.Drop.Drop.73f4c512007bfbff254abc5a48e22749")}</div> // 🈶 "Are you buying?"
        <div className="monopoly-drop__text">
            {LangString("components.Monopoly.components.Drop.Drop.105b388306145e986f78241d761d2a0c")} <br/> {LangString("components.Monopoly.components.Drop.Drop.de9bb8eb13301f335d76e07ae8a18d21")} // 🈶 "If you refuse to buy it, the field can buy it"
        </div>

        <div className="monopoly-drop-buttons">
            <div className="monopoly-drop-buttons__left" onClick={confirm}>{LangString("components.Monopoly.components.Drop.Drop.a470b0a7996c9e7b3b58f9d958c6d03d")} {FIRM_ID_TO_COST.get(props.fieldId)}</div> // 🈶 "buy for"
            <div className="monopoly-drop-buttons__right" onClick={reject}>{LangString("components.Monopoly.components.Drop.Drop.4db2818ed41380b6e8fdf0360f21842c")}</div> // 🈶 "Refuse"
        </div>
    </div>
}

export default Drop;