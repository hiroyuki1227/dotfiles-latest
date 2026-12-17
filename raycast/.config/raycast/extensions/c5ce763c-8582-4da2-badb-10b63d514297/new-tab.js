"use strict";var Ye=Object.create;var V=Object.defineProperty;var Je=Object.getOwnPropertyDescriptor;var qe=Object.getOwnPropertyNames;var ze=Object.getPrototypeOf,Xe=Object.prototype.hasOwnProperty;var Ze=(e,t)=>{for(var o in t)V(e,o,{get:t[o],enumerable:!0})},me=(e,t,o,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of qe(t))!Xe.call(e,i)&&i!==o&&V(e,i,{get:()=>t[i],enumerable:!(r=Je(t,i))||r.enumerable});return e};var L=(e,t,o)=>(o=e!=null?Ye(ze(e)):{},me(t||!e||!e.__esModule?V(o,"default",{value:e,enumerable:!0}):o,e)),et=e=>me(V({},"__esModule",{value:!0}),e);var vt={};Ze(vt,{default:()=>Qe});module.exports=et(vt);var U=require("react"),w=require("@raycast/api");var He=L(require("fs")),C=L(require("@raycast/api")),$e=require("@raycast/utils");var fe=L(require("node:fs")),pe=L(require("node:path")),P=require("@raycast/api"),he=e=>{let t=!0,o="[Extension Name]...",r="";try{let s=JSON.parse(fe.readFileSync(pe.join(P.environment.assetsPath,"..","package.json"),"utf8"));o=`[${s.title}]...`,r=`https://raycast.com/${s.owner||s.author}/${s.name}`,(!s.owner||s.access==="public")&&(t=!1)}catch{}let i=P.environment.isDevelopment||t,a=e instanceof Error?e?.stack||e?.message||"":String(e);return{title:i?"Copy Logs":"Report Error",onAction(s){s.hide(),i?P.Clipboard.copy(a):(0,P.open)(`https://github.com/raycast/extensions/issues/new?&labels=extension%2Cbug&template=extension_bug_report.yml&title=${encodeURIComponent(o)}&extension-url=${encodeURI(r)}&description=${encodeURIComponent(`#### Error:
\`\`\`
${a}
\`\`\`
`)}`)}}};var F=require("react");var N=L(require("path"));var we=L(require("fs"));var tt=()=>{try{let e=Y(),t=we.default.readFileSync(e,"utf-8"),o=JSON.parse(t).profile.info_cache;return o?Object.keys(o)[0]:"Default"}catch{return"Default"}},ge=["Application Support","Google","Chrome"],ye=["Application Support","Google","Chrome","Local State"],b=tt(),x="CHROME_PROFILE_KEY",K="CHROME_PROFILES_KEY",be=`
  # \u{1F6A8}Error: Google Chrome browser is not installed
  ## This extension depends on Google Chrome browser. You must install it to continue.

  If you have [Homebrew](https://brew.sh/) installed then press \u23CE (Enter Key) to install Google Chrome browser.

  [Click here](https://www.google.com/chrome/) if you want to download manually.

  [![Google Chrome](https://www.google.com/chrome/static/images/chrome-logo-m100.svg)]()
`;var Te=`
# \u{1F6A8}Error: Something happened while trying to run your command

[![Google Chrome](https://www.google.com/chrome/static/images/chrome-logo-m100.svg)]()
`,j="An Error Occurred",Q="Google Chrome not installed";var S="This tab is no longer open";var _e=require("@raycast/api"),Ee=()=>{if(!process.env.HOME)throw new Error("$HOME environment variable is not set.");return N.default.join(process.env.HOME,"Library")},ot=(e,t)=>{let{profilePath:o}=(0,_e.getPreferenceValues)(),r;return o?r=N.default.join(o,e):r=N.default.join(Ee(),...ge,t??b,e),r},Ce=e=>ot("History",e),Y=()=>N.default.join(Ee(),...ye);var rt=require("@raycast/api");var it=require("react/jsx-runtime");var Pe=require("react"),p=require("@raycast/api"),ee=require("child_process");var xe=require("os"),Se=require("path"),J=require("react/jsx-runtime"),nt=(()=>{try{return(0,ee.execSync)("brew --prefix",{encoding:"utf8"}).trim()}catch{return(0,xe.cpus)()[0].model.includes("Apple")?"/opt/homebrew":"/usr/local"}})();function ve(){return(0,Se.join)(nt,"bin/brew")}function st(e){try{return(0,ee.execSync)(`${ve()} install --cask ${e}`,{maxBuffer:10*1024*1024})}catch(t){let o=t;throw o&&o.code===127?(o.stderr=`Brew executable not found at ${ve()}`,o):t}}function q(){let[e,t]=(0,Pe.useState)(!0);return(0,J.jsx)(p.Detail,{actions:(0,J.jsx)(p.ActionPanel,{children:e&&(0,J.jsx)(p.Action,{title:"Install with Homebrew",onAction:async()=>{if(!e)return;let o=new p.Toast({style:p.Toast.Style.Animated,title:"Installing..."});await o.show();try{st("google-chrome"),await o.hide()}catch{await o.hide(),await(0,p.showToast)(p.Toast.Style.Failure,j,"An unknown error occurred while trying to install")}o.title="Installed! Please go back and try again.",o.style=p.Toast.Style.Success,await o.show(),t(!1)}})}),markdown:be})}var I=require("@raycast/api");var Re=require("react/jsx-runtime");function ke(){return(0,I.showToast)(I.Toast.Style.Failure,j,"Something happened while trying to run your command"),(0,Re.jsx)(I.Detail,{markdown:Te})}var n=require("@raycast/api");var W=require("run-applescript"),A=require("@raycast/api");var Oe=require("@raycast/utils");var D=class e{constructor(t,o,r,i,a,s,l){this.title=t;this.url=o;this.favicon=r;this.windowsId=i;this.tabIndex=a;this.sourceLine=s;this.tabId=l}title;url;favicon;windowsId;tabIndex;sourceLine;tabId;static TAB_CONTENTS_SEPARATOR="~~~";static parse(t){let o=t.split(this.TAB_CONTENTS_SEPARATOR);return new e(o[0],o[1],o[2],+o[3],+o[4],t,o[5]??"")}key(){return this.tabId}urlWithoutScheme(){try{return this.url.replace(/(^\w+:|^)\/\//,"").replace("www.","")}catch{return this.url}}realFavicon(){try{return new URL(this.favicon||"/favicon.ico",this.url).href}catch{return this.favicon||""}}googleFavicon(){try{return(0,Oe.getFavicon)(this.url)}catch{return{source:""}}}};var H=require("@raycast/utils");async function Le(e){let t=D.TAB_CONTENTS_SEPARATOR,o=e?`try
            tell application "Google Chrome" to set _favicon to execute tab j of window id _raw_id javascript \xAC
              "document.head.querySelector('link[rel~=icon]') ? document.head.querySelector('link[rel~=icon]').href : '';"
          end try
          if _favicon is missing value then set _favicon to ""`:"";await z();try{return(await(0,W.runAppleScript)(`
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
          ${o}
          set end of _lines to (item j of _w_titles) & "${t}" & (item j of _w_urls) & "${t}" & _favicon & "${t}" & _w_id & "${t}" & j & "${t}" & ((item j of _w_tab_ids) as inches as string)
        end repeat
      end repeat

      set AppleScript's text item delimiters to linefeed
      set _output to _lines as text
      set AppleScript's text item delimiters to ""
      return _output
  `)).split(`
`).filter(i=>i.length!==0).map(i=>D.parse(i))}catch(r){return r.message.includes(`Can't get application "Google Chrome"`)&&A.LocalStorage.removeItem("is-installed"),await z(),[]}}async function te({url:e,query:t,profileCurrent:o,profileOriginal:r,openTabInProfile:i}){await z();let a="",s=l=>`
    set profile to quoted form of "${l}"
    set link to quoted form of "${e||"about:blank"}"
    do shell script "open -na 'Google Chrome' --args --profile-directory=" & profile & " " & link
  `;switch(i){case"default":a=`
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

  `;break;case"profile_current":a=s(o);break;case"profile_original":a=s(r);break}try{return await(0,H.runAppleScript)(a),await(0,A.popToRoot)({clearSearchBar:!0}),!0}catch(l){return await(0,H.showFailureToast)(l),!1}}function lt(e){return`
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
      if _t_index is 0 then error "${S}"
      set _wnd to first window where id is _w_id
  `}async function oe(e,t){try{await(0,H.runAppleScript)(`
    tell application "Google Chrome"
      ${lt(e)}
      ${t}
    end tell
    return true
  `)}catch(o){throw o instanceof Error&&o.message.includes(S)?new Error(S):o}}async function Ie(e){await oe(e,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
  `)}async function Ae(e){await oe(e,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
      close active tab of _wnd
  `)}async function Fe(e){await oe(e,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
      tell active tab of _wnd to reload
  `)}var z=async()=>{if(await A.LocalStorage.getItem("is-installed"))return;if(await(0,W.runAppleScript)(`
set isInstalled to false
try
    do shell script "osascript -e 'exists application \\"Google Chrome\\"'"
    set isInstalled to true
end try

return isInstalled`)==="false")throw new Error(Q);A.LocalStorage.setItem("is-installed",!0)};async function re(e){await z(),await(0,W.runAppleScript)(`
    set link to quoted form of "${e}"
    do shell script "open -na 'Google Chrome' --args --guest " & link
  `)}async function Ne(e){await(0,W.runAppleScript)(`
    tell application "Google Chrome"
      set _wnd to first window where id is ${e}
      set index of _wnd to 1
      activate
    end tell
    return true
  `)}var $=require("@raycast/utils");var c=require("react/jsx-runtime"),E=class{static NewTab=ct;static TabList=dt;static TabHistory=ut;static WindowList=ht};function ct({query:e,url:t}){let{openTabInProfile:o}=(0,n.getPreferenceValues)(),[r]=(0,$.useCachedState)(x,b),i="Open Empty Tab";return e?i=`Search "${e}"`:t&&(i=`Open URL "${t}"`),(0,c.jsx)(n.ActionPanel,{title:"New Tab",children:(0,c.jsx)(n.Action,{onAction:()=>te({url:t,query:e,profileCurrent:r,openTabInProfile:o}),title:i})})}function dt({tab:e,onTabsChanged:t}){return(0,c.jsxs)(n.ActionPanel,{title:e.title,children:[(0,c.jsx)(mt,{tab:e,onTabsChanged:t}),(0,c.jsx)(pt,{tab:e,onTabsChanged:t}),(0,c.jsx)(n.Action,{title:"Open in Guest Window",icon:{source:n.Icon.Person},onAction:async()=>{try{await re(e.url),await(0,n.closeMainWindow)()}catch(o){throw o instanceof Error?new Error(o.message):o}}}),(0,c.jsx)(n.Action.CopyToClipboard,{title:"Copy URL",content:e.url}),(0,c.jsx)(n.Action.CopyToClipboard,{title:"Copy Title",content:e.title,shortcut:{modifiers:["cmd","shift"],key:"enter"}}),(0,c.jsx)(ft,{tab:e,onTabsChanged:t}),(0,c.jsx)(n.ActionPanel.Section,{children:(0,c.jsx)(n.Action.CreateQuicklink,{quicklink:{link:e.url,name:e.title,application:"Google Chrome"},shortcut:{modifiers:["cmd"],key:"s"}})})]})}function ut({title:e,url:t,profile:o,onVisit:r,onResetRanking:i}){let{openTabInProfile:a}=(0,n.getPreferenceValues)(),[s]=(0,$.useCachedState)(x,b);async function l(m){r?.().catch(T=>console.error("Failed to record bookmark visit:",T)),await te({url:t,profileOriginal:o,profileCurrent:s,openTabInProfile:m})}return(0,c.jsxs)(n.ActionPanel,{title:e,children:[(0,c.jsx)(n.Action,{onAction:()=>l(a),title:"Open"}),(0,c.jsx)(n.Action,{title:"Open in Guest Window",icon:{source:n.Icon.Person},onAction:async()=>{r?.().catch(m=>console.error("Failed to record bookmark visit:",m)),await re(t),await(0,n.closeMainWindow)()}}),(0,c.jsxs)(n.ActionPanel.Section,{title:"Open in profile",children:[(0,c.jsx)(n.Action,{onAction:()=>l("profile_current"),title:"Open in Current Profile",shortcut:n.Keyboard.Shortcut.Common.Open}),(0,c.jsx)(n.Action,{onAction:()=>l("profile_original"),title:"Open in Original Profile",shortcut:n.Keyboard.Shortcut.Common.OpenWith})]}),(0,c.jsx)(n.Action.CopyToClipboard,{title:"Copy URL",content:t,shortcut:{modifiers:["cmd"],key:"c"}}),i?(0,c.jsx)(n.ActionPanel.Section,{children:(0,c.jsx)(n.Action,{title:"Reset Ranking",icon:{source:n.Icon.ArrowCounterClockwise},onAction:i,shortcut:{modifiers:["ctrl","shift"],key:"r"}})}):null]})}async function ie(e,t){return e instanceof Error&&e.message===S?(t?.(),await(0,$.showFailureToast)(e,{title:S}),!0):!1}function mt(e){async function t(){try{await Ie(e.tab),await(0,n.closeMainWindow)()}catch(o){if(await ie(o,e.onTabsChanged))return;throw o instanceof Error?new Error("Issue with tab: '"+e.tab.sourceLine+`'
`+o.message):o}}return(0,c.jsx)(n.ActionPanel.Item,{title:"Open Tab",icon:{source:n.Icon.Eye},onAction:t})}function ft(e){async function t(){try{await Ae(e.tab)}catch(o){if(await ie(o,e.onTabsChanged))return;throw o}await(0,n.closeMainWindow)(),e.onTabsChanged?.()}return(0,c.jsx)(n.Action,{title:"Close Tab",icon:{source:n.Icon.XMarkCircle},onAction:t,shortcut:{modifiers:["cmd","shift"],key:"w"}})}function pt(e){async function t(){try{await Fe(e.tab),await(0,n.closeMainWindow)()}catch(o){if(await ie(o,e.onTabsChanged))return;throw o instanceof Error?new Error("Issue with tab: '"+e.tab.sourceLine+`'
`+o.message):o}}return(0,c.jsx)(n.Action,{title:"Reload Tab",icon:{source:n.Icon.ArrowClockwise},onAction:t,shortcut:{modifiers:["cmd","shift"],key:"r"}})}function ht({window:e,refreshWindowsListOnFailure:t}){return(0,c.jsx)(n.ActionPanel,{title:e.title,children:(0,c.jsx)(n.Action,{title:"Focus Window",icon:{source:n.Icon.Window},onAction:async()=>{try{await Ne(e.id),await(0,n.closeMainWindow)()}catch{await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed to focus window",message:"Window may have been closed"}),t&&t()}}})})}var De=require("@raycast/utils"),h=require("@raycast/api");var k=require("react/jsx-runtime"),G=class{static TabList=gt;static TabHistory=wt;static WindowList=yt};function We(e){let t=["javascript:","data:","about:","chrome:","file:"],o=e.toLowerCase().trim();if(t.some(r=>o.startsWith(r)))return{icon:{source:h.Icon.ExclamationMark,tintColor:h.Color.Orange},isInvalid:!0};try{return new URL(e),{icon:(0,De.getFavicon)(e),isInvalid:!1}}catch{return{icon:{source:h.Icon.ExclamationMark,tintColor:h.Color.Orange},isInvalid:!0}}}function wt({profile:e,entry:{url:t,title:o,id:r},type:i,onVisit:a,onResetRanking:s}){let{icon:l,isInvalid:m}=We(t);return(0,k.jsx)(h.List.Item,{id:`${e}-${i}-${r}`,title:o,subtitle:t,icon:l,accessories:m?[{text:"\u26A0\uFE0F Invalid URL - Cannot open",tooltip:"This URL uses an unsupported protocol"}]:void 0,actions:(0,k.jsx)(E.TabHistory,{title:o,url:t,profile:e,onVisit:a,onResetRanking:s})})}function gt(e){return(0,k.jsx)(h.List.Item,{title:e.tab.title,subtitle:e.tab.urlWithoutScheme(),keywords:[e.tab.urlWithoutScheme()],actions:(0,k.jsx)(E.TabList,{tab:e.tab,onTabsChanged:e.onTabsChanged}),icon:e.useOriginalFavicon?e.tab.realFavicon():e.tab.googleFavicon()})}function yt(e){let t=h.Icon.Window;if(e.window.activeTabUrl){let o=We(e.window.activeTabUrl);t=o.isInvalid?{source:h.Icon.Globe,tintColor:h.Color.SecondaryText}:o.icon}return(0,k.jsx)(h.List.Item,{title:e.window.title,icon:t,actions:(0,k.jsx)(E.WindowList,{window:e.window,refreshWindowsListOnFailure:e.refreshWindowsListOnFailure})})}function X(e){if(!e)return{includeTerms:[],excludeTerms:[]};let t=e.trim().split(/\s+/),o=[],r=[];for(let i of t)i.startsWith("\\-")&&i.length>1?o.push(i.slice(1).toLowerCase()):i.startsWith("-")&&i.length>1?r.push(i.slice(1).toLowerCase()):i.length>0&&i!=="-"&&o.push(i.toLowerCase());return{includeTerms:o,excludeTerms:r}}function ne(e,t){let{includeTerms:o,excludeTerms:r}=t,i=o.length===0||o.every(s=>e.includes(s)),a=r.length===0||!r.some(s=>e.includes(s));return i&&a}var Be=require("react/jsx-runtime"),bt=(e,t,o)=>{let r=l=>l.replace(/'/g,"''"),i=t.map(l=>`(${e}.title LIKE '%${r(l)}%' OR ${e}.url LIKE '%${r(l)}%')`),a=o.map(l=>`NOT (${e}.title LIKE '%${r(l)}%' OR ${e}.url LIKE '%${r(l)}%')`),s=[...i,...a];return s.length>0?s.join(" AND "):"1=1"},Tt=(e,t,o,r)=>`SELECT id,
            url,
            title,
            datetime(${t} /
                     1000000 +
                     (strftime('%s', '1601-01-01')),
                     'unixepoch',
                     'localtime') as lastVisited
     FROM ${e}
     WHERE ${bt(e,o,r)}
     AND last_visit_time > 0
     ORDER BY ${t} DESC LIMIT 30;`,_t=(e,t)=>{let o=X(t||""),r=Tt("urls","last_visit_time",o.includeTerms,o.excludeTerms),i=Ce(e);if(!He.existsSync(i))return{isLoading:!1,data:[],errorView:(0,Be.jsx)(q,{})};let[a,s]=(0,F.useState)(!1),[l,m]=(0,F.useState)(0),[T,R]=(0,F.useState)(null);(0,F.useEffect)(()=>()=>{T&&clearTimeout(T)},[T]);let{data:_,isLoading:f,permissionView:g,revalidate:y}=(0,$e.useSQL)(i,r,{onData(){s(!1),m(0),R(null)},onError(v){if(l<1){s(!0),m(l+1);let d=setTimeout(()=>{y(),clearTimeout(d)},1e3);R(d)}else s(!1),m(0),R(null),C.environment.launchType!==C.LaunchType.Background&&C.showToast({style:C.Toast.Style.Failure,title:"Failed to load history",message:v.message,primaryAction:he(v)})}});return{data:_,isLoading:f||a,errorView:g,revalidate:y}};function Ge(e,t){return _t(e,t)}var B=require("react");var Me=require("@raycast/api");var Ue=require("@raycast/utils");var se=require("react/jsx-runtime");function Ve(e=""){let{useOriginalFavicon:t}=(0,Me.getPreferenceValues)(),[o,r]=(0,B.useState)(),[i,a]=(0,B.useState)(!1),{isLoading:s,data:l,revalidate:m}=(0,Ue.usePromise)(async _=>{let f=await Le(_);return r(void 0),a(f.length===0),f},[t],{onError(_){_.message===Q?r((0,se.jsx)(q,{})):r((0,se.jsx)(ke,{}))}}),T=(0,B.useMemo)(()=>{let _=l??[],f=X(e);return f.includeTerms.length===0&&f.excludeTerms.length===0?_:_.filter(g=>{try{let y=`${g.title.toLowerCase()} ${g.urlWithoutScheme().toLowerCase()}`;return ne(y,f)}catch{let y=`${g.title.toLowerCase()} ${g.url.toLowerCase()}`;return ne(y,f)}})},[l,e]);return{data:i?[]:T||[],isLoading:s,errorView:o,revalidate:m}}var ue=require("@raycast/utils");var ae=require("@raycast/api"),le=require("react"),M=require("@raycast/utils"),Z=require("fs");var ce=require("react/jsx-runtime");async function Et(){let e=Y();if(!(0,Z.existsSync)(e))return[{name:"Default",id:"Default"}];let t=await Z.promises.readFile(e,"utf-8"),o=JSON.parse(t).profile.info_cache;return Object.entries(o).map(([r,i])=>({name:i.name,id:r}))}function de({onProfileSelected:e}){let[t,o]=(0,M.useCachedState)(x,b),[r,i]=(0,M.useCachedState)(K,[{name:"Person 1",id:b}]),{data:a}=(0,M.useCachedPromise)(Et);return(0,le.useEffect)(()=>{if(a){i(a);let s=a.some(l=>l.id===t);(!t||!s)&&o(a[0]?.id??b)}},[a]),(0,le.useEffect)(()=>{t&&e?.(t)},[t]),!r||r.length<2?null:(0,ce.jsx)(ae.List.Dropdown,{tooltip:"Select Chrome Profile",value:t,onChange:o,children:r.map(s=>(0,ce.jsx)(ae.List.Dropdown.Item,{value:s.id,title:s.name},s.id))})}var Ke=require("url");function je(e){let t=e.trim();if(!t)return{type:"search",value:t};if(t.startsWith("http://")||t.startsWith("https://"))try{return new Ke.URL(t),{type:"url",value:t}}catch{return{type:"search",value:t}}if(/^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)(?::\d+)?$/.test(t))return{type:"url",value:`https://${t}`};if(/^localhost(?::\d+)?$/i.test(t))return{type:"url",value:`http://${t}`};if(t.includes(".")&&!/\s/.test(t)&&!t.endsWith(".")){let i=t.split("."),a=i[i.length-1],s=i[0];if(i.length>1&&a.length>=2&&s.length>0)return{type:"url",value:`https://${t}`}}return{type:"search",value:t}}var u=require("react/jsx-runtime");function Ct(e,t){if(!t||t.length===0)return[];let o=t.findIndex(r=>r?.profile?.id===e);if(o>0){let[r]=t.splice(o,1);t.unshift(r)}return t}function Qe(){let[e,t]=(0,U.useState)(),[o]=(0,ue.useCachedState)(K),[r]=(0,ue.useCachedState)(x,b),[i,a]=(0,U.useState)([]),s=Ge(r,e),{data:l,isLoading:m,errorView:T,revalidate:R}=Ve(),{useOriginalFavicon:_}=(0,w.getPreferenceValues)();if((0,U.useEffect)(()=>{if(o&&r){let d=o.find(O=>O?.id===r);d&&s?a([{data:s.data,isLoading:s.isLoading,errorView:s.errorView,revalidate:s.revalidate,profile:d}]):(!s||!d)&&a([])}},[o,r,s.isLoading]),T||i?.some(d=>d.errorView)){let d=i?.find(O=>O.errorView)?.errorView;return T||d}let f=je(e||""),g,y,v;return f.value?f.type==="url"?(g=`Open URL "${e}"`,v=w.Icon.Globe,y=(0,u.jsx)(E.NewTab,{url:f.value})):(g=`Search "${e}"`,v=w.Icon.MagnifyingGlass,y=(0,u.jsx)(E.NewTab,{query:e})):(g="Open Empty Tab",v=w.Icon.Plus,y=(0,u.jsx)(E.NewTab,{})),(0,u.jsxs)(w.List,{onSearchTextChange:t,isLoading:m||i?.find(d=>d.isLoading)?.isLoading,searchBarAccessory:(0,u.jsx)(de,{}),children:[(0,u.jsx)(w.List.Section,{title:"New Tab",children:(0,u.jsx)(w.List.Item,{title:g,icon:v,actions:(0,u.jsx)(u.Fragment,{children:y})})},"new-tab"),(0,u.jsx)(w.List.Section,{title:"Open Tabs - All",children:l?.map(d=>(0,u.jsx)(G.TabList,{tab:d,useOriginalFavicon:_,onTabsChanged:R},d.key()))},"open-tabs"),Ct(r,i).filter(d=>d?.profile?.id).map(d=>(0,u.jsx)(w.List.Section,{title:`History - ${d.profile.name}`,children:d.data?.map(O=>(0,u.jsx)(G.TabHistory,{entry:O,profile:d.profile.id,type:"History"},`${d.profile.id}-${O.id}`))},d.profile.id))]})}
