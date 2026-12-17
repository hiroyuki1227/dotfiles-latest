"use strict";var He=Object.create;var R=Object.defineProperty;var Me=Object.getOwnPropertyDescriptor;var Ue=Object.getOwnPropertyNames;var $e=Object.getPrototypeOf,Ke=Object.prototype.hasOwnProperty;var Ve=(e,t)=>{for(var o in t)R(e,o,{get:t[o],enumerable:!0})},te=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Ue(t))!Ke.call(e,i)&&i!==o&&R(e,i,{get:()=>t[i],enumerable:!(n=Me(t,i))||n.enumerable});return e};var U=(e,t,o)=>(o=e!=null?He($e(e)):{},te(t||!e||!e.__esModule?R(o,"default",{value:e,enumerable:!0}):o,e)),je=e=>te(R({},"__esModule",{value:!0}),e);var pt={};Ve(pt,{default:()=>Fe});module.exports=je(pt);var Ae=require("@raycast/api"),Ie=require("react");var Je=require("@raycast/api");var de=U(require("fs"));var k=U(require("fs")),C=U(require("path"));var re=require("@raycast/api"),ie=()=>{if(!process.env.HOME)throw new Error("$HOME environment variable is not set.");return C.default.join(process.env.HOME,"Library")},ne=(e,t)=>{let{profilePath:o}=(0,re.getPreferenceValues)(),n;return o?n=C.default.join(o,e):n=C.default.join(ie(),...le,t??f,e),n};var O=()=>C.default.join(ie(),...ce),Qe=e=>ne("Bookmarks",e),Ye=e=>ne("AccountBookmarks",e);function ae(e){let t=[];return e.type==="folder"?e.children.forEach(o=>{t.push(...ae(o))}):e.type==="url"&&e.url&&t.push({id:e.id,url:e.url,title:e.name,lastVisited:new Date(e.date_added)}),t}var oe=e=>{let t=[];return Object.keys(e.roots).forEach(o=>{let n=e.roots[o],i=ae(n);t.push(...i)}),t},se=async e=>{let t=Ye(e);if(k.default.existsSync(t))try{let i=await k.default.promises.readFile(t,{encoding:"utf-8"}),s=oe(JSON.parse(i));if(s.length>0)return s}catch{}let o=Qe(e);if(!k.default.existsSync(o))throw new Error(A);let n=await k.default.promises.readFile(o,{encoding:"utf-8"});return oe(JSON.parse(n))};var qe=()=>{try{let e=O(),t=de.default.readFileSync(e,"utf-8"),o=JSON.parse(t).profile.info_cache;return o?Object.keys(o)[0]:"Default"}catch{return"Default"}},le=["Application Support","Google","Chrome"],ce=["Application Support","Google","Chrome","Local State"],f=qe(),h="CHROME_PROFILE_KEY",me="CHROME_PROFILES_KEY",ue=`
  # \u{1F6A8}Error: Google Chrome browser is not installed
  ## This extension depends on Google Chrome browser. You must install it to continue.

  If you have [Homebrew](https://brew.sh/) installed then press \u23CE (Enter Key) to install Google Chrome browser.

  [Click here](https://www.google.com/chrome/) if you want to download manually.

  [![Google Chrome](https://www.google.com/chrome/static/images/chrome-logo-m100.svg)]()
`;var fe=`
# \u{1F6A8}Error: Something happened while trying to run your command

[![Google Chrome](https://www.google.com/chrome/static/images/chrome-logo-m100.svg)]()
`,I="An Error Occurred",L="Google Chrome not installed",A="Google Chrome has no bookmarks.",g="This tab is no longer open";var ze=require("react/jsx-runtime");var we=require("react"),d=require("@raycast/api"),$=require("child_process");var he=require("os"),ge=require("path"),F=require("react/jsx-runtime"),Xe=(()=>{try{return(0,$.execSync)("brew --prefix",{encoding:"utf8"}).trim()}catch{return(0,he.cpus)()[0].model.includes("Apple")?"/opt/homebrew":"/usr/local"}})();function pe(){return(0,ge.join)(Xe,"bin/brew")}function Ze(e){try{return(0,$.execSync)(`${pe()} install --cask ${e}`,{maxBuffer:10*1024*1024})}catch(t){let o=t;throw o&&o.code===127?(o.stderr=`Brew executable not found at ${pe()}`,o):t}}function ye(){let[e,t]=(0,we.useState)(!0);return(0,F.jsx)(d.Detail,{actions:(0,F.jsx)(d.ActionPanel,{children:e&&(0,F.jsx)(d.Action,{title:"Install with Homebrew",onAction:async()=>{if(!e)return;let o=new d.Toast({style:d.Toast.Style.Animated,title:"Installing..."});await o.show();try{Ze("google-chrome"),await o.hide()}catch{await o.hide(),await(0,d.showToast)(d.Toast.Style.Failure,I,"An unknown error occurred while trying to install")}o.title="Installed! Please go back and try again.",o.style=d.Toast.Style.Success,await o.show(),t(!1)}})}),markdown:ue})}var _=require("@raycast/api");var be=require("react/jsx-runtime");function _e(){return(0,_.showToast)(_.Toast.Style.Failure,I,"Something happened while trying to run your command"),(0,be.jsx)(_.Detail,{markdown:fe})}var r=require("@raycast/api");var D=require("run-applescript"),P=require("@raycast/api");var et=require("@raycast/utils");var v=require("@raycast/utils");async function K({url:e,query:t,profileCurrent:o,profileOriginal:n,openTabInProfile:i}){await Ce();let s="",l=c=>`
    set profile to quoted form of "${c}"
    set link to quoted form of "${e||"about:blank"}"
    do shell script "open -na 'Google Chrome' --args --profile-directory=" & profile & " " & link
  `;switch(i){case"default":s=`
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
                set newTab to make new tab `+(e?`with properties {URL:"${e}"}`:t?'with properties {URL:"https://www.google.com/search?q='+t+'"}':"")+`
            end tell
        end tell
        return true

  `;break;case"profile_current":s=l(o);break;case"profile_original":s=l(n);break}try{return await(0,v.runAppleScript)(s),await(0,P.popToRoot)({clearSearchBar:!0}),!0}catch(c){return await(0,v.showFailureToast)(c),!1}}function ot(e){return`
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
      if _t_index is 0 then error "${g}"
      set _wnd to first window where id is _w_id
  `}async function V(e,t){try{await(0,v.runAppleScript)(`
    tell application "Google Chrome"
      ${ot(e)}
      ${t}
    end tell
    return true
  `)}catch(o){throw o instanceof Error&&o.message.includes(g)?new Error(g):o}}async function Ee(e){await V(e,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
  `)}async function Te(e){await V(e,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
      close active tab of _wnd
  `)}async function ke(e){await V(e,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
      tell active tab of _wnd to reload
  `)}var Ce=async()=>{if(await P.LocalStorage.getItem("is-installed"))return;if(await(0,D.runAppleScript)(`
set isInstalled to false
try
    do shell script "osascript -e 'exists application \\"Google Chrome\\"'"
    set isInstalled to true
end try

return isInstalled`)==="false")throw new Error(L);P.LocalStorage.setItem("is-installed",!0)};async function j(e){await Ce(),await(0,D.runAppleScript)(`
    set link to quoted form of "${e}"
    do shell script "open -na 'Google Chrome' --args --guest " & link
  `)}async function Pe(e){await(0,D.runAppleScript)(`
    tell application "Google Chrome"
      set _wnd to first window where id is ${e}
      set index of _wnd to 1
      activate
    end tell
    return true
  `)}var x=require("@raycast/utils");var a=require("react/jsx-runtime"),b=class{static NewTab=rt;static TabList=it;static TabHistory=nt;static WindowList=ct};function rt({query:e,url:t}){let{openTabInProfile:o}=(0,r.getPreferenceValues)(),[n]=(0,x.useCachedState)(h,f),i="Open Empty Tab";return e?i=`Search "${e}"`:t&&(i=`Open URL "${t}"`),(0,a.jsx)(r.ActionPanel,{title:"New Tab",children:(0,a.jsx)(r.Action,{onAction:()=>K({url:t,query:e,profileCurrent:n,openTabInProfile:o}),title:i})})}function it({tab:e,onTabsChanged:t}){return(0,a.jsxs)(r.ActionPanel,{title:e.title,children:[(0,a.jsx)(at,{tab:e,onTabsChanged:t}),(0,a.jsx)(lt,{tab:e,onTabsChanged:t}),(0,a.jsx)(r.Action,{title:"Open in Guest Window",icon:{source:r.Icon.Person},onAction:async()=>{try{await j(e.url),await(0,r.closeMainWindow)()}catch(o){throw o instanceof Error?new Error(o.message):o}}}),(0,a.jsx)(r.Action.CopyToClipboard,{title:"Copy URL",content:e.url}),(0,a.jsx)(r.Action.CopyToClipboard,{title:"Copy Title",content:e.title,shortcut:{modifiers:["cmd","shift"],key:"enter"}}),(0,a.jsx)(st,{tab:e,onTabsChanged:t}),(0,a.jsx)(r.ActionPanel.Section,{children:(0,a.jsx)(r.Action.CreateQuicklink,{quicklink:{link:e.url,name:e.title,application:"Google Chrome"},shortcut:{modifiers:["cmd"],key:"s"}})})]})}function nt({title:e,url:t,profile:o,onVisit:n,onResetRanking:i}){let{openTabInProfile:s}=(0,r.getPreferenceValues)(),[l]=(0,x.useCachedState)(h,f);async function c(w){n?.().catch(u=>console.error("Failed to record bookmark visit:",u)),await K({url:t,profileOriginal:o,profileCurrent:l,openTabInProfile:w})}return(0,a.jsxs)(r.ActionPanel,{title:e,children:[(0,a.jsx)(r.Action,{onAction:()=>c(s),title:"Open"}),(0,a.jsx)(r.Action,{title:"Open in Guest Window",icon:{source:r.Icon.Person},onAction:async()=>{n?.().catch(w=>console.error("Failed to record bookmark visit:",w)),await j(t),await(0,r.closeMainWindow)()}}),(0,a.jsxs)(r.ActionPanel.Section,{title:"Open in profile",children:[(0,a.jsx)(r.Action,{onAction:()=>c("profile_current"),title:"Open in Current Profile",shortcut:r.Keyboard.Shortcut.Common.Open}),(0,a.jsx)(r.Action,{onAction:()=>c("profile_original"),title:"Open in Original Profile",shortcut:r.Keyboard.Shortcut.Common.OpenWith})]}),(0,a.jsx)(r.Action.CopyToClipboard,{title:"Copy URL",content:t,shortcut:{modifiers:["cmd"],key:"c"}}),i?(0,a.jsx)(r.ActionPanel.Section,{children:(0,a.jsx)(r.Action,{title:"Reset Ranking",icon:{source:r.Icon.ArrowCounterClockwise},onAction:i,shortcut:{modifiers:["ctrl","shift"],key:"r"}})}):null]})}async function Q(e,t){return e instanceof Error&&e.message===g?(t?.(),await(0,x.showFailureToast)(e,{title:g}),!0):!1}function at(e){async function t(){try{await Ee(e.tab),await(0,r.closeMainWindow)()}catch(o){if(await Q(o,e.onTabsChanged))return;throw o instanceof Error?new Error("Issue with tab: '"+e.tab.sourceLine+`'
`+o.message):o}}return(0,a.jsx)(r.ActionPanel.Item,{title:"Open Tab",icon:{source:r.Icon.Eye},onAction:t})}function st(e){async function t(){try{await Te(e.tab)}catch(o){if(await Q(o,e.onTabsChanged))return;throw o}await(0,r.closeMainWindow)(),e.onTabsChanged?.()}return(0,a.jsx)(r.Action,{title:"Close Tab",icon:{source:r.Icon.XMarkCircle},onAction:t,shortcut:{modifiers:["cmd","shift"],key:"w"}})}function lt(e){async function t(){try{await ke(e.tab),await(0,r.closeMainWindow)()}catch(o){if(await Q(o,e.onTabsChanged))return;throw o instanceof Error?new Error("Issue with tab: '"+e.tab.sourceLine+`'
`+o.message):o}}return(0,a.jsx)(r.Action,{title:"Reload Tab",icon:{source:r.Icon.ArrowClockwise},onAction:t,shortcut:{modifiers:["cmd","shift"],key:"r"}})}function ct({window:e,refreshWindowsListOnFailure:t}){return(0,a.jsx)(r.ActionPanel,{title:e.title,children:(0,a.jsx)(r.Action,{title:"Focus Window",icon:{source:r.Icon.Window},onAction:async()=>{try{await Pe(e.id),await(0,r.closeMainWindow)()}catch{await(0,r.showToast)({style:r.Toast.Style.Failure,title:"Failed to focus window",message:"Window may have been closed"}),t&&t()}}})})}var ve=require("@raycast/utils"),m=require("@raycast/api");var y=require("react/jsx-runtime"),N=class{static TabList=mt;static TabHistory=dt;static WindowList=ut};function xe(e){let t=["javascript:","data:","about:","chrome:","file:"],o=e.toLowerCase().trim();if(t.some(n=>o.startsWith(n)))return{icon:{source:m.Icon.ExclamationMark,tintColor:m.Color.Orange},isInvalid:!0};try{return new URL(e),{icon:(0,ve.getFavicon)(e),isInvalid:!1}}catch{return{icon:{source:m.Icon.ExclamationMark,tintColor:m.Color.Orange},isInvalid:!0}}}function dt({profile:e,entry:{url:t,title:o,id:n},type:i,onVisit:s,onResetRanking:l}){let{icon:c,isInvalid:w}=xe(t);return(0,y.jsx)(m.List.Item,{id:`${e}-${i}-${n}`,title:o,subtitle:t,icon:c,accessories:w?[{text:"\u26A0\uFE0F Invalid URL - Cannot open",tooltip:"This URL uses an unsupported protocol"}]:void 0,actions:(0,y.jsx)(b.TabHistory,{title:o,url:t,profile:e,onVisit:s,onResetRanking:l})})}function mt(e){return(0,y.jsx)(m.List.Item,{title:e.tab.title,subtitle:e.tab.urlWithoutScheme(),keywords:[e.tab.urlWithoutScheme()],actions:(0,y.jsx)(b.TabList,{tab:e.tab,onTabsChanged:e.onTabsChanged}),icon:e.useOriginalFavicon?e.tab.realFavicon():e.tab.googleFavicon()})}function ut(e){let t=m.Icon.Window;if(e.window.activeTabUrl){let o=xe(e.window.activeTabUrl);t=o.isInvalid?{source:m.Icon.Globe,tintColor:m.Color.SecondaryText}:o.icon}return(0,y.jsx)(m.List.Item,{title:e.window.title,icon:t,actions:(0,y.jsx)(b.WindowList,{window:e.window,refreshWindowsListOnFailure:e.refreshWindowsListOnFailure})})}var E=require("react");var W=require("@raycast/utils");function Se(e){if(!e)return{includeTerms:[],excludeTerms:[]};let t=e.trim().split(/\s+/),o=[],n=[];for(let i of t)i.startsWith("\\-")&&i.length>1?o.push(i.slice(1).toLowerCase()):i.startsWith("-")&&i.length>1?n.push(i.slice(1).toLowerCase()):i.length>0&&i!=="-"&&o.push(i.toLowerCase());return{includeTerms:o,excludeTerms:n}}function Re(e,t){let{includeTerms:o,excludeTerms:n}=t,i=o.length===0||o.every(l=>e.includes(l)),s=n.length===0||!n.some(l=>e.includes(l));return i&&s}var Y=require("react/jsx-runtime");function Oe(e,t){let[o,n]=(0,E.useState)(!1),[i,s]=(0,E.useState)(),{isLoading:l,data:c,revalidate:w}=(0,W.usePromise)(async(p,T)=>{let H=await se(p);s(void 0),n(H.length===0);let M=Se(T||"");return M.includeTerms.length===0&&M.excludeTerms.length===0?H:H.filter(ee=>{let Ge=`${ee.title.toLowerCase()} ${ee.url.toLowerCase()}`;return Re(Ge,M)})},[e,t],{onError(p){p.message===L?s((0,Y.jsx)(ye,{})):p.message===A?n(!0):s((0,Y.jsx)(_e,{}))}}),u=o?[]:c||[],Z=(0,E.useMemo)(()=>new Map(u.map((p,T)=>[p.id,T])),[u]),De=(0,E.useMemo)(()=>[...u],[u]),{data:Ne,visitItem:We,resetRanking:Be}=(0,W.useFrecencySorting)(De,{namespace:"bookmarks",key:p=>p.url,sortUnvisited:(p,T)=>(Z.get(p.id)??0)-(Z.get(T.id)??0)});return{errorView:i,isLoading:l,data:Ne,revalidate:w,visitItem:We,resetRanking:Be}}var q=require("@raycast/api"),J=require("react"),S=require("@raycast/utils"),B=require("fs");var z=require("react/jsx-runtime");async function ft(){let e=O();if(!(0,B.existsSync)(e))return[{name:"Default",id:"Default"}];let t=await B.promises.readFile(e,"utf-8"),o=JSON.parse(t).profile.info_cache;return Object.entries(o).map(([n,i])=>({name:i.name,id:n}))}function X({onProfileSelected:e}){let[t,o]=(0,S.useCachedState)(h,f),[n,i]=(0,S.useCachedState)(me,[{name:"Person 1",id:f}]),{data:s}=(0,S.useCachedPromise)(ft);return(0,J.useEffect)(()=>{if(s){i(s);let l=s.some(c=>c.id===t);(!t||!l)&&o(s[0]?.id??f)}},[s]),(0,J.useEffect)(()=>{t&&e?.(t)},[t]),!n||n.length<2?null:(0,z.jsx)(q.List.Dropdown,{tooltip:"Select Chrome Profile",value:t,onChange:o,children:n.map(l=>(0,z.jsx)(q.List.Dropdown.Item,{value:l.id,title:l.name},l.id))})}var Le=require("@raycast/utils");var G=require("react/jsx-runtime");function Fe(){let[e,t]=(0,Ie.useState)(),[o]=(0,Le.useCachedState)(h,f),{data:n,isLoading:i,errorView:s,revalidate:l,visitItem:c,resetRanking:w}=Oe(o,e);return s||(0,G.jsx)(Ae.List,{onSearchTextChange:t,isLoading:i,throttle:!0,searchBarAccessory:(0,G.jsx)(X,{onProfileSelected:l}),children:n?.map(u=>(0,G.jsx)(N.TabHistory,{entry:u,profile:o,type:"Bookmark",onVisit:()=>c(u),onResetRanking:()=>w(u)},u.id))})}
