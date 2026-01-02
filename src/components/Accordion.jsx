import { useEffect, useState } from "react";
import faq from "../Api/faq.json"
import { FAQ } from "./UI/FAQ";

export const Accordion = () => {
    const [data, setData] = useState([]);
    const [click , setClick] = useState(false);
    
    useEffect(() => {
        setData(faq);
    },[]);

    const handleButton = (id) => {
        setClick((prevID) => (prevID === id ? false : id));
    };
    return (
    <>
    <h1>The Accordion</h1>
    <ul className="section-accordion">
        {
            data.map((curElem)=> {
                return <FAQ 
                key={curElem.id} 
                curData={curElem} 
                isActive={click === curElem.id} 
                onToggle= {() => handleButton(curElem.id)}
                />
            })
        }
    </ul>
    </>
    )
};