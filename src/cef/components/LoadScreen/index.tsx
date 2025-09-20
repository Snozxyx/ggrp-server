import { LangString, currentLang } from "../../modules/lang";
import React, { Component } from "react";
import { CustomEvent } from "../../modules/custom.event";
import "./style.less";
import { CEF } from "../../modules/CEF";
import { observer } from "mobx-react";
import LoadScreenJoinStore from "../../stores/LoadScreenJoin";
import { alertsEnable, setInit } from "../../App";
import Logo from "./img/logo.svg";
import bg from "./img/bg.mp4";
import art from "./img/art.png";
import key from "./img/enterButton.svg"

const disclaimerTime = 8000; // 8 seconds
const fadeTime = 1000; // 1 second fade

interface LoadScreenState {
  showDisclaimer: boolean;
  showJoinScreen: boolean;
  progress: number;
  buttonHover: boolean;
}

@observer
export class LoadScreenJoin extends Component<
  {
    LoadScreenJoinStore: LoadScreenJoinStore;
  },
  LoadScreenState
> {
  store: LoadScreenJoinStore;
  progressTimer: NodeJS.Timeout | null = null;
  disclaimerTimer: NodeJS.Timeout | null = null;

  constructor(props: any) {
    super(props);
    this.store = this.props.LoadScreenJoinStore;
    this.state = {
      showDisclaimer: true,
      showJoinScreen: false,
      progress: 0,
      buttonHover: false
    };

    // Start disclaimer timer
    this.disclaimerTimer = setTimeout(() => {
      this.setState({ showDisclaimer: false });
      setTimeout(() => {
        this.setState({ showJoinScreen: true });
        this.store.setState({ allowEnter: true });
      }, fadeTime);
    }, disclaimerTime);
  }

  componentDidMount(): void {
    document.addEventListener("keyup", this.handleKeyUp, false);

    // Start progress timer for disclaimer
    this.progressTimer = setInterval(() => {
      this.setState((prevState) => {
        if (prevState.progress >= 100) {
          clearInterval(this.progressTimer as NodeJS.Timeout);
          return { progress: 100 };
        }
        return { progress: prevState.progress + (100 / (disclaimerTime / 100)) };
      });
    }, 100);

    setTimeout(() => {
      CEF.playSound(`${currentLang}.enteronyx`);
    }, 300);
  }

  componentWillUnmount(): void {
    document.removeEventListener("keyup", this.handleKeyUp, false);
    if (this.progressTimer) clearInterval(this.progressTimer);
    if (this.disclaimerTimer) clearTimeout(this.disclaimerTimer);
  }

  handleKeyUp = (e: KeyboardEvent): void => {
    if (e.keyCode !== 13) return; // Enter key
    if (!this.store.allowEnter) return;
    this.handleJoin();
  };

  handleJoin = (): void => {
    CEF.stopSound();
    CustomEvent.triggerClient("fractionCfg:cefReady");
    
    if (!alertsEnable.enableIntro) {
      CustomEvent.triggerClient("loadingscreen:load");
      setTimeout(() => {
        setInit();
      }, 1000);
      return;
    }

    this.store.setState({ introScene: false, showVideo: true }, () => {
      setTimeout(() => {
        this.store.setState({ videoRun: true, loadingScreenStart: false });
        setTimeout(() => {
          CustomEvent.triggerClient("loadingscreen:load");
        }, 2000);
      }, 1000);
    });
  };

  render(): JSX.Element {
    const { showDisclaimer, showJoinScreen, progress, buttonHover } = this.state;

    return (
      <div style={styles.container}>
        {/* Video Background */}
        <video
          style={styles.videoBackground}
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={bg} type="video/mp4" />
        </video>

        {/* Art Background Overlay */}
        <div style={styles.artBackgroundOverlay}>
          <img src={art} alt="Game Art" style={styles.artBackgroundImage} />
        </div>

        {/* Translucent Overlay */}
        <div style={styles.overlay} />

        {/* Disclaimer Screen */}
        {showDisclaimer && (
          <div style={styles.disclaimerContainer}>
            <div style={styles.disclaimerContent}>
              <div style={styles.disclaimerLogoContainer}>
                <img
                  src={Logo}
                  alt="GG Logo"
                  style={styles.disclaimerLogoImage}
                />
                <div style={styles.disclaimerLogoText}>
                  <span style={styles.disclaimerGgText}>GG</span>
                  <span style={styles.disclaimerRolePlayText}>ROLEPLAY</span>
                </div>
              </div>

              <p style={styles.disclaimerText}>
                {LangString("components.LoadScreen.index.f420b0a002087b44d448a310826527da")}
              </p>

              <div style={styles.progressContainer}>
                <div style={styles.progressBarBg}>
                  <div
                    style={{
                      ...styles.progressBarFill,
                      width: `${progress}%`,
                    }}
                  />
                </div>
                <span style={styles.progressText}>Loading...</span>
              </div>
            </div>
          </div>
        )}

        {/* Join Screen */}
        {showJoinScreen && (
          <div style={styles.joinContainer}>
            <div style={styles.joinContent}>
              <div style={styles.joinLogoContainer}>
                <img src={Logo} alt="Logo" style={styles.joinLogoImage} />
                <div style={styles.joinLogoText}>
                  <span style={styles.joinGgText}>GG</span>
                  <span style={styles.joinRolePlayText}>ROLEPLAY</span>
                </div>
              </div>

              <button
                style={buttonHover ? { ...styles.joinButton, ...styles.joinButtonHover } : styles.joinButton}
                onMouseEnter={() => this.setState({ buttonHover: true })}
                onMouseLeave={() => this.setState({ buttonHover: false })}
                onClick={this.handleJoin}
              >
                JOIN SERVER
              </button>

                <p style={styles.enterHint}>
                Press ENTER to join{" "} 
                <img
                  src={key}
                  alt="Enter Button"
                  style={{ verticalAlign: "middle", height: "1.2em", marginLeft: "0.5em" }}
                />
                </p>
                <a style={styles.enterHint} href="https://discord.gg/ggroleplay" target="_blank" rel="noopener noreferrer">
                  Having Problem ?
                </a>
            </div>
          </div>
        )}
      </div>
    );
  }
}

