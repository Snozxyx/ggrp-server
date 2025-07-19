import { LangString, currentLang } from "../../modules/lang";
import React, { Component } from "react";
import { CustomEvent } from "../../modules/custom.event";
import "./style.less";
import { CEF } from "../../modules/CEF";
import { observer } from "mobx-react";
import LoadScreenJoinStore from "../../stores/LoadScreenJoin";
import { alertsEnable, setInit } from "../../App";
import Logo from "./logo.svg";
import WhiteLogo from "./White_icon_logo_gg@1024x1024.svg"; // Add this import

// Add CSS animations
const animationStyles = `
  @keyframes fadeInUp {
    0% {
      opacity: 0;
      transform: translateY(30px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes buttonPulse {
    0%, 100% {
      transform: scale(1);
      box-shadow: 0 4px 16px rgba(209, 42, 48, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2);
    }
    50% {
      transform: scale(1.02);
      box-shadow: 0 6px 20px rgba(209, 42, 48, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.3);
    }
  }
  
  @keyframes pulseRing {
    0% {
      transform: scale(0.8);
      opacity: 1;
    }
    100% {
      transform: scale(2);
      opacity: 0;
    }
  }
  
  @keyframes pulseCore {
    0%, 100% {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }
    50% {
      opacity: 0.7;
      transform: translate(-50%, -50%) scale(1.2);
    }
  }
  
  .enterButton:hover {
    transform: scale(1.05) !important;
    box-shadow: 0 8px 24px rgba(209, 42, 48, 0.7), inset 0 2px 0 rgba(255, 255, 255, 0.3) !important;
  }
  
  .enterButton:hover .enterButtonGlow {
    opacity: 1 !important;
  }
  
  .enterButton:hover .ctaIcon {
    transform: translateX(4px) !important;
  }
`;

// Inject styles into the document head
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.textContent = animationStyles;
  document.head.appendChild(styleElement);
}


const disclaimerTime = 10000; // 10 seconds

@observer
export class LoadScreenJoin extends Component<
  { LoadScreenJoinStore: LoadScreenJoinStore },
  { progress: number }
