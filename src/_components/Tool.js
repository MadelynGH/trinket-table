"use client"
import { useState, useRef, useEffect } from "react";

function Action(type) {
    if (type == "Alert") {
        return new Alert();
    } else if (type == "ConsoleLog") {
        return new ConsoleLog();
    }
}

class Alert {
    constructor(message="hi") {
        this.type = ["Alert", "option"];
        this.message = [message, "text"];
        this.function = () => alert(message);

        this.refreshed = () => {
            return () => alert(this.message[0]);
        }
    }
}

class ConsoleLog {
    constructor(message="hi") {
        this.type = ["ConsoleLog", "option"];
        this.message = [message, "text"];
        this.function = () => console.log(message);

        this.refreshed = () => {
            return () => console.log(this.message[0]);
        }
    }
}

class ButtonInfo {
    constructor(text="Click", action=new Alert()) {
        this.text = [text, "text"];
        this.action = [action, "object"];
        this.item = <button onClick={action.function}>{text}</button>;
        
        this.refreshed = () => {
            return <button onClick={this.action[0].function}>{this.text[0]}</button>;
        };
    }
};

export default function Tool() {
    const [trinkets, updateTrinkets] = useState([
        {
            name: "Button 1",
            info: new ButtonInfo()
        }
    ]);

    /*
        anatomy of a trinket:
        {
            name: "string",
            type: "string",
            info: {
                [varies]
            }
        }
    */

    function Trinket({ id }) {
        const [editPopup, toggleEditPopup] = useState(false);
        // const latestStateAction = useRef("Alert");
        // const [stateAction, updateStateAction] = useState("Alert");

        const actions = ["Alert", "ConsoleLog"];

        // useEffect(() => {
        //     if (stateAction != latestStateAction.current) {
        //         let tempTrinkets = trinkets.slice();
        //         tempTrinkets[id].info.action[0] = Action(stateAction);
        //         updateTrinkets(tempTrinkets);
        //         latestStateAction.current = stateAction;
        //     }
        // }, [stateAction]);

        function mapAttributes(obj, updateObj) {
            return (
                Object.keys(obj).map((key, n) => (
                    key != "item" ?
                        <div key={n}>
                            {obj[key][1] == "text" ?
                                <input type="text" value={obj[key][0]} onChange={e => {
                                    let tempObj = {...obj};
                                    tempObj[key][0] = e.target.value;
                                    updateObj(tempObj);
                                }} />
                            : (key == "action" && Object.keys(obj).includes("item") ?
                                <select name="actionName" value={obj[key][0].type[0]} onChange={e => {
                                    let tempObj = {...obj};
                                    tempObj[key][0] = Action(e.target.value);
                                    updateObj(tempObj);
                                }}>
                                    {actions.map((i, n) => <option value={i} key={n}>{i}</option>)}
                                </select>
                            : null)}
                            {(obj[key][1] == "object" ?
                                mapAttributes(obj[key][0], val => {
                                    let tempObj = {...obj};
                                    tempObj[key][0] = val;
                                    tempObj[key][0].function = tempObj[key][0].refreshed();
                                    updateObj(tempObj);
                                })
                            : null)}
                        </div>
                    : null
                ))
            );
        }

        function TrinketPopup() {
            const [tempTrinkets, updateTempTrinkets] = useState(trinkets.slice());

            return (
                <div style={{
                    backgroundColor: "#00000030",
                    position: "fixed",
                    width: "100vw",
                    height: "100vh",
                    top: 0,
                    left: 0
                }}>
                    <div style={{
                        backgroundColor: "white",
                        padding: "20px",
                        borderRadius: "20px",
                        width: "fit-content",
                        marginTop: "40vh",
                        marginLeft: "auto",
                        marginRight: "auto"
                    }}>
                        <h2>Edit Info</h2>
                        <input type="text" value={tempTrinkets[id].name} onChange={e => {
                            let tempTempTrinkets = tempTrinkets.slice();
                            tempTempTrinkets[id].name = e.target.value;
                            updateTempTrinkets(tempTempTrinkets);
                        }} />
                        {mapAttributes(tempTrinkets[id].info, val => {
                            let tempTempTrinkets = tempTrinkets.slice();
                            tempTempTrinkets[id].info = val;
                            tempTempTrinkets[id].info.item = tempTempTrinkets[id].info.refreshed();
                            updateTempTrinkets(tempTempTrinkets);
                        })}
                        <button onClick={() => {
                            updateTrinkets(tempTrinkets);
                            toggleEditPopup(false);
                        }}>Save</button>
                    </div>
                </div>
            );
        }

        return (
            <div style={{
                boxShadow: "0px 0px 10px 5px lightgray",
                width: "200px",
                height: "200px",
                boxSizing: "border-box",
                padding: "20px",
                borderRadius: "20px"
            }}>
                <p><b>{trinkets[id].name}</b></p>

                <button onClick={() => toggleEditPopup(true)}>✎ Edit</button>
                <br />
                <br />

                {trinkets[id].info.item}

                {editPopup ? <TrinketPopup /> : null}
            </div>
        );
    }

    return (
        <>
            <div style={{
                display: "flex",
                flexFlow: "row wrap",
                justifyContent: "center"
            }}>
                {trinkets.map((i, n) => <Trinket id={n} trinkets={trinkets} updateTrinkets={updateTrinkets} key={n} />)}
            </div>
        </>
    );
}