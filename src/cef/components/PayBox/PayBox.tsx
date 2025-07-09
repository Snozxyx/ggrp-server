import { LangString } from "../../modules/lang";
import React from "react";
import "./assets/paybox.less";
import cash from "./assets/cash.svg";
import card from "./assets/card.svg";
import {CEF} from "../../modules/CEF";
import {PayData, PayType} from "../../../shared/pay";
import {system} from "../../modules/system";


export class PayBox extends React.Component<{
    sum?:number,
    allowCompany?: boolean
}, {
    select: number;
    password: string;
    errorType: number;
    error: string;
} > {
    constructor(props: any) {
        super(props);
        this.state = {
            select:0,
            password: "",
            errorType: 0,
            error:""
        }
    }
    inputPass = (value:string) => {
        if( value.length >= 5 ) return;
        this.setState((state) => {
            return {...state, password: value};
            }
        )
    }
    /** Оплата */
    sendPay = ( value: number ) => {
        if( this.state.select === PayType.CASH && CEF.user.money < value ) return this.setState({...this.state, error:LangString("components.PayBox.PayBox.cbc16a25387352311a1d21b8d32ae7fa"), errorType:1 }),null; // 🈶 "Insufficient funds"
        else if (this.state.select === PayType.CARD && CEF.user.bank < value ) return this.setState({...this.state, error:LangString("components.PayBox.PayBox.057817994e7d9e1c49dd9c20059a6644"), errorType:1 }),null; // 🈶 "Insufficient funds"
        else if( this.state.select === PayType.CARD && this.state.password.length < 4 ) return this.setState({...this.state, error:LangString("components.PayBox.PayBox.7fddaf6f2db46b3c27c8732ed238671c"), errorType:1 }),null; // 🈶 "Enter PIN code"
        // else if( this.state.select === PayType.COMPANY && this.state.password.length  < 4 ) return this.setState({...this.state, error:"Введите PIN-код", errorType:1 }),null;
        else if( value === 0 ) return this.setState({...this.state, error:LangString("components.PayBox.PayBox.8be1c9dacf548fc3b2682718c2c0b0df"), errorType: 1 }),null; // 🈶 "Choose the quantity of goods"
        else {
            // Добавить проверки PIN-кода
            this.setState({...this.state, error:"", errorType: 0 })
            return { paytype: this.state.select};
        }

    }
    canPay = (value: number): PayData => {
        if( this.state.select === PayType.CASH && CEF.user.money < value ) return this.setState({...this.state, error:LangString("components.PayBox.PayBox.b0f58762bc0dc57167316b1a0e3265e9"), errorType:1 }),null; // 🈶 "Insufficient funds"
        else if (this.state.select === PayType.CARD && CEF.user.bank < value ) return this.setState({...this.state, error:LangString("components.PayBox.PayBox.905e2ea3ecf276aeebace7f8d2762234"), errorType:1 }),null; // 🈶 "Insufficient funds"
        else if( this.state.select === PayType.CARD && this.state.password.length < 4 ) return this.setState({...this.state, error:LangString("components.PayBox.PayBox.7b8d9cbb7ba91288f753b99c9a00edf1"), errorType:1 }),null; // 🈶 "Enter the PIN code"
        // else if( this.state.select === PayType.COMPANY && this.state.password.length  < 4 ) return this.setState({...this.state, error:"Введите PIN-код", errorType:1 }),null;
        else if( value === 0 ) return this.setState({...this.state, error:LangString("components.PayBox.PayBox.01cc3e437cf91e91e804c87cd4b1aa59"), errorType: 1 }),null; // 🈶 "Choose the quantity of goods"
        else {
            this.setState({...this.state, error:"", errorType: 0 })
            return { paytype: this.state.select, pin: this.state.password};
        }

    }
    /** Получить ошибку при оплате */
    getError = ( error: string )  => {
        this.setState({...this.state, error: error, errorType: 1 });
    }
    getPass = () => {
        let PassArray = [];
        for( let i = 0; i < 4; i ++ ) {
            if( this.state.password && this.state.password.length > i )  PassArray.push( this.state.password[i] )
            else  PassArray.push(null);
        }
        return <div className="paybox_pass">
                {PassArray.map( (data, index) => {
                    return <p key={index} className={`paybox_pass_k ${!data ? "paybox_pass_n":""}`}>*</p>
                })}
               </div>
    }
    render() {
        return <>
            <h1 className="paybox_h1">{this.props.sum ? `$${system.numberFormat(this.props.sum)}` : <>{LangString("components.PayBox.PayBox.fd24e370c355b47af21f022c6fd69b80")}</>}</h1> // 🈶 "Payment options"
            <div className="paybox_main">
                <div className={`paybox_item ${this.state.select === PayType.CASH ? "paybox_select":""}`}
                     onClick={()=>this.setState({...this.state, select: PayType.CASH,error:null,password:"",errorType:0 })}>
                    <img src={cash}/>
                    <div>
                        <h2>{LangString("components.PayBox.PayBox.f049bdf9a0e5b1d5fd39e4ff4c541ac5")}</h2> // 🈶 "Cash"
                        <input value={`$${CEF.user.money}`} readOnly></input>
                        {/* <h3>${this.state.cash}</h3> */}
                    </div>
                </div>
                {CEF.user.bank ?
                <div className={`paybox_item ${this.state.select === PayType.CARD ? "paybox_select":""}`}
                     onClick={()=>this.setState({...this.state, select: PayType.CARD,error:"",password:"",errorType:0 })}>
                    <img src={card}/>
                    <div>
                        <h2>{(!this.state.password || this.state.password.length < 4) && this.state.select === PayType.CARD ? LangString("components.PayBox.PayBox.bb26590394527e742029b8e600fb7eb5") : LangString("components.PayBox.PayBox.fec6012d7c6ede5dd92c8b2ff5b93e24")}</h2> // 🈶 "Enter the PIN code"
                        {this.state.select === PayType.CARD ? <>
                            {this.getPass()}
                            <input className="paybox_input" value={this.state.password} autoFocus pattern="[0-9]{4}" onChange={(e:any) => this.inputPass(e.target.value)}/></>:
                                <input value={`$${CEF.user.bank}`} readOnly/>
                        }
                    </div>
                </div> : null
                }
                {CEF.user.fractionCfg && CEF.user.fractionCfg.gos && this.props.allowCompany ?
                <div className={`paybox_item ${this.state.select === PayType.COMPANY ? "paybox_select":""}`}
                     onClick={()=>this.setState({...this.state, select: PayType.COMPANY,error:null,password:"",errorType:0 })}>
                    <img src={card}/>
                    <div>
                        <h2 className="companyCount">{LangString("components.PayBox.PayBox.8946338116533d44eee8f34aeb2a3483")}</h2> // 🈶 "Company account"
                    </div>
                </div> : null
                }
            </div>
            {this.state.error ? <div className="pay-fail"><h1 className={ `paybox_error ${this.state.errorType === 0 ? "pbe_info":""}`}>{this.state.error}</h1></div>:null }
        </>
    }
}
