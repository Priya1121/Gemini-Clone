import React, { useContext } from 'react'
import user from '../../assets/user.png'
import mic from '../../assets/mic.png'
import send from '../../assets/send.png'
import photo from '../../assets/photo.png'
import gemini from '../../assets/Google-gemini-icon.svg.webp'
import './Main.css'
import { Context } from '../../context/context'
const Main = ()=>{
    const {onSent,recentPrompt,
        setPrevPrompt,
        setRecentPrompt,showResult,
        setShowResult,
        loading,
        resultData,
        input,
        setInput} = useContext(Context)
    return (
        <>
        <div className='main'>
            <div className='nav'>
                <p>Gemini</p>
                <img src = {user} alt=""/>
            </div>
            <div  className='main-container'>
                {!showResult? <>
                    <div className='greet'>
                    <p><span>Hello, Dev</span></p>
                    <p><span>How can I help you ?</span></p>
                </div>
                 <div className='cards'>
                    <div className='card'>
                        <p>Suggest beautiful places to see in summer</p>
                    </div>
                    <div className='card'>
                        <p>Make a routine to crack UPSC</p>
                    </div>
                    <div className='card'>
                        <p>What is radius of earth?</p>
                    </div>
                    <div className='card'>
                        <p>How to reduce the plastic waste?</p>
                    </div>
                </div>
                </>: 
                <>
                    <div className='result'>
                        <div className='result-title'>
                            <img src={user} alt = ""/>
                             <p>{recentPrompt}</p>
                        </div>
                        <div className='result-data'>
                              <img src ={gemini} alt="" style={{width: 80, height: 80}}/>
                            {loading?
                             <div className='loader'>
                                <hr/>
                                <hr/>
                                <hr/>
                             </div>
                             :
                             <div>
                           
                            <p >{resultData}</p>
                            </div>
                            
                        }
                            
                        </div>
                       
                    </div>
                </>}
                
               

                <div className='main-bottom'>
                    <div className='serach-box'>
                        <input type = 'text' placeholder = 'Enter a prompt here' value = {input} onChange={(e)=>setInput(e.target.value)} />
                        {console.log(input)}
                        <div>
                            <img src = {photo} alt = ''/>
                             <img src = {mic} alt = ''/>
                              <img src = {send} alt = '' onClick={()=>onSent(input)}/>
                        </div>
                    </div>
                    <p className='bottom-info'>
                        Gemini can make mistake, please verify the important information
                    </p>
                </div>
            </div>
        </div>
       
        </>
    )
}
export default Main