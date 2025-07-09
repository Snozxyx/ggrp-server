import { LangString } from "../../../../modules/lang";
import React from "react";
import "./style.less";

import svg from "../../assets/*.svg";
import brands from "../../assets/brands/*.png";
import bigBrands from "../../assets/bigBrands/*.png";
import png from "../../assets/*.png";
import {CEF} from "../../../../modules/CEF";

const Win = () => {
    return <div className="monopoly-dropCard" onClick={() => CEF.gui.setGui(null)}>

        <div className="monopoly-dropCard-gradient monopoly-dropCard-gradient__top"/>
        <div className="monopoly-dropCard-gradient monopoly-dropCard-gradient__bottom"/>

        <img src={svg["arrows"]} className="monopoly-dropCard__arrows" alt=""/>

        <div className="monopoly-dropCard__title">{LangString("components.Monopoly.components.Win.Win.8817693f31a4e902bfda7a2f93e5bcc2")}</div> // 🈶 "You won!"
        <div className="monopoly-dropCard__text">{LangString("components.Monopoly.components.Win.Win.94c572d293d1d29d04570f3d621abe10")}</div> // 🈶 "Now you are a monopolist!"

       <div className="monopoly-dropCard-list">

           <div className="monopoly-dropCard-card">
               <div className="monopoly-dropCard-card__price">
                   <img src={svg["win"]} alt=""/>
               </div>
               <div className="monopoly-dropCard-card__brand">
                   <img src={png["person"]} alt=""/>
               </div>
               <img src={png["card"]} className="monopoly-dropCard-card__background" alt=""/>
           </div>

       </div>

        <div className="monopoly-dropCard__description">
            {LangString("components.Monopoly.components.Win.Win.39ac5cec79b185293d9989981df09ea6")} <br/>{LangString("components.Monopoly.components.Win.Win.94d3773852f98492dfd8368ff15e8374")} // 🈶 "Click anywhere,"
        </div>

    </div>
}

export default Win;