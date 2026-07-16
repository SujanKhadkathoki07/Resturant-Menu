import React from 'react'
import Background from '../../assets/Background.png'

const four = () => {
  return (
    <>
      <div>
        <h1>We Offer People The Service They Want</h1>
        <div
          style={{
             backgroundImage: `url(${Background})`,
          }}
          className="m-auto h-96">

        </div>
      </div>
    </>
  )
}

export default four
