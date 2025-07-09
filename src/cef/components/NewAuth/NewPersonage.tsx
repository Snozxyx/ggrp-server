import { LangString, currentLang } from "../../modules/lang";
import React from "react";
import "./assets/pers.less";
import paysvg from "./assets/pers_pay.svg";
import newsvg from "./assets/pers_new.svg";

import persinfo from "./assets/pers_info.webp";
import line_bg1 from "./assets/line_bg1.png";
import line_bg2 from "./assets/line_bg2.png";
import line_bg3 from "./assets/line_bg3.png";

import line_1 from "./assets/line_1.png";
import line_2 from "./assets/line_2.png";
import line_3 from "./assets/line_3.webp";
import { CustomEvent } from "../../modules/custom.event";
import { CEF } from "../../modules/CEF";
import { personageLoginData } from "../../../shared/login.state";
import { systemUtil } from "../../../shared/system";
import { DONATE_SLOT_PERSONAGE_COST } from "../../../shared/economy";

import exitsvg from "./../IdCard/assets/exit.svg";
import check from "./../ClothShop/assets/check.svg";
import { fractionCfg } from "../../modules/fractions";

const Line = [
  {
    name: LangString( // 🈶 "Slippery Slope"
      "components.NewAuth.NewPersonage.950d11c739373c61e78de04420c1d576"
    ),
    text: LangString( // 🈶 "Living honestly by the laws of others is not for everyone. Why live that way when you can make your own laws? If these words resonate with you, then this path is right for you. Play as a resident of a poor neighborhood where the law is the street. Meet criminal bosses, start from the bottom and climb to the top of the underworld, leading your gang and controlling territories."
      "components.NewAuth.NewPersonage.b56abdf886c9fe27b89e88937c3a5793"
    ),
    bg: line_bg1,
    img: line_1,
  },
  {
    name: LangString( // 🈶 "The American Dream"
      "components.NewAuth.NewPersonage.f5cbb9d64194940753634385242d419c"
    ),
    text: LangString( // 🈶 "Do you respect honest work and want to achieve everything yourself? Then the American Dream is for you. Do a good job with your efforts and lead your life independently. Work made a man out of a monkey, don`t forget that. So if you are ready to face life`s challenges and fulfill your dreams, following the law, you can climb to the top of the government or other state structures."
      "components.NewAuth.NewPersonage.a8616891d1b502371ba33bcd73fdf62f"
    ),
    bg: line_bg2,
    img: line_2,
  },
  {
    name: LangString( // 🈶 "You can`t stop living the good life"
      "components.NewAuth.NewPersonage.9f5077e0260c993f65c305eeb5c91b49"
    ),
    text: LangString( // 🈶 "There are so many moments in life when you want to try something. And since we only have one, it`s not worth waiting. That`s why clubs, entertainment, and fast speeds are made for you. But everything has its price and during another trip you lost everything. If you think your success was no accident and you want your former life back with expensive cars and the best companies, with branded clothes and all the trappings, then go from the bottom rung of the ladder to the top of Olympus."
      "components.NewAuth.NewPersonage.b043a7a36700e4d352b0f9466ded3b0a"
    ),
    bg: line_bg3,
    img: line_3,
  },
];

const PERS_MONEY = -1, //слот за рубли
  PERS_FREE = 0; //свободный слот

const SELECT_PERS = 1,
  INFO_LINE = 2,
  SELECT_LINE = 3;

type GetData = {
  page: number;
  show: boolean;
  page_loading: number;
  data: personageLoginData[];
  accept_line: number;
  error: { id: number; text: string };
  selected: number;
};

export default class NewPersonage extends React.Component<
  { data: personageLoginData[]; donate: number },
  GetData
