"use strict";var Ni=Object.create;var Ct=Object.defineProperty;var Oi=Object.getOwnPropertyDescriptor;var Vi=Object.getOwnPropertyNames;var qi=Object.getPrototypeOf,Wi=Object.prototype.hasOwnProperty;var Qi=(e,t)=>{for(var s in t)Ct(e,s,{get:t[s],enumerable:!0})},ks=(e,t,s,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Vi(t))!Wi.call(e,i)&&i!==s&&Ct(e,i,{get:()=>t[i],enumerable:!(r=Oi(t,i))||r.enumerable});return e};var gt=(e,t,s)=>(s=e!=null?Ni(qi(e)):{},ks(t||!e||!e.__esModule?Ct(s,"default",{value:e,enumerable:!0}):s,e)),Bi=e=>ks(Ct({},"__esModule",{value:!0}),e);var Cr={};Qi(Cr,{default:()=>Fi});module.exports=Bi(Cr);var J=require("@raycast/api"),Ui=require("react");var Cs=require("@raycast/api");var bs=require("@linear/sdk"),Ss=require("@raycast/api"),ws=require("@raycast/utils"),ft=null;async function zi(e,t,s,r,i){let c=JSON.stringify({query:s,variables:r}),a=new Headers(t.headers);new Headers(i).forEach((d,u)=>a.set(u,d)),a.set("Content-Type","application/json");let n=await fetch(e,{...t,method:"POST",headers:Object.fromEntries(a.entries()),body:c}),o=n.headers.get("Content-Type")?.startsWith("application/json")?await n.json():await n.text();if(typeof o!="string"&&n.ok&&!o.errors&&o.data)return{...o,headers:n.headers,status:n.status};throw new Error(typeof o=="string"?o:o.errors?.[0]?.message??`GraphQL Error (${n.status})`)}var zt=ws.OAuthService.linear({scope:"read write",onAuthorize({token:e}){ft=new bs.LinearClient({accessToken:e,headers:{"public-file-urls-expire-in":"60","linear-raycast-extension-name":Ss.environment.extensionName}});let t=ft.client;t.rawRequest=((s,r,i)=>zi(t.url,t.options,s,r,i))}});function P(){if(!ft)throw new Error("No linear client initialized");return{linearClient:ft,graphQLClient:ft.client}}async function At(e,t,s,r,i){let c=r,a=!0,n,o=0;for(;a&&o<i;){let d=await e(n);c=s(c,d),a=t(d)?.hasNextPage,n=t(d)?.endCursor,o++}return c}var Gi=50,_i=50,Gt=(0,Cs.getPreferenceValues)();function Hi(){let e=Gt.limit?+Gt.limit:_i,t=Math.min(Gi,e),s=Math.floor(e/t);return{pageSize:t,pageLimit:s}}function It({inFilterBlock:e,addComma:t,inParentheses:s}={inFilterBlock:!1,inParentheses:!1,addComma:!0}){return Gt.shouldHideRedundantIssues?[...s?["("]:[],...t?[", "]:[],...e?[]:["filter: { "],"completedAt: { null: true }, canceledAt: { null: true }",...e?[]:[" }"],...s?[")"]:[]].join(""):""}var Se=`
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
`;async function tt(){let{graphQLClient:e}=P(),{data:t}=await e.rawRequest(`
      query {
        issues(orderBy: createdAt${It()}) {
          nodes {
            ${Se}
          }
        }
      }
    `);return t?.issues.nodes}async function Zi(){let{graphQLClient:e}=P(),{data:t}=await e.rawRequest(`
      query {
        viewer {
          assignedIssues(orderBy: updatedAt${It()}) {
            nodes {
              ${Se}
            }
          }
        }
      }
    `);return t?.viewer.assignedIssues.nodes}async function Ki(){let{graphQLClient:e}=P(),{data:t}=await e.rawRequest(`
      query {
        viewer {
          createdIssues(orderBy: updatedAt${It()}) {
            nodes {
              ${Se}
            }
          }
        }
      }
    `);return t?.viewer.createdIssues.nodes}async function Xi(){let{graphQLClient:e}=P(),{pageSize:t,pageLimit:s}=Hi();return At(async r=>e.rawRequest(`
          query($cursor: String) {
            issues(first: ${t}, after: $cursor, orderBy: updatedAt, filter: { subscribers: { some: { isMe: { eq: true } } }${It({inFilterBlock:!0,addComma:!0})} }) {
              nodes {
                ${Se}
              }
              pageInfo {
                hasNextPage
                endCursor
              }
            }
          }
        `,{cursor:r}),r=>r.data?.issues.pageInfo,(r,i)=>r.concat(i.data?.issues.nodes||[]),[],s)}function As(e){switch(e){case"assigned":return Zi();case"created":return Ki();case"subscribed":return Xi()}}async function Ls(e){let{graphQLClient:t}=P(),{data:s}=await t.rawRequest(`
      query($issueId: String!) {
        issue(id: $issueId) {
          children${It({inParentheses:!0})} {
            nodes {
              ${Se}
              sortOrder
            }
          }
        }
      }
    `,{issueId:e});if(!s)throw new Error("Cannot find the Linear issue");return s.issue.children.nodes}async function Ts(e){let{graphQLClient:t}=P(),{data:s}=await t.rawRequest(`
      query($issueId: String!) {
        issue(id: $issueId) {
          identifier
          title
          branchName
          description
          team {
            name
          }
          labels {
            nodes {
              name
            }
          }
          project {
            name
            description
          }
          parent {
            id
            identifier
            title
            description
          }
          children {
            nodes {
              id
              identifier
              title
              description
            }
          }
        }
      }
    `,{issueId:e});if(!s)throw new Error("Cannot find the Linear issue");return s.issue}async function $s(e){let{graphQLClient:t}=P(),{data:s}=await t.rawRequest(`
      query($issueId: String!) {
        issue(id: $issueId) {
          comments {
            nodes {
              id
              body
              createdAt
              url
              user {
                id
                displayName
                email
                avatarUrl
              }
            }
          }
        }
      }
    `,{issueId:e});if(!s)throw new Error("Cannot find the Linear issue");return s.issue.comments.nodes}async function Lt(e){let{graphQLClient:t}=P(),{data:s}=await t.rawRequest(`
      query($issueId: String!) {
        issue(id: $issueId) {
          ${Se}
          attachments {
            nodes {
              id
              title
              subtitle
              source
              url
              updatedAt
            }
          }
          description
          relations {
            nodes {
              id
              type
              relatedIssue {
                id
                identifier
                title
                state {
                  color
                  type
                }
              }
            }
          }
        }
      }
    `,{issueId:e});if(!s)throw new Error("Cannot find the Linear issue");return s.issue}var l=require("@raycast/api"),Xe=require("@raycast/utils"),xe=require("react");var Ds=require("fs/promises"),_t=gt(require("path"));var Ji="application/octet-stream",Yi={".apng":"image/apng",".avif":"image/avif",".bmp":"image/bmp",".csv":"text/csv",".doc":"application/msword",".docx":"application/vnd.openxmlformats-officedocument.wordprocessingml.document",".gif":"image/gif",".gz":"application/gzip",".heic":"image/heic",".heif":"image/heif",".ico":"image/x-icon",".jpeg":"image/jpeg",".jpg":"image/jpeg",".json":"application/json",".md":"text/markdown",".mov":"video/quicktime",".mp3":"audio/mpeg",".mp4":"video/mp4",".pdf":"application/pdf",".png":"image/png",".ppt":"application/vnd.ms-powerpoint",".pptx":"application/vnd.openxmlformats-officedocument.presentationml.presentation",".svg":"image/svg+xml",".tar":"application/x-tar",".tif":"image/tiff",".tiff":"image/tiff",".txt":"text/plain",".webm":"video/webm",".webp":"image/webp",".xls":"application/vnd.ms-excel",".xlsx":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",".zip":"application/zip"};function er(e){return Yi[_t.default.extname(e).toLowerCase()]??Ji}async function tr(e){let{graphQLClient:t}=P(),s=await(0,Ds.readFile)(e),r=er(e),i=_t.default.basename(e),{data:c}=await t.rawRequest(`
      mutation FileUpload($size: Int!, $contentType: String!, $filename: String!) {
        fileUpload(size: $size, contentType: $contentType, filename: $filename) {
          success
          uploadFile {
            headers {
              key
              value
            }
            uploadUrl
            assetUrl
          }
        }
      }
    `,{size:s.byteLength,contentType:r,filename:i}),a=c?.fileUpload.uploadFile;if(!c?.fileUpload.success||!a)throw new Error(`Failed to request an upload URL for "${i}"`);let n=new Headers({"Content-Type":r,"Cache-Control":"public, max-age=31536000"});a.headers.forEach(({key:d,value:u})=>n.set(d,u));let o=await fetch(a.uploadUrl,{method:"PUT",headers:n,body:s});if(!o.ok)throw new Error(`Failed to upload "${i}": ${o.status} ${o.statusText}`);return{assetUrl:a.assetUrl,contentType:r,name:i}}async function Tt(e){let{linearClient:t}=P(),s=await tr(e.url),r=await t.createAttachment({issueId:e.issueId,title:s.name,url:s.assetUrl});return{success:r.success,id:r.attachmentId}}async function $t(e){let{linearClient:t}=P(),s=await t.attachmentLinkURL(e.issueId,e.url);return{success:s.success,id:s.attachmentId}}async function Rs(e){let{graphQLClient:t}=P(),s=e.title.replace(/"/g,"\\$&"),r=e.description?.replace(/\n/g,"\\n")?.replace(/"/g,"\\$&"),i=`teamId: "${e.teamId}", title: "${s}", description: "${r}", priority: ${e.priority}`;e.stateId&&(i+=`, stateId: "${e.stateId}"`),e.estimate&&(i+=`, estimate: ${e.estimate}`),e.assigneeId&&(i+=`, assigneeId: "${e.assigneeId}"`),e.labelIds&&e.labelIds.length>0&&(i+=`, labelIds: [${e.labelIds.map(a=>`"${a}"`).join(",")}]`),e.dueDate&&(i+=`, dueDate: "${e.dueDate.toISOString()}"`),e.cycleId&&(i+=`, cycleId: "${e.cycleId}"`),e.projectId&&(i+=`, projectId: "${e.projectId}"`),e.projectId&&e.projectMilestoneId&&(i+=`, projectMilestoneId: "${e.projectMilestoneId}"`),e.parentId&&(i+=`, parentId: "${e.parentId}"`);let{data:c}=await t.rawRequest(`
      mutation {
        issueCreate(input: {${i}}) {
          success
          issue {
            ${Se}
          }
        }
      }
    `);return{success:c?.issueCreate.success,issue:c?.issueCreate.issue}}async function xs(e){let{graphQLClient:t}=P(),s=e.title.replace(/"/g,"\\$&"),r=e.description?.replace(/\n/g,"\\n").replace(/"/g,"\\$&"),i=`teamId: "${e.teamId}", title: "${s}", description: "${r}", parentId: "${e.parentId}"`;e.stateId&&(i+=`, stateId: "${e.stateId}"`);let{data:c}=await t.rawRequest(`
      mutation {
        issueCreate(input: {${i}}) {
          success
        }
      }
    `);return{success:c?.issueCreate.success}}var ce=require("date-fns"),sr=10080*60*1e3;function Fe(e){let t=Date.now(),s=Date.now()+sr,r=new Date(e.startsAt),i=new Date(e.endsAt),c=!e.completedAt&&(0,ce.isBefore)(r,t)&&(0,ce.isAfter)(i,t),a=!e.completedAt&&(0,ce.isBefore)(r,s)&&(0,ce.isAfter)(i,s),n=c?{light:"light/active-cycle.svg",dark:"dark/active-cycle.svg"}:{light:"light/cycle.svg",dark:"dark/cycle.svg"},o=`Cycle ${e.number} (${(0,ce.format)(r,"dd MMM")} - ${(0,ce.format)(i,"dd MMM")})`,d=c?`Active ${o}`:o;return{...e,isActive:c,isNext:a,icon:n,title:d}}function we(e){return e.filter(t=>(0,ce.isAfter)(new Date(t.endsAt),Date.now())).map(Fe)}function V(e){return e instanceof Error?e.message:String(e)}var vs={exponential:[0,1,2,4,8,16,32,64],fibonacci:[0,1,2,3,5,8,13,21],linear:[0,1,2,3,4,5,6,7],tShirt:[0,1,2,3,5,8,13,21]},js={0:"\u2013",1:"XS",2:"S",3:"M",5:"L",8:"XL",13:"XXL",21:"XXXL"};function Dt({estimate:e,issueEstimationType:t}){if(!e)return"Not estimated";if(t==="tShirt"){let s=js[e];return s||String(e)}return String(e)}function st({issueEstimationType:e,issueEstimationAllowZero:t,issueEstimationExtended:s}){if(e==="notUsed")return null;let r=t?0:1,i=s?vs[e].length:6,c=vs[e].slice(r,i);return e==="tShirt"?c.map(a=>({estimate:a,label:js[a]})):c.map(a=>({estimate:a,label:a!==1?`${a} points`:`${a} point`}))}function Ht(e={}){return{title:"",description:"",stateId:"",priority:"",assigneeId:"",labelIds:[],estimate:"",dueDate:null,cycleId:"",projectId:"",milestoneId:"",...e}}function ir(e){if(typeof e=="string")try{let t=JSON.parse(e);return typeof t=="object"&&t!==null?t:{}}catch{return{}}return typeof e=="object"&&e!==null?e:{}}function fe(e){return typeof e=="string"?e:void 0}function Ms(e){return typeof e=="number"?String(e):fe(e)}function Us(e){if(!Array.isArray(e))return;let t=e.filter(s=>typeof s=="string");return t.length>0?t:void 0}function rr(e){if(typeof e!="string")return;let t=new Date(e);return Number.isNaN(t.getTime())?void 0:t}function Fs(e,t={}){let s=ir(e.templateData),r=Ht(t),i=Us(s.labelIds)??Us(s.labels);return{title:fe(s.title)??r.title,description:fe(s.description)??fe(e.description)??r.description,stateId:fe(s.stateId)??fe(s.statusId)??r.stateId,priority:Ms(s.priority)??r.priority,assigneeId:fe(s.assigneeId)??r.assigneeId,labelIds:i??r.labelIds,estimate:Ms(s.estimate)??r.estimate,dueDate:s.dueDate!==void 0?rr(s.dueDate)??null:r.dueDate,cycleId:fe(s.cycleId)??r.cycleId,projectId:fe(s.projectId)??r.projectId,milestoneId:r.milestoneId}}function Rt(e){let t=e.split(`
`),s=/https?:\/\/\S+/,r=t.map(i=>i.trim()).filter(i=>s.test(i));return Array.from(new Set(r))}var Zt=require("@raycast/api");function Ce(e){return e?{source:"linear-icons/milestone.svg",tintColor:Zt.Color.PrimaryText}:{source:"linear-icons/no-milestone.svg",tintColor:Zt.Color.SecondaryText}}var ue={0:{light:"light/priority-no-priority.svg",dark:"dark/priority-no-priority.svg"},1:{light:"light/priority-urgent.svg",dark:"dark/priority-urgent.svg"},2:{light:"light/priority-high.svg",dark:"dark/priority-high.svg"},3:{light:"light/priority-medium.svg",dark:"dark/priority-medium.svg"},4:{light:"light/priority-low.svg",dark:"dark/priority-low.svg"}};var Es=gt(require("fs")),Ns=require("@raycast/api"),Os=gt(require("node-emoji"));function xt({icon:e,color:t,fallbackIcon:s}){if(!e)return s;if(/:(.*):/.test(e))return Os.get(e)??s;let i=`${Ns.environment.assetsPath}/linear-icons/${e.toLowerCase()}.svg`;return Es.default.existsSync(i)?{source:i,...t?{tintColor:{light:t,dark:t,adjustContrast:!0}}:{}}:s}function de(e){return e?xt({icon:e.icon??void 0,color:e.color??void 0,fallbackIcon:{source:{light:"light/project.svg",dark:"dark/project.svg"}}}):{source:{light:"light/no-project.svg",dark:"dark/no-project.svg"}}}var Vs=require("lodash");var or={triage:{light:"light/triage.svg",dark:"dark/triage.svg"},backlog:{light:"light/backlog.svg",dark:"dark/backlog.svg"},unstarted:{light:"light/unstarted.svg",dark:"dark/unstarted.svg"},started:{light:"light/started.svg",dark:"dark/started.svg"},completed:{light:"light/completed.svg",dark:"dark/completed.svg"},canceled:{light:"light/canceled.svg",dark:"dark/canceled.svg"}};function z(e){return{source:or[e.type],tintColor:{light:e.color,dark:e.color,adjustContrast:!0}}}function Ae(e,t=["triage","backlog","unstarted","started","completed","canceled"]){if(e.length===0)return[];let s=(0,Vs.groupBy)(e,r=>r.type);return t.filter(r=>!!s[r]).map(r=>s[r]).flat()}var qs=require("@raycast/api");function vt(e,t){let s=t?.logoUrl?encodeURI(t.logoUrl):qs.Icon.TwoPeople;return xt({icon:e.icon??void 0,color:e.color??void 0,fallbackIcon:s})}var jt=require("@raycast/api"),Ws=require("@raycast/utils");function K(e){return e?{source:e.avatarUrl?encodeURI(e.avatarUrl):(0,Ws.getAvatarIcon)(e.displayName.toUpperCase()),mask:jt.Image.Mask.Circle}:jt.Icon.Person}var Qs=require("@raycast/utils");function Ee(e,t){let{linearClient:s}=P(),{data:r,error:i,isLoading:c}=(0,Qs.useCachedPromise)(async a=>(await s.cycles({filter:{team:{id:{eq:a}}}})).nodes.sort((o,d)=>o.number-d.number),[e],{execute:t?.execute!==!1&&!!e});return{cycles:r,cyclesError:i,isLoadingCycles:!r&&!i||c}}var Gs=require("@raycast/utils");var Bs=`
  id
  name
  description
  icon
  color
  sortOrder
  type
  archivedAt
  templateData
  team {
    id
  }
`;function nr(e,t){let s=e.type.toLowerCase()==="issue",r=!e.team||e.team.id===t;return s&&!e.archivedAt&&r}function ar(e,t){return(e.sortOrder??0)-(t.sortOrder??0)||e.name.localeCompare(t.name)}async function zs(e){if(!e)return[];let{graphQLClient:t}=P(),{data:s}=await t.rawRequest(`
      query IssueTemplates($teamId: String!, $first: Int) {
        organization {
          templates(first: $first) {
            nodes {
              ${Bs}
            }
          }
        }
        team(id: $teamId) {
          templates(first: $first) {
            nodes {
              ${Bs}
            }
          }
        }
      }
    `,{teamId:e,first:100});return[...s?.organization?.templates?.nodes??[],...s?.team?.templates?.nodes??[]].filter((i,c,a)=>a.findIndex(n=>n.id===i.id)===c).filter(i=>nr(i,e)).sort(ar)}function Kt(e,t){let{data:s,error:r,isLoading:i}=(0,Gs.useCachedPromise)(zs,[e],{execute:t?.execute!==!1&&!!e});return{issueTemplates:s,issueTemplatesError:r,isLoadingIssueTemplates:!s&&!r||i}}var _s=require("@raycast/utils");function ee(e,t=[],s){let{data:r,error:i,isLoading:c,mutate:a}=(0,_s.useCachedPromise)(e,t,s);return{issues:r,issuesError:i,isLoadingIssues:c,mutateList:a}}var Ks=require("@raycast/utils");var Hs=require("@raycast/api");var lr=100,cr=100,ur=(0,Hs.getPreferenceValues)();function dr(){let e=Number(ur.labelsLimit),t=Number.isFinite(e)&&e>0?e:cr,s=Math.floor(Math.min(lr,t)),r=Math.ceil(t/s);return{pageSize:s,pageLimit:r}}async function Zs(e){if(!e)return[];let{pageSize:t,pageLimit:s}=dr(),{graphQLClient:r}=P();return At(async i=>r.rawRequest(`
          query($teamId: String!, $cursor: String) {
            team(id: $teamId) {
              labels(first: ${t}, after: $cursor) {
                nodes {
                  id
                  name
                  color
                }
                pageInfo {
                  hasNextPage
                  endCursor
                }
              }
            }
          }
        `,{teamId:e,cursor:i}),i=>i.data?.team?.labels?.pageInfo,(i,c)=>i.concat(c.data?.team?.labels?.nodes??[]),[],s)}function Ne(e,t){let{data:s,error:r,isLoading:i}=(0,Ks.useCachedPromise)(Zs,[e],{execute:t?.execute!==!1&&!!e});return{labels:s,labelsError:r,isLoadingLabels:!s&&!r||i}}var Js=require("@raycast/utils");var mr=`
  id
  name
  targetDate
  project {
      id
  }
  sortOrder
  updatedAt
`;async function Xs(e){let{graphQLClient:t}=P();if(e){let{data:s}=await t.rawRequest(`
        query($projectId: String!) {
          project(id: $projectId) {
            projectMilestones {
              nodes {
                ${mr}
              }
            }
          }
        }
      `,{projectId:e});return s?.project.projectMilestones.nodes}return null}function Oe(e,t){let{data:s,error:r,isLoading:i,mutate:c}=(0,Js.useCachedPromise)(Xs,[e],{execute:t?.execute!==!1});return{milestones:s,isLoadingMilestones:!s&&!r||i,milestonesError:r,mutateMilestones:c}}var ei=require("@raycast/utils");var pr=`
  id
  name
  description
  icon
  color
  progress
  url
  status {
    id
    name
    type
    color
  }
  lead {
    id
    displayName
    avatarUrl
    email
  }
  startDate
  targetDate
  members {
    nodes {
      id
    }
  }
  teams {
    nodes {
      key
      id
    }
  }
`;async function Ys({teamId:e,searchText:t="",after:s=null,first:r=null}){let{graphQLClient:i}=P(),c=`
    projects(first: $first, after: $after, filter: { name: { containsIgnoreCase: $searchText } }) {
      nodes {
        ${pr}
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  `;if(!e){let{data:o}=await i.rawRequest(`
        query($first: Int, $after: String, $searchText: String) {
          ${c}
        }
      `,{first:r,after:s,searchText:t}),d=o?.projects;return{data:d?.nodes??[],hasMore:!!d?.pageInfo.hasNextPage,cursor:d?.pageInfo.endCursor||null}}let{data:a}=await i.rawRequest(`
      query($teamId: String!, $first: Int, $after: String, $searchText: String) {
        team(id: $teamId) {
          ${c}
        }
      }
    `,{teamId:e,first:r,after:s,searchText:t}),n=a?.team?.projects;return{data:n?.nodes??[],hasMore:!!n?.pageInfo.hasNextPage,cursor:n?.pageInfo.endCursor||null}}function Ve(e,t){let{data:s,error:r,isLoading:i,mutate:c,pagination:a}=(0,ei.useCachedPromise)((n,o)=>d=>Ys({teamId:n,searchText:o,after:d.cursor,first:t?.pageSize}),[e,t?.searchText],{execute:t?.execute!==!1,keepPreviousData:!0});return{projects:s,isLoadingProjects:!s&&!r||i,projectsError:r,mutateProjects:c,pagination:a}}var ti=require("@raycast/utils");function Ie(e,t){let{linearClient:s}=P(),{data:r,error:i,isLoading:c}=(0,ti.useCachedPromise)(async a=>(await s.workflowStates({filter:{team:{id:{eq:a}}}})).nodes.sort((o,d)=>o.position-d.position),[e],{initialData:[],execute:t?.execute!==!1});return{states:r,isLoadingStates:c,statesError:i}}var ri=require("@raycast/utils");var si=require("lodash");async function ii(e=""){let{graphQLClient:t,linearClient:s}=P(),r=await s.viewer,{data:i}=await t.rawRequest(`
      query($userId: String!, $query: String!) {
        organization {
          logoUrl
        }
        teams(filter: {name: {containsIgnoreCase: $query}}) {
          nodes {
            id
            name
            icon
            color
            key
            membership(userId: $userId) {
              sortOrder
            }
            issueEstimationType
            issueEstimationAllowZero
            issueEstimationExtended
            activeCycle {
              id
              number
            }
          }
          pageInfo {
            hasNextPage
          }
        }
      }
    `,{userId:r.id,query:e}),c=(0,si.sortBy)(i?.teams.nodes??[],o=>o.membership?.sortOrder??1/0),a=i?.organization,n=!!i?.teams.pageInfo.hasNextPage;return{teams:c,organization:a,hasMoreTeams:n}}function yt(e=""){let{data:t,error:s,isLoading:r}=(0,ri.useCachedPromise)(ii,[e]);return{teams:t?.teams,org:t?.organization,teamsError:s,isLoadingTeams:!t&&!s||r,supportsTeamTypeahead:e.trim().length>0||t?.hasMoreTeams}}var oi=require("@raycast/utils");function qe(e=""){let{linearClient:t}=P(),{data:s,error:r,isLoading:i}=(0,oi.useCachedPromise)(async c=>{let a=await t.users(c.trim().length>0?{filter:{name:{containsIgnoreCase:c}}}:void 0);return{users:a?.nodes??[],hasMoreUsers:!!a?.pageInfo?.hasNextPage}},[e],{initialData:[]});return{users:s?.users,supportsUserTypeahead:e.trim().length>0||s?.hasMoreUsers,usersError:r,isLoadingUsers:!s&&!r||i}}var M=require("@raycast/api"),xi=require("date-fns");var it=require("@raycast/api"),Mt=require("date-fns");function Ut(e){let t=(0,Mt.differenceInDays)(e,(0,Mt.startOfToday)()),s=it.Color.PrimaryText;return t<=7&&(s=it.Color.Orange),t<=0&&(s=it.Color.Red),{source:it.Icon.Calendar,tintColor:s}}var ni=require("@raycast/utils");function We(e){let t=e.id,{data:s,error:r,isLoading:i,mutate:c}=(0,ni.useCachedPromise)(Lt,[t],{initialData:{...e,description:""}});return{issue:s,issueError:r,isLoadingIssue:i,mutateDetail:c}}var g=require("@raycast/api"),ps=require("date-fns"),Ri=require("react");var C=require("@raycast/api"),ai=require("@raycast/utils"),li=require("nanoid"),Qe=require("react");var te=require("react/jsx-runtime");function Xt({issue:e}){let{pop:t}=(0,C.useNavigation)(),{states:s}=Ie(e.team.id),r=(0,Qe.useMemo)(()=>s.filter(A=>A.type==="unstarted")[0],[s]),{issue:i,isLoadingIssue:c}=We(e),{data:a,isLoading:n,revalidate:o}=(0,ai.useAI)(`Act as a product manager for Linear issues. Break down a Linear issue into a list of sub-issues. 
    
Follow these instructions:
- The sub-issues should be actionable.
- Every sub-issue should have a title and description
- Don't repeat the issue title in the description.
- Create as many sub-issues as it makes sense. Don't create too many or too few.

Use this JSON format:
[
  {
    "title": "<title of sub-issue>",
    "description": "<description of sub-issue>"
  },
  ...
]

${i.description?`To give you more context and help in creating sub-issues, here's the Linear issue description:
"""
${i.description}
"""
`:""}

Break down the Linear issue with this title: "${i.title}"`,{execute:!!i&&!c,creativity:.5}),[d,u]=(0,Qe.useState)(!1),[k,R]=(0,Qe.useState)([]);(0,Qe.useEffect)(()=>{if(!(!a||n)){try{let L=/\[[\s\S]*?\]/,A=a.match(L);if(A&&A[0]){let Y=JSON.parse(A[0]);R(Y.map(U=>({...U,id:(0,li.nanoid)(),selected:!0})))}}catch(L){(0,C.showToast)({style:C.Toast.Style.Failure,title:"Failed to parse AI results",message:V(L),primaryAction:{title:"Retry",onAction:o},secondaryAction:{title:"Copy AI Result",onAction:()=>C.Clipboard.copy(a)}})}u(!0)}},[a,n]);async function b(){try{await(0,C.showToast)({style:C.Toast.Style.Animated,title:"Creating sub-issues"});let L=k.filter(A=>A.selected);await Promise.all(L.map(A=>xs({teamId:i.team.id,title:A.title,description:A.description,parentId:i.id,stateId:r?.id}))),await(0,C.showToast)({style:C.Toast.Style.Success,title:"Created sub-issues"}),t()}catch(L){(0,C.showToast)({style:C.Toast.Style.Failure,title:"Failed to create Sub-Issues",message:V(L)})}}return(0,te.jsxs)(C.List,{isLoading:n||!d,children:[k?.map(L=>(0,te.jsx)(C.List.Item,{icon:L.selected?{source:C.Icon.CheckCircle,tintColor:C.Color.Green}:C.Icon.Circle,title:L.title,subtitle:L.description,actions:(0,te.jsxs)(C.ActionPanel,{children:[(0,te.jsx)(C.Action,{title:L.selected?"Unselect Sub-Issue":"Select Sub-Issue",icon:L.selected?C.Icon.Circle:{source:C.Icon.CheckCircle,tintColor:C.Color.Green},onAction:()=>R(k.map(A=>A.id===L.id?{...A,selected:!A.selected}:A))}),(0,te.jsx)(C.Action,{title:"Create Sub-Issues",icon:C.Icon.Plus,onAction:()=>b()}),(0,te.jsx)(C.Action,{title:"Generate New Sub-Issues",icon:C.Icon.ArrowClockwise,onAction:o})]})},L.title)),(0,te.jsx)(C.List.EmptyView,{title:"No sub-issues were generated. Try again.",actions:(0,te.jsx)(C.ActionPanel,{children:(0,te.jsx)(C.Action,{title:"Retry",icon:C.Icon.ArrowClockwise,onAction:o})})})]})}var y=require("@raycast/api"),Be=require("@raycast/utils"),ht=require("react");async function ci(e,t){let{graphQLClient:s}=P(),r=[];if(t.teamId&&r.push(`teamId: "${t.teamId}"`),t.title&&r.push(`title: "${t.title.replace(/"/g,"\\$&")}"`),t.description&&r.push(`description: "${t.description.replace(/\n/g,"\\n").replace(/"/g,"\\$&")}"`),t.stateId&&r.push(`stateId: "${t.stateId}"`),typeof t.priority<"u"&&r.push(`priority: ${t.priority}`),typeof t.assigneeId<"u"&&r.push(`assigneeId: ${t.assigneeId?`"${t.assigneeId}"`:null}`),t.labelIds&&r.push(`labelIds: [${t.labelIds.map(c=>`"${c}"`).join(",")}]`),typeof t.estimate<"u"&&r.push(`estimate: ${t.estimate}`),typeof t.dueDate<"u"){let c=t.dueDate?t.dueDate instanceof Date?t.dueDate.toISOString():t.dueDate:null;r.push(`dueDate: ${c?`"${c}"`:null}`)}typeof t.cycleId<"u"&&r.push(`cycleId: ${t.cycleId?`"${t.cycleId}"`:null}`),typeof t.projectId<"u"&&r.push(`projectId: ${t.projectId?`"${t.projectId}"`:null}`),typeof t.projectMilestoneId<"u"&&r.push(`projectMilestoneId: ${t.projectMilestoneId?`"${t.projectMilestoneId}"`:null}`),typeof t.parentId<"u"&&r.push(`parentId: ${t.parentId?`"${t.parentId}"`:null}`);let{data:i}=await s.rawRequest(`
      mutation {
        issueUpdate(id: "${e}", input: {${r.join(", ")}}) {
          success
        }
      }
    `);return{success:i?.issueUpdate.success}}var w=require("react/jsx-runtime");function Jt(e){let{pop:t}=(0,y.useNavigation)(),{issue:s,isLoadingIssue:r,mutateDetail:i}=We(e.issue),[c,a]=(0,ht.useState)(""),{teams:n,org:o,supportsTeamTypeahead:d,isLoadingTeams:u}=yt(c),k=n&&n.length>1,[R,b]=(0,ht.useState)(""),{users:L,supportsUserTypeahead:A,isLoadingUsers:Y}=qe(R),{handleSubmit:U,itemProps:$,values:v,setValue:q}=(0,Be.useForm)({async onSubmit(p){let Z=await(0,y.showToast)({style:y.Toast.Style.Animated,title:"Editing issue"});try{let ge={teamId:p.teamId||e.issue.team.id,title:p.title,description:p.description,stateId:p.stateId,labelIds:p.labelIds,dueDate:p.dueDate,...D&&p.estimate?{estimate:parseInt(p.estimate)}:{},...p.assigneeId?{assigneeId:p.assigneeId}:{},...p.cycleId?{cycleId:p.cycleId}:{},...p.projectId?{projectId:p.projectId}:{},...p.milestoneId?{projectMilestoneId:p.milestoneId}:{},...p.parentId?{parentId:p.parentId}:{},priority:parseInt(p.priority)},{success:pt}=await ci(s.id,ge);pt&&(Z.style=y.Toast.Style.Success,Z.title=`Edited Issue \u2022 ${s.identifier}`,t(),i(),e.mutateList&&e.mutateList(),e.mutateSubIssues&&e.mutateSubIssues())}catch(ge){Z.style=y.Toast.Style.Failure,Z.title="Failed to edit issue",Z.message=V(ge)}},validation:{teamId:k?Be.FormValidation.Required:void 0,title:Be.FormValidation.Required,stateId:Be.FormValidation.Required,priority:Be.FormValidation.Required},initialValues:{teamId:e.issue.team.id,title:e.issue.title,description:s.description??void 0,priority:String(e.issue.priority),stateId:e.issue.state.id,estimate:e.issue.estimate?String(e.issue.estimate):void 0,assigneeId:e.issue.assignee?.id,labelIds:e.issue.labels.nodes.map(p=>p.id),dueDate:s.dueDate?new Date(s.dueDate):null,cycleId:e.issue.cycle?.id,projectId:e.issue.project?.id,milestoneId:e.issue.projectMilestone?.id,parentId:e.issue.parent?.id}});(0,ht.useEffect)(()=>{q("description",s.description||""),q("dueDate",s.dueDate?new Date(s.dueDate):null)},[s]);let me=!!v.teamId&&v.teamId.trim().length>0,{states:ve}=Ie(v.teamId,{execute:me}),{labels:_}=Ne(v.teamId,{execute:me}),{cycles:le}=Ee(v.teamId,{execute:me}),{issues:ke}=ee(tt,[],{execute:me}),{projects:pe}=Ve(v.teamId,{execute:me}),{milestones:I}=Oe(v.projectId,{execute:!!v.projectId}),T=n?.find(p=>p.id===v.teamId),D=T?st({issueEstimationType:T.issueEstimationType,issueEstimationAllowZero:T.issueEstimationAllowZero,issueEstimationExtended:T.issueEstimationExtended}):null,H=Ae(ve||[]),je=ve&&ve.length>0,Je=e.priorities&&e.priorities.length>0,Ye=_&&_.length>0,G=le&&le.length>0,E=pe&&pe.length>0,Q=I&&I.length>0,wt=ke&&ke.length>0;return(0,w.jsxs)(y.Form,{actions:(0,w.jsx)(y.ActionPanel,{children:(0,w.jsx)(y.Action.SubmitForm,{onSubmit:U,title:"Edit Issue"})}),isLoading:u||r||Y,children:[(d||k)&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(y.Form.Dropdown,{title:"Team",...$.teamId,...d&&{onSearchTextChange:a,isLoading:u,throttle:!0},children:n?.map(p=>(0,w.jsx)(y.Form.Dropdown.Item,{title:p.name,value:p.id,icon:vt(p,o)},p.id))}),(0,w.jsx)(y.Form.Separator,{})]}),(0,w.jsx)(y.Form.TextField,{title:"Title",placeholder:"Issue title",autoFocus:!0,...$.title}),(0,w.jsx)(y.Form.TextArea,{title:"Description",placeholder:"Add some details (supports Markdown, e.g. **bold**)",...$.description}),(0,w.jsx)(y.Form.Dropdown,{title:"Status",...$.stateId,children:je?H.map(p=>(0,w.jsx)(y.Form.Dropdown.Item,{title:p.name,value:p.id,icon:z(p)},p.id)):null}),(0,w.jsx)(y.Form.Dropdown,{title:"Priority",...$.priority,children:Je?e.priorities?.map(({priority:p,label:Z})=>(0,w.jsx)(y.Form.Dropdown.Item,{title:Z,value:String(p),icon:{source:ue[p]}},p)):null}),(0,w.jsxs)(y.Form.Dropdown,{title:"Assignee",...$.assigneeId,...A&&{onSearchTextChange:b,isLoading:Y,throttle:!0},children:[(0,w.jsx)(y.Form.Dropdown.Item,{title:"Unassigned",value:"",icon:y.Icon.Person}),L?.map(p=>(0,w.jsx)(y.Form.Dropdown.Item,{title:p.name,value:p.id,icon:K(p)},p.id))]}),(0,w.jsx)(y.Form.TagPicker,{title:"Labels",...$.labelIds,placeholder:"Add label",children:Ye?_.map(({id:p,name:Z,color:ge})=>(0,w.jsx)(y.Form.TagPicker.Item,{title:Z,value:p,icon:{source:y.Icon.Dot,tintColor:ge}},p)):null}),D?(0,w.jsxs)(y.Form.Dropdown,{title:"Estimate",...$.estimate,children:[(0,w.jsx)(y.Form.Dropdown.Item,{title:"No estimate",value:"",icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}}}),D.map(({estimate:p,label:Z})=>(0,w.jsx)(y.Form.Dropdown.Item,{title:Z,value:String(p),icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}}},p))]}):null,(0,w.jsx)(y.Form.DatePicker,{title:"Due Date",type:y.Form.DatePicker.Type.Date,...$.dueDate}),G||E||wt?(0,w.jsx)(y.Form.Separator,{}):null,G?(0,w.jsxs)(y.Form.Dropdown,{title:"Cycle",...$.cycleId,children:[(0,w.jsx)(y.Form.Dropdown.Item,{title:"No Cycle",value:"",icon:{source:{light:"light/no-cycle.svg",dark:"dark/no-cycle.svg"}}}),we(le).map(p=>(0,w.jsx)(y.Form.Dropdown.Item,{title:p.title,value:p.id,icon:{source:p.icon}},p.id))]}):null,E?(0,w.jsxs)(y.Form.Dropdown,{title:"Project",...$.projectId,children:[(0,w.jsx)(y.Form.Dropdown.Item,{title:"No Project",value:"",icon:{source:{light:"light/no-project.svg",dark:"dark/no-project.svg"}}}),pe.map(p=>(0,w.jsx)(y.Form.Dropdown.Item,{title:`${p.name} (${p.status.name})`,value:p.id,icon:de(p)},p.id))]}):null,Q?(0,w.jsxs)(y.Form.Dropdown,{title:"Milestone",storeValue:!0,...$.milestoneId,children:[(0,w.jsx)(y.Form.Dropdown.Item,{title:"No Milestone",value:"",icon:{source:"linear-icons/no-milestone.svg"}}),I.map(p=>(0,w.jsx)(y.Form.Dropdown.Item,{title:`${p.name}  (${p.targetDate||"No Target Date"})`,value:p.id,icon:Ce(p)},p.id))]}):null,wt?(0,w.jsxs)(y.Form.Dropdown,{title:"Parent",...$.parentId,children:[(0,w.jsx)(y.Form.Dropdown.Item,{title:"No Issue",value:"",icon:{source:{light:"light/backlog.svg",dark:"dark/backlog.svg"}}}),ke.map(p=>(0,w.jsx)(y.Form.Dropdown.Item,{title:`${p.identifier} - ${p.title}`,value:p.id,icon:z(p.state)},p.id))]}):null]})}var se=require("@raycast/api"),di=require("date-fns");var N=require("@raycast/api"),ui=require("@raycast/utils");var Le=require("react/jsx-runtime");function Ft({issue:{id:e,title:t,identifier:s}}){let{pop:r}=(0,N.useNavigation)(),{reset:i,itemProps:c,handleSubmit:a}=(0,ui.useForm)({onSubmit:async n=>{let o=await(0,N.showToast)({style:N.Toast.Style.Animated,title:"Attaching links"}),d=Rt(n.links);if(d.length===0&&n.attachments.length===0){o.style=N.Toast.Style.Failure,o.title="No links or attachments provided";return}if(d.length>0){let u=d.length===1?"link":"links";try{await Promise.all(d.map(k=>$t({issueId:e,url:k}))),o.style=N.Toast.Style.Success,o.title=`Successfully attached ${u}`}catch(k){o.style=N.Toast.Style.Failure,o.title=`Failed attaching ${u}`,o.message=V(k)}}if(n.attachments.length>0){let u=n.attachments.length===1?"attachment":"attachments";try{o.style=N.Toast.Style.Animated,o.title=`Uploading ${u}\u2026`,await Promise.all(n.attachments.map(k=>Tt({issueId:e,url:k}))),o.style=N.Toast.Style.Success,o.title=`Successfully uploaded ${u}`}catch(k){o.style=N.Toast.Style.Failure,o.title=`Failed uploading ${u}`,o.message=V(k)}}i({attachments:[],links:""}),r()},initialValues:{links:""}});return(0,Le.jsxs)(N.Form,{actions:(0,Le.jsx)(N.ActionPanel,{children:(0,Le.jsx)(N.Action.SubmitForm,{onSubmit:a,icon:N.Icon.NewDocument,title:"Attach"})}),navigationTitle:"Add Attachments and Links",children:[(0,Le.jsx)(N.Form.Description,{title:"Issue",text:`[${s}] ${t}`}),(0,Le.jsx)(N.Form.FilePicker,{title:"Attachment",...c.attachments}),(0,Le.jsx)(N.Form.TextArea,{title:"Links",placeholder:`https://a.com
https://b.com
New link(s) on separate line(s)`,...c.links})]})}var Te=require("react/jsx-runtime");function Yt({attachments:e,issue:t}){return(0,Te.jsx)(se.List,{navigationTitle:`Links for ${t.identifier}`,children:e.map(s=>{let r=new Date(s.updatedAt);return(0,Te.jsx)(se.List.Item,{icon:s.source?.imageUrl??se.Icon.Link,title:s.title,subtitle:s.subtitle,accessories:[{date:r,tooltip:`Updated: ${(0,di.format)(r,"EEEE d MMMM yyyy 'at' HH:mm")}`}],actions:(0,Te.jsxs)(se.ActionPanel,{children:[(0,Te.jsx)(se.Action.OpenInBrowser,{url:s.url}),(0,Te.jsx)(se.Action.Push,{title:"Add Attachments and Links",icon:se.Icon.NewDocument,target:(0,Te.jsx)(Ft,{issue:t})})]})},s.id)})})}var W=require("@raycast/api"),mi=require("react");var Pt=require("react/jsx-runtime");function ze({comment:e,issue:t,mutateComments:s}){let{linearClient:r}=P(),{pop:i}=(0,W.useNavigation)(),[c,a]=(0,mi.useState)(e?e.body:"");async function n(){await(0,W.showToast)({style:W.Toast.Style.Animated,title:`${e?"Updating":"Adding"} comment`});try{e?await r.updateComment(e.id,{body:c}):await r.createComment({body:c,issueId:t.id}),await(0,W.showToast)({style:W.Toast.Style.Success,title:`${e?"Updated":"Added"} comment`}),i(),s&&s()}catch(o){(0,W.showToast)({style:W.Toast.Style.Failure,title:`Failed to ${e?"update":"add"} comment`,message:V(o)})}}return(0,Pt.jsx)(W.Form,{actions:(0,Pt.jsx)(W.ActionPanel,{children:(0,Pt.jsx)(W.Action.SubmitForm,{title:e?"Edit Comment":"Add Comment",onSubmit:n,icon:e?W.Icon.Pencil:W.Icon.Plus})}),children:(0,Pt.jsx)(W.Form.TextArea,{id:"comment",title:"Comment",placeholder:"Leave a comment",value:c,onChange:a})})}var h=require("@raycast/api"),yi=require("date-fns"),hi=gt(require("remove-markdown"));var pi=require("@raycast/utils");function es(e){let{data:t,error:s,isLoading:r,mutate:i}=(0,pi.useCachedPromise)($s,[e]);return{comments:t,commentsError:s,isLoadingComments:r,mutateComments:i}}var gi=require("@raycast/utils");function ye(){let{linearClient:e}=P(),{data:t,error:s,isLoading:r}=(0,gi.useCachedPromise)(()=>e.viewer);return{me:t,meError:s,isLoadingMe:!t&&!s||r}}var ss=require("@raycast/api");var fi=require("@raycast/api"),ts=!1;async function Ii(){ts=!!(await(0,fi.getApplications)()).find(s=>s.bundleId==="com.linear")}var is=require("react/jsx-runtime");function Ge({title:e,url:t,...s}){return ts?(0,is.jsx)(ss.Action.Open,{title:`${e||"Open"} in Linear`,icon:"linear-app-icon.png",target:t,application:"Linear",...s}):(0,is.jsx)(ss.Action.OpenInBrowser,{url:t,title:`${e||"Open"} in Browser`})}var O=require("react/jsx-runtime");function rs({issue:e}){let{linearClient:t}=P(),{me:s,isLoadingMe:r}=ye(),{comments:i,isLoadingComments:c,mutateComments:a}=es(e.id);async function n(o){if(await(0,h.confirmAlert)({title:"Delete Comment",message:"Are you sure you want to delete this comment?",icon:{source:h.Icon.Trash,tintColor:h.Color.Red}}))try{await(0,h.showToast)({style:h.Toast.Style.Animated,title:"Deleting comment"}),await a(t.deleteComment(o),{optimisticUpdate(d){return d&&d?.filter(u=>u.id!==o)}}),await(0,h.showToast)({style:h.Toast.Style.Success,title:"Deleted comment"})}catch(d){(0,h.showToast)({style:h.Toast.Style.Failure,title:"Failed to delete comment",message:V(d)})}}return(0,O.jsxs)(h.List,{isLoading:c||r,navigationTitle:`${e.identifier} \u2022 Comments`,searchBarPlaceholder:"Filter by user or comment content",isShowingDetail:!0,children:[(0,O.jsx)(h.List.EmptyView,{title:"No comments",description:"This issue doesn't have any comments.",actions:(0,O.jsx)(h.ActionPanel,{children:(0,O.jsx)(h.Action.Push,{title:"Add Comment",icon:h.Icon.Plus,target:(0,O.jsx)(ze,{issue:e,mutateComments:a})})})}),i?.map(o=>{let d=new Date(o.createdAt);return(0,O.jsx)(h.List.Item,{title:o.user.displayName,subtitle:o.body,icon:K(o.user),keywords:(0,hi.default)(o.body).replace(/\n/g," ").split(" "),accessories:[{date:d,tooltip:`Created: ${(0,yi.format)(d,"EEEE d MMMM yyyy 'at' HH:mm")}`}],detail:(0,O.jsx)(h.List.Item.Detail,{markdown:o.body}),actions:(0,O.jsxs)(h.ActionPanel,{children:[(0,O.jsx)(Ge,{title:"Open Comment",url:o.url}),s?.id===o.user.id?(0,O.jsxs)(h.ActionPanel.Section,{children:[(0,O.jsx)(h.Action.Push,{title:"Edit Comment",icon:h.Icon.Pencil,shortcut:h.Keyboard.Shortcut.Common.Edit,target:(0,O.jsx)(ze,{issue:e,comment:o,mutateComments:a})}),(0,O.jsx)(h.Action,{title:"Delete Comment",icon:h.Icon.Trash,style:h.Action.Style.Destructive,shortcut:h.Keyboard.Shortcut.Common.Remove,onAction:()=>n(o.id)})]}):null,(0,O.jsx)(h.ActionPanel.Section,{children:(0,O.jsx)(h.Action.Push,{title:"Add Comment",icon:h.Icon.Plus,shortcut:{macOS:{modifiers:["cmd","shift"],key:"n"},Windows:{modifiers:["ctrl","shift"],key:"n"}},target:(0,O.jsx)(ze,{issue:e,mutateComments:a})})}),(0,O.jsxs)(h.ActionPanel.Section,{children:[(0,O.jsx)(h.Action.CopyToClipboard,{icon:h.Icon.Clipboard,content:o.url,title:"Copy Comment URL",shortcut:h.Keyboard.Shortcut.Common.CopyPath}),(0,O.jsx)(h.Action.CopyToClipboard,{icon:h.Icon.Clipboard,content:o.body,title:"Copy Comment",shortcut:{macOS:{modifiers:["cmd","shift"],key:"'"},Windows:{modifiers:["ctrl","shift"],key:"'"}}})]}),(0,O.jsx)(h.ActionPanel.Section,{children:(0,O.jsx)(h.Action,{title:"Refresh",icon:h.Icon.ArrowClockwise,shortcut:h.Keyboard.Shortcut.Common.Refresh,onAction:a})})]})},o.id)})]})}var Ze=require("@raycast/api");var Pi=require("@raycast/utils");function _e(){let{linearClient:e}=P(),{data:t,error:s,isLoading:r}=(0,Pi.useCachedPromise)(()=>e.issuePriorityValues,[],{initialData:[]});return{priorities:t,prioritiesError:s,isLoadingPriorities:!t&&!s||r}}var ie=require("@raycast/api"),Et=require("date-fns");var $e=require("react/jsx-runtime");function kt({issue:e,mutateList:t,mutateSubIssues:s,priorities:r,me:i}){let{primaryAction:c}=(0,ie.getPreferenceValues)(),a=[e.identifier,e.state.name,e.priorityLabel];e.assignee&&a.push(e.assignee.email,e.assignee.displayName);let n=new Date(e.updatedAt),o=e.dueDate?new Date(e.dueDate):null,d=e.estimate?{icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}},text:Dt({estimate:e.estimate,issueEstimationType:e.team.issueEstimationType})}:null,u=e.cycle?Fe(e.cycle):null,k=e.project||null,R=e.labels.nodes.length>0,b=[{date:n,tooltip:`Updated: ${(0,Et.format)(n,"EEEE d MMMM yyyy 'at' HH:mm")}`},{icon:o?Ut(o):void 0,text:o?(0,Et.format)(o,"MMM dd"):void 0,tooltip:o?`Due date: ${(0,Et.format)(o,"MM/dd/yyyy")}`:void 0},{icon:R?ie.Icon.Tag:void 0,text:R?String(e.labels.nodes.length):void 0,tooltip:R?e.labels.nodes.map(A=>A.name).join(", "):void 0},{icon:k?de(k):void 0,tooltip:`Project: ${k?k.name:void 0}`},{icon:u?{source:u.icon}:void 0,text:u?String(u.number):void 0,tooltip:u?`Cycle: ${u.title}`:void 0},{icon:d?d.icon:void 0,text:d?d.text:void 0},{icon:z(e.state),tooltip:`Status: ${e.state.name}`},{icon:K(e.assignee),tooltip:e.assignee?`Assignee: ${e.assignee?.displayName} (${e.assignee?.email})`:"Unassigned"}],L=c==="openInLinear";return(0,$e.jsx)(ie.List.Item,{title:e.title,icon:{value:{source:ue[e.priority]},tooltip:`Priority: ${e.priorityLabel}`},subtitle:e.identifier,keywords:a,accessories:b,actions:(0,$e.jsxs)(ie.ActionPanel,{title:e.identifier,children:[L?(0,$e.jsx)(Ge,{title:"Open Issue",url:e.url}):null,(0,$e.jsx)(ie.Action.Push,{title:"Show Details",icon:ie.Icon.Sidebar,target:(0,$e.jsx)(He,{issue:e,mutateList:t,priorities:r,me:i})}),(0,$e.jsx)(rt,{issue:e,mutateList:t,mutateSubIssues:s,priorities:r,me:i,hideOpenInLinear:L})]})},e.id)}var De=require("react/jsx-runtime");function os({issue:e,mutateList:t}){let{issues:s,isLoadingIssues:r,mutateList:i}=ee(d=>Ls(d),[e.id]),{priorities:c,isLoadingPriorities:a}=_e(),{me:n,isLoadingMe:o}=ye();return(0,De.jsxs)(Ze.List,{isLoading:r||o||a||o,navigationTitle:`${e.identifier} \u2022 Sub-issues`,children:[(0,De.jsx)(Ze.List.EmptyView,{title:"No issues",description:"This issue doesn't have any sub-issues.",actions:(0,De.jsx)(Ze.ActionPanel,{children:(0,De.jsx)(Ze.Action.Push,{title:"Create Sub-Issue",target:(0,De.jsx)(bt,{priorities:c,me:n,parentId:e.id,projectId:e.project?.id,cycleId:e.cycle?.id,teamId:e.team.id})})})}),s?.map(d=>(0,De.jsx)(kt,{issue:d,mutateList:t,mutateSubIssues:i,priorities:c,me:n},d.id))]})}var j=require("@raycast/api");function bi(e){let t=[`Work on Linear issue ${e.identifier}:`,""],s=fr(e.branchName);if(s&&t.push(`Suggested branch name: ${s}`,""),t.push(`<issue identifier="${Nt(e.identifier)}">`),t.push(`<title>${e.title}</title>`),t.push(...Si(e.description)),e.team?.name&&t.push(`<team name="${Nt(e.team.name)}"/>`),e.labels?.nodes?.forEach(i=>{t.push(`<label>${i.name}</label>`)}),e.project?.name){let i=Nt(e.project.name);t.push(e.project.description?`<project name="${i}">${e.project.description}</project>`:`<project name="${i}"/>`)}e.parent&&t.push(...ki("parent-issue",e.parent));let r=e.children?.nodes??[];return r.length>0&&(t.push("<sub-issues>"),r.forEach(i=>t.push(...ki("sub-issue",i))),t.push("</sub-issues>")),t.push("</issue>"),t.join(`
`)}function ki(e,t){return[`<${e} identifier="${Nt(t.identifier)}">`,`<id>${t.id}</id>`,`<title>${t.title}</title>`,...Si(t.description),`</${e}>`]}function Si(e){return e?e.includes(`
`)?["<description>",e,"</description>"]:[`<description>${e}</description>`]:[]}function fr(e){return e&&e.slice(e.lastIndexOf("/")+1)}function Nt(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var re=require("react/jsx-runtime"),Ir={ISSUE_TITLE:"title",ISSUE_ID:"identifier",ISSUE_URL:"url",ISSUE_BRANCH_NAME:"branchName"};function yr(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function hr(e){return e.replace(/\[/g,"\\[").replace(/\]/g,"\\]")}function Pr(e){return{html:`<a href="${e.url}">${yr(e.title)}</a>`,text:`[${hr(e.title)}](${e.url})`}}function ns({issue:e}){let{issueCustomCopyAction:t}=(0,j.getPreferenceValues)();async function s(){let r=await(0,j.showToast)({style:j.Toast.Style.Animated,title:"Copying prompt"});try{await j.Clipboard.copy(bi(await Ts(e.id))),r.style=j.Toast.Style.Success,r.title="Copied prompt to clipboard"}catch(i){r.style=j.Toast.Style.Failure,r.title="Failed copying prompt",r.message=V(i)}}return(0,re.jsxs)(j.ActionPanel.Section,{children:[(0,re.jsx)(j.Action.CopyToClipboard,{content:e.identifier,title:"Copy Issue ID",shortcut:{macOS:{modifiers:["cmd"],key:"."},Windows:{modifiers:["ctrl"],key:"."}}}),(0,re.jsx)(j.Action.CopyToClipboard,{content:{html:`<a href="${e.url}" title="${e.title}">${e.identifier}: ${e.title}</a>`,text:e.url},title:"Copy Formatted Issue URL",shortcut:j.Keyboard.Shortcut.Common.CopyPath}),(0,re.jsx)(j.Action.CopyToClipboard,{content:e.url,title:"Copy Issue URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:"u"},Windows:{modifiers:["ctrl","shift"],key:"u"}}}),(0,re.jsx)(j.Action.CopyToClipboard,{content:e.title,title:"Copy Issue Title",shortcut:{macOS:{modifiers:["cmd","shift"],key:"'"},Windows:{modifiers:["ctrl","shift"],key:"'"}}}),(0,re.jsx)(j.Action.CopyToClipboard,{content:Pr(e),title:"Copy Title as Link",shortcut:{macOS:{modifiers:["cmd","shift"],key:"t"},Windows:{modifiers:["ctrl","shift"],key:"t"}}}),(0,re.jsx)(j.Action.CopyToClipboard,{content:e.branchName,title:"Copy Git Branch Name",shortcut:j.Keyboard.Shortcut.Common.CopyName}),t&&t!==""?(0,re.jsx)(j.Action.CopyToClipboard,{content:t?.replace(/\{(.*?)\}/g,(r,i)=>{let c=e[Ir[i]];return c||r}),title:"Custom Copy",shortcut:{macOS:{modifiers:["cmd","opt"],key:"."},Windows:{modifiers:["ctrl","alt"],key:"."}}}):null,(0,re.jsx)(j.Action,{icon:j.Icon.Clipboard,title:"Copy as Prompt",onAction:s,shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"p"},Windows:{modifiers:["ctrl","alt","shift"],key:"p"}}})]})}var oe=require("@raycast/api"),wi=require("react");var ne=require("react/jsx-runtime");function as({issue:e,updateIssue:t}){let{linearClient:s}=P(),[r,i]=(0,wi.useState)(!1),{cycles:c,isLoadingCycles:a}=Ee(e.team.id,{execute:r}),n=e.cycle?Fe(e.cycle):null,o=n?.isActive||!1,d=n?.isNext||!1;async function u(b){let L=e.cycle;t({animatedTitle:"Moving to cycle",payload:{cycleId:b?.id||null},optimisticUpdate(A){return{...A,cycle:b||void 0}},rollbackUpdate(A){return{...A,cycle:L}},successTitle:b?"Moved to cycle":"Removed from cycle",successMessage:b?.title?b.title:"",errorTitle:"Failed to move to cycle"})}async function k(){let{nodes:b}=await s.cycles({filter:{team:{id:{eq:e.team.id}}}}),L=we(b||[]),A=L.findIndex($=>$.isActive),U=(A>-1?L[A]:null)?L[A+1]:null;if(U)return u(U)}async function R(){let{nodes:b}=await s.cycles({filter:{team:{id:{eq:e.team.id}}}}),A=we(b||[]).find(Y=>Y.isActive);if(A)return u(A)}return(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsxs)(oe.ActionPanel.Submenu,{title:"Move to Cycle",icon:{source:{light:"light/cycle.svg",dark:"dark/cycle.svg"}},shortcut:oe.Keyboard.Shortcut.Common.Copy,onOpen:()=>i(!0),children:[(0,ne.jsx)(oe.Action,{title:"No Cycle",icon:{source:{light:"light/no-cycle.svg",dark:"dark/no-cycle.svg"}},onAction:()=>u(null)}),!c&&a?(0,ne.jsx)(oe.Action,{title:"Loading\u2026"}):we(c||[]).map(b=>(0,ne.jsx)(oe.Action,{autoFocus:b.id===n?.id,title:b.title,icon:{source:b.icon},onAction:()=>u(b)},b.id))]}),o?null:(0,ne.jsx)(oe.Action,{title:"Move to Active Cycle",icon:{source:{light:"light/active-cycle.svg",dark:"dark/active-cycle.svg"}},shortcut:oe.Keyboard.Shortcut.Common.Copy,onAction:()=>R()}),d?null:(0,ne.jsx)(oe.Action,{title:"Move to Next Cycle",icon:{source:{light:"light/cycle.svg",dark:"dark/cycle.svg"}},shortcut:{macOS:{modifiers:["cmd","shift"],key:"n"},Windows:{modifiers:["ctrl","shift"],key:"n"}},onAction:()=>k()})]})}var ae=require("@raycast/api"),Ci=require("lodash"),Ai=require("react");var he=require("react/jsx-runtime");function ls({issue:e,updateIssue:t}){let[s,r]=(0,Ai.useState)(!1),{labels:i}=Ne(e.team.id,{execute:s}),[,c]=(0,Ci.partition)(i||[],o=>e.labels.nodes.map(d=>d.id).includes(o.id));async function a(o){let d=e.labels.nodes.map(u=>u.id);t({animatedTitle:"Adding label",payload:{labelIds:[...d,o.id]},optimisticUpdate(u){return{...u,labels:{...u.labels,nodes:[...u.labels.nodes,o]}}},rollbackUpdate(u){return{...u,labels:{...u.labels,nodes:u.labels.nodes.filter(k=>k.id!==o.id)}}},successTitle:"Added label",successMessage:`Label "${o.name}" added to ${e.identifier}`,errorTitle:"Failed to add label"})}async function n(o){let d=e.labels.nodes.map(u=>u.id);t({animatedTitle:"Remove label",payload:{labelIds:d.filter(u=>u!==o.id)},optimisticUpdate(u){return{...u,labels:{...u.labels,nodes:u.labels.nodes.filter(k=>k.id!==o.id)}}},rollbackUpdate(u){return{...u,labels:{...u.labels,nodes:[...u.labels.nodes,o]}}},successTitle:"Removed label",successMessage:`Label "${o.name}" removed from ${e.identifier}`,errorTitle:"Failed to remove label"})}return(0,he.jsxs)(he.Fragment,{children:[(0,he.jsx)(ae.ActionPanel.Submenu,{title:"Add Label",icon:ae.Icon.Tag,shortcut:{macOS:{modifiers:["cmd","shift"],key:"l"},Windows:{modifiers:["ctrl","shift"],key:"l"}},onOpen:()=>r(!0),children:c.map(o=>(0,he.jsx)(ae.Action,{title:o.name,icon:{source:ae.Icon.Dot,tintColor:o.color},onAction:()=>a(o)},o.id))}),e.labels.nodes.length>0?(0,he.jsx)(ae.ActionPanel.Submenu,{title:"Remove Label",icon:ae.Icon.Tag,shortcut:{macOS:{modifiers:["cmd","shift"],key:"l"},Windows:{modifiers:["ctrl","shift"],key:"l"}},children:e.labels.nodes.map(o=>(0,he.jsx)(ae.Action,{title:o.name,icon:{source:ae.Icon.Dot,tintColor:o.color},onAction:()=>n(o)},o.id))}):null]})}var Re=require("@raycast/api"),Li=require("react");var ot=require("react/jsx-runtime");function cs({issue:e,updateIssue:t}){let[s,r]=(0,Li.useState)(!1),{milestones:i,isLoadingMilestones:c}=Oe(e.project?.id,{execute:s});async function a(n){let o=e.projectMilestone;t({animatedTitle:"Setting milestone",payload:{projectMilestoneId:n?n.id:null},optimisticUpdate(d){return{...d,milestone:n||void 0}},rollbackUpdate(d){return{...d,milestone:o}},successTitle:n?"Set milestone":`Removed milestone from ${e.identifier}`,successMessage:n?`"${n.name}" added to ${e.identifier}`:"",errorTitle:"Failed to set milestone"})}return(0,ot.jsxs)(Re.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"linear-icons/milestone.svg",tintColor:Re.Color.PrimaryText},shortcut:{modifiers:["ctrl","shift"],key:"m"},onOpen:()=>r(!0),children:[(0,ot.jsx)(Re.Action,{title:"No Milestone",icon:{source:"linear-icons/no-milestone.svg"},onAction:()=>a(null)}),!i&&c?(0,ot.jsx)(Re.Action,{title:"Loading\u2026"}):(i||[]).map(n=>(0,ot.jsx)(Re.Action,{autoFocus:n.id===e.projectMilestone?.id,title:`${n.name}  (${n.targetDate||"No Target Date"})`,icon:Ce(n),onAction:()=>a(n)},n.id))]})}var nt=require("@raycast/api"),Ti=require("react");var Pe=require("react/jsx-runtime");function us({issue:e,updateIssue:t}){let[s,r]=(0,Ti.useState)(!1),{issues:i,isLoadingIssues:c}=ee(tt,[],{execute:s}),a=e.parent,n=a?.id,o=!!n;async function d(u){t({animatedTitle:"Setting parent issue",payload:{parentId:u?u.id:null},optimisticUpdate(k){return{...k,parent:u||void 0}},rollbackUpdate(k){return{...k,parent:a}},successTitle:"Set parent issue",successMessage:u?`${u.identifier} set as parent issue`:`Removed parent issue from ${e.identifier}`,errorTitle:"Failed to set parent issue"})}return(0,Pe.jsxs)(Pe.Fragment,{children:[(0,Pe.jsx)(nt.ActionPanel.Submenu,{title:o?"Change Parent Issue":"Set Parent Issue",icon:{source:{light:"light/parent-issue.svg",dark:"dark/parent-issue.svg"}},shortcut:{modifiers:["ctrl","shift"],key:"i"},onOpen:()=>r(!0),children:!i&&c?(0,Pe.jsx)(nt.Action,{title:"Loading\u2026"}):(i||[]).map(u=>(0,Pe.jsx)(nt.Action,{autoFocus:u.id===n,title:`${u.identifier} - ${u.title}`,icon:z(u.state),onAction:()=>d(u)},u.id))}),o?(0,Pe.jsx)(nt.Action,{title:"Remove Parent Issue",icon:{source:{light:"light/parent-issue.svg",dark:"dark/parent-issue.svg"}},shortcut:{macOS:{modifiers:["cmd","shift"],key:"k"},Windows:{modifiers:["ctrl","shift"],key:"k"}},onAction:()=>d(null)}):null]})}var at=require("@raycast/api"),$i=require("react");var lt=require("react/jsx-runtime");function ds({issue:e,updateIssue:t}){let[s,r]=(0,$i.useState)(!1),{projects:i,isLoadingProjects:c}=Ve(e.team.id,{execute:s});async function a(n){let o=e.project;t({animatedTitle:"Setting project",payload:{projectId:n?n.id:null},optimisticUpdate(d){return{...d,project:n||void 0}},rollbackUpdate(d){return{...d,project:o}},successTitle:n?"Set project":`Removed project from ${e.identifier}`,successMessage:n?`"${n.name}" added to ${e.identifier}`:"",errorTitle:"Failed to set project"})}return(0,lt.jsxs)(at.ActionPanel.Submenu,{title:"Set Project",icon:{source:{light:"light/project.svg",dark:"dark/project.svg"}},shortcut:{modifiers:["ctrl","shift"],key:"p"},onOpen:()=>r(!0),children:[(0,lt.jsx)(at.Action,{title:"No Project",icon:{source:{light:"light/no-project.svg",dark:"dark/no-project.svg"}},onAction:()=>a(null)}),!i&&c?(0,lt.jsx)(at.Action,{title:"Loading\u2026"}):(i||[]).map(n=>(0,lt.jsx)(at.Action,{autoFocus:n.id===e.project?.id,title:`${n.name} (${n.status.name})`,icon:de(n),onAction:()=>a(n)},n.id))]})}var Ke=require("@raycast/api"),Di=require("react");var Ot=require("react/jsx-runtime");function ms({issue:e,updateIssue:t}){let[s,r]=(0,Di.useState)(!1),{states:i,isLoadingStates:c}=Ie(e.team.id,{execute:s}),a=Ae(i||[]);async function n(o){let d=e.state;t({animatedTitle:"Setting status",payload:{stateId:o.id},optimisticUpdate(u){return{...u,state:o}},rollbackUpdate(u){return{...u,state:d}},successTitle:"Set status",successMessage:`${e.identifier} set to ${o.name}`,errorTitle:"Failed to set status"})}return(0,Ot.jsx)(Ke.ActionPanel.Submenu,{icon:Ke.Icon.Circle,title:"Set Status",shortcut:{macOS:{modifiers:["cmd","shift"],key:"s"},Windows:{modifiers:["ctrl","shift"],key:"s"}},onOpen:()=>r(!0),children:a.length===0&&c?(0,Ot.jsx)(Ke.Action,{title:"Loading\u2026"}):a.map(o=>(0,Ot.jsx)(Ke.Action,{autoFocus:o.id===e.state.id,title:o.name,icon:z(o),onAction:()=>n(o)},o.id))})}var S=require("react/jsx-runtime");function rt({issue:e,mutateList:t,mutateSubIssues:s,mutateDetail:r,showAttachmentsAction:i,attachments:c,priorities:a,me:n,hideOpenInLinear:o}){let{pop:d}=(0,g.useNavigation)(),{linearClient:u}=P(),k=e.assignee?.id===n?.id,R=st({issueEstimationType:e.team.issueEstimationType,issueEstimationAllowZero:e.team.issueEstimationAllowZero,issueEstimationExtended:e.team.issueEstimationExtended});async function b({animatedTitle:I,payload:T,optimisticUpdate:D,rollbackUpdate:H,successTitle:je,successMessage:Je,errorTitle:Ye}){try{await(0,g.showToast)({style:g.Toast.Style.Animated,title:I});let G=u.updateIssue(e.id,T);await Promise.all([G,t?t(G,{optimisticUpdate(E){if(E)return E.map(Q=>Q.id===e.id?D(Q):Q)},rollbackOnError(E){if(E)return E.map(Q=>Q.id===e.id?H(Q):Q)}}):Promise.resolve(),s?s(G,{optimisticUpdate(E){if(E)return E.map(Q=>Q.id===e.id?D(Q):Q)},rollbackOnError(E){if(E)return E.map(Q=>Q.id===e.id?H(Q):Q)}}):Promise.resolve(),r?r(G,{optimisticUpdate(E){return D(E)},rollbackOnError(E){return H(E)}}):Promise.resolve()]),await(0,g.showToast)({style:g.Toast.Style.Success,title:je,message:Je})}catch(G){await(0,g.showToast)({style:g.Toast.Style.Failure,title:Ye,message:V(G)})}}async function L(){if(await(0,g.confirmAlert)({title:"Delete Issue",message:"Are you sure you want to delete the selected issue?",icon:{source:g.Icon.Trash,tintColor:g.Color.Red}}))try{await(0,g.showToast)({style:g.Toast.Style.Animated,title:"Deleting issue"});let I=u.deleteIssue(e.id);r&&d(),await Promise.all([I,t?t(I,{optimisticUpdate(T){if(T)return T.filter(D=>D.id!==e.id)}}):Promise.resolve(),s?s(I,{optimisticUpdate(T){if(T)return T.filter(D=>D.id!==e.id)}}):Promise.resolve()]),await(0,g.showToast)({style:g.Toast.Style.Success,title:"Issue deleted",message:`"${e.title}" is deleted`})}catch(I){await(0,g.showToast)({style:g.Toast.Style.Failure,title:"Failed to delete issue",message:V(I)})}}async function A(I){let T=e.priority;b({animatedTitle:"Setting priority",payload:{priority:I.priority},optimisticUpdate(D){return{...D,priority:I.priority}},rollbackUpdate(D){return{...D,priority:T}},successTitle:"Set priority",successMessage:`${e.identifier} priority set to ${I.label}`,errorTitle:"Failed to set priority"})}async function Y(I){let T=e.assignee;b({animatedTitle:"Setting assignee",payload:{assigneeId:I.id},optimisticUpdate(D){return{...D,assignee:I}},rollbackUpdate(D){return{...D,assignee:T}},successTitle:"Set assignee",successMessage:`${e.identifier} assigned to ${I.displayName}`,errorTitle:"Failed to set assignee"})}async function U(I){let T=e.assignee;b({animatedTitle:"Setting assignee",payload:{assigneeId:I?I.id:null},optimisticUpdate(D){return{...D,assignee:I||void 0}},rollbackUpdate(D){return{...D,assignee:T}},successTitle:"Set assignee",successMessage:`${e.identifier} ${I?"assigned to":"un-assigned from"} me`,errorTitle:"Failed to set assignee"})}async function $({estimate:I,label:T}){let D=e.estimate;b({animatedTitle:"Setting estimate",payload:{estimate:I},optimisticUpdate(H){return{...H,estimate:I}},rollbackUpdate(H){return{...H,estimate:D}},successTitle:"Set estimate",successMessage:`${e.identifier} estimate set to ${T}`,errorTitle:"Failed to set estimate"})}async function v(I){b({animatedTitle:I?"Setting due date":"Removing due date",payload:{dueDate:I},optimisticUpdate(T){return{...T,dueDate:I}},rollbackUpdate(T){return{...T,dueDate:T.dueDate}},successTitle:I?"Set due date":"Removed due date",successMessage:I?`${e.identifier} due date set to ${(0,ps.format)(I,"MM/dd/yyyy")}`:"",errorTitle:"Failed to set due date"})}async function q(I){if(!I){await(0,g.showToast)({style:g.Toast.Style.Failure,title:"Failed setting reminder"});return}try{await(0,g.showToast)({style:g.Toast.Style.Animated,title:"Setting reminder"}),await u.issueReminder(e.id,I),r&&d(),await(0,g.showToast)({style:g.Toast.Style.Success,title:"Reminder set",message:`${e.identifier} reminder set to ${(0,ps.format)(I,"MM/dd/yyyy")}`})}catch(T){await(0,g.showToast)({style:g.Toast.Style.Failure,title:"Failed to set reminder",message:V(T)})}}function me(){t&&t(),s&&s(),r&&r()}let[ve,_]=(0,Ri.useState)(""),{users:le,supportsUserTypeahead:ke,isLoadingUsers:pe}=qe(ve);return(0,S.jsxs)(S.Fragment,{children:[o?null:(0,S.jsx)(Ge,{title:"Open Issue",url:e.url}),(0,S.jsxs)(g.ActionPanel.Section,{children:[(0,S.jsx)(g.Action.Push,{title:"Edit Issue",icon:g.Icon.Pencil,shortcut:g.Keyboard.Shortcut.Common.Edit,target:(0,S.jsx)(Jt,{priorities:a,me:n,issue:e,mutateList:t,mutateSubIssues:s})}),(0,S.jsx)(ms,{issue:e,updateIssue:b}),a&&a.length>0?(0,S.jsx)(g.ActionPanel.Submenu,{icon:g.Icon.LevelMeter,title:"Set Priority",shortcut:{macOS:{modifiers:["cmd","opt"],key:"p"},Windows:{modifiers:["ctrl","alt"],key:"p"}},children:a.map(I=>(0,S.jsx)(g.Action,{autoFocus:I.priority===e.priority,title:I.label,icon:{source:ue[I.priority]},onAction:()=>A(I)},I.priority))}):null,(0,S.jsx)(g.ActionPanel.Submenu,{icon:g.Icon.AddPerson,title:"Assign to",shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},...ke&&{onSearchTextChange:_,isLoading:pe,throttle:!0},children:le?.map(I=>(0,S.jsx)(g.Action,{autoFocus:I.id===e.assignee?.id,title:`${I.displayName} (${I.email})`,icon:K(I),onAction:()=>Y(I)},I.id))}),n?(0,S.jsx)(g.Action,{title:k?"Un-Assign from Me":"Assign to Me",icon:K(n),shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>U(k?null:n)}):null,R?(0,S.jsx)(g.ActionPanel.Submenu,{title:"Set Estimate",icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}},shortcut:{macOS:{modifiers:["cmd","shift"],key:"e"},Windows:{modifiers:["ctrl","shift"],key:"e"}},children:R.map(({estimate:I,label:T})=>(0,S.jsx)(g.Action,{autoFocus:I===e.estimate,title:T,onAction:()=>$({estimate:I,label:T})},I))}):null,(0,S.jsx)(g.Action.PickDate,{title:"Set Due Date",shortcut:{macOS:{modifiers:["opt","shift"],key:"d"},Windows:{modifiers:["alt","shift"],key:"d"}},onChange:v}),(0,S.jsx)(g.Action.PickDate,{title:"Set Reminder",shortcut:{macOS:{modifiers:["cmd","shift"],key:"h"},Windows:{modifiers:["ctrl","shift"],key:"h"}},onChange:q}),(0,S.jsx)(ls,{issue:e,updateIssue:b}),(0,S.jsx)(as,{issue:e,updateIssue:b}),(0,S.jsx)(ds,{issue:e,updateIssue:b}),(0,S.jsx)(cs,{issue:e,updateIssue:b}),(0,S.jsx)(us,{issue:e,updateIssue:b}),(0,S.jsx)(g.Action,{title:"Delete Issue",shortcut:g.Keyboard.Shortcut.Common.Remove,icon:g.Icon.Trash,style:g.Action.Style.Destructive,onAction:()=>L()})]}),(0,S.jsxs)(g.ActionPanel.Section,{children:[(0,S.jsx)(g.Action.Push,{title:"Show Sub-Issues",icon:g.Icon.List,target:(0,S.jsx)(os,{issue:e,mutateList:t}),shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}}}),(0,S.jsx)(g.Action.Push,{title:"Break Issues into Sub-Issues",icon:g.Icon.Stars,target:(0,S.jsx)(Xt,{issue:e}),shortcut:{macOS:{modifiers:["opt","shift"],key:"m"},Windows:{modifiers:["alt","shift"],key:"m"}}}),i?(0,S.jsx)(g.Action.Push,{title:"Show Issue Links",icon:g.Icon.Link,target:(0,S.jsx)(Yt,{attachments:c??[],issue:e}),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"l"},Windows:{modifiers:["ctrl","alt","shift"],key:"l"}}}):null,(0,S.jsx)(g.Action.Push,{title:"Add Attachments and Links",icon:g.Icon.NewDocument,target:(0,S.jsx)(Ft,{issue:e}),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"a"},Windows:{modifiers:["ctrl","alt","shift"],key:"a"}}}),(0,S.jsx)(g.Action.Push,{title:"Add Comment",icon:g.Icon.Plus,target:(0,S.jsx)(ze,{issue:e}),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"n"},Windows:{modifiers:["ctrl","alt","shift"],key:"n"}}}),(0,S.jsx)(g.Action.Push,{title:"Show Comments",icon:g.Icon.Bubble,target:(0,S.jsx)(rs,{issue:e}),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"c"},Windows:{modifiers:["ctrl","alt","shift"],key:"c"}}})]}),(0,S.jsx)(ns,{issue:e}),(0,S.jsx)(g.ActionPanel.Section,{children:(0,S.jsx)(g.Action,{title:"Refresh",icon:g.Icon.ArrowClockwise,shortcut:g.Keyboard.Shortcut.Common.Refresh,onAction:()=>me()})})]})}var F=require("react/jsx-runtime");function He({issue:e,mutateList:t,priorities:s,me:r}){let{issue:i,isLoadingIssue:c,mutateDetail:a}=We(e),n=`# ${i?.title}`;i?.description&&(n+=`

${i.description}`);let o=i?.cycle?Fe(i.cycle):null,d=i.relations?i.relations.nodes.filter(R=>R.type=="related"):null,u=i.relations?i.relations.nodes.filter(R=>R.type=="duplicate"):null,k=i.attachments?.nodes.length??0;return(0,F.jsx)(M.Detail,{markdown:n,isLoading:c,...i?{metadata:(0,F.jsxs)(M.Detail.Metadata,{children:[(0,F.jsx)(M.Detail.Metadata.Label,{title:"Status",text:i.state.name,icon:z(i.state)}),(0,F.jsx)(M.Detail.Metadata.Label,{title:"Priority",text:i.priorityLabel,icon:{source:ue[i.priority]}}),(0,F.jsx)(M.Detail.Metadata.Label,{title:"Assignee",text:i.assignee?i.assignee.displayName:"Unassigned",icon:K(i.assignee)}),i.team.issueEstimationType!=="notUsed"?(0,F.jsx)(M.Detail.Metadata.Label,{title:"Estimate",text:Dt({estimate:i.estimate,issueEstimationType:i.team.issueEstimationType}),icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}}}):null,i.labels.nodes.length>0?(0,F.jsx)(M.Detail.Metadata.TagList,{title:"Labels",children:i.labels.nodes.map(({id:R,name:b,color:L})=>(0,F.jsx)(M.Detail.Metadata.TagList.Item,{text:b,color:L},R))}):(0,F.jsx)(M.Detail.Metadata.Label,{title:"Labels",text:"No Labels"}),i.dueDate?(0,F.jsx)(M.Detail.Metadata.Label,{title:"Due Date",text:(0,xi.format)(new Date(i.dueDate),"MM/dd/yyyy"),icon:Ut(new Date(i.dueDate))}):null,k>0?(0,F.jsx)(M.Detail.Metadata.Label,{title:"Links",text:`${k>1?`${k} links`:"1 link"}`,icon:M.Icon.Link}):null,(0,F.jsx)(M.Detail.Metadata.Separator,{}),(0,F.jsx)(M.Detail.Metadata.Label,{title:"Cycle",text:o?o.title:"No Cycle",icon:{source:o?o.icon:{light:"light/no-cycle.svg",dark:"dark/no-cycle.svg"}}}),(0,F.jsx)(M.Detail.Metadata.Label,{title:"Project",text:i.project?i.project.name:"No Project",icon:de(i.project)}),(0,F.jsx)(M.Detail.Metadata.Label,{title:"Milestone",text:i.projectMilestone?i.projectMilestone.name:"No Milestone",icon:Ce(i.projectMilestone)}),(0,F.jsx)(M.Detail.Metadata.Label,{title:"Parent Issue",text:i.parent?i.parent.title:"No Issue",icon:i.parent?z(i.parent.state):{source:{light:"light/backlog.svg",dark:"dark/backlog.svg"}}}),d&&d.length>0?(0,F.jsx)(M.Detail.Metadata.TagList,{title:"Related",children:d.map(({id:R,relatedIssue:b})=>(0,F.jsx)(M.Detail.Metadata.TagList.Item,{text:b.identifier},R))}):null,u&&u.length>0?(0,F.jsx)(M.Detail.Metadata.TagList,{title:"Duplicates",children:u.map(({id:R,relatedIssue:b})=>(0,F.jsx)(M.Detail.Metadata.TagList.Item,{text:b.identifier},R))}):null]}),actions:(0,F.jsx)(M.ActionPanel,{children:(0,F.jsx)(rt,{issue:i,mutateList:t,mutateDetail:a,priorities:s,showAttachmentsAction:k>0,attachments:i.attachments?.nodes??[],me:r})})}:{}})}var f=require("react/jsx-runtime");function kr(e,t){return e==="url"?{title:"Copy Issue URL",onAction:()=>l.Clipboard.copy(t.url)}:e==="id-as-link"?{title:"Copy Issue ID as Link",onAction:()=>l.Clipboard.copy({text:`[${t.identifier}](${t.url})`,html:`<a href="${t.url}">${t.identifier}</a>`})}:e==="title"?{title:"Copy Issue Title",onAction:()=>l.Clipboard.copy(t.title)}:e==="title-as-link"?{title:"Copy Issue Title as Link",onAction:()=>l.Clipboard.copy({text:`[${t.title}](${t.url})`,html:`<a href="${t.url}">${t.title}</a>`})}:{title:"Copy Issue ID",onAction:()=>l.Clipboard.copy(t.identifier)}}function bt(e){let{push:t}=(0,l.useNavigation)(),{autofocusField:s,copyToastAction:r}=(0,l.getPreferenceValues)(),[i,c]=(0,xe.useState)(""),{teams:a,org:n,supportsTeamTypeahead:o,isLoadingTeams:d}=yt(i),u=a&&a.length>1,[k,R]=(0,xe.useState)(""),{users:b,supportsUserTypeahead:L,isLoadingUsers:A}=qe(k),{handleSubmit:Y,itemProps:U,values:$,setValue:v,focus:q,reset:me,setValidationError:ve}=(0,Xe.useForm)({async onSubmit(m){let x=await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Creating issue"}),be=u?m.teamId:a?.[0]?.id;if(!be)return ve("teamId","The team is required."),!1;try{let B={teamId:be,title:m.title,description:m.description||"",stateId:m.stateId,labelIds:m.labelIds,dueDate:m.dueDate,...E&&m.estimate?{estimate:parseInt(m.estimate)}:{},...m.assigneeId?{assigneeId:m.assigneeId}:{},...m.cycleId?{cycleId:m.cycleId}:{},...m.projectId?{projectId:m.projectId}:{},...m.milestoneId?{projectMilestoneId:m.milestoneId}:{},...m.parentId?{parentId:m.parentId}:{},priority:parseInt(m.priority)},{success:Qt,issue:et}=await Rs(B);if(Qt&&et){x.style=l.Toast.Style.Success,x.title=`Created Issue \u2022 ${et?.identifier}`,x.primaryAction={title:"Open Issue",shortcut:l.Keyboard.Shortcut.Common.OpenWith,onAction:async()=>{t((0,f.jsx)(He,{issue:et,priorities:e.priorities,me:e.me})),await x.hide()}},x.secondaryAction={shortcut:l.Keyboard.Shortcut.Common.Copy,...kr(r,et)},me({templateId:"",title:"",description:"",estimate:"",labelIds:[],dueDate:null,parentId:"",attachments:[],links:""}),q(u&&s?s:"title");let Bt=Rt(m.links);if(Bt.length>0){let Me=Bt.length===1?"link":"links";try{x.message=`Attaching ${Me}\u2026`,await Promise.all(Bt.map(Ue=>$t({issueId:et.id,url:Ue}))),x.message=`Successfully attached ${Me}`}catch(Ue){x.style=l.Toast.Style.Failure,x.title=`Failed attaching ${Me}`,x.message=V(Ue)}}if(m.attachments.length>0){let Me=m.attachments.length===1?"attachment":"attachments";try{x.message=`Uploading ${Me}\u2026`,await Promise.all(m.attachments.map(Ue=>Tt({issueId:et.id,url:Ue}))),x.message=`Successfully uploaded ${Me}`}catch(Ue){x.style=l.Toast.Style.Failure,x.title=`Failed uploading ${Me}`,x.message=V(Ue)}}}}catch(B){x.style=l.Toast.Style.Failure,x.title="Failed to create issue",x.message=V(B)}v("teamId",be)},validation:{teamId:u?Xe.FormValidation.Required:void 0,title:Xe.FormValidation.Required,stateId:Xe.FormValidation.Required,priority:Xe.FormValidation.Required},initialValues:{templateId:e.draftValues?.templateId||"",teamId:e.draftValues?.teamId||e.teamId,title:e.draftValues?.title,description:e.draftValues?.description,priority:e.draftValues?.priority,stateId:e.draftValues?.stateId,estimate:e.draftValues?.estimate,assigneeId:e.draftValues?.assigneeId||e.assigneeId,labelIds:e.draftValues?.labelIds||[],dueDate:e.draftValues?.dueDate,cycleId:e.draftValues?.cycleId||e.cycleId,projectId:e.draftValues?.projectId||e.projectId,milestoneId:e.draftValues?.milestoneId||e.milestoneId,parentId:e.draftValues?.parentId||e.parentId,links:e.draftValues?.links||""}}),_=!!$.teamId&&$.teamId.trim().length>0,{issueTemplates:le,isLoadingIssueTemplates:ke}=Kt($.teamId,{execute:_}),{states:pe}=Ie($.teamId,{execute:_}),{labels:I}=Ne($.teamId,{execute:_}),{cycles:T}=Ee($.teamId,{execute:_}),{issues:D}=ee(tt,[],{execute:_}),{projects:H}=Ve($.teamId,{execute:_}),{milestones:je}=Oe($.projectId,{execute:!!$.projectId});(0,xe.useEffect)(()=>{a?.length===1&&v("teamId",a[0].id)},[a]);let Je=(0,xe.useRef)(!1);(0,xe.useEffect)(()=>{if(!Je.current){Je.current=!0;return}Ye("")},[$.teamId]);function Ye(m){v("templateId",m);let x=le?.find(Qt=>Qt.id===m),be={assigneeId:e.assigneeId||"",cycleId:e.cycleId||"",projectId:e.projectId||"",milestoneId:e.milestoneId||""},B=x?Fs(x,be):Ht(be);v("title",B.title),v("description",B.description),v("stateId",B.stateId),v("priority",B.priority),v("assigneeId",B.assigneeId),v("labelIds",B.labelIds),v("estimate",B.estimate),v("dueDate",B.dueDate),v("cycleId",B.cycleId),v("projectId",B.projectId),v("milestoneId",B.milestoneId??"")}let G=a?.find(m=>m.id===$.teamId),E=G?st({issueEstimationType:G.issueEstimationType,issueEstimationAllowZero:G.issueEstimationAllowZero,issueEstimationExtended:G.issueEstimationExtended}):null,Q=Ae(pe||[]),wt=pe&&pe.length>0,p=e.priorities&&e.priorities.length>0,Z=I&&I.length>0,ge=T&&T.length>0,pt=H&&H.length>0,Ps=je&&je.length>0,Wt=D&&D.length>0,Ei=le&&le.length>0;return(0,f.jsxs)(l.Form,{enableDrafts:e.enableDrafts,actions:(0,f.jsxs)(l.ActionPanel,{children:[(0,f.jsx)(l.Action.SubmitForm,{icon:l.Icon.Plus,onSubmit:Y,title:"Create Issue"}),(0,f.jsxs)(l.ActionPanel.Section,{children:[(0,f.jsx)(l.Action,{title:"Focus Title",icon:l.Icon.TextInput,onAction:()=>q("title"),shortcut:l.Keyboard.Shortcut.Common.Edit}),(0,f.jsx)(l.Action,{title:"Focus Description",icon:l.Icon.TextInput,onAction:()=>q("description"),shortcut:{modifiers:["ctrl"],key:"e"}}),(0,f.jsx)(l.Action,{title:"Focus Status",icon:l.Icon.Circle,onAction:()=>q("stateId"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"s"},Windows:{modifiers:["ctrl","shift"],key:"s"}}}),(0,f.jsx)(l.Action,{title:"Focus Priority",icon:l.Icon.LevelMeter,onAction:()=>q("priority"),shortcut:l.Keyboard.Shortcut.Common.Pin}),(0,f.jsx)(l.Action,{title:"Focus Assignee",icon:l.Icon.AddPerson,onAction:()=>q("assigneeId"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}}}),E?(0,f.jsx)(l.Action,{title:"Focus Estimate",icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}},onAction:()=>q("estimate"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"e"},Windows:{modifiers:["ctrl","shift"],key:"e"}}}):null,(0,f.jsx)(l.Action,{title:"Focus Due Date",icon:l.Icon.Calendar,onAction:()=>q("dueDate"),shortcut:{macOS:{modifiers:["opt","shift"],key:"d"},Windows:{modifiers:["alt","shift"],key:"d"}}}),(0,f.jsx)(l.Action,{title:"Focus Labels",icon:l.Icon.Tag,onAction:()=>q("labelIds"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"l"},Windows:{modifiers:["ctrl","shift"],key:"l"}}}),ge?(0,f.jsx)(l.Action,{title:"Focus Cycle",icon:{source:{light:"light/cycle.svg",dark:"dark/cycle.svg"}},onAction:()=>q("cycleId"),shortcut:l.Keyboard.Shortcut.Common.Copy}):null,pt?(0,f.jsx)(l.Action,{title:"Focus Project",icon:{source:{light:"light/project.svg",dark:"dark/project.svg"}},onAction:()=>q("projectId"),shortcut:{modifiers:["ctrl","shift"],key:"p"}}):null,Ps?(0,f.jsx)(l.Action,{title:"Focus Milestone",icon:{source:{light:"light/milestone.svg",dark:"dark/milestone.svg"}},onAction:()=>q("milestoneId"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}}}):null,Wt?(0,f.jsx)(l.Action,{title:"Focus Parent Issue",icon:{source:{light:"light/backlog.svg",dark:"dark/backlog.svg"}},onAction:()=>q("parentId"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}}}):null,(0,f.jsx)(l.Action,{title:"Focus Attachments",icon:l.Icon.NewDocument,onAction:()=>q("attachments"),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"a"},Windows:{modifiers:["ctrl","alt","shift"],key:"a"}}}),(0,f.jsx)(l.Action,{title:"Focus Links",icon:l.Icon.Link,onAction:()=>q("links"),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"l"},Windows:{modifiers:["ctrl","alt","shift"],key:"l"}}})]})]}),isLoading:d||A||e.isLoading,children:[(o||u)&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(l.Form.Dropdown,{title:"Team",storeValue:!0,...U.teamId,...o&&{onSearchTextChange:c,isLoading:d,throttle:!0},children:a?.map(m=>(0,f.jsx)(l.Form.Dropdown.Item,{title:m.name,value:m.id,icon:vt(m,n)},m.id))}),(0,f.jsx)(l.Form.Separator,{})]}),_&&(ke||Ei)?(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(l.Form.Dropdown,{id:"templateId",title:"Template",value:$.templateId||"",onChange:Ye,isLoading:ke,children:[(0,f.jsx)(l.Form.Dropdown.Item,{title:"No Template",value:"",icon:l.Icon.Document}),le?.map(m=>(0,f.jsx)(l.Form.Dropdown.Item,{title:m.name,value:m.id,icon:l.Icon.Document},m.id))]}),(0,f.jsx)(l.Form.Separator,{})]}):null,(0,f.jsx)(l.Form.TextField,{title:"Title",placeholder:"Issue title",...s==="title"?{autoFocus:!0}:{},...U.title}),(0,f.jsx)(l.Form.TextArea,{title:"Description",placeholder:"Add some details (supports Markdown, e.g. **bold**)",enableMarkdown:!0,...U.description}),(0,f.jsx)(l.Form.Dropdown,{title:"Status",storeValue:!0,...U.stateId,children:wt?Q.map(m=>(0,f.jsx)(l.Form.Dropdown.Item,{title:m.name,value:m.id,icon:z(m)},m.id)):null}),(0,f.jsx)(l.Form.Dropdown,{title:"Priority",storeValue:!0,...U.priority,children:p?e.priorities?.map(({priority:m,label:x})=>(0,f.jsx)(l.Form.Dropdown.Item,{title:x,value:String(m),icon:{source:ue[m]}},m)):null}),(0,f.jsxs)(l.Form.Dropdown,{title:"Assignee",storeValue:!0,...U.assigneeId,...L&&{onSearchTextChange:R,isLoading:A,throttle:!0},children:[(0,f.jsx)(l.Form.Dropdown.Item,{title:"Unassigned",value:"",icon:l.Icon.Person}),b?.map(m=>(0,f.jsx)(l.Form.Dropdown.Item,{title:m.name,value:m.id,icon:K(m)},m.id))]}),(0,f.jsx)(l.Form.TagPicker,{title:"Labels",placeholder:"Add label",...U.labelIds,children:Z?I.map(({id:m,name:x,color:be})=>(0,f.jsx)(l.Form.TagPicker.Item,{title:x,value:m,icon:{source:l.Icon.Dot,tintColor:be}},m)):null}),E?(0,f.jsxs)(l.Form.Dropdown,{title:"Estimate",...U.estimate,children:[(0,f.jsx)(l.Form.Dropdown.Item,{title:"No estimate",value:"",icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}}}),E.map(({estimate:m,label:x})=>(0,f.jsx)(l.Form.Dropdown.Item,{title:x,value:String(m),icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}}},m))]}):null,(0,f.jsx)(l.Form.DatePicker,{title:"Due Date",type:l.Form.DatePicker.Type.Date,...U.dueDate}),ge||pt||Wt?(0,f.jsx)(l.Form.Separator,{}):null,ge?(0,f.jsxs)(l.Form.Dropdown,{title:"Cycle",storeValue:!0,...U.cycleId,children:[(0,f.jsx)(l.Form.Dropdown.Item,{title:"No Cycle",value:"",icon:{source:{light:"light/no-cycle.svg",dark:"dark/no-cycle.svg"}}}),we(T).map(m=>(0,f.jsx)(l.Form.Dropdown.Item,{title:m.title,value:m.id,icon:{source:m.icon}},m.id))]}):null,pt?(0,f.jsxs)(l.Form.Dropdown,{title:"Project",storeValue:!0,...U.projectId,children:[(0,f.jsx)(l.Form.Dropdown.Item,{title:"No Project",value:"",icon:{source:{light:"light/no-project.svg",dark:"dark/no-project.svg"}}}),H.map(m=>(0,f.jsx)(l.Form.Dropdown.Item,{title:`${m.name} (${m.status.name})`,value:m.id,icon:de(m)},m.id))]}):null,Ps?(0,f.jsxs)(l.Form.Dropdown,{title:"Milestone",storeValue:!0,...U.milestoneId,children:[(0,f.jsx)(l.Form.Dropdown.Item,{title:"No Milestone",value:"",icon:{source:"linear-icons/no-milestone.svg"}}),je.map(m=>(0,f.jsx)(l.Form.Dropdown.Item,{title:`${m.name} (${m.targetDate||"No Target Date"})`,value:m.id,icon:Ce(m)},m.id))]}):null,Wt?(0,f.jsxs)(l.Form.Dropdown,{title:"Parent",...U.parentId,children:[(0,f.jsx)(l.Form.Dropdown.Item,{title:"No Issue",value:"",icon:{source:{light:"light/backlog.svg",dark:"dark/backlog.svg"}}}),D.map(m=>(0,f.jsx)(l.Form.Dropdown.Item,{title:`${m.identifier} - ${m.title}`,value:m.id,icon:z(m.state)},m.id))]}):null,(0,f.jsx)(l.Form.Separator,{}),(0,f.jsx)(l.Form.FilePicker,{title:"Attachment",...U.attachments}),(0,f.jsx)(l.Form.TextArea,{title:"Links",placeholder:`https://a.com
https://b.com
New link(s) on separate line(s)`,...U.links})]})}var vi=require("@raycast/api"),Vt=require("lodash");var ct=require("react/jsx-runtime");function gs({mutateList:e,issues:t,priorities:s,me:r}){if(!t||t&&t.length===0)return null;let i=(0,Vt.uniqBy)(t.map(n=>n.state),n=>n.id),c=Ae(i||[],["triage","started","unstarted","backlog","completed","canceled"]),a=(0,Vt.groupBy)(t,n=>n.state.id);return(0,ct.jsx)(ct.Fragment,{children:c.map(n=>{let o=a[n.id]?.length===1?"1 issue":`${a[n.id]?.length} issues`;return(0,ct.jsx)(vi.List.Section,{title:n.name,subtitle:o,children:a[n.id]?.map(d=>(0,ct.jsx)(kt,{issue:d,mutateList:e,priorities:s,me:r},d.id))},n.id)})})}var dt=require("@raycast/api"),ji=require("@raycast/utils"),qt=gt(require("react"));var ut=require("react/jsx-runtime");function br({children:e}){return(0,qt.useEffect)(()=>{Ii()},[]),e}var fs=class extends qt.default.Component{constructor(t){super(t),this.state={error:null}}static getDerivedStateFromError(t){return{error:t}}render(){let{error:t}=this.state;if(!t)return this.props.children;if(!(t.message.includes("invalid_grant")||t.message.includes("Error while fetching tokens")||t.message.includes("Could not initialize OAuth")))throw t;return(0,ut.jsx)(dt.Detail,{markdown:`# Sign In Failed

Failed to authenticate with Linear:
\`\`\`
${t.message}
\`\`\`

This can happen when the network is unreliable or the authorization code has expired. Please try signing in again.`,actions:(0,ut.jsx)(dt.ActionPanel,{children:(0,ut.jsx)(dt.Action,{title:"Sign in Again",onAction:async()=>{await zt.client.removeTokens(),this.setState({error:null})}})})})}},Sr=(0,ji.withAccessToken)(zt)(br);function Is({children:e}){return(0,ut.jsx)(fs,{children:(0,ut.jsx)(Sr,{children:e})})}var mt=require("@raycast/api"),Mi=require("@raycast/utils");var St=require("react/jsx-runtime");function ys({issueId:e}){let{data:t,isLoading:s,error:r,revalidate:i}=(0,Mi.useCachedPromise)(Lt,[e]),{me:c}=ye(),{priorities:a}=_e();return t?(0,St.jsx)(He,{issue:t,me:c,priorities:a}):(0,St.jsx)(mt.Detail,{isLoading:s,markdown:r?`# Couldn't Load Issue

Try again to open this issue.`:"",actions:r?(0,St.jsx)(mt.ActionPanel,{children:(0,St.jsx)(mt.Action,{title:"Retry",onAction:()=>i()})}):void 0})}var X=require("react/jsx-runtime"),hs=[{id:"assigned",title:"Assigned",icon:J.Icon.Person,emptyDescription:"There are no issues assigned to you."},{id:"created",title:"Created",icon:J.Icon.PlusCircle,emptyDescription:"There are no issues created by you."},{id:"subscribed",title:"Subscribed",icon:J.Icon.Bell,emptyDescription:"There are no issues you are subscribed to."}];function wr(){let[e,t]=(0,Ui.useState)("assigned"),{issues:s,isLoadingIssues:r,mutateList:i}=ee(As,[e]),{priorities:c,isLoadingPriorities:a}=_e(),{me:n,isLoadingMe:o}=ye(),d=hs.find(({id:u})=>u===e)??hs[0];return(0,X.jsxs)(J.List,{isLoading:r||a||o,searchBarPlaceholder:"Filter by ID, title, status, assignee or priority",filtering:{keepSectionOrder:!0},searchBarAccessory:(0,X.jsx)(J.List.Dropdown,{tooltip:"Change View",value:e,onChange:u=>t(u),children:hs.map(({id:u,title:k,icon:R})=>(0,X.jsx)(J.List.Dropdown.Item,{value:u,title:k,icon:R},u))}),children:[(0,X.jsx)(J.List.EmptyView,{title:"No issues",description:d.emptyDescription,actions:(0,X.jsx)(J.ActionPanel,{children:(0,X.jsx)(J.Action.Push,{title:"Create Issue",target:(0,X.jsx)(bt,{assigneeId:e==="assigned"?n?.id:void 0,priorities:c,me:n})})})}),(0,X.jsx)(gs,{mutateList:i,issues:s,priorities:c,me:n})]})}function Fi({launchContext:e}){return(0,X.jsx)(Is,{children:e?.widgetIssueId?(0,X.jsx)(ys,{issueId:e.widgetIssueId}):(0,X.jsx)(wr,{})})}
