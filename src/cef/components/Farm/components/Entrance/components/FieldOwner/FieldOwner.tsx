import React, {Component} from "react";
import { LangString } from "../../../../../../modules/lang";
// @ts-ignore
import png from "../../assets/*.png"
// @ts-ignore
import svg from "../../assets/*.svg"
import { ACTIVITY_RENT_COST, ACTIVITY_RENT_TIME_IN_HOURS } from "../../../../../../../shared/farm/progress.config"
import { systemUtil } from "../../../../../../../shared/system"
import { CustomEvent } from "../../../../../../modules/custom.event"

export class FieldOwner extends Component<{id: number}, {}> {
    constructor(props: any) {
        super(props);
    }

    startRent(): void {
        CustomEvent.triggerServer("farm:rent", this.props.id)
    }

    render() {
        return <div className="farm-entrance-block-content">

            <img src={png["shovel"]} className="farm-entrance-block-content__shovel"  alt=""/>

            <div className="farm-entrance-block-content__bigName">
                {LangString("components.Farm.components.Entrance.components.FieldOwner.FieldOwner.10c9182950dbd4d2dc4caeb24d447f09")} // 🈶 "FIELD"
            </div>

            <div className="farm-entrance-block-content__name">
                <div>{LangString("components.Farm.components.Entrance.components.FieldOwner.FieldOwner.68ccc9fe47cc5df5392c9e13604c17f8")}</div> // 🈶 "RENT"
                <span>{LangString("components.Farm.components.Entrance.components.FieldOwner.FieldOwner.f86dde574ee51aa21183dea8805c9b72")}</span> // 🈶 "FIELD"
            </div>

            <div className="farm-entrance-block-content__plan">
                <img src={svg["check"]} alt=""/>
                <span>{LangString("components.Farm.components.Entrance.components.FieldOwner.FieldOwner.ab220d9dad9e2e85c96bbfce0746a19f")} <br/> {LangString("components.Farm.components.Entrance.components.FieldOwner.FieldOwner.ce113e02b72cb4189121243e6d6d066b")}</span> // 🈶 "Rent"
                <img src={svg["coin"]} alt=""/>
                <span>{LangString("components.Farm.components.Entrance.components.FieldOwner.FieldOwner.a31363f648471725728bc8497e90b948")} <br/> {LangString("components.Farm.components.Entrance.components.FieldOwner.FieldOwner.bfdf305c72e1047daf63543697a3dd47")}</span> // 🈶 "Get"
            </div>

            <div className="farm-entrance-block-content__title">
                {LangString("components.Farm.components.Entrance.components.FieldOwner.FieldOwner.e3593b4cd7319ee0b5823332551546d0")} // 🈶 "The field is a place where you can grow vegetables. Here you can plant potatoes, carrots, tomatoes, cucumbers, radishes, and onions.
                Each of the plants has a different price for seeds and finished fruits. The growing process consists of: cultivating, planting, and harvesting.
                Use one of the tractors nearby for cultivation."
            </div>

            <div className="farm-entrance-block-content__button">
                <div onClick={() => this.startRent()}>
                    RENT
                </div>
                <span>
                    $ { systemUtil.numberFormat(ACTIVITY_RENT_COST) }
                </span>
                <p>
                    / { ACTIVITY_RENT_TIME_IN_HOURS }  {LangString("components.Farm.components.Entrance.components.FieldOwner.FieldOwner.69b4852e304946cb9c1c90532de5659f")} // 🈶 "Hours"
                </p>
            </div>


        </div>
    }
}