> {
  constructor(props: any) {
    super(props);
    this.state = {
      page: SELECT_PERS,
      show: true,
      page_loading: 0,
      accept_line: -1,
      data: this.props.data ? this.props.data : [], //[{id:1,name:"test name", money: 111}],
      error: {
        id: 0,
        text: LangString( // 🈶 "Authorization error"
          "components.NewAuth.NewPersonage.0c4347f879ee05c83c5b721d52277146"
        ),
      },
      selected: 0,
    };
  }
  selectPers = (id: number) => {
    // выбор персонажа
    if (this.state.selected) return;
    this.setState({ selected: this.state.selected + 1 }, () => {
      if (this.state.selected)
        setTimeout(() => {
          this.setState({ selected: this.state.selected - 1 });
        }, 2000);
      CustomEvent.callServer("cef:user:select", id).then((res) => {
        if (!res) {
          this.setState({
            ...this.state,
            page_loading: 0,
            selected: this.state.selected - 1,
          });
          setTimeout(() => this.setState({ ...this.state, show: false }), 1000);
        } else {
          this.setState({
            ...this.state,
            error: { id, text: res },
            selected: this.state.selected - 1,
          });
          //                CEF.alert.setAlert('error', res);
        }
      });
    });
  };
  createPers = () => {
    this.setState({ ...this.state, page_loading: -1 });
    setTimeout(() => {
      this.setState({
        ...this.state,
        page: INFO_LINE,
        page_loading: INFO_LINE,
      });
    }, 1000);
  };
  editPers = (id: number) => {
    // Изменить персонажа
  };
  delPers = (id: number) => {
    // удалить персонажа
  };
  buyPers = () => {
    // Купить слот персонажа
  };
  acceptLine = (line: number) => {
    this.setState({ ...this.state, accept_line: line });
  };
  selectLine = (line: number) => {
    //Выбор сюжетной линии ( 0 - 2 )
    CustomEvent.callServer("cef:user:create", false, line).then((status) => {
      if (!status) return;
      this.setState({ ...this.state, page_loading: 0 });
      setTimeout(() => {
        this.setState({ ...this.state, show: false });
      }, 1000);
    });
  };
  prev_selectLine = () => {
    this.setState({ ...this.state, page_loading: -1 });
    setTimeout(() => {
      CEF.playSound(`${currentLang}.questonyx`);
      this.setState({
        ...this.state,
        page: SELECT_LINE,
        page_loading: SELECT_LINE,
      });
    }, 1000);
  };

  componentDidMount = () => {
    this.setState({ ...this.state, page_loading: SELECT_PERS });
  };
  render() {
    if (this.state.show === false) return null;
    return (
      <div
        className={`newpers_main ${
          this.state.page_loading < 0 ? "newpers_black" : ""
        }`}
      >
        {persComponent(
          this.state,
          this.state.data,
          this.acceptLine,
          this.selectPers,
          this.buyPers,
          this.editPers,
          this.delPers,
          this.createPers,
          this.prev_selectLine,
          this.selectLine,
          this.props.donate
        )}
      </div>
    );
  }
}

