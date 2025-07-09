import { LangString } from "../../../../modules/lang";
import React from "react";
import "./style.less";

import svg from "../../assets/*.svg";
import brands from "../../assets/brands/*.png";
import bigBrands from "../../assets/bigBrands/*.png";
import png from "../../assets/*.png";
import {FIRM_ID_TO_BRAND_IMAGE, FIRM_ID_TO_COST} from "../../config";

const Collection = (props: {firmIds: number[], hide: () => void}) => {
    return <div className="monopoly-dropCard" onClick={props.hide}>

        <div className="monopoly-dropCard-gradient monopoly-dropCard-gradient__top"/>
        <div className="monopoly-dropCard-gradient monopoly-dropCard-gradient__bottom"/>

        <img src={svg["arrows"]} className="monopoly-dropCard__arrows" alt=""/>

        <div className="monopoly-dropCard__title">{LangString("components.Monopoly.components.Collection.Collection.a05cff8892b7b4c32a84041690ffc4e3")}</div> // 🈶 "You collected the street!"
        <div className="monopoly-dropCard__text">{LangString("components.Monopoly.components.Collection.Collection.d1ff4929f8a868ed02b7646b826e34fd")}</div> // 🈶 "Now the tax on brands has doubled"
        <div className="monopoly-dropCard__bonus">{LangString("components.Monopoly.components.Collection.Collection.5a43264f9cd2085f4770d4843d069816")}</div> // 🈶 "X2"

       <div className="monopoly-dropCard-list">

           {props.firmIds.map(id => {
                return <div className="monopoly-dropCard-card">
                    <div className="monopoly-dropCard-card__price">
                        <img src={svg["tax"]} alt=""/>
                        <div className="monopoly-dropCard-card__price-block">
                            <div>$ {FIRM_ID_TO_COST.get(id)}</div>
                            <span>$ {FIRM_ID_TO_COST.get(id) * 2}</span>
                        </div>
                    </div>
                    <div className="monopoly-dropCard-card__brand">
                        <img src={bigBrands[`${FIRM_ID_TO_BRAND_IMAGE.get(id)}`]} alt=""/>
                    </div>
                    <img src={png["card"]} className="monopoly-dropCard-card__background" alt=""/>
                </div>
           })}
       </div>

        <div className="monopoly-dropCard__description">
            {LangString("components.Monopoly.components.Collection.Collection.e2b1288e3cd0f4f370da7cf9c71c09e0")} <br/>{LangString("components.Monopoly.components.Collection.Collection.30a9eeb17c9983936a9c9378ca4b5f0a")} // 🈶 "Click anywhere,"
        </div>

    </div>
}

export default Collection;