> {
  store: LoadScreenJoinStore;
  timer: number | null = null;

  constructor(props: any) {
    super(props);
    this.store = this.props.LoadScreenJoinStore;
    this.state = { progress: 0 };

    setTimeout(() => {
      this.store.setState({ loadingScreenStart: true });
      setTimeout(() => {
        this.store.setState({ allowEnter: true });
      }, 1500);
    }, disclaimerTime);
  }

  componentDidMount() {
    document.addEventListener("keyup", this.handleKeyUp, false);
    this.timer = window.setInterval(() => {
      this.setState((prevState) => {
        if (prevState.progress >= 100) {
          if (this.timer) clearInterval(this.timer);
          return { progress: 100 };
        }
        return { progress: prevState.progress + 1 };
      });
    }, disclaimerTime / 100);
    setTimeout(() => {
      CEF.playSound(`${currentLang}.enteronyx`);
    }, 300);
  }

  componentWillUnmount() {
    document.removeEventListener("keyup", this.handleKeyUp, false);
    if (this.timer) clearInterval(this.timer);
  }

  handleKeyUp = (e: KeyboardEvent) => {
    if (e.key !== "Enter") return;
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
          <div style={styles.logoBackground as React.CSSProperties}>
            <img
              src={WhiteLogo}
              alt="GG Logo"
              width="100%"
              height="100%"
            />
          </div>
          <div style={styles.content}>
            <div style={styles.logo}>
              <div style={styles.logoImgWrapper}>
              
                <div style={styles.logoGlow}></div>
              </div>
              <div style={styles.logoText}>
                <span style={styles.grandText}>GG</span>
                <span style={styles.rolePlayText}>ROLE PLAY</span>
              </div>
            </div>
            {/* Modern Disclaimer Design */}
            <div style={styles.disclaimerBox}>
              <span style={styles.disclaimerIcon}>⚠️</span>
              <div style={styles.disclaimerContent}>
                <span style={styles.disclaimerTitle}>Disclaimer</span>
                <span style={styles.disclaimerText}>
                  {LangString(
                    "components.LoadScreen.index.f420b0a002087b44d448a310826527da"
                  )}
                </span>
              </div>
            </div>
            <div style={styles.progressBarContainer}>
              <div
                style={{
                  ...styles.progressBar,
                  width: `${this.state.progress}%`,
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
          {/* Optional: Add video or intro animation here if needed */}
          <div style={styles.introScreen}>
  <div style={styles.introBackground}></div>
  <div style={styles.introContent}>
        <div style={styles.ctaBox}>

    <img src={WhiteLogo} alt="Logo" style={styles.introLogo} />
      <div style={styles.ctaHeader}>
        <span style={styles.ctaMainText}>
          {LangString("components.LoadScreen.index.510edaaf8e7ddcbba063077d66e6428d")}
        </span>
      </div>
      
      <div style={styles.ctaAction}>
        <div style={styles.enterButton} className="enterButton">
          <div style={styles.enterButtonGlow} className="enterButtonGlow"></div>
          <svg style={styles.ctaIcon} className="ctaIcon" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path d="M8.38 12L10.79 14.42L15.62 9.57996" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M10.75 2.44995C11.44 1.85995 12.57 1.85995 13.27 2.44995L14.85 3.80995C15.15 4.06995 15.71 4.27995 16.11 4.27995H17.81C18.87 4.27995 19.74 5.14995 19.74 6.20995V7.90995C19.74 8.29995 19.95 8.86995 20.21 9.16995L21.57 10.7499C22.16 11.4399 22.16 12.5699 21.57 13.2699L20.21 14.8499C19.95 15.1499 19.74 15.7099 19.74 16.1099V17.8099C19.74 18.8699 18.87 19.7399 17.81 19.7399H16.11C15.72 19.7399 15.15 19.9499 14.85 20.2099L13.27 21.5699C12.58 22.1599 11.45 22.1599 10.75 21.5699L9.17 20.2099C8.87 19.9499 8.31 19.7399 7.91 19.7399H6.18C5.12 19.7399 4.25 18.8699 4.25 17.8099V16.0999C4.25 15.7099 4.04 15.1499 3.79 14.8499L2.44 13.2599C1.86 12.5699 1.86 11.4499 2.44 10.7599L3.79 9.16995C4.04 8.86995 4.25 8.30995 4.25 7.91995V6.19995C4.25 5.13995 5.12 4.26995 6.18 4.26995H7.91C8.3 4.26995 8.87 4.05995 9.17 3.79995L10.75 2.44995Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span style={styles.enterText}>ENTER</span>
        </div>
      </div>
      
      <div style={styles.ctaFooter}>
        <span style={styles.ctaSubText}>
          {LangString("components.LoadScreen.index.aece48faa69c5ace26d0dbfe8768762e")}
        </span>
      </div>
      
      <div style={styles.pulseIndicator}>
        <div style={styles.pulseRing}></div>
        <div style={styles.pulseCore}></div>
      </div>
    </div>
  </div>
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
    position: "relative" as React.CSSProperties["position"],
    overflow: "hidden", 
    backgroundImage:
      "radial-gradient(circle at 50% 50%, #222 0%, #111 100%)",
      
  },
  logoBackground: {
    position: "absolute" as React.CSSProperties["position"],
    top: "55%",
    left: "50%",
    transform: "translate(-50%, -50%) rotate(-15deg)",
    opacity: 0.05,
    zIndex: 1,
    width: "100vw",
    height: "auto",
  },
    content: {
    zIndex: 2,
    width: "80%",
    maxWidth: "600px",
    display: "flex",
    flexDirection: "column" as React.CSSProperties["flexDirection"],
    alignItems: "flex-start",
    },
    logo: {
    display: "flex",
    alignItems: "center",
    marginBottom: "2rem",
    gap: "1.5rem",
    position: "relative" as React.CSSProperties["position"],
    zIndex: 3,
    },
    logoImgWrapper: {
      position: "relative" as React.CSSProperties["position"],
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    logoImg: {
      width: "256px",
      height: "124px",
      borderRadius: "24px",
      background: "rgba(255,255,255,0.04)",
      padding: "8px",
      objectFit: "contain" as React.CSSProperties["objectFit"],
      zIndex: 2,
    },
    logoGlow: {
      position: "absolute" as React.CSSProperties["position"],
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
        borderRadius: "100px",
      opacity: 0.5,
      zIndex: 1,
      pointerEvents: "none" as React.CSSProperties["pointerEvents"],
      animation: "neon-glow 2s ease-in-out infinite alternate",
    },
    logoText: {
      display: "flex",
      flexDirection: "column" as React.CSSProperties["flexDirection"],
      alignItems: "flex-start",
      gap: "0.5rem",
      marginLeft: "1.5rem",
    },
    grandText: {
    color: "white",
    fontSize: "4rem",
    fontWeight: "bold",
    letterSpacing: "0.1rem",
    fontFamily: "Akrobat",
    textShadow:
      "0 0 16px #fff, 0 0 32px #fff, 0 0 64px #fff, 0 0 128px #fff, 0 0 256px #fff",
    filter: "brightness(2)",
    animation: "neon-glow 1.5s ease-in-out infinite alternate",
    lineHeight: 1,
    marginRight: "1rem",
    },
    rolePlayText: {
    color: "#d12a2aff",
    fontSize: "2.2rem",
    fontWeight: "bold",
    letterSpacing: "0.15rem",
    fontFamily: "Akrobat",
    marginLeft: "0.2rem",
    lineHeight: 1,
    textShadow: "0 0 8px #d12a30, 0 0 16px #fff2",
  },
    disclaimer: {
    color: "#999",
    fontSize: "1.2rem",
    fontWeight: "400",
    lineHeight: "1.5",
    marginBottom: "2rem",
    textAlign: "left" as React.CSSProperties["textAlign"],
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
    disclaimerBox: {
      background: "linear-gradient(90deg, #232526 0%, #414345 100%)",
      borderRadius: "16px",
      padding: "2rem 2.5rem",
      margin: "2.5rem 0 2rem 0",
      display: "flex",
      alignItems: "flex-start",
      boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
      borderLeft: "6px solid #d12a30",
      minHeight: "96px",
      maxWidth: "540px",
      width: "100%",
      gap: "1.5rem",
    },
    disclaimerIcon: {
      fontSize: "2.2rem",
      marginTop: "0.1rem",
      color: "#d12a30",
      flexShrink: 0,
      filter: "drop-shadow(0 0 8px #d12a30a0)",
    },
    disclaimerContent: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "center",
      gap: "0.5rem",
      width: "100%",
    },
    disclaimerTitle: {
      color: "#fff",
      fontSize: "1.25rem",
      fontWeight: 700,
      letterSpacing: "0.04em",
      marginBottom: "0.2rem",
      textShadow: "0 2px 8px #0008",
    },
    disclaimerText: {
      color: "#e0e0e0",
      fontSize: "1.08rem",
      fontWeight: 400,
      fontStyle: "italic",
      lineHeight: "1.7",
      textAlign: "left",
      textShadow: "0 1px 4px #0006",
      letterSpacing: "0.01em",
      margin: 0,
    },
  introScreen: {
    position: "fixed" as React.CSSProperties["position"],
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 4,
    overflow: "hidden",
  },
  introBackground: {
    position: "absolute" as React.CSSProperties["position"],
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0, 0, 0, 0.8)",
    zIndex: 1,
  },
  introContent: {
    position: "relative" as React.CSSProperties["position"],
    zIndex: 2,
    display: "flex",
    flexDirection: "column" as React.CSSProperties["flexDirection"],
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center" as React.CSSProperties["textAlign"],
    padding: "2rem",
    gap: "1.5rem",
  },
  introLogo: {
    width: "200px",
    height: "auto",
    objectFit: "contain" as React.CSSProperties["objectFit"],
  },
  ctaBox: {
    display: "flex",
    flexDirection: "column" as React.CSSProperties["flexDirection"],
    alignItems: "center",
    justifyContent: "center",
    gap: "2rem",
    position: "relative" as React.CSSProperties["position"],
    padding: "2rem",
    borderRadius: "24px",
    background: "linear-gradient(135deg, rgba(17, 17, 17, 0.9) 0%, rgba(33, 33, 33, 0.8) 100%)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
    minWidth: "300px",
    animation: "fadeInUp 1s ease-out 0.5s both",
  },
  ctaHeader: {
    textAlign: "center" as React.CSSProperties["textAlign"],
    marginBottom: "0.5rem",
  },
  ctaMainText: {
    color: "#fff",
    fontSize: "1.8rem",
    fontWeight: "600",
    letterSpacing: "0.03em",
    textShadow: "0 2px 8px rgba(0, 0, 0, 0.8)",
    lineHeight: "1.3",
    marginBottom: "0.5rem",
    background: "linear-gradient(135deg, #fff 0%, #e0e0e0 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  ctaAction: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "1rem 0",
  },
  enterButton: {
    position: "relative" as React.CSSProperties["position"],
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
    padding: "1.2rem 2.5rem",
    background: "linear-gradient(135deg, #d12a30 0%, #b8222a 50%, #a01e24 100%)",
    borderRadius: "16px",
    border: "2px solid rgba(255, 255, 255, 0.2)",
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: "0 4px 16px rgba(209, 42, 48, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
    animation: "buttonPulse 2s ease-in-out infinite",
    overflow: "hidden",
  },
  enterButtonGlow: {
    position: "absolute" as React.CSSProperties["position"],
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.1) 100%)",
    borderRadius: "14px",
    opacity: 0,
    transition: "opacity 0.3s ease",
    pointerEvents: "none" as React.CSSProperties["pointerEvents"],
  },
  enterText: {
    color: "#fff",
    fontSize: "1.4rem",
    fontWeight: "700",
    letterSpacing: "0.08em",
    textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)",
    fontFamily: "Akrobat",
  },
  ctaFooter: {
    textAlign: "center" as React.CSSProperties["textAlign"],
    marginTop: "0.5rem",
  },
  ctaSubText: {
    color: "rgba(255, 255, 255, 0.8)",
    fontSize: "1.1rem",
    fontWeight: "400",
    letterSpacing: "0.01em",
    textShadow: "0 1px 4px rgba(0, 0, 0, 0.6)",
    lineHeight: "1.4",
    fontStyle: "italic",
  },
  pulseIndicator: {
    position: "absolute" as React.CSSProperties["position"],
    bottom: "-10px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "20px",
    height: "20px",
  },
  pulseRing: {
    position: "absolute" as React.CSSProperties["position"],
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    borderRadius: "50%",
    border: "2px solid #d12a30",
    animation: "pulseRing 2s ease-out infinite",
  },
  pulseCore: {
    position: "absolute" as React.CSSProperties["position"],
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "#d12a30",
    boxShadow: "0 0 8px #d12a30",
    animation: "pulseCore 2s ease-out infinite",
  },
  ctaText: {
    color: "#fff",
    fontSize: "1.5rem",
    fontWeight: "500",
    letterSpacing: "0.02em",
    textShadow: "0 1px 4px rgba(0, 0, 0, 0.7)",
  },
  ctaIcon: {
    width: "32px",
    height: "32px",
    fill: "currentColor",
    filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.5))",
    transition: "transform 0.3s ease",
  },
};
