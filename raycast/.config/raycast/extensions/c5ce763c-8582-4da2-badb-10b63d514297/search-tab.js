"use strict";var _e=Object.create;var x=Object.defineProperty;var Te=Object.getOwnPropertyDescriptor;var Ee=Object.getOwnPropertyNames;var ve=Object.getPrototypeOf,ke=Object.prototype.hasOwnProperty;var Ce=(e,o)=>{for(var t in o)x(e,t,{get:o[t],enumerable:!0})},K=(e,o,t,n)=>{if(o&&typeof o=="object"||typeof o=="function")for(let i of Ee(o))!ke.call(e,i)&&i!==t&&x(e,i,{get:()=>o[i],enumerable:!(n=Te(o,i))||n.enumerable});return e};var Q=(e,o,t)=>(t=e!=null?_e(ve(e)):{},K(o||!e||!e.__esModule?x(t,"default",{value:e,enumerable:!0}):t,e)),xe=e=>K(x({},"__esModule",{value:!0}),e);var Ke={};Ce(Ke,{default:()=>be});module.exports=xe(Ke);var L=require("@raycast/api"),ye=require("react");var Oe=require("@raycast/api");var J=Q(require("fs"));var N=Q(require("path"));var Pe=require("@raycast/api"),Se=()=>{if(!process.env.HOME)throw new Error("$HOME environment variable is not set.");return N.default.join(process.env.HOME,"Library")};var Y=()=>N.default.join(Se(),...q);var Ae=()=>{try{let e=Y(),o=J.default.readFileSync(e,"utf-8"),t=JSON.parse(o).profile.info_cache;return t?Object.keys(t)[0]:"Default"}catch{return"Default"}};var q=["Application Support","Google","Chrome","Local State"],P=Ae(),G="CHROME_PROFILE_KEY";var z=`
  # \u{1F6A8}Error: Google Chrome browser is not installed
  ## This extension depends on Google Chrome browser. You must install it to continue.

  If you have [Homebrew](https://brew.sh/) installed then press \u23CE (Enter Key) to install Google Chrome browser.

  [Click here](https://www.google.com/chrome/) if you want to download manually.

  [![Google Chrome](https://www.google.com/chrome/static/images/chrome-logo-m100.svg)]()
`;var X=`
# \u{1F6A8}Error: Something happened while trying to run your command

[![Google Chrome](https://www.google.com/chrome/static/images/chrome-logo-m100.svg)]()
`,S="An Error Occurred",A="Google Chrome not installed";var p="This tab is no longer open";var Re=require("react/jsx-runtime");var ee=require("react"),d=require("@raycast/api"),D=require("child_process");var te=require("os"),oe=require("path"),O=require("react/jsx-runtime"),Ie=(()=>{try{return(0,D.execSync)("brew --prefix",{encoding:"utf8"}).trim()}catch{return(0,te.cpus)()[0].model.includes("Apple")?"/opt/homebrew":"/usr/local"}})();function Z(){return(0,oe.join)(Ie,"bin/brew")}function Le(e){try{return(0,D.execSync)(`${Z()} install --cask ${e}`,{maxBuffer:10*1024*1024})}catch(o){let t=o;throw t&&t.code===127?(t.stderr=`Brew executable not found at ${Z()}`,t):o}}function re(){let[e,o]=(0,ee.useState)(!0);return(0,O.jsx)(d.Detail,{actions:(0,O.jsx)(d.ActionPanel,{children:e&&(0,O.jsx)(d.Action,{title:"Install with Homebrew",onAction:async()=>{if(!e)return;let t=new d.Toast({style:d.Toast.Style.Animated,title:"Installing..."});await t.show();try{Le("google-chrome"),await t.hide()}catch{await t.hide(),await(0,d.showToast)(d.Toast.Style.Failure,S,"An unknown error occurred while trying to install")}t.title="Installed! Please go back and try again.",t.style=d.Toast.Style.Success,await t.show(),o(!1)}})}),markdown:z})}var g=require("@raycast/api");var ne=require("react/jsx-runtime");function ie(){return(0,g.showToast)(g.Toast.Style.Failure,S,"Something happened while trying to run your command"),(0,ne.jsx)(g.Detail,{markdown:X})}var r=require("@raycast/api");var T=require("run-applescript"),y=require("@raycast/api");var ae=require("@raycast/utils");var _=class e{constructor(o,t,n,i,c,l,s){this.title=o;this.url=t;this.favicon=n;this.windowsId=i;this.tabIndex=c;this.sourceLine=l;this.tabId=s}title;url;favicon;windowsId;tabIndex;sourceLine;tabId;static TAB_CONTENTS_SEPARATOR="~~~";static parse(o){let t=o.split(this.TAB_CONTENTS_SEPARATOR);return new e(t[0],t[1],t[2],+t[3],+t[4],o,t[5]??"")}key(){return this.tabId}urlWithoutScheme(){try{return this.url.replace(/(^\w+:|^)\/\//,"").replace("www.","")}catch{return this.url}}realFavicon(){try{return new URL(this.favicon||"/favicon.ico",this.url).href}catch{return this.favicon||""}}googleFavicon(){try{return(0,ae.getFavicon)(this.url)}catch{return{source:""}}}};var E=require("@raycast/utils");async function se(e){let o=_.TAB_CONTENTS_SEPARATOR,t=e?`try
            tell application "Google Chrome" to set _favicon to execute tab j of window id _raw_id javascript \xAC
              "document.head.querySelector('link[rel~=icon]') ? document.head.querySelector('link[rel~=icon]').href : '';"
          end try
          if _favicon is missing value then set _favicon to ""`:"";await R();try{return(await(0,T.runAppleScript)(`
      tell application "Google Chrome"
        set _ids to id of every window
        set _titles to title of every tab of every window
        set _urls to URL of every tab of every window
        set _tab_ids to id of every tab of every window
      end tell

      set _lines to {}
      repeat with i from 1 to count of _ids
        set _raw_id to item i of _ids
        set _w_id to _raw_id as inches as string
        set _w_titles to item i of _titles
        set _w_urls to item i of _urls
        set _w_tab_ids to item i of _tab_ids
        repeat with j from 1 to count of _w_titles
          set _favicon to ""
          ${t}
          set end of _lines to (item j of _w_titles) & "${o}" & (item j of _w_urls) & "${o}" & _favicon & "${o}" & _w_id & "${o}" & j & "${o}" & ((item j of _w_tab_ids) as inches as string)
        end repeat
      end repeat

      set AppleScript's text item delimiters to linefeed
      set _output to _lines as text
      set AppleScript's text item delimiters to ""
      return _output
  `)).split(`
`).filter(i=>i.length!==0).map(i=>_.parse(i))}catch(n){return n.message.includes(`Can't get application "Google Chrome"`)&&y.LocalStorage.removeItem("is-installed"),await R(),[]}}async function B({url:e,query:o,profileCurrent:t,profileOriginal:n,openTabInProfile:i}){await R();let c="",l=s=>`
    set profile to quoted form of "${s}"
    set link to quoted form of "${e||"about:blank"}"
    do shell script "open -na 'Google Chrome' --args --profile-directory=" & profile & " " & link
  `;switch(i){case"default":c=`
        set winExists to false
        tell application "Google Chrome"
            repeat with win in every window
                if index of win is 1 then
                    set winExists to true
                    exit repeat
                end if
            end repeat

            if not winExists then
                make new window
            else
                activate
            end if

            tell window 1
                set newTab to make new tab `+(e?`with properties {URL:"${e}"}`:o?'with properties {URL:"https://www.google.com/search?q='+o+'"}':"")+`
            end tell
        end tell
        return true

  `;break;case"profile_current":c=l(t);break;case"profile_original":c=l(n);break}try{return await(0,E.runAppleScript)(c),await(0,y.popToRoot)({clearSearchBar:!0}),!0}catch(s){return await(0,E.showFailureToast)(s),!1}}function We(e){return`
      set _w_id to missing value
      set _t_index to 0
      repeat with _w in windows
        set _ids to id of every tab of _w
        repeat with j from 1 to count of _ids
          -- Compare with the same coercion getOpenTabs used, so integer, real and text ids all match
          if ((item j of _ids) as inches as string) is "${e.tabId.replace(/[^0-9A-Za-z.+-]/g,"")}" then
            set _w_id to id of _w
            set _t_index to j
            exit repeat
          end if
        end repeat
        if _t_index > 0 then exit repeat
      end repeat
      if _t_index is 0 then error "${p}"
      set _wnd to first window where id is _w_id
  `}async function H(e,o){try{await(0,E.runAppleScript)(`
    tell application "Google Chrome"
      ${We(e)}
      ${o}
    end tell
    return true
  `)}catch(t){throw t instanceof Error&&t.message.includes(p)?new Error(p):t}}async function ce(e){await H(e,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
  `)}async function le(e){await H(e,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
      close active tab of _wnd
  `)}async function de(e){await H(e,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
      tell active tab of _wnd to reload
  `)}var R=async()=>{if(await y.LocalStorage.getItem("is-installed"))return;if(await(0,T.runAppleScript)(`
set isInstalled to false
try
    do shell script "osascript -e 'exists application \\"Google Chrome\\"'"
    set isInstalled to true
end try

return isInstalled`)==="false")throw new Error(A);y.LocalStorage.setItem("is-installed",!0)};async function $(e){await R(),await(0,T.runAppleScript)(`
    set link to quoted form of "${e}"
    do shell script "open -na 'Google Chrome' --args --guest " & link
  `)}async function ue(e){await(0,T.runAppleScript)(`
    tell application "Google Chrome"
      set _wnd to first window where id is ${e}
      set index of _wnd to 1
      activate
    end tell
    return true
  `)}var v=require("@raycast/utils");var a=require("react/jsx-runtime"),b=class{static NewTab=Ne;static TabList=Ge;static TabHistory=De;static WindowList=Ue};function Ne({query:e,url:o}){let{openTabInProfile:t}=(0,r.getPreferenceValues)(),[n]=(0,v.useCachedState)(G,P),i="Open Empty Tab";return e?i=`Search "${e}"`:o&&(i=`Open URL "${o}"`),(0,a.jsx)(r.ActionPanel,{title:"New Tab",children:(0,a.jsx)(r.Action,{onAction:()=>B({url:o,query:e,profileCurrent:n,openTabInProfile:t}),title:i})})}function Ge({tab:e,onTabsChanged:o}){return(0,a.jsxs)(r.ActionPanel,{title:e.title,children:[(0,a.jsx)(Be,{tab:e,onTabsChanged:o}),(0,a.jsx)($e,{tab:e,onTabsChanged:o}),(0,a.jsx)(r.Action,{title:"Open in Guest Window",icon:{source:r.Icon.Person},onAction:async()=>{try{await $(e.url),await(0,r.closeMainWindow)()}catch(t){throw t instanceof Error?new Error(t.message):t}}}),(0,a.jsx)(r.Action.CopyToClipboard,{title:"Copy URL",content:e.url}),(0,a.jsx)(r.Action.CopyToClipboard,{title:"Copy Title",content:e.title,shortcut:{modifiers:["cmd","shift"],key:"enter"}}),(0,a.jsx)(He,{tab:e,onTabsChanged:o}),(0,a.jsx)(r.ActionPanel.Section,{children:(0,a.jsx)(r.Action.CreateQuicklink,{quicklink:{link:e.url,name:e.title,application:"Google Chrome"},shortcut:{modifiers:["cmd"],key:"s"}})})]})}function De({title:e,url:o,profile:t,onVisit:n,onResetRanking:i}){let{openTabInProfile:c}=(0,r.getPreferenceValues)(),[l]=(0,v.useCachedState)(G,P);async function s(m){n?.().catch(F=>console.error("Failed to record bookmark visit:",F)),await B({url:o,profileOriginal:t,profileCurrent:l,openTabInProfile:m})}return(0,a.jsxs)(r.ActionPanel,{title:e,children:[(0,a.jsx)(r.Action,{onAction:()=>s(c),title:"Open"}),(0,a.jsx)(r.Action,{title:"Open in Guest Window",icon:{source:r.Icon.Person},onAction:async()=>{n?.().catch(m=>console.error("Failed to record bookmark visit:",m)),await $(o),await(0,r.closeMainWindow)()}}),(0,a.jsxs)(r.ActionPanel.Section,{title:"Open in profile",children:[(0,a.jsx)(r.Action,{onAction:()=>s("profile_current"),title:"Open in Current Profile",shortcut:r.Keyboard.Shortcut.Common.Open}),(0,a.jsx)(r.Action,{onAction:()=>s("profile_original"),title:"Open in Original Profile",shortcut:r.Keyboard.Shortcut.Common.OpenWith})]}),(0,a.jsx)(r.Action.CopyToClipboard,{title:"Copy URL",content:o,shortcut:{modifiers:["cmd"],key:"c"}}),i?(0,a.jsx)(r.ActionPanel.Section,{children:(0,a.jsx)(r.Action,{title:"Reset Ranking",icon:{source:r.Icon.ArrowCounterClockwise},onAction:i,shortcut:{modifiers:["ctrl","shift"],key:"r"}})}):null]})}async function U(e,o){return e instanceof Error&&e.message===p?(o?.(),await(0,v.showFailureToast)(e,{title:p}),!0):!1}function Be(e){async function o(){try{await ce(e.tab),await(0,r.closeMainWindow)()}catch(t){if(await U(t,e.onTabsChanged))return;throw t instanceof Error?new Error("Issue with tab: '"+e.tab.sourceLine+`'
`+t.message):t}}return(0,a.jsx)(r.ActionPanel.Item,{title:"Open Tab",icon:{source:r.Icon.Eye},onAction:o})}function He(e){async function o(){try{await le(e.tab)}catch(t){if(await U(t,e.onTabsChanged))return;throw t}await(0,r.closeMainWindow)(),e.onTabsChanged?.()}return(0,a.jsx)(r.Action,{title:"Close Tab",icon:{source:r.Icon.XMarkCircle},onAction:o,shortcut:{modifiers:["cmd","shift"],key:"w"}})}function $e(e){async function o(){try{await de(e.tab),await(0,r.closeMainWindow)()}catch(t){if(await U(t,e.onTabsChanged))return;throw t instanceof Error?new Error("Issue with tab: '"+e.tab.sourceLine+`'
`+t.message):t}}return(0,a.jsx)(r.Action,{title:"Reload Tab",icon:{source:r.Icon.ArrowClockwise},onAction:o,shortcut:{modifiers:["cmd","shift"],key:"r"}})}function Ue({window:e,refreshWindowsListOnFailure:o}){return(0,a.jsx)(r.ActionPanel,{title:e.title,children:(0,a.jsx)(r.Action,{title:"Focus Window",icon:{source:r.Icon.Window},onAction:async()=>{try{await ue(e.id),await(0,r.closeMainWindow)()}catch{await(0,r.showToast)({style:r.Toast.Style.Failure,title:"Failed to focus window",message:"Window may have been closed"}),o&&o()}}})})}var me=require("@raycast/utils"),u=require("@raycast/api");var w=require("react/jsx-runtime"),I=class{static TabList=Ve;static TabHistory=Me;static WindowList=je};function fe(e){let o=["javascript:","data:","about:","chrome:","file:"],t=e.toLowerCase().trim();if(o.some(n=>t.startsWith(n)))return{icon:{source:u.Icon.ExclamationMark,tintColor:u.Color.Orange},isInvalid:!0};try{return new URL(e),{icon:(0,me.getFavicon)(e),isInvalid:!1}}catch{return{icon:{source:u.Icon.ExclamationMark,tintColor:u.Color.Orange},isInvalid:!0}}}function Me({profile:e,entry:{url:o,title:t,id:n},type:i,onVisit:c,onResetRanking:l}){let{icon:s,isInvalid:m}=fe(o);return(0,w.jsx)(u.List.Item,{id:`${e}-${i}-${n}`,title:t,subtitle:o,icon:s,accessories:m?[{text:"\u26A0\uFE0F Invalid URL - Cannot open",tooltip:"This URL uses an unsupported protocol"}]:void 0,actions:(0,w.jsx)(b.TabHistory,{title:t,url:o,profile:e,onVisit:c,onResetRanking:l})})}function Ve(e){return(0,w.jsx)(u.List.Item,{title:e.tab.title,subtitle:e.tab.urlWithoutScheme(),keywords:[e.tab.urlWithoutScheme()],actions:(0,w.jsx)(b.TabList,{tab:e.tab,onTabsChanged:e.onTabsChanged}),icon:e.useOriginalFavicon?e.tab.realFavicon():e.tab.googleFavicon()})}function je(e){let o=u.Icon.Window;if(e.window.activeTabUrl){let t=fe(e.window.activeTabUrl);o=t.isInvalid?{source:u.Icon.Globe,tintColor:u.Color.SecondaryText}:t.icon}return(0,w.jsx)(u.List.Item,{title:e.window.title,icon:o,actions:(0,w.jsx)(b.WindowList,{window:e.window,refreshWindowsListOnFailure:e.refreshWindowsListOnFailure})})}var k=require("react");var we=require("@raycast/api");var he=require("@raycast/utils");function pe(e){if(!e)return{includeTerms:[],excludeTerms:[]};let o=e.trim().split(/\s+/),t=[],n=[];for(let i of o)i.startsWith("\\-")&&i.length>1?t.push(i.slice(1).toLowerCase()):i.startsWith("-")&&i.length>1?n.push(i.slice(1).toLowerCase()):i.length>0&&i!=="-"&&t.push(i.toLowerCase());return{includeTerms:t,excludeTerms:n}}function M(e,o){let{includeTerms:t,excludeTerms:n}=o,i=t.length===0||t.every(l=>e.includes(l)),c=n.length===0||!n.some(l=>e.includes(l));return i&&c}var V=require("react/jsx-runtime");function ge(e=""){let{useOriginalFavicon:o}=(0,we.getPreferenceValues)(),[t,n]=(0,k.useState)(),[i,c]=(0,k.useState)(!1),{isLoading:l,data:s,revalidate:m}=(0,he.usePromise)(async h=>{let f=await se(h);return n(void 0),c(f.length===0),f},[o],{onError(h){h.message===A?n((0,V.jsx)(re,{})):n((0,V.jsx)(ie,{}))}}),F=(0,k.useMemo)(()=>{let h=s??[],f=pe(e);return f.includeTerms.length===0&&f.excludeTerms.length===0?h:h.filter(C=>{try{let W=`${C.title.toLowerCase()} ${C.urlWithoutScheme().toLowerCase()}`;return M(W,f)}catch{let W=`${C.title.toLowerCase()} ${C.url.toLowerCase()}`;return M(W,f)}})},[s,e]);return{data:i?[]:F||[],isLoading:l,errorView:t,revalidate:m}}var j=require("react/jsx-runtime");function be(){let{useOriginalFavicon:e}=(0,L.getPreferenceValues)(),[o,t]=(0,ye.useState)(""),{data:n,errorView:i,isLoading:c,revalidate:l}=ge(o);return i??(0,j.jsx)(L.List,{isLoading:c,onSearchTextChange:t,children:n.map(s=>(0,j.jsx)(I.TabList,{tab:s,useOriginalFavicon:e,onTabsChanged:l},s.key()))})}
