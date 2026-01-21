import React from 'react'
import { Bookmark } from 'lucide-react'

const Card = (props) => {
    console.log(props.company)
    console.log(props.post)
    
    return (

        <div className="parent">

            <div className="card">
                <div className="top">
                    {/* <img src="https://p7.hiclipart.com/preview/261/608/1001/esewa-zone-office-bayalbas-google-play-iphone-iphone.jpg" alt="" /> */}
    
                    <img src={props.logo} alt="" />
                    <button>Save <Bookmark size={15} radius={30} /></button>
                </div>
                <div className="center">
                    {/* <h3>{props.company} <span> 10 hours ago</span></h3> */}
                    <h3>{props.company} <span> {props.datehaleko}</span></h3>
                    {/* <h2>Post</h2> this is writtenn previously */}
                    <h2>{props.post}</h2>


                    <div>
                        {/* <h4> PArt Time</h4>
                        <h4> Full Time</h4> */}
                        <h4>{props.garnetime}</h4>
                        <h4>{props.garnetime2}</h4>


                        <div className="bottom">
                            <div><div>
                                {/* <h3>NRs.10000/hr</h3>
                                <p>LAlitpur Nepal</p> */}
                                <h3>{props.paisa}</h3>
                                <p>{props.thau}</p>
                            </div></div>
                        </div>
                    </div>


                </div>
            </div>
        </div>
    )
}

export default Card