const persComponent = (
  state: GetData,
  characters: personageLoginData[],
  acceptLine: (id: number) => void,
  selectPers: (id: number) => void,
  buyPers: () => void,
  editPers: (id: number) => void,
  delPers: (id: number) => void,
  createPers: () => void,
  prev_selectLine: () => void,
  selectLine: (line: number) => void,
  donate: number
) => {
  if (characters.length == 0)
    characters.push({ id: PERS_FREE }, { id: PERS_FREE }, { id: PERS_MONEY });
  else if (characters.length == 1)
    characters.push({ id: PERS_FREE }, { id: PERS_MONEY });
  else if (characters.length == 2) characters.push({ id: PERS_MONEY });

  switch (state.page) {
    case SELECT_PERS: {
      return (
        <>
          <div className="newpers_blur_test" />
          <div className="newpers_grid" />
          <div
            className={`newpers_block ${state.page_loading > 0 ? "show" : ""}`}
          >
            <div className="newpers_sinfo">
              <h3>
                {LangString( // 🈶 "Choose"
                  "components.NewAuth.NewPersonage.f52fb84454710cb865077fde9f21e9a8"
                )}
              </h3>
              <h3>
                {LangString( // 🈶 "Character"
                  "components.NewAuth.NewPersonage.c4caaab8381f08d32cd2bdd96f17f95f"
                )}
              </h3>
            </div>
            {characters.map((data: personageLoginData, index: number) => (
              <div
                key={index}
                className={
                  data.id != 0 ? "newpers_box" : "newpers_box newpers_new"
                }
              >
                {persBox(
                  data,
                  selectPers,
                  buyPers,
                  editPers,
                  delPers,
                  createPers,
                  donate,
                  state.error
                )}
              </div>
            ))}
          </div>
        </>
      );
    }
    case INFO_LINE: {
      return (
        <>
          <div className="newpers_blur_test" />
          <div className="newpers_grid" />
          <div
            className={`newpers_create_info newpers_block ${
              state.page_loading > 0 ? "show" : ""
            }`}
          >
            <img src={persinfo} />
            <div className="newpers_info">
              <h1>
                {LangString( // 🈶 "Most"
                  "components.NewAuth.NewPersonage.02c10290b5d1727b17e6d6e9e521552d"
                )}
              </h1>
              <br />
              <h1>
                {LangString( // 🈶 "are responsible..."
                  "components.NewAuth.NewPersonage.e73943f971518e21723c98475f2f0b8c"
                )}
              </h1>
              <h2>
                {LangString( // 🈶 "Select a storyline"
                  "components.NewAuth.NewPersonage.9fcba7f6b44538ab6b9d7bffac0204f7"
                )}
              </h2>
              <p>
                {LangString( // 🈶 "You must now choose one of three storylines."
                  "components.NewAuth.NewPersonage.d060f9f93a2b2d22877c8e05a53558b2"
                )}
              </p>
              <p>
                {LangString( // 🈶 "You define your role, your actions will intersect with your prominent personality traits."
                  "components.NewAuth.NewPersonage.2da20e5fdb1a23c0270349a22047874b"
                )}
              </p>
              <div>
                <p>
                  {LangString( // 🈶 "Good luck with the game!"
                    "components.NewAuth.NewPersonage.b812123198ab2732aa7a11e37d08f8f0"
                  )}
                </p>
                <div onClick={prev_selectLine}>
                  {LangString( // 🈶 "Thank you, I understand."
                    "components.NewAuth.NewPersonage.cb44c821a5d584c6c8db79b1bbbbe788"
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      );
    }
    case SELECT_LINE: {
      return (
        <>
          <div
            className={`newpers_black ${state.page_loading > 0 ? "show" : ""}`}
          />
          <div className="newpers_grid" style={{ opacity: "0.2" }} />
          <div
            className={`newpers_line ${state.page_loading > 0 ? "show" : ""}`}
          >
            {Line.map((data, index: number) => ( // 🈶 "Attention: For experienced users only"
              <div
                key={index}
                className="line_box"
                style={{ backgroundImage: `url(${data.bg})` }}
              >
                <div className="line_img">
                  <img src={data.img} />
                </div>
                <h1>{data.name}</h1>
                <p>{data.text}</p>
                {index === 2 ? (
                  <div className="newpers_free">
                    <p>
                      {LangString( // 🈶 "Attention: For experienced users only"
                        "components.NewAuth.NewPersonage.3da5531460fb5d99d2eb7dd3804179a0"
                      )}
                    </p>
                    <p style={{ fontWeight: "normal" }}>
                      {LangString( // 🈶 "With this choice, you have no story quests"
                        "components.NewAuth.NewPersonage.feead7f33a213fffe6aa3dbb14901fe1"
                      )}
                    </p>
                  </div>
                ) : null}
                <div className="line_key" onClick={() => acceptLine(index)}>
                  {LangString( // 🈶 "Select"
                    "components.NewAuth.NewPersonage.b539334011f9c8a4843c5260669cc4f6"
                  )}
                </div>
              </div>
            ))}
          </div>
          {state.accept_line >= 0 ? (
            <div className="newpers_modal_select">
              <div className="newpers_modal_box">
                <h1>
                  {LangString( // 🈶 "You have chosen a storyline"
                    "components.NewAuth.NewPersonage.632ca4d1b2a40be250f02001211c0e77"
                  )}
                </h1>
                <h1>"{Line[state.accept_line].name}"</h1>
                <p>
                  {LangString( // 🈶 "Are you sure?"
                    "components.NewAuth.NewPersonage.46b00c1b0c2b34fdf8f1d1390303bfbb"
                  )}
                </p>
                <div className="newpers_modal_keys">
                  <div
                    className="newpers_modal_key"
                    onClick={() => selectLine(state.accept_line)}
                  >
                    <img src={check} alt={""} />
                    {LangString( // 🈶 "Select"
                      "components.NewAuth.NewPersonage.78df1c54e90b5d7e2ef6ac9912f95ad8"
                    )}
                  </div>
                  <div
                    className="newpers_modal_key np_k_cncl"
                    onClick={() => acceptLine(-1)}
                  >
                    <img src={exitsvg} alt={""} />
                    {LangString( // 🈶 "Cancel"
                      "components.NewAuth.NewPersonage.e93468143a449b6b5c5cc36fd6d4fec7"
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </>
      );
    }
    default:
      return null;
  }
};

const persBox = (
  data: personageLoginData,
  selectPers: (id: number) => void,
  buyPers: () => void,
  editPers: (id: number) => void,
  delPers: (id: number) => void,
  createPers: () => void,
  donate: number,
  error: { id: number; text: string }
) => {
  switch (data.id) {
    case PERS_MONEY: {
      // Платный
      return (
        <div className="newpers_paybox">
          <img src={paysvg} />
          <h1>
            {LangString( // 🈶 "Unlock"
              "components.NewAuth.NewPersonage.939b0b82ac68ffcbbae08ff7041382bc"
            )}
          </h1>
          <p>
            {LangString( // 🈶 "to create a third character"
              "components.NewAuth.NewPersonage.cb3de9cd61e4ab10734aa873d82e83fa"
            )}
          </p>
          <div
            className="newpers_paykey"
            onClick={(e) => {
              e.preventDefault();
              if (donate < DONATE_SLOT_PERSONAGE_COST) return;
              createPers();
            }}
          >
            <p
              style={{
                opacity: donate >= DONATE_SLOT_PERSONAGE_COST ? 1 : 0.5,
              }}
            >
              {donate >= DONATE_SLOT_PERSONAGE_COST
                ? LangString( // 🈶 "unlock"
                    "components.NewAuth.NewPersonage.52e5471929ba8709850ad49aa45d3cc4"
                  )
                : LangString( // 🈶 "not enough coins"
                    "components.NewAuth.NewPersonage.73b650124f2e769876e455673c29bde9"
                  )}
            </p>
          </div>
          <h2>
            {systemUtil.numberFormat(DONATE_SLOT_PERSONAGE_COST)}{" "}
            {LangString( // 🈶 "$."
              "components.NewAuth.NewPersonage.b40b64fd967903b3faeb701d34ea1454"
            )}
          </h2>
        </div>
      );
    }
    case PERS_FREE: {
      //пустой
      return (
        <div className="newpers_newbox" onClick={() => createPers()}>
          <img src={newsvg} />
          <p>
            {LangString( // 🈶 "Create"
              "components.NewAuth.NewPersonage.37173157d861d13faeb6f46e3d9ea67a"
            )}
          </p>
          <p>
            {LangString( // 🈶 "a new character"
              "components.NewAuth.NewPersonage.bc2266c151a3245a36906c931c813044"
            )}
          </p>
        </div>
      );
    }
    default: {
      // Активный
      return (
        <div className="newpers_usebox">
          <div className="newpers_name">
            <h1>{data.name.replace(" ", "\n")}</h1>
            <div>
              <h1>{data.level}</h1>
              <p>
                {LangString( // 🈶 "Level"
                  "components.NewAuth.NewPersonage.52b83241a00b3f3074c435cf56333da5"
                )}
              </p>
            </div>
          </div>
          <div className="newpers_org">
            <h1>
              {data.fraction && data.rank
                ? `${fractionCfg.getFractionName(
                    data.fraction
                  )} ${fractionCfg.getRankName(data.fraction, data.rank)}`
                : ""}
            </h1>
          </div>
          <div className="newpers_money">
            ${data.money.toString().replace(/(\d)(?=(\d{3})+(\D|$))/g, "$1 ")}
          </div>
          <div className="newpers_keys">
            <div className="newpers_select" onClick={() => selectPers(data.id)}>
              {LangString( // 🈶 "Select"
                "components.NewAuth.NewPersonage.bbdb96e66fe7fac07c97d70fe8571b4e"
              )}
            </div>
            {/* <div onClick={() => editPers(data.id)}><img src={editsvg} /></div>
                    <div onClick={() => delPers(data.id)}><img src={delsvg} /></div> */}
          </div>
          {error.id === data.id ? (
            <div className="newpers_err">
              <p>{error.text}</p>
            </div>
          ) : null}
        </div>
      );
    }
  }
};
