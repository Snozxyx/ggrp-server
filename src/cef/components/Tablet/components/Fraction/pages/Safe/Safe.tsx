import { LangString } from "../../../../../../modules/lang";
import React from "react";

import png from "../../assets/*.png";
import svg from "../../assets/*.svg";
import {IFractionStorageLog} from "../../../../../../../shared/fractions/ranks";

export class Safe extends React.Component<{
    logs: IFractionStorageLog[]
}, {}> {

    constructor(props: any) {
        super(props);
    }

    render() {
        return <div className="tablet-fraction-body">
            <div className="tablet-fraction-body__title">
                {LangString("components.Tablet.components.Fraction.pages.Safe.Safe.e85d9453632d85efaef1ffa245ae5d26")} // 🈶 "Safe"
            </div>
            <div className="tablet-fraction-safe">

                <div className="tablet-fraction-safe__description">
                    <span>{LangString("components.Tablet.components.Fraction.pages.Safe.Safe.c3effad89e333aaf8cacbb56412731af")}</span> // 🈶 "Interaction history"
                </div>

                <div className="tablet-fraction-safe-list">

                    {
                        this.props.logs.map((log, key) => {
                            return <div className="tablet-fraction-safe-list-block" key={key}>
                                <div>{log.who}</div>
                                <div className="tablet-fraction-safe-list-block__red">{log.text}</div>
                            </div>
                        })
                    }
                </div>
            </div>
        </div>
    }
}