const styles = {
  container: {
    position: "relative" as const,
    width: "100vw",
    height: "100vh",
    overflow: "hidden",
    fontFamily: "Akrobat, sans-serif",
  },
  videoBackground: {
    position: "absolute" as const,
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover" as const,
    zIndex: 1,
  },
  artBackgroundOverlay: {
    position: "absolute" as const,
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 2,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  artBackgroundImage: {
    width: "100%",
    height: "120%",
    objectFit: "cover" as const,
    opacity: 0.8,
  },
  overlay: {
    position: "absolute" as const,
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    backdropFilter: "blur(1px)",
    zIndex: 3,
  },
  disclaimerContainer: {
    position: "absolute" as const,
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 4,
    animation: "fadeIn 1s ease-in",
  },
  disclaimerContent: {
    textAlign: "center" as const,
    maxWidth: "900px",
    padding: "0 40px",
  },
  disclaimerLogoContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "80px",
    gap: "40px",
  },
  disclaimerLogoImage: {
    width: "150px",
    height: "150px",
  },
  disclaimerLogoText: {
    display: "flex",
    flexDirection: "column" as const,
  },
  disclaimerGgText: {
    color: "white",
    fontSize: "6rem",
    fontWeight: "bold",
    letterSpacing: "0.4rem",
    lineHeight: "1",
    fontFamily: "Gilroy, sans-serif",
    textShadow: "0 0 20px rgba(255, 255, 255, 0.3)",
  },
  disclaimerRolePlayText: {
    color: "#E1C7A3",
    fontSize: "1.8rem",
    fontWeight: "600",
    letterSpacing: "0.6rem",
    marginTop: "-15px",
    fontFamily: "Gilroy, sans-serif",
    textShadow: "0 0 15px rgba(225, 199, 163, 0.5)",
  },
  logoContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "40px",
    gap: "20px",
  },
  logoImage: {
    width: "80px",
    height: "80px",
  },
  logoText: {
    display: "flex",
    flexDirection: "column" as const,
  },
  ggText: {
    color: "white",
    fontSize: "3rem",
    fontWeight: "bold",
    letterSpacing: "0.2rem",
    lineHeight: "1",
  },
  rolePlayText: {
    color: "#722F37",
    fontSize: "1rem",
    fontWeight: "600",
    letterSpacing: "0.3rem",
    marginTop: "-5px",
  },
  disclaimerText: {
    color: "#e0e0e0",
    fontSize: "1.4rem",
    lineHeight: "1.8",
    marginBottom: "60px",
    fontWeight: "300",
    fontFamily: "Gilroy, sans-serif",
    maxWidth: "750px",
    margin: "0 auto 60px auto",
    textShadow: "0 0 10px rgba(224, 224, 224, 0.3)",
  },
  progressContainer: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    gap: "20px",
  },
  progressBarBg: {
    width: "400px",
    height: "4px",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: "4px",
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#E1C7A3",
    borderRadius: "4px",
    transition: "width 0.1s ease-out",
    boxShadow: "0 0 15px rgba(225, 199, 163, 0.6)",
  },
  progressText: {
    color: "#E1C7A3",
    fontSize: "1rem",
    fontWeight: "400",
    fontFamily: "Gilroy, sans-serif",
  },
  joinContainer: {
    position: "absolute" as const,
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 4,
    animation: "fadeIn 1s ease-in",
  },
  joinContent: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    gap: "60px",
    textAlign: "center" as const,
  },
  joinLogoContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "1px",
    gap: "40px",
  },
  joinLogoImage: {
    width: "150px",
    height: "150px",
  },
  joinLogoText: {
    display: "flex",
    flexDirection: "column" as const,
  },
  joinGgText: {
    color: "white",
    fontSize: "6rem",
    fontWeight: "bold",
    letterSpacing: "0.4rem",
    lineHeight: "1",
    fontFamily: "Gilroy, sans-serif",
    textShadow: "0 0 20px rgba(255, 255, 255, 0.3)",
  },
  joinRolePlayText: {
    color: "#E1C7A3",
    fontSize: "1.8rem",
    fontWeight: "600",
    letterSpacing: "0.6rem",
    marginTop: "-15px",
    fontFamily: "Gilroy, sans-serif",
    textShadow: "0 0 15px rgba(225, 199, 163, 0.5)",
  },
  joinButton: {
    fontFamily: "Gilroy, sans-serif",
    color: "#FFFFFF",
    textDecoration: "none",
    userSelect: "none" as const,
    boxSizing: "inherit" as const,
    padding: 0,
    border: 0,
    margin: "0.5rem",
    background: "linear-gradient(273.39deg, #E1C7A3 5.57%, #D0B84A 59.24%, #A57A2B 94.41%)",
    boxShadow: "0px 10px 100px rgba(255, 215, 0, 0.55)",
    borderRadius: "0.4rem",
    width: "22rem",
    height: "5rem",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    transition: "0.5s ease-in-out",
    fontSize: "1.1rem",
    fontWeight: "600",
    letterSpacing: "0.2rem",
  },
  joinButtonHover: {
    transform: "scale(1.05)",
    boxShadow: "0px 15px 120px rgba(255, 215, 0, 0.8)",
  },
  enterHint: {
    color: "#E1C7A3",
    fontSize: "1rem",
    fontWeight: "300",
    margin: 0,
    opacity: 0.9,
    fontFamily: "Gilroy, sans-serif",
    textShadow: "0 0 10px rgba(225, 199, 163, 0.3)",
  },
};