import { createContext, useState } from "react";
import main from '../config/gemini'
export const Context = createContext();

const ContextProvider =(props)=>{

    const [input, setInput] = useState("");
    const [recentPrompt, setRecentPrompt] = useState("");
    const [prevPrompt, setPrevPrompt] = useState([]);
    const [showResult, setShowResult] = useState(false)
    const[loading, setLoading] = useState(false);
    const[resultData, setResultData] = useState("")

    const deplayPara  = (index,nextWord )=>{
            setTimeout(()=>{
                setResultData(prev=>prev+nextWord);
            }, 75*index)
    }


    const onSent = async(input)=>{
        
        setLoading(true)
        setResultData("")
        // console.log(input)
       
        setPrevPrompt(prev=>[...prev, input])
        let response ;
        if(input!==undefined){
            response = await main(input)
             setRecentPrompt(input)
        }
        else{
            setPrevPrompt(prev=>[...prev,input])
            setRecentPrompt(input)
            response = await main(input)
        }
         setShowResult(true)
           setInput("")
        // const res = await main(input)
        const  responseArray = res.split("**")
        let newArray 
        for(let i =0;i<responseArray.length;i++){
            if(i===0 || i%2!==1){
                newArray +=responseArray[i];
            }
            else{
                newArray+="<b>"+responseArray[i]+"</b>"
            }
        }
        let newResponse = newArray.split("*").join("</br>")
        let newResponseArray = newResponse.split(" ");
        for (let i=0; i<newResponseArray.length;i++){
            const nextWord = newResponseArray[i];
            deplayPara(i,nextWord+" ")
        }
        setResultData(newArray)
       
        setLoading(false)
      
    }
    // onSent("what is actual value of radius of earth ")
    const contextValue = {
        prevPrompt,
        setPrevPrompt,
        onSent,
        setRecentPrompt,
        recentPrompt,showResult,
        setShowResult,
        loading,
        resultData,
        input,
        setInput
    }

    return (
        <Context.Provider value = {contextValue}>
            {props.children}
        </Context.Provider>
    )
}

export default ContextProvider