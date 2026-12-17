"use strict";var _=Object.create;var i=Object.defineProperty;var g=Object.getOwnPropertyDescriptor;var y=Object.getOwnPropertyNames;var b=Object.getPrototypeOf,E=Object.prototype.hasOwnProperty;var x=(e,t)=>{for(var o in t)i(e,o,{get:t[o],enumerable:!0})},l=(e,t,o,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of y(t))!E.call(e,r)&&r!==o&&i(e,r,{get:()=>t[r],enumerable:!(s=g(t,r))||s.enumerable});return e};var c=(e,t,o)=>(o=e!=null?_(b(e)):{},l(t||!e||!e.__esModule?i(o,"default",{value:e,enumerable:!0}):o,e)),k=e=>l(i({},"__esModule",{value:!0}),e);var R={};x(R,{default:()=>S});module.exports=k(R);var a=require("run-applescript"),u=require("@raycast/api");var v=require("@raycast/utils");var m=c(require("fs"));var n=c(require("path"));var T=require("@raycast/api"),O=()=>{if(!process.env.HOME)throw new Error("$HOME environment variable is not set.");return n.default.join(process.env.HOME,"Library")};var d=()=>n.default.join(O(),...p);var C=()=>{try{let e=d(),t=m.default.readFileSync(e,"utf-8"),o=JSON.parse(t).profile.info_cache;return o?Object.keys(o)[0]:"Default"}catch{return"Default"}};var p=["Application Support","Google","Chrome","Local State"],P=C();var f=require("@raycast/utils");async function w(){await(0,a.runAppleScript)(`
    tell application "Google Chrome"
      make new tab at end of tabs of window 1
      activate
    end tell
    return true
  `)}async function h(e){await(0,a.runAppleScript)(`
    tell application "Google Chrome"
      activate
      open location "${e}"
    end tell
    return true
  `)}async function S(e){return e.website?(await h(e.website),`Opening new tab to ${e.website}`):(await w(),"Opening new tab")}
