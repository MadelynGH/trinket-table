"use client"
import { useState, useRef, useEffect } from "react";

class Action {
    static types = ["Alert", "ConsoleLog"];

    constructor(type) {
        if (type == "Alert") {
            return new Alert();
        } else if (type == "ConsoleLog") {
            return new ConsoleLog();
        }
    }
}

class Alert {
    constructor(message="hi") {
        this.type = ["Alert", "option"];
        this.message = [message, "text"];
        this.action = () => alert(message);
    }
}

class ConsoleLog {
    constructor(message="hi") {
        this.type = ["ConsoleLog", "option"];
        this.message = [message, "text"];
        this.action = () => console.log(message);
    }
}

class ButtonInfo {
    constructor(text, action) {
        this.text = [text, "text"];
        this.action = [action.action, "object"];
        this.item = <button onClick={action.action}>{text}</button>;
        this.updateItem = () => {
            this.item = <button onClick={this.action[0]}>{this.text[0]}</button>;
        };
    }
};

function Trinket({ id, trinkets, updateTrinkets }) {
    const [editPopup, toggleEditPopup] = useState(false);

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
                        : null}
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
                        tempTempTrinkets[id].info.updateItem();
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

export default function Tool() {
    const [trinkets, updateTrinkets] = useState([
        {
            name: "Button 1",
            info: new ButtonInfo("Click", new Action("Alert"))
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