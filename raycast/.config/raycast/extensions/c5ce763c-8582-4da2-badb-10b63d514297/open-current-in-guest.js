"use strict";var E=Object.create;var n=Object.defineProperty;var x=Object.getOwnPropertyDescriptor;var k=Object.getOwnPropertyNames;var v=Object.getPrototypeOf,T=Object.prototype.hasOwnProperty;var P=(e,t)=>{for(var o in t)n(e,o,{get:t[o],enumerable:!0})},d=(e,t,o,c)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of k(t))!T.call(e,r)&&r!==o&&n(e,r,{get:()=>t[r],enumerable:!(c=x(t,r))||c.enumerable});return e};var p=(e,t,o)=>(o=e!=null?E(v(e)):{},d(t||!e||!e.__esModule?n(o,"default",{value:e,enumerable:!0}):o,e)),C=e=>d(n({},"__esModule",{value:!0}),e);var G={};P(G,{default:()=>b});module.exports=C(G);var i=require("@raycast/api");var s=require("run-applescript"),a=require("@raycast/api");var O=require("@raycast/utils");var f=p(require("fs"));var l=p(require("path"));var S=require("@raycast/api"),R=()=>{if(!process.env.HOME)throw new Error("$HOME environment variable is not set.");return l.default.join(process.env.HOME,"Library")};var m=()=>l.default.join(R(),...u);var I=()=>{try{let e=m(),t=f.default.readFileSync(e,"utf-8"),o=JSON.parse(t).profile.info_cache;return o?Object.keys(o)[0]:"Default"}catch{return"Default"}};var u=["Application Support","Google","Chrome","Local State"],A=I();var w="Google Chrome not installed";var h=require("@raycast/utils");var _=async()=>{if(await a.LocalStorage.getItem("is-installed"))return;if(await(0,s.runAppleScript)(`
set isInstalled to false
try
    do shell script "osascript -e 'exists application \\"Google Chrome\\"'"
    set isInstalled to true
end try

return isInstalled`)==="false")throw new Error(w);a.LocalStorage.setItem("is-installed",!0)};async function g(e){await _(),await(0,s.runAppleScript)(`
    set link to quoted form of "${e}"
    do shell script "open -na 'Google Chrome' --args --guest " & link
  `)}async function y(){return await _(),await(0,s.runAppleScript)(`
    tell application "Google Chrome"
      try
        return URL of active tab of front window
      on error
        return ""
      end try
    end tell
  `)}async function b(){try{await(0,i.closeMainWindow)();let e=await y();if(!e||e===""){await(0,i.showHUD)("No active tab URL found to open in guest window");return}await g(e)}catch{await(0,i.showHUD)("\u274C Failed opening current tab in Guest window")}}
