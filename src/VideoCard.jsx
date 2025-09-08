import React from 'react'
import "./VideoCard.css"

export default function VideoCard({dish}) {
  return (
    <>
       <a href={`https://www.youtube.com/watch?v=${dish.youTubeId}`}>
       <div className="box">
            {/* <video className="video" src="vid1.mov" controls></video> */}
            <img className='image' src={dish.thumbnail} alt="" />
            <div className="box-bottom">
                <img className="chanel"src={dish.thumbnail} alt="abd"/>
                <div className="title"><p style={{color: "white", fontSize:"20px"}}>{dish.title}</p><p className="dull">{dish.shortTitle}</p><p className="dull">{dish.views} views </p></div>
            </div>
        </div>
        </a>
    </>
  )
}
