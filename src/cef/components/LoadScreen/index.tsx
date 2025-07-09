import { LangString, currentLang } from "../../modules/lang";
import React, { Component } from "react";
import { CustomEvent } from "../../modules/custom.event";
import "./style.less";
import { CEF } from "../../modules/CEF";
import { observer } from "mobx-react";
import LoadScreenJoinStore from "../../stores/LoadScreenJoin";
import { alertsEnable, setInit } from "../../App";
import Logo from "./logo.svg";
import enterButton from "./enterButton.svg";

const disclaimerTime = 10000; // 10 seconds

@observer
export class LoadScreenJoin extends Component<
  {
    LoadScreenJoinStore: LoadScreenJoinStore;
  },
  { progress: number } // Adding progress state
> {
  store: LoadScreenJoinStore;
  timer: NodeJS.Timeout | null = null;

  constructor(props: any) {
    super(props);
    this.store = this.props.LoadScreenJoinStore;
    this.state = { progress: 0 }; // Initialize progress

    setTimeout((): void => {
      this.store.setState({ loadingScreenStart: true });
      setTimeout((): void => {
        this.store.setState({ allowEnter: true });
      }, 1500);
    }, disclaimerTime);
  }

  componentDidMount(): void {
    document.addEventListener("keyup", this.handleKeyUp, false);

    // Start the progress bar timer
    this.timer = setInterval(() => {
      this.setState((prevState) => {
        if (prevState.progress >= 100) {
          clearInterval(this.timer as NodeJS.Timeout); // Stop the timer when progress reaches 100%
          return { progress: 100 };
        }
        return { progress: prevState.progress + 1 };
      });
    }, disclaimerTime / 100); // Progress updates every (disclaimerTime / 100) ms

    setTimeout((): void => {
      CEF.playSound(`${currentLang}.enteronyx`);
    }, 300);
  }

  componentWillUnmount = (): void => {
    document.removeEventListener("keyup", this.handleKeyUp, false);
    clearInterval(this.timer as NodeJS.Timeout); // Cleanup timer
  };

  handleKeyUp = (e: KeyboardEvent): void => {
    if (e.keyCode !== 13) return;
    if (!this.store.allowEnter) return;
    if (!this.store.introScene) return;
    CEF.stopSound();
    CustomEvent.triggerClient("fractionCfg:cefReady");
    if (!alertsEnable.enableIntro) {
      CustomEvent.triggerClient("loadingscreen:load");
      setTimeout((): void => {
        setInit();
      }, 1000);
      return;
    }
    this.store.setState({ introScene: false, showVideo: true }, (): void => {
      setTimeout((): void => {
        this.store.setState({ videoRun: true, loadingScreenStart: false });
        setTimeout((): void => {
          CustomEvent.triggerClient("loadingscreen:load");
        }, 2000);
      }, 1000);
    });
  };


  render(): JSX.Element {
    return (
      <>
<div
        style={styles.container}
        className={
          "disclaimerBlock " + (!this.store.loadingScreenStart ? "show" : "")
        }
      >
        <div style={styles.logoBackground}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 22 15"
          width="100%"
          height="100%"
          fill="none"
        >
          <path
            d="M5.13315 2.1959C5.39147 1.54249 5.84782 0.983594 6.43997 0.595437C7.0267 0.203993 7.71958 -0.00353112 8.42788 4.54637e-05H22L16.8724 12.4814C16.6135 13.1361 16.155 13.6954 15.56 14.0819C14.9733 14.472 14.2796 14.6759 13.5721 14.6663H0L5.13315 2.1959ZM6.24063 10.444H12.6252C12.7986 10.4472 12.968 10.3934 13.107 10.291C13.247 10.1959 13.3565 10.0632 13.4226 9.90868L15.7815 4.22241H9.38032C9.20426 4.21389 9.03025 4.26277 8.88515 4.36149C8.74003 4.46019 8.63189 4.60327 8.5774 4.76865L6.24063 10.444Z"
            fill="white"
          />
        </svg>
      </div>
        <div style={styles.content}>
          <div style={styles.logo}>
            <svg
            xmlns="http://www.w3.org/2000/svg"
            width="60"
            height="60"
            viewBox="0 0 22 15"
            fill="none"
          >
            <path
              d="M5.13315 2.1959C5.39147 1.54249 5.84782 0.983594 6.43997 0.595437C7.0267 0.203993 7.71958 -0.00353112 8.42788 4.54637e-05H22L16.8724 12.4814C16.6135 13.1361 16.155 13.6954 15.56 14.0819C14.9733 14.472 14.2796 14.6759 13.5721 14.6663H0L5.13315 2.1959ZM6.24063 10.444H12.6252C12.7986 10.4472 12.968 10.3934 13.107 10.291C13.247 10.1959 13.3565 10.0632 13.4226 9.90868L15.7815 4.22241H9.38032C9.20426 4.21389 9.03025 4.26277 8.88515 4.36149C8.74003 4.46019 8.63189 4.60327 8.5774 4.76865L6.24063 10.444Z"
              fill="white"
            />
          </svg>
            <div style={styles.logoText}>
              <span style={styles.grandText}>ONYX</span>
              <span style={styles.rolePlayText}>ROLE PLAY</span>
            </div>
          </div>
          <p style={styles.disclaimer}>
          {LangString( // 🈶 "Astro is not affiliated with or endorsed by Take-Two, Rockstar North Interactive, or any other rights holder. All trademarks used belong to their respective owners and are not affiliated with or endorsed by Take-Two, Rockstar North Interactive."
              "components.LoadScreen.index.f420b0a002087b44d448a310826527da"
            )}
          </p>
          <div style={styles.progressBarContainer}>
          <div
              style={{
                ...styles.progressBar,
                width: `${this.state.progress}%`, // Update the width based on progress state
              }}
            ></div>
          </div>
        </div>
      </div>
        <div
          className={`disclaimerBlock ${
            this.store.loadingScreenStart ? "show" : ""
          }`}
        >
          {/* <video autoPlay={true} muted={true} loop={true}
                    src="https://cdn.discordapp.com/attachments/529480874031579166/760953202027266088/Comp_1.webm" /> */}
                  
              <div data-v-70f22da6="" data-v-f24a0ae4="" className="intro full-width full-height">
              <div data-v-70f22da6="" className="container column-block align-center" >
        <img data-v-70f22da6="" className="container__picture" src={Logo} alt="" />
        <div data-v-70f22da6="" className="container__text row-block" >
        {LangString("components.LoadScreen.index.510edaaf8e7ddcbba063077d66e6428d")} // 🈶 "Press"
        <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 34 34">
  <path d="M5 5h24v8h-2V7H7v20h20v-6h2v8H5V5z" fill="#000"/>
  <path d="M18 12l-6 6 6 6v-4h10v-4H18v-4z" fill="#000"/>
</svg>

        {LangString("components.LoadScreen.index.aece48faa69c5ace26d0dbfe8768762e")} // 🈶 "to continue!"
        </div>
    </div>
    <div data-v-70f22da6="" className="shadow full-height" ></div>
        </div>
        </div>
      </>
    );
  }
}
const styles = {
  container: {
    width: "100vw",
    height: "100vh",
    backgroundColor: "#111",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Akrobat",
    fontWeight: "1200",
    position: "relative",
    overflow: "hidden", 
    backgroundImage:
      "radial-gradient(circle at 50% 50%, #222 0%, #111 100%)",
      
  },
  logoBackground: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%) rotate(-15deg)", // Center and rotate the logo
    opacity: 0.05, // Make the logo semi-transparent
    zIndex: 1, // Keep the logo behind the content
    width: "100vw", // Make the logo large enough to cover the background
    height: "auto",
  },
  content: {
    zIndex: 2,
    width: "80%",
    maxWidth: "600px",
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "flex-start",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    marginBottom: "2rem",
  },
  logoText: {
    display: "flex",
    flexDirection: "column" as const,
    marginLeft: "1rem",
  },
  grandText: {
    color: "white",
    fontSize: "2rem",
    fontWeight: "bold",
    letterSpacing: "0.1rem",
    fontFamily: "Akrobat"
  },
  rolePlayText: {
    color: "#d12a30",
    fontSize: "1.2rem",
    fontWeight: "bold",
    letterSpacing: "0.05rem",
    fontFamily: "Akrobat"
  },
  disclaimer: {
    color: "#999",
    fontSize: "1.2rem",
    fontWeight: "400",
    lineHeight: "1.5",
    marginBottom: "2rem",
    textAlign: "left" as const,
  },
  progressBarContainer: {
    width: "100%",
    height: "4px",
    backgroundColor: "#333",
    borderRadius: "2px",
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#d12a30",
    transition: "width 0.1s ease-out", // Smooth transition
  },
};