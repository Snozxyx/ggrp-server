import { LangString } from "../../modules/lang";
import React, {Component} from "react";

import {LicensesData} from "./../../../shared/licence";
import teory from "./imgs/teory.svg";
import list from "./list";
import {maxMiss} from "./index";

interface IntroProps {
  go(): void;
  lic: string;
}

class Intro extends Component<IntroProps, any> {
  render() {
    const lic = LicensesData.find(i => i.id === this.props.lic);
    return (
      <div className="autoschool_intro">
        <div>
          <div style={{display:"flex", alignItems:"center", marginBottom:"4vh"}}>
            <h1>{lic.ex}</h1>
            <h1 style={{fontSize: "2vh", marginLeft:"2vh"}}>{LangString("components.DrivingSchool.Intro.ef6e016dad7a3471e1c6bdee078289d1")}</h1> // 🈶 "License"
          </div>
          <p style={{marginBottom:"4vh", opacity: 0.9, fontSize: "1.3vh"}}>
              {LangString("components.DrivingSchool.Intro.dae26d18c1ed85ae0967c73e4b8e6bb0")}<br/> // 🈶 "Welcome to Driving School!"
              {LangString("components.DrivingSchool.Intro.114974082b8feab947de54facae344a5")} {lic.name}{LangString("components.DrivingSchool.Intro.6576e62bb1382b1d577755dfad3be495")} // 🈶 "To get"
              <ul style={{marginTop:"1vh"}}>
                <li>{LangString("components.DrivingSchool.Intro.340451b3d03976a8f061a486453c13df")}</li> // 🈶 "- familiarize yourself with the theoretical part of the traffic rules"
                <li>{LangString("components.DrivingSchool.Intro.ff8c503f706ed70104d0215d3dfe609b")}</li> // 🈶 "- Take a test on the theoretical part"
                <li>{LangString("components.DrivingSchool.Intro.3eb72732acc0a16af3a0f6c5315dcb33")}</li> // 🈶 "- Pass the practical part of the exam"
              </ul>
              <ul style={{marginTop:"1vh"}}>
                <li>
                  {LangString("components.DrivingSchool.Intro.33898596338c062a99d8882d0c35cab1")} {list.length} {LangString("components.DrivingSchool.Intro.a71328b51e6f0bf3fa7c49ed1cb93837")} // 🈶 "In the theoretical part"
                  <br />
                  {LangString("components.DrivingSchool.Intro.83ee0193bfd65b33145e98057a926b95")} {list.length-maxMiss} // 🈶 "To be recognized, the correct answers must be at least"
                </li>
                <li>
                  {LangString("components.DrivingSchool.Intro.4e83b10436642bae508cd0ca818632a7")} // 🈶 "To pass the practical part, you must drive
                  with a driving school car on the specified route"
                </li>
              </ul>
          </p>
          <div className="autoschool_btn" onClick={this.props.go}>
                    <img src={teory}></img>
                    <h4>{LangString("components.DrivingSchool.Intro.8eca670a741847370d891622d63366ec")}</h4> // 🈶 "Start the exam"
          </div>
        </div>
      </div>
    )
  }
}

export default Intro;
