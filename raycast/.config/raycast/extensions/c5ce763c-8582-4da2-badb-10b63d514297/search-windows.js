"use strict";var ft=Object.create;var k=Object.defineProperty;var pt=Object.getOwnPropertyDescriptor;var wt=Object.getOwnPropertyNames;var ht=Object.getPrototypeOf,gt=Object.prototype.hasOwnProperty;var yt=(t,o)=>{for(var e in o)k(t,e,{get:o[e],enumerable:!0})},U=(t,o,e,a)=>{if(o&&typeof o=="object"||typeof o=="function")for(let n of wt(o))!gt.call(t,n)&&n!==e&&k(t,n,{get:()=>o[n],enumerable:!(a=pt(o,n))||a.enumerable});return t};var M=(t,o,e)=>(e=t!=null?ft(ht(t)):{},U(o||!t||!t.__esModule?k(e,"default",{value:t,enumerable:!0}):e,t)),_t=t=>U(k({},"__esModule",{value:!0}),t);var Ut={};yt(Ut,{default:()=>ut});module.exports=_t(Ut);var dt=require("@raycast/api"),mt=require("react");var kt=require("@raycast/api");var V=M(require("fs"));var R=M(require("path"));var bt=require("@raycast/api"),Tt=()=>{if(!process.env.HOME)throw new Error("$HOME environment variable is not set.");return R.default.join(process.env.HOME,"Library")};var $=()=>R.default.join(Tt(),...j);var Et=()=>{try{let t=$(),o=V.default.readFileSync(t,"utf-8"),e=JSON.parse(o).profile.info_cache;return e?Object.keys(e)[0]:"Default"}catch{return"Default"}};var j=["Application Support","Google","Chrome","Local State"],v=Et(),I="CHROME_PROFILE_KEY";var K=`
  # \u{1F6A8}Error: Google Chrome browser is not installed
  ## This extension depends on Google Chrome browser. You must install it to continue.

  If you have [Homebrew](https://brew.sh/) installed then press \u23CE (Enter Key) to install Google Chrome browser.

  [Click here](https://www.google.com/chrome/) if you want to download manually.

  [![Google Chrome](https://www.google.com/chrome/static/images/chrome-logo-m100.svg)]()
`;var q=`
# \u{1F6A8}Error: Something happened while trying to run your command

[![Google Chrome](https://www.google.com/chrome/static/images/chrome-logo-m100.svg)]()
`,C="An Error Occurred",x="Google Chrome not installed";var f="This tab is no longer open";var vt=require("react/jsx-runtime");var J=require("react"),s=require("@raycast/api"),L=require("child_process");var z=require("os"),Q=require("path"),P=require("react/jsx-runtime"),Ct=(()=>{try{return(0,L.execSync)("brew --prefix",{encoding:"utf8"}).trim()}catch{return(0,z.cpus)()[0].model.includes("Apple")?"/opt/homebrew":"/usr/local"}})();function Y(){return(0,Q.join)(Ct,"bin/brew")}function xt(t){try{return(0,L.execSync)(`${Y()} install --cask ${t}`,{maxBuffer:10*1024*1024})}catch(o){let e=o;throw e&&e.code===127?(e.stderr=`Brew executable not found at ${Y()}`,e):o}}function X(){let[t,o]=(0,J.useState)(!0);return(0,P.jsx)(s.Detail,{actions:(0,P.jsx)(s.ActionPanel,{children:t&&(0,P.jsx)(s.Action,{title:"Install with Homebrew",onAction:async()=>{if(!t)return;let e=new s.Toast({style:s.Toast.Style.Animated,title:"Installing..."});await e.show();try{xt("google-chrome"),await e.hide()}catch{await e.hide(),await(0,s.showToast)(s.Toast.Style.Failure,C,"An unknown error occurred while trying to install")}e.title="Installed! Please go back and try again.",e.style=s.Toast.Style.Success,await e.show(),o(!1)}})}),markdown:K})}var g=require("@raycast/api");var tt=require("react/jsx-runtime");function Z(){return(0,g.showToast)(g.Toast.Style.Failure,C,"Something happened while trying to run your command"),(0,tt.jsx)(g.Detail,{markdown:q})}var r=require("@raycast/api");var b=require("run-applescript"),y=require("@raycast/api");var Pt=require("@raycast/utils");var p=class t{constructor(o,e,a){this.id=o;this.title=e;this.activeTabUrl=a}id;title;activeTabUrl;static WINDOW_FIELD_SEPARATOR="";static WINDOW_RECORD_SEPARATOR="";static parse(o){let e=o.split(this.WINDOW_FIELD_SEPARATOR);return new t(+e[0],e[1],e[2]||"")}};var T=require("@raycast/utils");async function W({url:t,query:o,profileCurrent:e,profileOriginal:a,openTabInProfile:n}){await A();let l="",d=m=>`
    set profile to quoted form of "${m}"
    set link to quoted form of "${t||"about:blank"}"
    do shell script "open -na 'Google Chrome' --args --profile-directory=" & profile & " " & link
  `;switch(n){case"default":l=`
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
                set newTab to make new tab `+(t?`with properties {URL:"${t}"}`:o?'with properties {URL:"https://www.google.com/search?q='+o+'"}':"")+`
            end tell
        end tell
        return true

  `;break;case"profile_current":l=d(e);break;case"profile_original":l=d(a);break}try{return await(0,T.runAppleScript)(l),await(0,y.popToRoot)({clearSearchBar:!0}),!0}catch(m){return await(0,T.showFailureToast)(m),!1}}function St(t){return`
      set _w_id to missing value
      set _t_index to 0
      repeat with _w in windows
        set _ids to id of every tab of _w
        repeat with j from 1 to count of _ids
          -- Compare with the same coercion getOpenTabs used, so integer, real and text ids all match
          if ((item j of _ids) as inches as string) is "${t.tabId.replace(/[^0-9A-Za-z.+-]/g,"")}" then
            set _w_id to id of _w
            set _t_index to j
            exit repeat
          end if
        end repeat
        if _t_index > 0 then exit repeat
      end repeat
      if _t_index is 0 then error "${f}"
      set _wnd to first window where id is _w_id
  `}async function F(t,o){try{await(0,T.runAppleScript)(`
    tell application "Google Chrome"
      ${St(t)}
      ${o}
    end tell
    return true
  `)}catch(e){throw e instanceof Error&&e.message.includes(f)?new Error(f):e}}async function et(t){await F(t,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
  `)}async function ot(t){await F(t,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
      close active tab of _wnd
  `)}async function rt(t){await F(t,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
      tell active tab of _wnd to reload
  `)}var A=async()=>{if(await y.LocalStorage.getItem("is-installed"))return;if(await(0,b.runAppleScript)(`
set isInstalled to false
try
    do shell script "osascript -e 'exists application \\"Google Chrome\\"'"
    set isInstalled to true
end try

return isInstalled`)==="false")throw new Error(x);y.LocalStorage.setItem("is-installed",!0)};async function N(t){await A(),await(0,b.runAppleScript)(`
    set link to quoted form of "${t}"
    do shell script "open -na 'Google Chrome' --args --guest " & link
  `)}async function it(){await A();try{return(await(0,b.runAppleScript)(`
      set _rec_sep to character id ${p.WINDOW_RECORD_SEPARATOR.charCodeAt(0)}
      set _field_sep to character id ${p.WINDOW_FIELD_SEPARATOR.charCodeAt(0)}
      set _output to ""
      
      tell application "Google Chrome"
        -- 1. Bulk fetch properties into parallel lists
        set _ids to id of windows
        set _titles to title of windows
        
        set _urls to {}
        try
          set _urls to URL of active tab of windows
        end try
        
        -- 2. Iterate using a shared index (i)
        repeat with i from 1 to length of _ids
          set _w_id to item i of _ids
          set _title to item i of _titles
          
          set _url to ""
          try
            set _url to item i of _urls
          end try
          
          set _output to _output & _w_id & _field_sep & _title & _field_sep & _url & _rec_sep
        end repeat
      end tell
      
      return _output
    `)).split(p.WINDOW_RECORD_SEPARATOR).filter(o=>o.length!==0).map(o=>p.parse(o))}catch(t){throw t.message.includes(`Can't get application "Google Chrome"`)&&y.LocalStorage.removeItem("is-installed"),await A(),t}}async function nt(t){await(0,b.runAppleScript)(`
    tell application "Google Chrome"
      set _wnd to first window where id is ${t}
      set index of _wnd to 1
      activate
    end tell
    return true
  `)}var E=require("@raycast/utils");var i=require("react/jsx-runtime"),_=class{static NewTab=Ot;static TabList=Rt;static TabHistory=It;static WindowList=Nt};function Ot({query:t,url:o}){let{openTabInProfile:e}=(0,r.getPreferenceValues)(),[a]=(0,E.useCachedState)(I,v),n="Open Empty Tab";return t?n=`Search "${t}"`:o&&(n=`Open URL "${o}"`),(0,i.jsx)(r.ActionPanel,{title:"New Tab",children:(0,i.jsx)(r.Action,{onAction:()=>W({url:o,query:t,profileCurrent:a,openTabInProfile:e}),title:n})})}function Rt({tab:t,onTabsChanged:o}){return(0,i.jsxs)(r.ActionPanel,{title:t.title,children:[(0,i.jsx)(Lt,{tab:t,onTabsChanged:o}),(0,i.jsx)(Ft,{tab:t,onTabsChanged:o}),(0,i.jsx)(r.Action,{title:"Open in Guest Window",icon:{source:r.Icon.Person},onAction:async()=>{try{await N(t.url),await(0,r.closeMainWindow)()}catch(e){throw e instanceof Error?new Error(e.message):e}}}),(0,i.jsx)(r.Action.CopyToClipboard,{title:"Copy URL",content:t.url}),(0,i.jsx)(r.Action.CopyToClipboard,{title:"Copy Title",content:t.title,shortcut:{modifiers:["cmd","shift"],key:"enter"}}),(0,i.jsx)(Wt,{tab:t,onTabsChanged:o}),(0,i.jsx)(r.ActionPanel.Section,{children:(0,i.jsx)(r.Action.CreateQuicklink,{quicklink:{link:t.url,name:t.title,application:"Google Chrome"},shortcut:{modifiers:["cmd"],key:"s"}})})]})}function It({title:t,url:o,profile:e,onVisit:a,onResetRanking:n}){let{openTabInProfile:l}=(0,r.getPreferenceValues)(),[d]=(0,E.useCachedState)(I,v);async function m(h){a?.().catch(u=>console.error("Failed to record bookmark visit:",u)),await W({url:o,profileOriginal:e,profileCurrent:d,openTabInProfile:h})}return(0,i.jsxs)(r.ActionPanel,{title:t,children:[(0,i.jsx)(r.Action,{onAction:()=>m(l),title:"Open"}),(0,i.jsx)(r.Action,{title:"Open in Guest Window",icon:{source:r.Icon.Person},onAction:async()=>{a?.().catch(h=>console.error("Failed to record bookmark visit:",h)),await N(o),await(0,r.closeMainWindow)()}}),(0,i.jsxs)(r.ActionPanel.Section,{title:"Open in profile",children:[(0,i.jsx)(r.Action,{onAction:()=>m("profile_current"),title:"Open in Current Profile",shortcut:r.Keyboard.Shortcut.Common.Open}),(0,i.jsx)(r.Action,{onAction:()=>m("profile_original"),title:"Open in Original Profile",shortcut:r.Keyboard.Shortcut.Common.OpenWith})]}),(0,i.jsx)(r.Action.CopyToClipboard,{title:"Copy URL",content:o,shortcut:{modifiers:["cmd"],key:"c"}}),n?(0,i.jsx)(r.ActionPanel.Section,{children:(0,i.jsx)(r.Action,{title:"Reset Ranking",icon:{source:r.Icon.ArrowCounterClockwise},onAction:n,shortcut:{modifiers:["ctrl","shift"],key:"r"}})}):null]})}async function G(t,o){return t instanceof Error&&t.message===f?(o?.(),await(0,E.showFailureToast)(t,{title:f}),!0):!1}function Lt(t){async function o(){try{await et(t.tab),await(0,r.closeMainWindow)()}catch(e){if(await G(e,t.onTabsChanged))return;throw e instanceof Error?new Error("Issue with tab: '"+t.tab.sourceLine+`'
`+e.message):e}}return(0,i.jsx)(r.ActionPanel.Item,{title:"Open Tab",icon:{source:r.Icon.Eye},onAction:o})}function Wt(t){async function o(){try{await ot(t.tab)}catch(e){if(await G(e,t.onTabsChanged))return;throw e}await(0,r.closeMainWindow)(),t.onTabsChanged?.()}return(0,i.jsx)(r.Action,{title:"Close Tab",icon:{source:r.Icon.XMarkCircle},onAction:o,shortcut:{modifiers:["cmd","shift"],key:"w"}})}function Ft(t){async function o(){try{await rt(t.tab),await(0,r.closeMainWindow)()}catch(e){if(await G(e,t.onTabsChanged))return;throw e instanceof Error?new Error("Issue with tab: '"+t.tab.sourceLine+`'
`+e.message):e}}return(0,i.jsx)(r.Action,{title:"Reload Tab",icon:{source:r.Icon.ArrowClockwise},onAction:o,shortcut:{modifiers:["cmd","shift"],key:"r"}})}function Nt({window:t,refreshWindowsListOnFailure:o}){return(0,i.jsx)(r.ActionPanel,{title:t.title,children:(0,i.jsx)(r.Action,{title:"Focus Window",icon:{source:r.Icon.Window},onAction:async()=>{try{await nt(t.id),await(0,r.closeMainWindow)()}catch{await(0,r.showToast)({style:r.Toast.Style.Failure,title:"Failed to focus window",message:"Window may have been closed"}),o&&o()}}})})}var at=require("@raycast/utils"),c=require("@raycast/api");var w=require("react/jsx-runtime"),S=class{static TabList=Dt;static TabHistory=Gt;static WindowList=Bt};function st(t){let o=["javascript:","data:","about:","chrome:","file:"],e=t.toLowerCase().trim();if(o.some(a=>e.startsWith(a)))return{icon:{source:c.Icon.ExclamationMark,tintColor:c.Color.Orange},isInvalid:!0};try{return new URL(t),{icon:(0,at.getFavicon)(t),isInvalid:!1}}catch{return{icon:{source:c.Icon.ExclamationMark,tintColor:c.Color.Orange},isInvalid:!0}}}function Gt({profile:t,entry:{url:o,title:e,id:a},type:n,onVisit:l,onResetRanking:d}){let{icon:m,isInvalid:h}=st(o);return(0,w.jsx)(c.List.Item,{id:`${t}-${n}-${a}`,title:e,subtitle:o,icon:m,accessories:h?[{text:"\u26A0\uFE0F Invalid URL - Cannot open",tooltip:"This URL uses an unsupported protocol"}]:void 0,actions:(0,w.jsx)(_.TabHistory,{title:e,url:o,profile:t,onVisit:l,onResetRanking:d})})}function Dt(t){return(0,w.jsx)(c.List.Item,{title:t.tab.title,subtitle:t.tab.urlWithoutScheme(),keywords:[t.tab.urlWithoutScheme()],actions:(0,w.jsx)(_.TabList,{tab:t.tab,onTabsChanged:t.onTabsChanged}),icon:t.useOriginalFavicon?t.tab.realFavicon():t.tab.googleFavicon()})}function Bt(t){let o=c.Icon.Window;if(t.window.activeTabUrl){let e=st(t.window.activeTabUrl);o=e.isInvalid?{source:c.Icon.Globe,tintColor:c.Color.SecondaryText}:e.icon}return(0,w.jsx)(c.List.Item,{title:t.window.title,icon:o,actions:(0,w.jsx)(_.WindowList,{window:t.window,refreshWindowsListOnFailure:t.refreshWindowsListOnFailure})})}var O=require("react");var ct=require("@raycast/utils"),D=require("react/jsx-runtime"),Ht=2e3;function lt(t=""){let[o,e]=(0,O.useState)(),{isLoading:a,data:n,mutate:l,revalidate:d}=(0,ct.usePromise)(async()=>{let u=await it();return e(void 0),u},[],{onError(u){e(H=>H||(u.message===x?(0,D.jsx)(X,{}):(0,D.jsx)(Z,{})))}});(0,O.useEffect)(()=>{if(a)return;let u=setInterval(d,Ht);return()=>clearInterval(u)},[a,d]);let m=n||[];return{data:t?m.filter(u=>u.title.toLowerCase().includes(t.toLowerCase())):m,isLoading:a&&n===void 0,errorView:o,mutate:l}}var B=require("react/jsx-runtime");function ut(){let[t,o]=(0,mt.useState)(""),{data:e,errorView:a,isLoading:n,mutate:l}=lt(t);return a??(0,B.jsx)(dt.List,{isLoading:n,onSearchTextChange:o,searchBarPlaceholder:"Search chrome windows",children:e.map(d=>(0,B.jsx)(S.WindowList,{window:d,refreshWindowsListOnFailure:()=>l()},d.id))})}
