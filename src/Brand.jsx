import React from 'react'
import { kitchen } from './menuData.js'

export default function Brand() {
  return <span className="brand inline-flex items-center" role="img" aria-label={kitchen.name}>
    <img className="logo-mark" src={kitchen.mark} alt=""/>
    <img className="logo-type" src={kitchen.wordmark} alt=""/>
  </span>
}
