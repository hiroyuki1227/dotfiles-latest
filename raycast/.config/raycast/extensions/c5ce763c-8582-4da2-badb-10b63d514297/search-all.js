"use strict";var at=Object.create;var q=Object.defineProperty;var st=Object.getOwnPropertyDescriptor;var lt=Object.getOwnPropertyNames;var ct=Object.getPrototypeOf,mt=Object.prototype.hasOwnProperty;var dt=(e,t)=>{for(var o in t)q(e,o,{get:t[o],enumerable:!0})},be=(e,t,o,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of lt(t))!mt.call(e,i)&&i!==o&&q(e,i,{get:()=>t[i],enumerable:!(r=st(t,i))||r.enumerable});return e};var v=(e,t,o)=>(o=e!=null?at(ct(e)):{},be(t||!e||!e.__esModule?q(o,"default",{value:e,enumerable:!0}):o,e)),ut=e=>be(q({},"__esModule",{value:!0}),e);var $t={};dt($t,{default:()=>it});module.exports=ut($t);var E=require("@raycast/api"),ot=require("react");var wt=require("@raycast/api");var Re=v(require("fs"));var G=v(require("fs")),M=v(require("path"));var _e=require("@raycast/api"),Te=()=>{if(!process.env.HOME)throw new Error("$HOME environment variable is not set.");return M.default.join(process.env.HOME,"Library")},ae=(e,t)=>{let{profilePath:o}=(0,_e.getPreferenceValues)(),r;return o?r=M.default.join(o,e):r=M.default.join(Te(),...ve,t??b,e),r},ke=e=>ae("History",e),z=()=>M.default.join(Te(),...Pe),pt=e=>ae("Bookmarks",e),ft=e=>ae("AccountBookmarks",e);function Se(e){let t=[];return e.type==="folder"?e.children.forEach(o=>{t.push(...Se(o))}):e.type==="url"&&e.url&&t.push({id:e.id,url:e.url,title:e.name,lastVisited:new Date(e.date_added)}),t}var Ee=e=>{let t=[];return Object.keys(e.roots).forEach(o=>{let r=e.roots[o],i=Se(r);t.push(...i)}),t},Ce=async e=>{let t=ft(e);if(G.default.existsSync(t))try{let i=await G.default.promises.readFile(t,{encoding:"utf-8"}),s=Ee(JSON.parse(i));if(s.length>0)return s}catch{}let o=pt(e);if(!G.default.existsSync(o))throw new Error(X);let r=await G.default.promises.readFile(o,{encoding:"utf-8"});return Ee(JSON.parse(r))};var ht=()=>{try{let e=z(),t=Re.default.readFileSync(e,"utf-8"),o=JSON.parse(t).profile.info_cache;return o?Object.keys(o)[0]:"Default"}catch{return"Default"}},ve=["Application Support","Google","Chrome"],Pe=["Application Support","Google","Chrome","Local State"],b=ht(),S="CHROME_PROFILE_KEY",xe="CHROME_PROFILES_KEY",Le=`
  # \u{1F6A8}Error: Google Chrome browser is not installed
  ## This extension depends on Google Chrome browser. You must install it to continue.

  If you have [Homebrew](https://brew.sh/) installed then press \u23CE (Enter Key) to install Google Chrome browser.

  [Click here](https://www.google.com/chrome/) if you want to download manually.

  [![Google Chrome](https://www.google.com/chrome/static/images/chrome-logo-m100.svg)]()
`;var Oe=`
# \u{1F6A8}Error: Something happened while trying to run your command

[![Google Chrome](https://www.google.com/chrome/static/images/chrome-logo-m100.svg)]()
`,Z="An Error Occurred",A="Google Chrome not installed",X="Google Chrome has no bookmarks.",P="This tab is no longer open";var gt=require("react/jsx-runtime");var Ie=require("react"),w=require("@raycast/api"),se=require("child_process");var De=require("os"),Fe=require("path"),ee=require("react/jsx-runtime"),yt=(()=>{try{return(0,se.execSync)("brew --prefix",{encoding:"utf8"}).trim()}catch{return(0,De.cpus)()[0].model.includes("Apple")?"/opt/homebrew":"/usr/local"}})();function Ae(){return(0,Fe.join)(yt,"bin/brew")}function bt(e){try{return(0,se.execSync)(`${Ae()} install --cask ${e}`,{maxBuffer:10*1024*1024})}catch(t){let o=t;throw o&&o.code===127?(o.stderr=`Brew executable not found at ${Ae()}`,o):t}}function I(){let[e,t]=(0,Ie.useState)(!0);return(0,ee.jsx)(w.Detail,{actions:(0,ee.jsx)(w.ActionPanel,{children:e&&(0,ee.jsx)(w.Action,{title:"Install with Homebrew",onAction:async()=>{if(!e)return;let o=new w.Toast({style:w.Toast.Style.Animated,title:"Installing..."});await o.show();try{bt("google-chrome"),await o.hide()}catch{await o.hide(),await(0,w.showToast)(w.Toast.Style.Failure,Z,"An unknown error occurred while trying to install")}o.title="Installed! Please go back and try again.",o.style=w.Toast.Style.Success,await o.show(),t(!1)}})}),markdown:Le})}var D=require("@raycast/api");var Ne=require("react/jsx-runtime");function te(){return(0,D.showToast)(D.Toast.Style.Failure,Z,"Something happened while trying to run your command"),(0,Ne.jsx)(D.Detail,{markdown:Oe})}var n=require("@raycast/api");var V=require("run-applescript"),F=require("@raycast/api");var He=require("@raycast/utils");var U=class e{constructor(t,o,r,i,s,a,l){this.title=t;this.url=o;this.favicon=r;this.windowsId=i;this.tabIndex=s;this.sourceLine=a;this.tabId=l}title;url;favicon;windowsId;tabIndex;sourceLine;tabId;static TAB_CONTENTS_SEPARATOR="~~~";static parse(t){let o=t.split(this.TAB_CONTENTS_SEPARATOR);return new e(o[0],o[1],o[2],+o[3],+o[4],t,o[5]??"")}key(){return this.tabId}urlWithoutScheme(){try{return this.url.replace(/(^\w+:|^)\/\//,"").replace("www.","")}catch{return this.url}}realFavicon(){try{return new URL(this.favicon||"/favicon.ico",this.url).href}catch{return this.favicon||""}}googleFavicon(){try{return(0,He.getFavicon)(this.url)}catch{return{source:""}}}};var K=require("@raycast/utils");async function Be(e){let t=U.TAB_CONTENTS_SEPARATOR,o=e?`try
            tell application "Google Chrome" to set _favicon to execute tab j of window id _raw_id javascript \xAC
              "document.head.querySelector('link[rel~=icon]') ? document.head.querySelector('link[rel~=icon]').href : '';"
          end try
          if _favicon is missing value then set _favicon to ""`:"";await oe();try{return(await(0,V.runAppleScript)(`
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
`).filter(i=>i.length!==0).map(i=>U.parse(i))}catch(r){return r.message.includes(`Can't get application "Google Chrome"`)&&F.LocalStorage.removeItem("is-installed"),await oe(),[]}}async function le({url:e,query:t,profileCurrent:o,profileOriginal:r,openTabInProfile:i}){await oe();let s="",a=l=>`
    set profile to quoted form of "${l}"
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

  `;break;case"profile_current":s=a(o);break;case"profile_original":s=a(r);break}try{return await(0,K.runAppleScript)(s),await(0,F.popToRoot)({clearSearchBar:!0}),!0}catch(l){return await(0,K.showFailureToast)(l),!1}}function _t(e){return`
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
      if _t_index is 0 then error "${P}"
      set _wnd to first window where id is _w_id
  `}async function ce(e,t){try{await(0,K.runAppleScript)(`
    tell application "Google Chrome"
      ${_t(e)}
      ${t}
    end tell
    return true
  `)}catch(o){throw o instanceof Error&&o.message.includes(P)?new Error(P):o}}async function We(e){await ce(e,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
  `)}async function $e(e){await ce(e,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
      close active tab of _wnd
  `)}async function Ge(e){await ce(e,`
      activate
      set index of _wnd to 1
      set active tab index of _wnd to _t_index
      tell active tab of _wnd to reload
  `)}var oe=async()=>{if(await F.LocalStorage.getItem("is-installed"))return;if(await(0,V.runAppleScript)(`
set isInstalled to false
try
    do shell script "osascript -e 'exists application \\"Google Chrome\\"'"
    set isInstalled to true
end try

return isInstalled`)==="false")throw new Error(A);F.LocalStorage.setItem("is-installed",!0)};async function me(e){await oe(),await(0,V.runAppleScript)(`
    set link to quoted form of "${e}"
    do shell script "open -na 'Google Chrome' --args --guest " & link
  `)}async function Me(e){await(0,V.runAppleScript)(`
    tell application "Google Chrome"
      set _wnd to first window where id is ${e}
      set index of _wnd to 1
      activate
    end tell
    return true
  `)}var Q=require("@raycast/utils");var c=require("react/jsx-runtime"),N=class{static NewTab=Tt;static TabList=kt;static TabHistory=St;static WindowList=Rt};function Tt({query:e,url:t}){let{openTabInProfile:o}=(0,n.getPreferenceValues)(),[r]=(0,Q.useCachedState)(S,b),i="Open Empty Tab";return e?i=`Search "${e}"`:t&&(i=`Open URL "${t}"`),(0,c.jsx)(n.ActionPanel,{title:"New Tab",children:(0,c.jsx)(n.Action,{onAction:()=>le({url:t,query:e,profileCurrent:r,openTabInProfile:o}),title:i})})}function kt({tab:e,onTabsChanged:t}){return(0,c.jsxs)(n.ActionPanel,{title:e.title,children:[(0,c.jsx)(Ct,{tab:e,onTabsChanged:t}),(0,c.jsx)(Pt,{tab:e,onTabsChanged:t}),(0,c.jsx)(n.Action,{title:"Open in Guest Window",icon:{source:n.Icon.Person},onAction:async()=>{try{await me(e.url),await(0,n.closeMainWindow)()}catch(o){throw o instanceof Error?new Error(o.message):o}}}),(0,c.jsx)(n.Action.CopyToClipboard,{title:"Copy URL",content:e.url}),(0,c.jsx)(n.Action.CopyToClipboard,{title:"Copy Title",content:e.title,shortcut:{modifiers:["cmd","shift"],key:"enter"}}),(0,c.jsx)(vt,{tab:e,onTabsChanged:t}),(0,c.jsx)(n.ActionPanel.Section,{children:(0,c.jsx)(n.Action.CreateQuicklink,{quicklink:{link:e.url,name:e.title,application:"Google Chrome"},shortcut:{modifiers:["cmd"],key:"s"}})})]})}function St({title:e,url:t,profile:o,onVisit:r,onResetRanking:i}){let{openTabInProfile:s}=(0,n.getPreferenceValues)(),[a]=(0,Q.useCachedState)(S,b);async function l(d){r?.().catch(p=>console.error("Failed to record bookmark visit:",p)),await le({url:t,profileOriginal:o,profileCurrent:a,openTabInProfile:d})}return(0,c.jsxs)(n.ActionPanel,{title:e,children:[(0,c.jsx)(n.Action,{onAction:()=>l(s),title:"Open"}),(0,c.jsx)(n.Action,{title:"Open in Guest Window",icon:{source:n.Icon.Person},onAction:async()=>{r?.().catch(d=>console.error("Failed to record bookmark visit:",d)),await me(t),await(0,n.closeMainWindow)()}}),(0,c.jsxs)(n.ActionPanel.Section,{title:"Open in profile",children:[(0,c.jsx)(n.Action,{onAction:()=>l("profile_current"),title:"Open in Current Profile",shortcut:n.Keyboard.Shortcut.Common.Open}),(0,c.jsx)(n.Action,{onAction:()=>l("profile_original"),title:"Open in Original Profile",shortcut:n.Keyboard.Shortcut.Common.OpenWith})]}),(0,c.jsx)(n.Action.CopyToClipboard,{title:"Copy URL",content:t,shortcut:{modifiers:["cmd"],key:"c"}}),i?(0,c.jsx)(n.ActionPanel.Section,{children:(0,c.jsx)(n.Action,{title:"Reset Ranking",icon:{source:n.Icon.ArrowCounterClockwise},onAction:i,shortcut:{modifiers:["ctrl","shift"],key:"r"}})}):null]})}async function de(e,t){return e instanceof Error&&e.message===P?(t?.(),await(0,Q.showFailureToast)(e,{title:P}),!0):!1}function Ct(e){async function t(){try{await We(e.tab),await(0,n.closeMainWindow)()}catch(o){if(await de(o,e.onTabsChanged))return;throw o instanceof Error?new Error("Issue with tab: '"+e.tab.sourceLine+`'
`+o.message):o}}return(0,c.jsx)(n.ActionPanel.Item,{title:"Open Tab",icon:{source:n.Icon.Eye},onAction:t})}function vt(e){async function t(){try{await $e(e.tab)}catch(o){if(await de(o,e.onTabsChanged))return;throw o}await(0,n.closeMainWindow)(),e.onTabsChanged?.()}return(0,c.jsx)(n.Action,{title:"Close Tab",icon:{source:n.Icon.XMarkCircle},onAction:t,shortcut:{modifiers:["cmd","shift"],key:"w"}})}function Pt(e){async function t(){try{await Ge(e.tab),await(0,n.closeMainWindow)()}catch(o){if(await de(o,e.onTabsChanged))return;throw o instanceof Error?new Error("Issue with tab: '"+e.tab.sourceLine+`'
`+o.message):o}}return(0,c.jsx)(n.Action,{title:"Reload Tab",icon:{source:n.Icon.ArrowClockwise},onAction:t,shortcut:{modifiers:["cmd","shift"],key:"r"}})}function Rt({window:e,refreshWindowsListOnFailure:t}){return(0,c.jsx)(n.ActionPanel,{title:e.title,children:(0,c.jsx)(n.Action,{title:"Focus Window",icon:{source:n.Icon.Window},onAction:async()=>{try{await Me(e.id),await(0,n.closeMainWindow)()}catch{await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed to focus window",message:"Window may have been closed"}),t&&t()}}})})}var Ue=require("@raycast/utils"),g=require("@raycast/api");var x=require("react/jsx-runtime"),R=class{static TabList=Lt;static TabHistory=xt;static WindowList=Ot};function Ve(e){let t=["javascript:","data:","about:","chrome:","file:"],o=e.toLowerCase().trim();if(t.some(r=>o.startsWith(r)))return{icon:{source:g.Icon.ExclamationMark,tintColor:g.Color.Orange},isInvalid:!0};try{return new URL(e),{icon:(0,Ue.getFavicon)(e),isInvalid:!1}}catch{return{icon:{source:g.Icon.ExclamationMark,tintColor:g.Color.Orange},isInvalid:!0}}}function xt({profile:e,entry:{url:t,title:o,id:r},type:i,onVisit:s,onResetRanking:a}){let{icon:l,isInvalid:d}=Ve(t);return(0,x.jsx)(g.List.Item,{id:`${e}-${i}-${r}`,title:o,subtitle:t,icon:l,accessories:d?[{text:"\u26A0\uFE0F Invalid URL - Cannot open",tooltip:"This URL uses an unsupported protocol"}]:void 0,actions:(0,x.jsx)(N.TabHistory,{title:o,url:t,profile:e,onVisit:s,onResetRanking:a})})}function Lt(e){return(0,x.jsx)(g.List.Item,{title:e.tab.title,subtitle:e.tab.urlWithoutScheme(),keywords:[e.tab.urlWithoutScheme()],actions:(0,x.jsx)(N.TabList,{tab:e.tab,onTabsChanged:e.onTabsChanged}),icon:e.useOriginalFavicon?e.tab.realFavicon():e.tab.googleFavicon()})}function Ot(e){let t=g.Icon.Window;if(e.window.activeTabUrl){let o=Ve(e.window.activeTabUrl);t=o.isInvalid?{source:g.Icon.Globe,tintColor:g.Color.SecondaryText}:o.icon}return(0,x.jsx)(g.List.Item,{title:e.window.title,icon:t,actions:(0,x.jsx)(N.WindowList,{window:e.window,refreshWindowsListOnFailure:e.refreshWindowsListOnFailure})})}var Y=require("react");var Ke=require("@raycast/api");var Qe=require("@raycast/utils");function H(e){if(!e)return{includeTerms:[],excludeTerms:[]};let t=e.trim().split(/\s+/),o=[],r=[];for(let i of t)i.startsWith("\\-")&&i.length>1?o.push(i.slice(1).toLowerCase()):i.startsWith("-")&&i.length>1?r.push(i.slice(1).toLowerCase()):i.length>0&&i!=="-"&&o.push(i.toLowerCase());return{includeTerms:o,excludeTerms:r}}function j(e,t){let{includeTerms:o,excludeTerms:r}=t,i=o.length===0||o.every(a=>e.includes(a)),s=r.length===0||!r.some(a=>e.includes(a));return i&&s}var ue=require("react/jsx-runtime");function je(e=""){let{useOriginalFavicon:t}=(0,Ke.getPreferenceValues)(),[o,r]=(0,Y.useState)(),[i,s]=(0,Y.useState)(!1),{isLoading:a,data:l,revalidate:d}=(0,Qe.usePromise)(async y=>{let h=await Be(y);return r(void 0),s(h.length===0),h},[t],{onError(y){y.message===A?r((0,ue.jsx)(I,{})):r((0,ue.jsx)(te,{}))}}),p=(0,Y.useMemo)(()=>{let y=l??[],h=H(e);return h.includeTerms.length===0&&h.excludeTerms.length===0?y:y.filter(T=>{try{let k=`${T.title.toLowerCase()} ${T.urlWithoutScheme().toLowerCase()}`;return j(k,h)}catch{let k=`${T.title.toLowerCase()} ${T.url.toLowerCase()}`;return j(k,h)}})},[l,e]);return{data:i?[]:p||[],isLoading:a,errorView:o,revalidate:d}}var ze=v(require("fs")),C=v(require("@raycast/api")),Xe=require("@raycast/utils");var Ye=v(require("node:fs")),Je=v(require("node:path")),L=require("@raycast/api"),qe=e=>{let t=!0,o="[Extension Name]...",r="";try{let a=JSON.parse(Ye.readFileSync(Je.join(L.environment.assetsPath,"..","package.json"),"utf8"));o=`[${a.title}]...`,r=`https://raycast.com/${a.owner||a.author}/${a.name}`,(!a.owner||a.access==="public")&&(t=!1)}catch{}let i=L.environment.isDevelopment||t,s=e instanceof Error?e?.stack||e?.message||"":String(e);return{title:i?"Copy Logs":"Report Error",onAction(a){a.hide(),i?L.Clipboard.copy(s):(0,L.open)(`https://github.com/raycast/extensions/issues/new?&labels=extension%2Cbug&template=extension_bug_report.yml&title=${encodeURIComponent(o)}&extension-url=${encodeURI(r)}&description=${encodeURIComponent(`#### Error:
\`\`\`
${s}
\`\`\`
`)}`)}}};var B=require("react");var Ze=require("react/jsx-runtime"),At=(e,t,o)=>{let r=l=>l.replace(/'/g,"''"),i=t.map(l=>`(${e}.title LIKE '%${r(l)}%' OR ${e}.url LIKE '%${r(l)}%')`),s=o.map(l=>`NOT (${e}.title LIKE '%${r(l)}%' OR ${e}.url LIKE '%${r(l)}%')`),a=[...i,...s];return a.length>0?a.join(" AND "):"1=1"},It=(e,t,o,r)=>`SELECT id,
            url,
            title,
            datetime(${t} /
                     1000000 +
                     (strftime('%s', '1601-01-01')),
                     'unixepoch',
                     'localtime') as lastVisited
     FROM ${e}
     WHERE ${At(e,o,r)}
     AND last_visit_time > 0
     ORDER BY ${t} DESC LIMIT 30;`,Dt=(e,t)=>{let o=H(t||""),r=It("urls","last_visit_time",o.includeTerms,o.excludeTerms),i=ke(e);if(!ze.existsSync(i))return{isLoading:!1,data:[],errorView:(0,Ze.jsx)(I,{})};let[s,a]=(0,B.useState)(!1),[l,d]=(0,B.useState)(0),[p,_]=(0,B.useState)(null);(0,B.useEffect)(()=>()=>{p&&clearTimeout(p)},[p]);let{data:y,isLoading:h,permissionView:T,revalidate:k}=(0,Xe.useSQL)(i,r,{onData(){a(!1),d(0),_(null)},onError(f){if(l<1){a(!0),d(l+1);let m=setTimeout(()=>{k(),clearTimeout(m)},1e3);_(m)}else a(!1),d(0),_(null),C.environment.launchType!==C.LaunchType.Background&&C.showToast({style:C.Toast.Style.Failure,title:"Failed to load history",message:f.message,primaryAction:qe(f)})}});return{data:y,isLoading:h||s,errorView:T,revalidate:k}};function pe(e,t){return Dt(e,t)}var rt=require("@raycast/utils");var Nt=require("@raycast/api"),Ht=require("react");var fe=require("@raycast/api"),he=require("react"),J=require("@raycast/utils"),re=require("fs");var we=require("react/jsx-runtime");async function Ft(){let e=z();if(!(0,re.existsSync)(e))return[{name:"Default",id:"Default"}];let t=await re.promises.readFile(e,"utf-8"),o=JSON.parse(t).profile.info_cache;return Object.entries(o).map(([r,i])=>({name:i.name,id:r}))}function ie({onProfileSelected:e}){let[t,o]=(0,J.useCachedState)(S,b),[r,i]=(0,J.useCachedState)(xe,[{name:"Person 1",id:b}]),{data:s}=(0,J.useCachedPromise)(Ft);return(0,he.useEffect)(()=>{if(s){i(s);let a=s.some(l=>l.id===t);(!t||!a)&&o(s[0]?.id??b)}},[s]),(0,he.useEffect)(()=>{t&&e?.(t)},[t]),!r||r.length<2?null:(0,we.jsx)(fe.List.Dropdown,{tooltip:"Select Chrome Profile",value:t,onChange:o,children:r.map(a=>(0,we.jsx)(fe.List.Dropdown.Item,{value:a.id,title:a.name},a.id))})}var Bt=require("@raycast/utils");var Wt=require("react/jsx-runtime"),et=e=>e?e.reduce((t,o)=>{let r=new Date(o.lastVisited).toLocaleDateString(void 0,{weekday:"long",year:"numeric",month:"long",day:"numeric"}),i=t.get(r)??[];return i.push(o),t.set(r,i),t},new Map):new Map;var W=require("react");var ne=require("@raycast/utils");var ge=require("react/jsx-runtime");function tt(e,t){let[o,r]=(0,W.useState)(!1),[i,s]=(0,W.useState)(),{isLoading:a,data:l,revalidate:d}=(0,ne.usePromise)(async(f,m)=>{let $=await Ce(f);s(void 0),r($.length===0);let O=H(m||"");return O.includeTerms.length===0&&O.excludeTerms.length===0?$:$.filter(ye=>{let nt=`${ye.title.toLowerCase()} ${ye.url.toLowerCase()}`;return j(nt,O)})},[e,t],{onError(f){f.message===A?s((0,ge.jsx)(I,{})):f.message===X?r(!0):s((0,ge.jsx)(te,{}))}}),p=o?[]:l||[],_=(0,W.useMemo)(()=>new Map(p.map((f,m)=>[f.id,m])),[p]),y=(0,W.useMemo)(()=>[...p],[p]),{data:h,visitItem:T,resetRanking:k}=(0,ne.useFrecencySorting)(y,{namespace:"bookmarks",key:f=>f.url,sortUnvisited:(f,m)=>(_.get(f.id)??0)-(_.get(m.id)??0)});return{errorView:i,isLoading:a,data:h,revalidate:d,visitItem:T,resetRanking:k}}var u=require("react/jsx-runtime");function it(){let{useOriginalFavicon:e}=(0,E.getPreferenceValues)(),[t,o]=(0,ot.useState)(""),[r]=(0,rt.useCachedState)(S,b),{data:i,isLoading:s,revalidate:a}=je(t),{data:l=[],isLoading:d,revalidate:p}=pe(r,t),{data:_,isLoading:y,revalidate:h,visitItem:T,resetRanking:k}=tt(r,t);return(0,u.jsxs)(E.List,{isLoading:s||d||y,onSearchTextChange:o,throttle:!0,searchBarAccessory:(0,u.jsx)(ie,{onProfileSelected:m=>{p?.(m),h(m)}}),children:[(0,u.jsx)(E.List.Section,{title:"Tabs",children:s?(0,u.jsx)(E.List.Item,{title:"Loading tabs..."},"loading tab list item"):i.length===0?(0,u.jsx)(E.List.Item,{title:"No tabs found"},"empty tab list item"):i.map(m=>(0,u.jsx)(R.TabList,{tab:m,useOriginalFavicon:e,onTabsChanged:a},m.key()))}),l.length===0?(0,u.jsx)(E.List.Section,{title:"History",children:(0,u.jsx)(E.List.Item,{title:"No history found"})}):Array.from(et(l).entries(),([m,$])=>(0,u.jsx)(E.List.Section,{title:"History "+m,children:$.map(O=>(0,u.jsx)(R.TabHistory,{entry:O,profile:r,type:"History"},O.id))},m)),(0,u.jsx)(E.List.Section,{title:"Bookmarks",children:_.length===0?(0,u.jsx)(E.List.Item,{title:"No bookmarks found"},"empty bookmark list item"):_.map(m=>(0,u.jsx)(R.TabHistory,{entry:m,profile:r,type:"Bookmark",onVisit:()=>T(m),onResetRanking:()=>k(m)},m.id))})]})}
