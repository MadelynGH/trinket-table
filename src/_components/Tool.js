"use client"
import { useState, useRef, useEffect } from "react";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
    weight: ["400", "500"],
    subsets: ["latin"]
});

function Trinket({ id, trinkets, updateTrinkets, actions, variables, updateVariables, Item, Alert, ConsoleLog, Action }) {
    const [editPopup, toggleEditPopup] = useState(false);

    function mapAttributes(obj, updateObj) {
        return (
            Object.keys(obj).map((key, n) => (
                key != "item" && key != "value" && key != "type" ?
                    <div key={n}>
                        {obj[key][1] == "text" || obj[key][1] == "readonly" ?
                            <>
                                {/* {Object.keys(variables).map((key) => variables[key].current != null ?
                                    <input type="radio" checked={obj[key][0] == key} />
                                : null)} */}
                                <input type="text" value={obj[key][0]} onChange={e => {
                                    let tempObj = {...obj};
                                    tempObj[key][0] = e.target.value;
                                    updateObj(tempObj);
                                }} readOnly={obj[key][1] == "readonly"} className={montserrat.className} />
                            </>
                        : (key == "action" && !Object.keys(obj).includes("function") ?
                            <select name="actionName" value={obj[key][0].type[0]} onChange={e => {
                                let tempObj = {...obj};
                                tempObj[key][0] = Action(e.target.value);
                                updateObj(tempObj);
                            }} className={montserrat.className}>
                                {actions.map((i, n) => <option value={i} key={n} className={montserrat.className}>{i}</option>)}
                            </select>
                        : null)}
                        {(obj[key][1] == "object" ?
                            mapAttributes(obj[key][0], val => {
                                let tempObj = {...obj};
                                tempObj[key][0] = val;
                                if (tempObj[key][0].function != undefined) {
                                    tempObj[key][0].function = tempObj[key][0].refreshed();
                                }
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
                left: 0,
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
                    <h2>Edit</h2>
                    <input type="text" value={tempTrinkets[id].name} onChange={e => {
                        let tempTempTrinkets = tempTrinkets.slice();
                        tempTempTrinkets[id].name = e.target.value;
                        updateTempTrinkets(tempTempTrinkets);
                    }} className={montserrat.className} />
                    {mapAttributes(tempTrinkets[id].info, val => {
                        let tempTempTrinkets = tempTrinkets.slice();
                        tempTempTrinkets[id].info = val;
                        // tempTempTrinkets[id].info.item = tempTempTrinkets[id].info.refreshed();
                        updateTempTrinkets(tempTempTrinkets);
                    })}
                    <button onClick={() => {
                        updateTrinkets(tempTrinkets);
                        toggleEditPopup(false);
                    }} className={montserrat.className}>Save</button>
                </div>
            </div>
        );
    }

    return (
        <div style={{
            boxShadow: "0px 0px 10px 5px #00315c20",
            width: "200px",
            boxSizing: "border-box",
            padding: "20px",
            borderRadius: "20px",
            margin: "20px"
        }}>
            <div>
                <p style={{
                    marginBottom: "5px"
                }}><b>{trinkets[id].name}</b></p>

                <button onClick={() => toggleEditPopup(true)} style={{
                    background: "none",
                    border: "none",
                    borderBottom: "1px solid #00315c",
                    padding: 0,
                    color: "#00315c",
                    fontSize: "1em",
                    boxShadow: "none",
                    borderRadius: 0,
                }} className={montserrat.className}>✎ Edit</button>
            </div>
            <hr style={{
                margin: "20px"
            }} />

            {trinkets[id].info.type == "Button" ?
                <button onClick={trinkets[id].info.action[0].function} className={montserrat.className}>{trinkets[id].info.text[0]}</button>
            : (trinkets[id].info.type == "Input" ?
                <input type="text" value={variables[id]} onChange={e => {
                    let tempVariables = variables.slice();
                    tempVariables[id] = e.target.value;
                    updateVariables(tempVariables);
                }} className={montserrat.className} />
            : null)}

            {editPopup ? <TrinketPopup /> : null}
        </div>
    );
}

export default function Tool() {
    const [trinkets, updateTrinkets] = useState([]);
    const [addOptionsOpen, toggleAddOptions] = useState(false);
    const actions = ["Alert", "ConsoleLog"];
    const itemTypes = ["Button", "Input"];
    const [variables, updateVariables] = useState(new Array(25).fill(null));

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

    function Item(type) {
        if (type == "Button") {
            return new ButtonInfo();
        } else if (type == "Input") {
            let id = trinkets.length;
            return new InputInfo(id);
        }
    }

    class ButtonInfo {
        constructor(text="Click", action=new Alert()) {
            this.type = "Button";
            this.text = [text, "text"];
            this.action = [action, "object"];
            // this.item = <button onClick={action.function}>{text}</button>;
            
            // this.refreshed = () => {
            //     return <button onClick={this.action[0].function}>{this.text[0]}</button>;
            // };
        }
    };

    class InputInfo {
        constructor(id) {
            this.type = "Input";
            this.id = id;
            
            let tempVariables = variables.slice();
            tempVariables[id] = "";
            updateVariables(tempVariables);
            
            // this.item = <input type="text" ref={variables[id]} />;
        }
    }

    class Alert {
        constructor(message="Hello!") {
            this.type = ["Alert", "option"];
            this.message = [message, "text"];
            this.function = () => alert(message);

            this.refreshed = () => {
                return () => alert(this.message[0]);
            }
        }
    }

    class ConsoleLog {
        constructor(message="Hello!") {
            this.type = ["ConsoleLog", "option"];
            this.message = [message, "text"];
            this.function = () => console.log(message);

            this.refreshed = () => {
                return () => console.log(this.message[0]);
            }
        }
    }

    function Action(type) {
        if (type == "Alert") {
            return new Alert();
        } else if (type == "ConsoleLog") {
            return new ConsoleLog();
        }
    }

    return (
        <>
            <div style={{
                display: "flex",
                flexFlow: "row wrap",
                justifyContent: "center"
            }}>
                {trinkets.map((i, n) => <Trinket id={n} Alert={Alert} ConsoleLog={ConsoleLog} Action={Action} Item={Item} trinkets={trinkets} updateTrinkets={updateTrinkets} actions={actions} variables={variables} updateVariables={updateVariables} key={n} />)}
                <div style={{
                    boxSizing: "border-box",
                    height: "200px",
                    alignSelf: "stretch",
                }}>
                    <button style={{
                        margin: "20px",
                        fontSize: "100px",
                        height: "100%"
                    }} onClick={() => {
                        toggleAddOptions(!addOptionsOpen);
                    }} title="New Trinket" className={montserrat.className}>+</button>
                    <div style={{
                        transform: addOptionsOpen ? "none" : "scaleY(0)",
                        transformOrigin: "top center",
                        transitionDuration: "0.5s"
                    }}>
                        {itemTypes.map((i, n) => <button key={n} onClick={() => {
                            if (trinkets.length < 25) {
                                let tempTrinkets = trinkets.slice();
                                tempTrinkets.push({
                                    name: "(" + trinkets.length + ") " + i,
                                    info: Item(i)
                                });
                                updateTrinkets(tempTrinkets);
                                toggleAddOptions(false);
                            } else {
                                alert("Sorry, you've reached the trinket limit (25)!")
                            }
                        }} style={{
                            margin: "10px"
                        }} className={montserrat.className}>{i}</button>)}
                    </div>
                </div>
            </div>
        </>
    );
}