import React, { useContext, useState } from 'react'
import './Sidebar.css'
import menu from '../../assets/menu.png'
import post from '../../assets/chat.png'
import msg from '../../assets/recently.png'
import help from '../../assets/question.png'
import history_icon from '../../assets/history.png'
import setting_icon from '../../assets/setting.png'
import { Context } from '../../context/context'
const Sidebar = () => {

    const [isOpen, setIsOpen] = useState(false)
    const {onSent,prevPrompt, setRecentPrompt} = useContext(Context)
    const loadPrompt = async(prompt)=>{
        setRecentPrompt(prompt)
        await onSent(prompt)
    }
    
    const handleClick = () => {
        setIsOpen(!isOpen)
    }
    return (
        <>
            <div>
                <div className='top' onClick={handleClick}>
                    <img src={menu} alt='' />
                    <div className='new-chat'>
                        <img src={post} alt='new-chat' />
                        {isOpen ?   
                    <div className='sidebar'>
                       <p>New chat </p>
                    
                    <div className='recent'>
                        <p className='recent-title'>Recent</p>
                        {prevPrompt.map((item,index)=>{
                            return (
                                 <div onClick={()=>loadPrompt(item)} key={index} className='recent-entry'>
                            <img src= {msg} alt=''/>
                            <p >{item}.</p>

                        </div>
                            )
                        })}
                       
                    </div>
                
                <div className='bottom'>
                    <div className='bottom-item recent-entry'>
                        <img src ={help} alt=''/>
                        <p>Help</p>

                    </div>
                     <div className='bottom-item recent-entry'>
                        <img src ={history_icon} alt=''/>
                        <p>Activity</p>

                    </div>
                     <div className='bottom-item recent-entry'>
                        <img src ={setting_icon} alt=''/>
                        <p>Settings</p>

                    </div>
                </div>
                  </div> : null}

                    </div>
                </div>
                </div>

            </>
            )
}

            export default Sidebar