"use strict";var Fe=Object.create;var O=Object.defineProperty;var De=Object.getOwnPropertyDescriptor;var We=Object.getOwnPropertyNames;var Ne=Object.getPrototypeOf,He=Object.prototype.hasOwnProperty;var Ge=(e,t)=>{for(var o in t)O(e,o,{get:t[o],enumerable:!0})},z=(e,t,o,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of We(t))!He.call(e,n)&&n!==o&&O(e,n,{get:()=>t[n],enumerable:!(i=De(t,n))||i.enumerable});return e};var E=(e,t,o)=>(o=e!=null?Fe(Ne(e)):{},z(t||!e||!e.__esModule?O(o,"default",{value:e,enumerable:!0}):o,e)),Be=e=>z(O({},"__esModule",{value:!0}),e);var mt={};Ge(mt,{default:()=>Oe,groupEntriesByDate:()=>Re});module.exports=Be(mt);var Q=require("@raycast/api"),ve=require("react");var Ce=E(require("fs")),w=E(require("@raycast/api")),xe=require("@raycast/utils");var X=E(require("node:fs")),Z=E(require("node:path")),h=require("@raycast/api"),ee=e=>{let t=!0,o="[Extension Name]...",i="";try{let s=JSON.parse(X.readFileSync(Z.join(h.environment.assetsPath,"..","package.json"),"utf8"));o=`[${s.title}]...`,i=`https://raycast.com/${s.owner||s.author}/${s.name}`,(!s.owner||s.access==="public")&&(t=!1)}catch{}let n=h.environment.isDevelopment||t,c=e instanceof Error?e?.stack||e?.message||"":String(e);return{title:n?"Copy Logs":"Report Error",onAction(s){s.hide(),n?h.Clipboard.copy(c):(0,h.open)(`https://github.com/raycast/extensions/issues/new?&labels=extension%2Cbug&template=extension_bug_report.yml&title=${encodeURIComponent(o)}&extension-url=${encodeURI(i)}&description=${encodeURIComponent(`#### Error:
\`\`\`
${c}
\`\`\`
`)}`)}}};var C=require("react");var x=E(require("path"));var te=E(require("fs"));var $e=()=>{try{let e=A(),t=te.default.readFileSync(e,"utf-8"),o=JSON.parse(t).profile.info_cache;return o?Object.keys(o)[0]:"Default"}catch{return"Default"}},oe=["Application Support","Google","Chrome"],re=["Application Support","Google","Chrome","Local State"],p=$e(),g="CHROME_PROFILE_KEY",ie="CHROME_PROFILES_KEY",ne=`
  # \u{1F6A8}Error: Google Chrome browser is not installed
  ## This extension depends on Google Chrome browser. You must install it to continue.

  If you have [Homebrew](https://brew.sh/) installed then press \u23CE (Enter Key) to install Google Chrome browser.

  [Click here](https://www.google.com/chrome/) if you want to download manually.

  [![Google Chrome](https://www.google.com/chrome/static/images/chrome-logo-m100.svg)]()
`;var W="An Error Occurred",se="Google Chrome not installed";var y="This tab is no longer open";var ae=require("@raycast/api"),le=()=>{if(!process.env.HOME)throw new Error("$HOME environment variable is not set.");return x.default.join(process.env.HOME,"Library")},Me=(e,t)=>{let{profilePath:o}=(0,ae.getPreferenceValues)(),i;return o?i=x.default.join(o,e):i=x.default.join(le(),...oe,t??p,e),i},ce=e=>Me("History",e),A=()=>x.default.join(le(),...re);var Ue=require("@raycast/api");var Ke=require("react/jsx-runtime");var me=require("react"),d=require("@raycast/api"),N=require("child_process");var ue=require("os"),pe=require("path"),I=require("react/jsx-runtime"),je=(()=>{try{return(0,N.execSync)("brew --prefix",{encoding:"utf8"}).trim()}catch{return(0,ue.cpus)()[0].model.includes("Apple")?"/opt/homebrew":"/usr/local"}})();function de(){return(0,pe.join)(je,"bin/brew")}function Ve(e){try{return(0,N.execSync)(`${de()} install --cask ${e}`,{maxBuffer:10*1024*1024})}catch(t){let o=t;throw o&&o.code===127?(o.stderr=`Brew executable not found at ${de()}`,o):t}}function fe(){let[e,t]=(0,me.useState)(!0);return(0,I.jsx)(d.Detail,{actions:(0,I.jsx)(d.ActionPanel,{children:e&&(0,I.jsx)(d.Action,{title:"Install with Homebrew",onAction:async()=>{if(!e)return;let o=new d.Toast({style:d.Toast.Style.Animated,title:"Installing..."});await o.show();try{Ve("google-chrome"),await o.hide()}catch{await o.hide(),await(0,d.showToast)(d.Toast.Style.Failure,W,"An unknown error occurred while trying to install")}o.title="Installed! Please go back and try again.",o.style=d.Toast.Style.Success,await o.show(),t(!1)}})}),markdown:ne})}var H=require("@raycast/api");var Qe=require("react/jsx-runtime");var r=require("@raycast/api");var L=require("run-applescript"),P=require("@raycast/api");var Ye=require("@raycast/utils");var k=require("@raycast/utils");async function G({url:e,query:t,profileCurrent:o,profileOriginal:i,openTabInProfile:n}){await ye();let c="",s=l=>`
    set profile to quoted form of "${l}"
    set link to quoted form of "${e||"about:blank"}"
    do shell script "open -na 'Google Chrome' --args --profile-directory=" & profile & " " & link
  `;switch(n){case"default":c=`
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

  `;break;case"profile_current":c=s(o);break;case"profile_original":c=s(i);break}try{return await(0,k.runAppleScript)(c),await(0,P.popToRoot)({clearSearchBar:!0}),!0}catch(l){return await(0,k.showFailureToast)(l),!1}}function qe(e){return`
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
      if _t_index is 0 then error "${y}"
      set _wnd to first window where id is _w_id
  `}async function B(e,t){try{await(0,k.runAppleScript)(`
    tell application "Google Chrome"
      ${qe(e)}
      ${t}
    end tell
    return true
  `)}catch(o){throw o instanceof Error&&o.message.includes(y)?new Error(y):o}}async function we(e){await B(e,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
  `)}async function he(e){await B(e,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
      close active tab of _wnd
  `)}async function ge(e){await B(e,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
      tell active tab of _wnd to reload
  `)}var ye=async()=>{if(await P.LocalStorage.getItem("is-installed"))return;if(await(0,L.runAppleScript)(`
set isInstalled to false
try
    do shell script "osascript -e 'exists application \\"Google Chrome\\"'"
    set isInstalled to true
end try

return isInstalled`)==="false")throw new Error(se);P.LocalStorage.setItem("is-installed",!0)};async function $(e){await ye(),await(0,L.runAppleScript)(`
    set link to quoted form of "${e}"
    do shell script "open -na 'Google Chrome' --args --guest " & link
  `)}async function _e(e){await(0,L.runAppleScript)(`
    tell application "Google Chrome"
      set _wnd to first window where id is ${e}
      set index of _wnd to 1
      activate
    end tell
    return true
  `)}var v=require("@raycast/utils");var a=require("react/jsx-runtime"),T=class{static NewTab=ze;static TabList=Xe;static TabHistory=Ze;static WindowList=rt};function ze({query:e,url:t}){let{openTabInProfile:o}=(0,r.getPreferenceValues)(),[i]=(0,v.useCachedState)(g,p),n="Open Empty Tab";return e?n=`Search "${e}"`:t&&(n=`Open URL "${t}"`),(0,a.jsx)(r.ActionPanel,{title:"New Tab",children:(0,a.jsx)(r.Action,{onAction:()=>G({url:t,query:e,profileCurrent:i,openTabInProfile:o}),title:n})})}function Xe({tab:e,onTabsChanged:t}){return(0,a.jsxs)(r.ActionPanel,{title:e.title,children:[(0,a.jsx)(et,{tab:e,onTabsChanged:t}),(0,a.jsx)(ot,{tab:e,onTabsChanged:t}),(0,a.jsx)(r.Action,{title:"Open in Guest Window",icon:{source:r.Icon.Person},onAction:async()=>{try{await $(e.url),await(0,r.closeMainWindow)()}catch(o){throw o instanceof Error?new Error(o.message):o}}}),(0,a.jsx)(r.Action.CopyToClipboard,{title:"Copy URL",content:e.url}),(0,a.jsx)(r.Action.CopyToClipboard,{title:"Copy Title",content:e.title,shortcut:{modifiers:["cmd","shift"],key:"enter"}}),(0,a.jsx)(tt,{tab:e,onTabsChanged:t}),(0,a.jsx)(r.ActionPanel.Section,{children:(0,a.jsx)(r.Action.CreateQuicklink,{quicklink:{link:e.url,name:e.title,application:"Google Chrome"},shortcut:{modifiers:["cmd"],key:"s"}})})]})}function Ze({title:e,url:t,profile:o,onVisit:i,onResetRanking:n}){let{openTabInProfile:c}=(0,r.getPreferenceValues)(),[s]=(0,v.useCachedState)(g,p);async function l(u){i?.().catch(f=>console.error("Failed to record bookmark visit:",f)),await G({url:t,profileOriginal:o,profileCurrent:s,openTabInProfile:u})}return(0,a.jsxs)(r.ActionPanel,{title:e,children:[(0,a.jsx)(r.Action,{onAction:()=>l(c),title:"Open"}),(0,a.jsx)(r.Action,{title:"Open in Guest Window",icon:{source:r.Icon.Person},onAction:async()=>{i?.().catch(u=>console.error("Failed to record bookmark visit:",u)),await $(t),await(0,r.closeMainWindow)()}}),(0,a.jsxs)(r.ActionPanel.Section,{title:"Open in profile",children:[(0,a.jsx)(r.Action,{onAction:()=>l("profile_current"),title:"Open in Current Profile",shortcut:r.Keyboard.Shortcut.Common.Open}),(0,a.jsx)(r.Action,{onAction:()=>l("profile_original"),title:"Open in Original Profile",shortcut:r.Keyboard.Shortcut.Common.OpenWith})]}),(0,a.jsx)(r.Action.CopyToClipboard,{title:"Copy URL",content:t,shortcut:{modifiers:["cmd"],key:"c"}}),n?(0,a.jsx)(r.ActionPanel.Section,{children:(0,a.jsx)(r.Action,{title:"Reset Ranking",icon:{source:r.Icon.ArrowCounterClockwise},onAction:n,shortcut:{modifiers:["ctrl","shift"],key:"r"}})}):null]})}async function M(e,t){return e instanceof Error&&e.message===y?(t?.(),await(0,v.showFailureToast)(e,{title:y}),!0):!1}function et(e){async function t(){try{await we(e.tab),await(0,r.closeMainWindow)()}catch(o){if(await M(o,e.onTabsChanged))return;throw o instanceof Error?new Error("Issue with tab: '"+e.tab.sourceLine+`'
`+o.message):o}}return(0,a.jsx)(r.ActionPanel.Item,{title:"Open Tab",icon:{source:r.Icon.Eye},onAction:t})}function tt(e){async function t(){try{await he(e.tab)}catch(o){if(await M(o,e.onTabsChanged))return;throw o}await(0,r.closeMainWindow)(),e.onTabsChanged?.()}return(0,a.jsx)(r.Action,{title:"Close Tab",icon:{source:r.Icon.XMarkCircle},onAction:t,shortcut:{modifiers:["cmd","shift"],key:"w"}})}function ot(e){async function t(){try{await ge(e.tab),await(0,r.closeMainWindow)()}catch(o){if(await M(o,e.onTabsChanged))return;throw o instanceof Error?new Error("Issue with tab: '"+e.tab.sourceLine+`'
`+o.message):o}}return(0,a.jsx)(r.Action,{title:"Reload Tab",icon:{source:r.Icon.ArrowClockwise},onAction:t,shortcut:{modifiers:["cmd","shift"],key:"r"}})}function rt({window:e,refreshWindowsListOnFailure:t}){return(0,a.jsx)(r.ActionPanel,{title:e.title,children:(0,a.jsx)(r.Action,{title:"Focus Window",icon:{source:r.Icon.Window},onAction:async()=>{try{await _e(e.id),await(0,r.closeMainWindow)()}catch{await(0,r.showToast)({style:r.Toast.Style.Failure,title:"Failed to focus window",message:"Window may have been closed"}),t&&t()}}})})}var be=require("@raycast/utils"),m=require("@raycast/api");var _=require("react/jsx-runtime"),F=class{static TabList=nt;static TabHistory=it;static WindowList=st};function Ee(e){let t=["javascript:","data:","about:","chrome:","file:"],o=e.toLowerCase().trim();if(t.some(i=>o.startsWith(i)))return{icon:{source:m.Icon.ExclamationMark,tintColor:m.Color.Orange},isInvalid:!0};try{return new URL(e),{icon:(0,be.getFavicon)(e),isInvalid:!1}}catch{return{icon:{source:m.Icon.ExclamationMark,tintColor:m.Color.Orange},isInvalid:!0}}}function it({profile:e,entry:{url:t,title:o,id:i},type:n,onVisit:c,onResetRanking:s}){let{icon:l,isInvalid:u}=Ee(t);return(0,_.jsx)(m.List.Item,{id:`${e}-${n}-${i}`,title:o,subtitle:t,icon:l,accessories:u?[{text:"\u26A0\uFE0F Invalid URL - Cannot open",tooltip:"This URL uses an unsupported protocol"}]:void 0,actions:(0,_.jsx)(T.TabHistory,{title:o,url:t,profile:e,onVisit:c,onResetRanking:s})})}function nt(e){return(0,_.jsx)(m.List.Item,{title:e.tab.title,subtitle:e.tab.urlWithoutScheme(),keywords:[e.tab.urlWithoutScheme()],actions:(0,_.jsx)(T.TabList,{tab:e.tab,onTabsChanged:e.onTabsChanged}),icon:e.useOriginalFavicon?e.tab.realFavicon():e.tab.googleFavicon()})}function st(e){let t=m.Icon.Window;if(e.window.activeTabUrl){let o=Ee(e.window.activeTabUrl);t=o.isInvalid?{source:m.Icon.Globe,tintColor:m.Color.SecondaryText}:o.icon}return(0,_.jsx)(m.List.Item,{title:e.window.title,icon:t,actions:(0,_.jsx)(T.WindowList,{window:e.window,refreshWindowsListOnFailure:e.refreshWindowsListOnFailure})})}function Te(e){if(!e)return{includeTerms:[],excludeTerms:[]};let t=e.trim().split(/\s+/),o=[],i=[];for(let n of t)n.startsWith("\\-")&&n.length>1?o.push(n.slice(1).toLowerCase()):n.startsWith("-")&&n.length>1?i.push(n.slice(1).toLowerCase()):n.length>0&&n!=="-"&&o.push(n.toLowerCase());return{includeTerms:o,excludeTerms:i}}var ke=require("react/jsx-runtime"),at=(e,t,o)=>{let i=l=>l.replace(/'/g,"''"),n=t.map(l=>`(${e}.title LIKE '%${i(l)}%' OR ${e}.url LIKE '%${i(l)}%')`),c=o.map(l=>`NOT (${e}.title LIKE '%${i(l)}%' OR ${e}.url LIKE '%${i(l)}%')`),s=[...n,...c];return s.length>0?s.join(" AND "):"1=1"},lt=(e,t,o,i)=>`SELECT id,
            url,
            title,
            datetime(${t} /
                     1000000 +
                     (strftime('%s', '1601-01-01')),
                     'unixepoch',
                     'localtime') as lastVisited
     FROM ${e}
     WHERE ${at(e,o,i)}
     AND last_visit_time > 0
     ORDER BY ${t} DESC LIMIT 30;`,ct=(e,t)=>{let o=Te(t||""),i=lt("urls","last_visit_time",o.includeTerms,o.excludeTerms),n=ce(e);if(!Ce.existsSync(n))return{isLoading:!1,data:[],errorView:(0,ke.jsx)(fe,{})};let[c,s]=(0,C.useState)(!1),[l,u]=(0,C.useState)(0),[f,b]=(0,C.useState)(null);(0,C.useEffect)(()=>()=>{f&&clearTimeout(f)},[f]);let{data:Ae,isLoading:Ie,permissionView:Le,revalidate:Y}=(0,xe.useSQL)(n,i,{onData(){s(!1),u(0),b(null)},onError(J){if(l<1){s(!0),u(l+1);let q=setTimeout(()=>{Y(),clearTimeout(q)},1e3);b(q)}else s(!1),u(0),b(null),w.environment.launchType!==w.LaunchType.Background&&w.showToast({style:w.Toast.Style.Failure,title:"Failed to load history",message:J.message,primaryAction:ee(J)})}});return{data:Ae,isLoading:Ie||c,errorView:Le,revalidate:Y}};function Pe(e,t){return ct(e,t)}var U=require("@raycast/api"),K=require("react"),S=require("@raycast/utils"),D=require("fs");var j=require("react/jsx-runtime");async function dt(){let e=A();if(!(0,D.existsSync)(e))return[{name:"Default",id:"Default"}];let t=await D.promises.readFile(e,"utf-8"),o=JSON.parse(t).profile.info_cache;return Object.entries(o).map(([i,n])=>({name:n.name,id:i}))}function V({onProfileSelected:e}){let[t,o]=(0,S.useCachedState)(g,p),[i,n]=(0,S.useCachedState)(ie,[{name:"Person 1",id:p}]),{data:c}=(0,S.useCachedPromise)(dt);return(0,K.useEffect)(()=>{if(c){n(c);let s=c.some(l=>l.id===t);(!t||!s)&&o(c[0]?.id??p)}},[c]),(0,K.useEffect)(()=>{t&&e?.(t)},[t]),!i||i.length<2?null:(0,j.jsx)(U.List.Dropdown,{tooltip:"Select Chrome Profile",value:t,onChange:o,children:i.map(s=>(0,j.jsx)(U.List.Dropdown.Item,{value:s.id,title:s.name},s.id))})}var Se=require("@raycast/utils");var R=require("react/jsx-runtime"),Re=e=>e?e.reduce((t,o)=>{let i=new Date(o.lastVisited).toLocaleDateString(void 0,{weekday:"long",year:"numeric",month:"long",day:"numeric"}),n=t.get(i)??[];return n.push(o),t.set(i,n),t},new Map):new Map;function Oe(){let[e,t]=(0,ve.useState)(),[o]=(0,Se.useCachedState)(g,p),{data:i,isLoading:n,errorView:c,revalidate:s}=Pe(o,e);if(c)return c;let l=Re(i),u=Array.from(l.keys());return(0,R.jsx)(Q.List,{onSearchTextChange:t,isLoading:n,throttle:!0,searchBarAccessory:(0,R.jsx)(V,{onProfileSelected:s}),children:u?.map(f=>(0,R.jsx)(Q.List.Section,{title:f,children:l?.get(f)?.map(b=>(0,R.jsx)(F.TabHistory,{entry:b,profile:o,type:"History"},b.id))},f))})}0&&(module.exports={groupEntriesByDate});
