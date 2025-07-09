import { LangString } from "../../../../modules/lang";
import React, {Component} from "react";
import "./style.less"

import svg from "./assets/*.svg"
import {CEF} from "../../../../modules/CEF";
import { CustomEvent } from "../../../../modules/custom.event"
import { systemUtil } from "../../../../../shared/system"

export class Tickets extends Component<{}, {
    userMessages: string[],
    inputMessage?: string
}> {

    inputRef: React.RefObject<any> = React.createRef()
    constructor(props: any) {
        super(props);

        this.state = {
            userMessages: [],
        }
    }

    sendMessage() {
        if (this.state.inputMessage === "") return CEF.alert.setAlert( // 🈶 "Enter the text of the question"
            "error",
            LangString("components.UserMenu.components.Tickets.Tickets.463e6ebf40cf92a7d1458dbfa53ba069") // 🈶 "Enter the text of the question"
        )
        CustomEvent.triggerServer("ticket:create", systemUtil.filterInput(this.state.inputMessage))

        this.setState({inputMessage: ""})
        this.inputRef.current.value = ""
        console.log("triggered")
    }

    render() {
        return <div className="mainMenu">
            <div className="tickets">

                <div className="tickets-input">
                    <input
                        ref={this.inputRef}
                        onChange={(el) => {
                            this.setState({inputMessage: el.currentTarget.value})
                        }}
                        onKeyPress={(el) => {
                            if (el.key !== "Enter") return
                            this.sendMessage()
                        }}
                        type="text" placeholder={LangString("components.UserMenu.components.Tickets.Tickets.9f8772b15bdb7bc7b5775243185caa50")} // 🈶 "Write a message . . ."
                    />
                    <img onClick={() => {
                        this.sendMessage()
                    }} src={svg["send"]} alt=""/>
                </div>

                <div className={"tickets-leftMessage showMessage"}>
                    <div className="tickets__name">System</div>
                    <div className="tickets__message">
                        {LangString("components.UserMenu.components.Tickets.Tickets.2002b38c0f3581ca57fb740ac2ffe1f4")} <br/> // 🈶 "The complaint/question should be as accurate and detailed as possible."
                        {LangString("components.UserMenu.components.Tickets.Tickets.60dc902e27ec0edfb59d4edeacd4daa3")} <br/> // 🈶 "If you are complaining about an offender, provide their ID and the offense, for example: 12 DM."
                        {LangString("components.UserMenu.components.Tickets.Tickets.8d7aa73d36535aea4e01a708dddac5a7")} // 🈶 "Once the message is sent, the ticket will be forwarded to the administration."
                    </div>
                </div>


                {this.state.userMessages.map((el, key) => {
                    return <div className="tickets-rightMessage showMessage" key={key}>
                        <div className="tickets__message">
                            {this.state.userMessages[key]}
                        </div>
                    </div>
                })
                }
            </div>
        </div>
    }

}