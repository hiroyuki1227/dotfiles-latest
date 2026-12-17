"use strict";var P=Object.defineProperty;var D=Object.getOwnPropertyDescriptor;var O=Object.getOwnPropertyNames;var B=Object.prototype.hasOwnProperty;var F=(e,t)=>{for(var s in t)P(e,s,{get:t[s],enumerable:!0})},V=(e,t,s,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of O(t))!B.call(e,n)&&n!==s&&P(e,n,{get:()=>t[n],enumerable:!(i=D(t,n))||i.enumerable});return e};var _=e=>V(P({},"__esModule",{value:!0}),e);var K={};F(K,{default:()=>N});module.exports=_(K);var r=require("@raycast/api"),f=require("@raycast/utils"),R=require("react");var $=require("@raycast/api");var C=require("@linear/sdk"),L=require("@raycast/api"),b=require("@raycast/utils"),y=null;async function z(e,t,s,i,n){let u=JSON.stringify({query:s,variables:i}),c=new Headers(t.headers);new Headers(n).forEach((p,I)=>c.set(I,p)),c.set("Content-Type","application/json");let a=await fetch(e,{...t,method:"POST",headers:Object.fromEntries(c.entries()),body:u}),o=a.headers.get("Content-Type")?.startsWith("application/json")?await a.json():await a.text();if(typeof o!="string"&&a.ok&&!o.errors&&o.data)return{...o,headers:a.headers,status:a.status};throw new Error(typeof o=="string"?o:o.errors?.[0]?.message??`GraphQL Error (${a.status})`)}var k=b.OAuthService.linear({scope:"read write",onAuthorize({token:e}){y=new C.LinearClient({accessToken:e,headers:{"public-file-urls-expire-in":"60","linear-raycast-extension-name":L.environment.extensionName}});let t=y.client;t.rawRequest=((s,i,n)=>z(t.url,t.options,s,i,n))}});function A(){if(!y)throw new Error("No linear client initialized");return{linearClient:y,graphQLClient:y.client}}var G=(0,$.getPreferenceValues)();var H=`
  id
  identifier
  title
  branchName
  priority
  priorityLabel
  estimate
  dueDate
  updatedAt
  url
  number
  labels {
    nodes {
      id
      name
      color
    }
  }
  state {
    id
    type
    name
    color
  }
  assignee {
    id
    displayName
    email
    avatarUrl
  }
  team {
    id
    issueEstimationType
    issueEstimationAllowZero
    issueEstimationExtended
    activeCycle {
      id
    }
  }
  cycle {
    id
    number
    startsAt
    endsAt
    completedAt
  }
  parent {
    id
    title
    number
    state {
      type
      color
    }
  }
  project {
    id
    name
    icon
    color
  }
  projectMilestone {
    id
    name
  }
`;async function x({widgetIssueView:e,widgetIssueStatus:t,widgetIssueSort:s},i){let{graphQLClient:n}=A(),u={[e==="created"?"creator":"assignee"]:{isMe:{eq:!0}},...t!=="all"&&{state:{type:{eq:t}}},...G.shouldHideRedundantIssues&&{completedAt:{null:!0},canceledAt:{null:!0}}},c=async(o,p)=>{let{data:I}=await n.rawRequest(`
        query($filter: IssueFilter!, $first: Int) {
          issues(first: $first, orderBy: updatedAt, filter: $filter) {
            nodes {
              ${H}
            }
          }
        }
      `,{filter:p===void 0?u:{...u,priority:{eq:p}},first:o});return I?.issues.nodes??[]};if(s!=="priority")return c(i);let a=[];for(let o of[1,2,3,4,0]){if(a.length>=i)break;a.push(...await c(i-a.length,o))}return a}var J=require("lodash");var Z={triage:{light:"light/triage.svg",dark:"dark/triage.svg"},backlog:{light:"light/backlog.svg",dark:"dark/backlog.svg"},unstarted:{light:"light/unstarted.svg",dark:"dark/unstarted.svg"},started:{light:"light/started.svg",dark:"dark/started.svg"},completed:{light:"light/completed.svg",dark:"dark/completed.svg"},canceled:{light:"light/canceled.svg",dark:"dark/canceled.svg"}};function S(e){return{source:Z[e.type],tintColor:{light:e.color,dark:e.color,adjustContrast:!0}}}var T=require("node:crypto"),g=class extends Error{};async function q(e){let t=e.personalAccessToken?void 0:await e.client.getTokens(),s=e.personalAccessToken??t?.refreshToken??t?.accessToken;return s?(0,T.createHash)("sha256").update(s).digest("hex").slice(0,16):"signed-out"}async function v(e){let t=await e.client.getTokens();t?.isExpired()&&!t.refreshToken&&await e.client.removeTokens(),await e.authorize()}async function E(e,t){if(e.personalAccessToken){e.onAuthorize?.({token:e.personalAccessToken,type:"personal"});return}let s=await e.client.getTokens();if(!s?.accessToken)throw new g("Log into your account.");if(s.isExpired()){if(!s.refreshToken)throw new g("Log in again.");let i={client_id:e.clientId,refresh_token:s.refreshToken,grant_type:"refresh_token"},n=e.bodyEncoding==="url-encoded",u=await fetch(e.refreshTokenUrl??e.tokenUrl,{method:"POST",signal:t,headers:{"Content-Type":n?"application/x-www-form-urlencoded":"application/json"},body:n?new URLSearchParams(i):JSON.stringify(i)});if(u.status===400||u.status===401)throw new g("Log in again.");if(!u.ok)throw new Error("Could not refresh the account. Will retry in the background.");let c=e.tokenRefreshResponseParser(await u.json());if(!c.access_token)throw new g("Log in again.");await e.client.setTokens({...c,refresh_token:c.refresh_token??s.refreshToken}),s=await e.client.getTokens()}if(!s?.accessToken)throw new g("Log into your account.");e.onAuthorize?.({token:s.accessToken,type:"oauth",idToken:s.idToken})}var l=require("react/jsx-runtime");async function Q(e,t){try{await(0,r.launchCommand)({name:e,type:r.LaunchType.UserInitiated,context:t})}catch(s){await(0,f.showFailureToast)(s,{title:"Could not open your issues"})}}function N(){let{widgetIssueView:e,widgetIssueStatus:t,widgetIssueSort:s}=(0,r.getPreferenceValues)(),i=e==="created"?"created-issues":"assigned-issues",n=(0,R.useRef)(null),{data:u,isLoading:c,revalidate:a}=(0,f.usePromise)(()=>q(k)),{data:o,error:p,isLoading:I,revalidate:w}=(0,f.useCachedPromise)(async(d,M)=>{await E(k,n.current?.signal);let U=await x(d,12);return{account:M,issues:U.map(m=>({id:m.id,title:m.title,identifier:m.identifier,state:{type:m.state.type,color:m.state.color,name:m.state.name}}))}},[{widgetIssueView:e,widgetIssueStatus:t,widgetIssueSort:s},u??""],{abortable:n,execute:u!==void 0,keepPreviousData:!0,onError:()=>{}});(0,R.useEffect)(()=>{let d=setInterval(w,6e4);return()=>clearInterval(d)},[w]);let h=p instanceof g,W=!o||h||o.account!==u?[]:o.issues,j=(0,l.jsxs)(r.ActionPanel,{children:[(0,l.jsx)(r.Action,{title:h?"Log in":"Open My Issues",icon:h?r.Icon.Person:r.Icon.List,onAction:async()=>{if(!h)return Q(i);try{await v(k),await a(),await w()}catch(d){await(0,f.showFailureToast)(d,{title:"Could not sign in"})}}}),(0,l.jsx)(r.Action,{title:"Refresh Issues",icon:r.Icon.ArrowClockwise,onAction:w})]});return(0,l.jsxs)(r.Widget.List,{isLoading:c||I,actions:j,children:[h?(0,l.jsx)(r.Widget.EmptyState,{title:"Log into your account",subtitle:"Sign in to Linear to see your issues."}):(0,l.jsx)(r.Widget.EmptyState,{title:"My Issues",subtitle:p?"Couldn't load. Try refreshing.":"Nothing here"}),W.map(d=>(0,l.jsx)(r.Widget.List.Item,{id:d.id,title:d.title,subtitle:d.identifier,icon:S(d.state),actions:(0,l.jsx)(r.ActionPanel,{children:(0,l.jsx)(r.Action,{title:"Open Issue",icon:r.Icon.Document,onAction:()=>Q(i,{widgetIssueId:d.id})})})},d.id))]})}
