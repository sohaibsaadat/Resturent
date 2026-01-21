import React, { useState } from 'react'

const Btn = ({bgClr,txtClr,text}) => {

  return (
    <div className= {`${bgClr} ${txtClr} rounded-tr-2xl rounded-bl-2xl s hover:rounded-br-2xl hover:rounded-tl-2xl transition-all duration-300  cursor-pointer w-fit py-3 px-8`}>
        {text}
    </div>
  )
}

export default Btn
