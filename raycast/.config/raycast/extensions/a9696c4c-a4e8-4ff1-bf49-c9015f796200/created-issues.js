"use strict";var Ui=Object.create;var Ct=Object.defineProperty;var Fi=Object.getOwnPropertyDescriptor;var Ei=Object.getOwnPropertyNames;var Ni=Object.getPrototypeOf,Oi=Object.prototype.hasOwnProperty;var Vi=(e,t)=>{for(var s in t)Ct(e,s,{get:t[s],enumerable:!0})},hs=(e,t,s,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Ei(t))!Oi.call(e,i)&&i!==s&&Ct(e,i,{get:()=>t[i],enumerable:!(r=Fi(t,i))||r.enumerable});return e};var gt=(e,t,s)=>(s=e!=null?Ui(Ni(e)):{},hs(t||!e||!e.__esModule?Ct(s,"default",{value:e,enumerable:!0}):s,e)),qi=e=>hs(Ct({},"__esModule",{value:!0}),e);var Ir={};Vi(Ir,{default:()=>ji});module.exports=qi(Ir);var Ke=require("@raycast/api");var Ss=require("@raycast/api");var Ps=require("@linear/sdk"),ks=require("@raycast/api"),bs=require("@raycast/utils"),ft=null;async function Wi(e,t,s,r,i){let c=JSON.stringify({query:s,variables:r}),a=new Headers(t.headers);new Headers(i).forEach((u,d)=>a.set(d,u)),a.set("Content-Type","application/json");let n=await fetch(e,{...t,method:"POST",headers:Object.fromEntries(a.entries()),body:c}),o=n.headers.get("Content-Type")?.startsWith("application/json")?await n.json():await n.text();if(typeof o!="string"&&n.ok&&!o.errors&&o.data)return{...o,headers:n.headers,status:n.status};throw new Error(typeof o=="string"?o:o.errors?.[0]?.message??`GraphQL Error (${n.status})`)}var Qt=bs.OAuthService.linear({scope:"read write",onAuthorize({token:e}){ft=new Ps.LinearClient({accessToken:e,headers:{"public-file-urls-expire-in":"60","linear-raycast-extension-name":ks.environment.extensionName}});let t=ft.client;t.rawRequest=((s,r,i)=>Wi(t.url,t.options,s,r,i))}});function P(){if(!ft)throw new Error("No linear client initialized");return{linearClient:ft,graphQLClient:ft.client}}async function Bt(e,t,s,r,i){let c=r,a=!0,n,o=0;for(;a&&o<i;){let u=await e(n);c=s(c,u),a=t(u)?.hasNextPage,n=t(u)?.endCursor,o++}return c}var Qi=(0,Ss.getPreferenceValues)();function zt({inFilterBlock:e,addComma:t,inParentheses:s}={inFilterBlock:!1,inParentheses:!1,addComma:!0}){return Qi.shouldHideRedundantIssues?[...s?["("]:[],...t?[", "]:[],...e?[]:["filter: { "],"completedAt: { null: true }, canceledAt: { null: true }",...e?[]:[" }"],...s?[")"]:[]].join(""):""}var et=`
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
        issues(orderBy: createdAt${zt()}) {
          nodes {
            ${et}
          }
        }
      }
    `);return t?.issues.nodes}async function Cs(){let{graphQLClient:e}=P(),{data:t}=await e.rawRequest(`
      query {
        viewer {
          createdIssues(orderBy: updatedAt${zt()}) {
            nodes {
              ${et}
            }
          }
        }
      }
    `);return t?.viewer.createdIssues.nodes}async function ws(e){let{graphQLClient:t}=P(),{data:s}=await t.rawRequest(`
      query($issueId: String!) {
        issue(id: $issueId) {
          children${zt({inParentheses:!0})} {
            nodes {
              ${et}
              sortOrder
            }
          }
        }
      }
    `,{issueId:e});if(!s)throw new Error("Cannot find the Linear issue");return s.issue.children.nodes}async function As(e){let{graphQLClient:t}=P(),{data:s}=await t.rawRequest(`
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
    `,{issueId:e});if(!s)throw new Error("Cannot find the Linear issue");return s.issue}async function Ls(e){let{graphQLClient:t}=P(),{data:s}=await t.rawRequest(`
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
    `,{issueId:e});if(!s)throw new Error("Cannot find the Linear issue");return s.issue.comments.nodes}async function wt(e){let{graphQLClient:t}=P(),{data:s}=await t.rawRequest(`
      query($issueId: String!) {
        issue(id: $issueId) {
          ${et}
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
    `,{issueId:e});if(!s)throw new Error("Cannot find the Linear issue");return s.issue}var l=require("@raycast/api"),Ze=require("@raycast/utils"),Re=require("react");var Ts=require("fs/promises"),Gt=gt(require("path"));var Bi="application/octet-stream",zi={".apng":"image/apng",".avif":"image/avif",".bmp":"image/bmp",".csv":"text/csv",".doc":"application/msword",".docx":"application/vnd.openxmlformats-officedocument.wordprocessingml.document",".gif":"image/gif",".gz":"application/gzip",".heic":"image/heic",".heif":"image/heif",".ico":"image/x-icon",".jpeg":"image/jpeg",".jpg":"image/jpeg",".json":"application/json",".md":"text/markdown",".mov":"video/quicktime",".mp3":"audio/mpeg",".mp4":"video/mp4",".pdf":"application/pdf",".png":"image/png",".ppt":"application/vnd.ms-powerpoint",".pptx":"application/vnd.openxmlformats-officedocument.presentationml.presentation",".svg":"image/svg+xml",".tar":"application/x-tar",".tif":"image/tiff",".tiff":"image/tiff",".txt":"text/plain",".webm":"video/webm",".webp":"image/webp",".xls":"application/vnd.ms-excel",".xlsx":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",".zip":"application/zip"};function Gi(e){return zi[Gt.default.extname(e).toLowerCase()]??Bi}async function _i(e){let{graphQLClient:t}=P(),s=await(0,Ts.readFile)(e),r=Gi(e),i=Gt.default.basename(e),{data:c}=await t.rawRequest(`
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
    `,{size:s.byteLength,contentType:r,filename:i}),a=c?.fileUpload.uploadFile;if(!c?.fileUpload.success||!a)throw new Error(`Failed to request an upload URL for "${i}"`);let n=new Headers({"Content-Type":r,"Cache-Control":"public, max-age=31536000"});a.headers.forEach(({key:u,value:d})=>n.set(u,d));let o=await fetch(a.uploadUrl,{method:"PUT",headers:n,body:s});if(!o.ok)throw new Error(`Failed to upload "${i}": ${o.status} ${o.statusText}`);return{assetUrl:a.assetUrl,contentType:r,name:i}}async function At(e){let{linearClient:t}=P(),s=await _i(e.url),r=await t.createAttachment({issueId:e.issueId,title:s.name,url:s.assetUrl});return{success:r.success,id:r.attachmentId}}async function Lt(e){let{linearClient:t}=P(),s=await t.attachmentLinkURL(e.issueId,e.url);return{success:s.success,id:s.attachmentId}}async function $s(e){let{graphQLClient:t}=P(),s=e.title.replace(/"/g,"\\$&"),r=e.description?.replace(/\n/g,"\\n")?.replace(/"/g,"\\$&"),i=`teamId: "${e.teamId}", title: "${s}", description: "${r}", priority: ${e.priority}`;e.stateId&&(i+=`, stateId: "${e.stateId}"`),e.estimate&&(i+=`, estimate: ${e.estimate}`),e.assigneeId&&(i+=`, assigneeId: "${e.assigneeId}"`),e.labelIds&&e.labelIds.length>0&&(i+=`, labelIds: [${e.labelIds.map(a=>`"${a}"`).join(",")}]`),e.dueDate&&(i+=`, dueDate: "${e.dueDate.toISOString()}"`),e.cycleId&&(i+=`, cycleId: "${e.cycleId}"`),e.projectId&&(i+=`, projectId: "${e.projectId}"`),e.projectId&&e.projectMilestoneId&&(i+=`, projectMilestoneId: "${e.projectMilestoneId}"`),e.parentId&&(i+=`, parentId: "${e.parentId}"`);let{data:c}=await t.rawRequest(`
      mutation {
        issueCreate(input: {${i}}) {
          success
          issue {
            ${et}
          }
        }
      }
    `);return{success:c?.issueCreate.success,issue:c?.issueCreate.issue}}async function Rs(e){let{graphQLClient:t}=P(),s=e.title.replace(/"/g,"\\$&"),r=e.description?.replace(/\n/g,"\\n").replace(/"/g,"\\$&"),i=`teamId: "${e.teamId}", title: "${s}", description: "${r}", parentId: "${e.parentId}"`;e.stateId&&(i+=`, stateId: "${e.stateId}"`);let{data:c}=await t.rawRequest(`
      mutation {
        issueCreate(input: {${i}}) {
          success
        }
      }
    `);return{success:c?.issueCreate.success}}var le=require("date-fns"),Hi=10080*60*1e3;function Me(e){let t=Date.now(),s=Date.now()+Hi,r=new Date(e.startsAt),i=new Date(e.endsAt),c=!e.completedAt&&(0,le.isBefore)(r,t)&&(0,le.isAfter)(i,t),a=!e.completedAt&&(0,le.isBefore)(r,s)&&(0,le.isAfter)(i,s),n=c?{light:"light/active-cycle.svg",dark:"dark/active-cycle.svg"}:{light:"light/cycle.svg",dark:"dark/cycle.svg"},o=`Cycle ${e.number} (${(0,le.format)(r,"dd MMM")} - ${(0,le.format)(i,"dd MMM")})`,u=c?`Active ${o}`:o;return{...e,isActive:c,isNext:a,icon:n,title:u}}function be(e){return e.filter(t=>(0,le.isAfter)(new Date(t.endsAt),Date.now())).map(Me)}function V(e){return e instanceof Error?e.message:String(e)}var Ds={exponential:[0,1,2,4,8,16,32,64],fibonacci:[0,1,2,3,5,8,13,21],linear:[0,1,2,3,4,5,6,7],tShirt:[0,1,2,3,5,8,13,21]},xs={0:"\u2013",1:"XS",2:"S",3:"M",5:"L",8:"XL",13:"XXL",21:"XXXL"};function Tt({estimate:e,issueEstimationType:t}){if(!e)return"Not estimated";if(t==="tShirt"){let s=xs[e];return s||String(e)}return String(e)}function st({issueEstimationType:e,issueEstimationAllowZero:t,issueEstimationExtended:s}){if(e==="notUsed")return null;let r=t?0:1,i=s?Ds[e].length:6,c=Ds[e].slice(r,i);return e==="tShirt"?c.map(a=>({estimate:a,label:xs[a]})):c.map(a=>({estimate:a,label:a!==1?`${a} points`:`${a} point`}))}function _t(e={}){return{title:"",description:"",stateId:"",priority:"",assigneeId:"",labelIds:[],estimate:"",dueDate:null,cycleId:"",projectId:"",milestoneId:"",...e}}function Zi(e){if(typeof e=="string")try{let t=JSON.parse(e);return typeof t=="object"&&t!==null?t:{}}catch{return{}}return typeof e=="object"&&e!==null?e:{}}function ge(e){return typeof e=="string"?e:void 0}function vs(e){return typeof e=="number"?String(e):ge(e)}function js(e){if(!Array.isArray(e))return;let t=e.filter(s=>typeof s=="string");return t.length>0?t:void 0}function Ki(e){if(typeof e!="string")return;let t=new Date(e);return Number.isNaN(t.getTime())?void 0:t}function Ms(e,t={}){let s=Zi(e.templateData),r=_t(t),i=js(s.labelIds)??js(s.labels);return{title:ge(s.title)??r.title,description:ge(s.description)??ge(e.description)??r.description,stateId:ge(s.stateId)??ge(s.statusId)??r.stateId,priority:vs(s.priority)??r.priority,assigneeId:ge(s.assigneeId)??r.assigneeId,labelIds:i??r.labelIds,estimate:vs(s.estimate)??r.estimate,dueDate:s.dueDate!==void 0?Ki(s.dueDate)??null:r.dueDate,cycleId:ge(s.cycleId)??r.cycleId,projectId:ge(s.projectId)??r.projectId,milestoneId:r.milestoneId}}function $t(e){let t=e.split(`
`),s=/https?:\/\/\S+/,r=t.map(i=>i.trim()).filter(i=>s.test(i));return Array.from(new Set(r))}var Ht=require("@raycast/api");function Se(e){return e?{source:"linear-icons/milestone.svg",tintColor:Ht.Color.PrimaryText}:{source:"linear-icons/no-milestone.svg",tintColor:Ht.Color.SecondaryText}}var ce={0:{light:"light/priority-no-priority.svg",dark:"dark/priority-no-priority.svg"},1:{light:"light/priority-urgent.svg",dark:"dark/priority-urgent.svg"},2:{light:"light/priority-high.svg",dark:"dark/priority-high.svg"},3:{light:"light/priority-medium.svg",dark:"dark/priority-medium.svg"},4:{light:"light/priority-low.svg",dark:"dark/priority-low.svg"}};var Us=gt(require("fs")),Fs=require("@raycast/api"),Es=gt(require("node-emoji"));function Rt({icon:e,color:t,fallbackIcon:s}){if(!e)return s;if(/:(.*):/.test(e))return Es.get(e)??s;let i=`${Fs.environment.assetsPath}/linear-icons/${e.toLowerCase()}.svg`;return Us.default.existsSync(i)?{source:i,...t?{tintColor:{light:t,dark:t,adjustContrast:!0}}:{}}:s}function ue(e){return e?Rt({icon:e.icon??void 0,color:e.color??void 0,fallbackIcon:{source:{light:"light/project.svg",dark:"dark/project.svg"}}}):{source:{light:"light/no-project.svg",dark:"dark/no-project.svg"}}}var Ns=require("lodash");var Xi={triage:{light:"light/triage.svg",dark:"dark/triage.svg"},backlog:{light:"light/backlog.svg",dark:"dark/backlog.svg"},unstarted:{light:"light/unstarted.svg",dark:"dark/unstarted.svg"},started:{light:"light/started.svg",dark:"dark/started.svg"},completed:{light:"light/completed.svg",dark:"dark/completed.svg"},canceled:{light:"light/canceled.svg",dark:"dark/canceled.svg"}};function z(e){return{source:Xi[e.type],tintColor:{light:e.color,dark:e.color,adjustContrast:!0}}}function Ce(e,t=["triage","backlog","unstarted","started","completed","canceled"]){if(e.length===0)return[];let s=(0,Ns.groupBy)(e,r=>r.type);return t.filter(r=>!!s[r]).map(r=>s[r]).flat()}var Os=require("@raycast/api");function Dt(e,t){let s=t?.logoUrl?encodeURI(t.logoUrl):Os.Icon.TwoPeople;return Rt({icon:e.icon??void 0,color:e.color??void 0,fallbackIcon:s})}var xt=require("@raycast/api"),Vs=require("@raycast/utils");function K(e){return e?{source:e.avatarUrl?encodeURI(e.avatarUrl):(0,Vs.getAvatarIcon)(e.displayName.toUpperCase()),mask:xt.Image.Mask.Circle}:xt.Icon.Person}var qs=require("@raycast/utils");function Ue(e,t){let{linearClient:s}=P(),{data:r,error:i,isLoading:c}=(0,qs.useCachedPromise)(async a=>(await s.cycles({filter:{team:{id:{eq:a}}}})).nodes.sort((o,u)=>o.number-u.number),[e],{execute:t?.execute!==!1&&!!e});return{cycles:r,cyclesError:i,isLoadingCycles:!r&&!i||c}}var Bs=require("@raycast/utils");var Ws=`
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
`;function Ji(e,t){let s=e.type.toLowerCase()==="issue",r=!e.team||e.team.id===t;return s&&!e.archivedAt&&r}function Yi(e,t){return(e.sortOrder??0)-(t.sortOrder??0)||e.name.localeCompare(t.name)}async function Qs(e){if(!e)return[];let{graphQLClient:t}=P(),{data:s}=await t.rawRequest(`
      query IssueTemplates($teamId: String!, $first: Int) {
        organization {
          templates(first: $first) {
            nodes {
              ${Ws}
            }
          }
        }
        team(id: $teamId) {
          templates(first: $first) {
            nodes {
              ${Ws}
            }
          }
        }
      }
    `,{teamId:e,first:100});return[...s?.organization?.templates?.nodes??[],...s?.team?.templates?.nodes??[]].filter((i,c,a)=>a.findIndex(n=>n.id===i.id)===c).filter(i=>Ji(i,e)).sort(Yi)}function Zt(e,t){let{data:s,error:r,isLoading:i}=(0,Bs.useCachedPromise)(Qs,[e],{execute:t?.execute!==!1&&!!e});return{issueTemplates:s,issueTemplatesError:r,isLoadingIssueTemplates:!s&&!r||i}}var zs=require("@raycast/utils");function J(e,t=[],s){let{data:r,error:i,isLoading:c,mutate:a}=(0,zs.useCachedPromise)(e,t,s);return{issues:r,issuesError:i,isLoadingIssues:c,mutateList:a}}var Hs=require("@raycast/utils");var Gs=require("@raycast/api");var er=100,tr=100,sr=(0,Gs.getPreferenceValues)();function ir(){let e=Number(sr.labelsLimit),t=Number.isFinite(e)&&e>0?e:tr,s=Math.floor(Math.min(er,t)),r=Math.ceil(t/s);return{pageSize:s,pageLimit:r}}async function _s(e){if(!e)return[];let{pageSize:t,pageLimit:s}=ir(),{graphQLClient:r}=P();return Bt(async i=>r.rawRequest(`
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
        `,{teamId:e,cursor:i}),i=>i.data?.team?.labels?.pageInfo,(i,c)=>i.concat(c.data?.team?.labels?.nodes??[]),[],s)}function Fe(e,t){let{data:s,error:r,isLoading:i}=(0,Hs.useCachedPromise)(_s,[e],{execute:t?.execute!==!1&&!!e});return{labels:s,labelsError:r,isLoadingLabels:!s&&!r||i}}var Ks=require("@raycast/utils");var rr=`
  id
  name
  targetDate
  project {
      id
  }
  sortOrder
  updatedAt
`;async function Zs(e){let{graphQLClient:t}=P();if(e){let{data:s}=await t.rawRequest(`
        query($projectId: String!) {
          project(id: $projectId) {
            projectMilestones {
              nodes {
                ${rr}
              }
            }
          }
        }
      `,{projectId:e});return s?.project.projectMilestones.nodes}return null}function Ee(e,t){let{data:s,error:r,isLoading:i,mutate:c}=(0,Ks.useCachedPromise)(Zs,[e],{execute:t?.execute!==!1});return{milestones:s,isLoadingMilestones:!s&&!r||i,milestonesError:r,mutateMilestones:c}}var Js=require("@raycast/utils");var or=`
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
`;async function Xs({teamId:e,searchText:t="",after:s=null,first:r=null}){let{graphQLClient:i}=P(),c=`
    projects(first: $first, after: $after, filter: { name: { containsIgnoreCase: $searchText } }) {
      nodes {
        ${or}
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
      `,{first:r,after:s,searchText:t}),u=o?.projects;return{data:u?.nodes??[],hasMore:!!u?.pageInfo.hasNextPage,cursor:u?.pageInfo.endCursor||null}}let{data:a}=await i.rawRequest(`
      query($teamId: String!, $first: Int, $after: String, $searchText: String) {
        team(id: $teamId) {
          ${c}
        }
      }
    `,{teamId:e,first:r,after:s,searchText:t}),n=a?.team?.projects;return{data:n?.nodes??[],hasMore:!!n?.pageInfo.hasNextPage,cursor:n?.pageInfo.endCursor||null}}function Ne(e,t){let{data:s,error:r,isLoading:i,mutate:c,pagination:a}=(0,Js.useCachedPromise)((n,o)=>u=>Xs({teamId:n,searchText:o,after:u.cursor,first:t?.pageSize}),[e,t?.searchText],{execute:t?.execute!==!1,keepPreviousData:!0});return{projects:s,isLoadingProjects:!s&&!r||i,projectsError:r,mutateProjects:c,pagination:a}}var Ys=require("@raycast/utils");function fe(e,t){let{linearClient:s}=P(),{data:r,error:i,isLoading:c}=(0,Ys.useCachedPromise)(async a=>(await s.workflowStates({filter:{team:{id:{eq:a}}}})).nodes.sort((o,u)=>o.position-u.position),[e],{initialData:[],execute:t?.execute!==!1});return{states:r,isLoadingStates:c,statesError:i}}var si=require("@raycast/utils");var ei=require("lodash");async function ti(e=""){let{graphQLClient:t,linearClient:s}=P(),r=await s.viewer,{data:i}=await t.rawRequest(`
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
    `,{userId:r.id,query:e}),c=(0,ei.sortBy)(i?.teams.nodes??[],o=>o.membership?.sortOrder??1/0),a=i?.organization,n=!!i?.teams.pageInfo.hasNextPage;return{teams:c,organization:a,hasMoreTeams:n}}function It(e=""){let{data:t,error:s,isLoading:r}=(0,si.useCachedPromise)(ti,[e]);return{teams:t?.teams,org:t?.organization,teamsError:s,isLoadingTeams:!t&&!s||r,supportsTeamTypeahead:e.trim().length>0||t?.hasMoreTeams}}var ii=require("@raycast/utils");function Oe(e=""){let{linearClient:t}=P(),{data:s,error:r,isLoading:i}=(0,ii.useCachedPromise)(async c=>{let a=await t.users(c.trim().length>0?{filter:{name:{containsIgnoreCase:c}}}:void 0);return{users:a?.nodes??[],hasMoreUsers:!!a?.pageInfo?.hasNextPage}},[e],{initialData:[]});return{users:s?.users,supportsUserTypeahead:e.trim().length>0||s?.hasMoreUsers,usersError:r,isLoadingUsers:!s&&!r||i}}var M=require("@raycast/api"),Ri=require("date-fns");var it=require("@raycast/api"),vt=require("date-fns");function jt(e){let t=(0,vt.differenceInDays)(e,(0,vt.startOfToday)()),s=it.Color.PrimaryText;return t<=7&&(s=it.Color.Orange),t<=0&&(s=it.Color.Red),{source:it.Icon.Calendar,tintColor:s}}var ri=require("@raycast/utils");function Ve(e){let t=e.id,{data:s,error:r,isLoading:i,mutate:c}=(0,ri.useCachedPromise)(wt,[t],{initialData:{...e,description:""}});return{issue:s,issueError:r,isLoadingIssue:i,mutateDetail:c}}var g=require("@raycast/api"),ms=require("date-fns"),$i=require("react");var w=require("@raycast/api"),oi=require("@raycast/utils"),ni=require("nanoid"),qe=require("react");var Y=require("react/jsx-runtime");function Kt({issue:e}){let{pop:t}=(0,w.useNavigation)(),{states:s}=fe(e.team.id),r=(0,qe.useMemo)(()=>s.filter(A=>A.type==="unstarted")[0],[s]),{issue:i,isLoadingIssue:c}=Ve(e),{data:a,isLoading:n,revalidate:o}=(0,oi.useAI)(`Act as a product manager for Linear issues. Break down a Linear issue into a list of sub-issues. 
    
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

Break down the Linear issue with this title: "${i.title}"`,{execute:!!i&&!c,creativity:.5}),[u,d]=(0,qe.useState)(!1),[S,j]=(0,qe.useState)([]);(0,qe.useEffect)(()=>{if(!(!a||n)){try{let L=/\[[\s\S]*?\]/,A=a.match(L);if(A&&A[0]){let X=JSON.parse(A[0]);j(X.map(U=>({...U,id:(0,ni.nanoid)(),selected:!0})))}}catch(L){(0,w.showToast)({style:w.Toast.Style.Failure,title:"Failed to parse AI results",message:V(L),primaryAction:{title:"Retry",onAction:o},secondaryAction:{title:"Copy AI Result",onAction:()=>w.Clipboard.copy(a)}})}d(!0)}},[a,n]);async function k(){try{await(0,w.showToast)({style:w.Toast.Style.Animated,title:"Creating sub-issues"});let L=S.filter(A=>A.selected);await Promise.all(L.map(A=>Rs({teamId:i.team.id,title:A.title,description:A.description,parentId:i.id,stateId:r?.id}))),await(0,w.showToast)({style:w.Toast.Style.Success,title:"Created sub-issues"}),t()}catch(L){(0,w.showToast)({style:w.Toast.Style.Failure,title:"Failed to create Sub-Issues",message:V(L)})}}return(0,Y.jsxs)(w.List,{isLoading:n||!u,children:[S?.map(L=>(0,Y.jsx)(w.List.Item,{icon:L.selected?{source:w.Icon.CheckCircle,tintColor:w.Color.Green}:w.Icon.Circle,title:L.title,subtitle:L.description,actions:(0,Y.jsxs)(w.ActionPanel,{children:[(0,Y.jsx)(w.Action,{title:L.selected?"Unselect Sub-Issue":"Select Sub-Issue",icon:L.selected?w.Icon.Circle:{source:w.Icon.CheckCircle,tintColor:w.Color.Green},onAction:()=>j(S.map(A=>A.id===L.id?{...A,selected:!A.selected}:A))}),(0,Y.jsx)(w.Action,{title:"Create Sub-Issues",icon:w.Icon.Plus,onAction:()=>k()}),(0,Y.jsx)(w.Action,{title:"Generate New Sub-Issues",icon:w.Icon.ArrowClockwise,onAction:o})]})},L.title)),(0,Y.jsx)(w.List.EmptyView,{title:"No sub-issues were generated. Try again.",actions:(0,Y.jsx)(w.ActionPanel,{children:(0,Y.jsx)(w.Action,{title:"Retry",icon:w.Icon.ArrowClockwise,onAction:o})})})]})}var y=require("@raycast/api"),We=require("@raycast/utils"),yt=require("react");async function ai(e,t){let{graphQLClient:s}=P(),r=[];if(t.teamId&&r.push(`teamId: "${t.teamId}"`),t.title&&r.push(`title: "${t.title.replace(/"/g,"\\$&")}"`),t.description&&r.push(`description: "${t.description.replace(/\n/g,"\\n").replace(/"/g,"\\$&")}"`),t.stateId&&r.push(`stateId: "${t.stateId}"`),typeof t.priority<"u"&&r.push(`priority: ${t.priority}`),typeof t.assigneeId<"u"&&r.push(`assigneeId: ${t.assigneeId?`"${t.assigneeId}"`:null}`),t.labelIds&&r.push(`labelIds: [${t.labelIds.map(c=>`"${c}"`).join(",")}]`),typeof t.estimate<"u"&&r.push(`estimate: ${t.estimate}`),typeof t.dueDate<"u"){let c=t.dueDate?t.dueDate instanceof Date?t.dueDate.toISOString():t.dueDate:null;r.push(`dueDate: ${c?`"${c}"`:null}`)}typeof t.cycleId<"u"&&r.push(`cycleId: ${t.cycleId?`"${t.cycleId}"`:null}`),typeof t.projectId<"u"&&r.push(`projectId: ${t.projectId?`"${t.projectId}"`:null}`),typeof t.projectMilestoneId<"u"&&r.push(`projectMilestoneId: ${t.projectMilestoneId?`"${t.projectMilestoneId}"`:null}`),typeof t.parentId<"u"&&r.push(`parentId: ${t.parentId?`"${t.parentId}"`:null}`);let{data:i}=await s.rawRequest(`
      mutation {
        issueUpdate(id: "${e}", input: {${r.join(", ")}}) {
          success
        }
      }
    `);return{success:i?.issueUpdate.success}}var C=require("react/jsx-runtime");function Xt(e){let{pop:t}=(0,y.useNavigation)(),{issue:s,isLoadingIssue:r,mutateDetail:i}=Ve(e.issue),[c,a]=(0,yt.useState)(""),{teams:n,org:o,supportsTeamTypeahead:u,isLoadingTeams:d}=It(c),S=n&&n.length>1,[j,k]=(0,yt.useState)(""),{users:L,supportsUserTypeahead:A,isLoadingUsers:X}=Oe(j),{handleSubmit:U,itemProps:$,values:x,setValue:q}=(0,We.useForm)({async onSubmit(p){let Z=await(0,y.showToast)({style:y.Toast.Style.Animated,title:"Editing issue"});try{let pe={teamId:p.teamId||e.issue.team.id,title:p.title,description:p.description,stateId:p.stateId,labelIds:p.labelIds,dueDate:p.dueDate,...R&&p.estimate?{estimate:parseInt(p.estimate)}:{},...p.assigneeId?{assigneeId:p.assigneeId}:{},...p.cycleId?{cycleId:p.cycleId}:{},...p.projectId?{projectId:p.projectId}:{},...p.milestoneId?{projectMilestoneId:p.milestoneId}:{},...p.parentId?{parentId:p.parentId}:{},priority:parseInt(p.priority)},{success:pt}=await ai(s.id,pe);pt&&(Z.style=y.Toast.Style.Success,Z.title=`Edited Issue \u2022 ${s.identifier}`,t(),i(),e.mutateList&&e.mutateList(),e.mutateSubIssues&&e.mutateSubIssues())}catch(pe){Z.style=y.Toast.Style.Failure,Z.title="Failed to edit issue",Z.message=V(pe)}},validation:{teamId:S?We.FormValidation.Required:void 0,title:We.FormValidation.Required,stateId:We.FormValidation.Required,priority:We.FormValidation.Required},initialValues:{teamId:e.issue.team.id,title:e.issue.title,description:s.description??void 0,priority:String(e.issue.priority),stateId:e.issue.state.id,estimate:e.issue.estimate?String(e.issue.estimate):void 0,assigneeId:e.issue.assignee?.id,labelIds:e.issue.labels.nodes.map(p=>p.id),dueDate:s.dueDate?new Date(s.dueDate):null,cycleId:e.issue.cycle?.id,projectId:e.issue.project?.id,milestoneId:e.issue.projectMilestone?.id,parentId:e.issue.parent?.id}});(0,yt.useEffect)(()=>{q("description",s.description||""),q("dueDate",s.dueDate?new Date(s.dueDate):null)},[s]);let de=!!x.teamId&&x.teamId.trim().length>0,{states:De}=fe(x.teamId,{execute:de}),{labels:_}=Fe(x.teamId,{execute:de}),{cycles:ae}=Ue(x.teamId,{execute:de}),{issues:Pe}=J(tt,[],{execute:de}),{projects:me}=Ne(x.teamId,{execute:de}),{milestones:I}=Ee(x.projectId,{execute:!!x.projectId}),T=n?.find(p=>p.id===x.teamId),R=T?st({issueEstimationType:T.issueEstimationType,issueEstimationAllowZero:T.issueEstimationAllowZero,issueEstimationExtended:T.issueEstimationExtended}):null,H=Ce(De||[]),xe=De&&De.length>0,Xe=e.priorities&&e.priorities.length>0,Je=_&&_.length>0,G=ae&&ae.length>0,E=me&&me.length>0,Q=I&&I.length>0,St=Pe&&Pe.length>0;return(0,C.jsxs)(y.Form,{actions:(0,C.jsx)(y.ActionPanel,{children:(0,C.jsx)(y.Action.SubmitForm,{onSubmit:U,title:"Edit Issue"})}),isLoading:d||r||X,children:[(u||S)&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(y.Form.Dropdown,{title:"Team",...$.teamId,...u&&{onSearchTextChange:a,isLoading:d,throttle:!0},children:n?.map(p=>(0,C.jsx)(y.Form.Dropdown.Item,{title:p.name,value:p.id,icon:Dt(p,o)},p.id))}),(0,C.jsx)(y.Form.Separator,{})]}),(0,C.jsx)(y.Form.TextField,{title:"Title",placeholder:"Issue title",autoFocus:!0,...$.title}),(0,C.jsx)(y.Form.TextArea,{title:"Description",placeholder:"Add some details (supports Markdown, e.g. **bold**)",...$.description}),(0,C.jsx)(y.Form.Dropdown,{title:"Status",...$.stateId,children:xe?H.map(p=>(0,C.jsx)(y.Form.Dropdown.Item,{title:p.name,value:p.id,icon:z(p)},p.id)):null}),(0,C.jsx)(y.Form.Dropdown,{title:"Priority",...$.priority,children:Xe?e.priorities?.map(({priority:p,label:Z})=>(0,C.jsx)(y.Form.Dropdown.Item,{title:Z,value:String(p),icon:{source:ce[p]}},p)):null}),(0,C.jsxs)(y.Form.Dropdown,{title:"Assignee",...$.assigneeId,...A&&{onSearchTextChange:k,isLoading:X,throttle:!0},children:[(0,C.jsx)(y.Form.Dropdown.Item,{title:"Unassigned",value:"",icon:y.Icon.Person}),L?.map(p=>(0,C.jsx)(y.Form.Dropdown.Item,{title:p.name,value:p.id,icon:K(p)},p.id))]}),(0,C.jsx)(y.Form.TagPicker,{title:"Labels",...$.labelIds,placeholder:"Add label",children:Je?_.map(({id:p,name:Z,color:pe})=>(0,C.jsx)(y.Form.TagPicker.Item,{title:Z,value:p,icon:{source:y.Icon.Dot,tintColor:pe}},p)):null}),R?(0,C.jsxs)(y.Form.Dropdown,{title:"Estimate",...$.estimate,children:[(0,C.jsx)(y.Form.Dropdown.Item,{title:"No estimate",value:"",icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}}}),R.map(({estimate:p,label:Z})=>(0,C.jsx)(y.Form.Dropdown.Item,{title:Z,value:String(p),icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}}},p))]}):null,(0,C.jsx)(y.Form.DatePicker,{title:"Due Date",type:y.Form.DatePicker.Type.Date,...$.dueDate}),G||E||St?(0,C.jsx)(y.Form.Separator,{}):null,G?(0,C.jsxs)(y.Form.Dropdown,{title:"Cycle",...$.cycleId,children:[(0,C.jsx)(y.Form.Dropdown.Item,{title:"No Cycle",value:"",icon:{source:{light:"light/no-cycle.svg",dark:"dark/no-cycle.svg"}}}),be(ae).map(p=>(0,C.jsx)(y.Form.Dropdown.Item,{title:p.title,value:p.id,icon:{source:p.icon}},p.id))]}):null,E?(0,C.jsxs)(y.Form.Dropdown,{title:"Project",...$.projectId,children:[(0,C.jsx)(y.Form.Dropdown.Item,{title:"No Project",value:"",icon:{source:{light:"light/no-project.svg",dark:"dark/no-project.svg"}}}),me.map(p=>(0,C.jsx)(y.Form.Dropdown.Item,{title:`${p.name} (${p.status.name})`,value:p.id,icon:ue(p)},p.id))]}):null,Q?(0,C.jsxs)(y.Form.Dropdown,{title:"Milestone",storeValue:!0,...$.milestoneId,children:[(0,C.jsx)(y.Form.Dropdown.Item,{title:"No Milestone",value:"",icon:{source:"linear-icons/no-milestone.svg"}}),I.map(p=>(0,C.jsx)(y.Form.Dropdown.Item,{title:`${p.name}  (${p.targetDate||"No Target Date"})`,value:p.id,icon:Se(p)},p.id))]}):null,St?(0,C.jsxs)(y.Form.Dropdown,{title:"Parent",...$.parentId,children:[(0,C.jsx)(y.Form.Dropdown.Item,{title:"No Issue",value:"",icon:{source:{light:"light/backlog.svg",dark:"dark/backlog.svg"}}}),Pe.map(p=>(0,C.jsx)(y.Form.Dropdown.Item,{title:`${p.identifier} - ${p.title}`,value:p.id,icon:z(p.state)},p.id))]}):null]})}var ee=require("@raycast/api"),ci=require("date-fns");var N=require("@raycast/api"),li=require("@raycast/utils");var we=require("react/jsx-runtime");function Mt({issue:{id:e,title:t,identifier:s}}){let{pop:r}=(0,N.useNavigation)(),{reset:i,itemProps:c,handleSubmit:a}=(0,li.useForm)({onSubmit:async n=>{let o=await(0,N.showToast)({style:N.Toast.Style.Animated,title:"Attaching links"}),u=$t(n.links);if(u.length===0&&n.attachments.length===0){o.style=N.Toast.Style.Failure,o.title="No links or attachments provided";return}if(u.length>0){let d=u.length===1?"link":"links";try{await Promise.all(u.map(S=>Lt({issueId:e,url:S}))),o.style=N.Toast.Style.Success,o.title=`Successfully attached ${d}`}catch(S){o.style=N.Toast.Style.Failure,o.title=`Failed attaching ${d}`,o.message=V(S)}}if(n.attachments.length>0){let d=n.attachments.length===1?"attachment":"attachments";try{o.style=N.Toast.Style.Animated,o.title=`Uploading ${d}\u2026`,await Promise.all(n.attachments.map(S=>At({issueId:e,url:S}))),o.style=N.Toast.Style.Success,o.title=`Successfully uploaded ${d}`}catch(S){o.style=N.Toast.Style.Failure,o.title=`Failed uploading ${d}`,o.message=V(S)}}i({attachments:[],links:""}),r()},initialValues:{links:""}});return(0,we.jsxs)(N.Form,{actions:(0,we.jsx)(N.ActionPanel,{children:(0,we.jsx)(N.Action.SubmitForm,{onSubmit:a,icon:N.Icon.NewDocument,title:"Attach"})}),navigationTitle:"Add Attachments and Links",children:[(0,we.jsx)(N.Form.Description,{title:"Issue",text:`[${s}] ${t}`}),(0,we.jsx)(N.Form.FilePicker,{title:"Attachment",...c.attachments}),(0,we.jsx)(N.Form.TextArea,{title:"Links",placeholder:`https://a.com
https://b.com
New link(s) on separate line(s)`,...c.links})]})}var Ae=require("react/jsx-runtime");function Jt({attachments:e,issue:t}){return(0,Ae.jsx)(ee.List,{navigationTitle:`Links for ${t.identifier}`,children:e.map(s=>{let r=new Date(s.updatedAt);return(0,Ae.jsx)(ee.List.Item,{icon:s.source?.imageUrl??ee.Icon.Link,title:s.title,subtitle:s.subtitle,accessories:[{date:r,tooltip:`Updated: ${(0,ci.format)(r,"EEEE d MMMM yyyy 'at' HH:mm")}`}],actions:(0,Ae.jsxs)(ee.ActionPanel,{children:[(0,Ae.jsx)(ee.Action.OpenInBrowser,{url:s.url}),(0,Ae.jsx)(ee.Action.Push,{title:"Add Attachments and Links",icon:ee.Icon.NewDocument,target:(0,Ae.jsx)(Mt,{issue:t})})]})},s.id)})})}var W=require("@raycast/api"),ui=require("react");var ht=require("react/jsx-runtime");function Qe({comment:e,issue:t,mutateComments:s}){let{linearClient:r}=P(),{pop:i}=(0,W.useNavigation)(),[c,a]=(0,ui.useState)(e?e.body:"");async function n(){await(0,W.showToast)({style:W.Toast.Style.Animated,title:`${e?"Updating":"Adding"} comment`});try{e?await r.updateComment(e.id,{body:c}):await r.createComment({body:c,issueId:t.id}),await(0,W.showToast)({style:W.Toast.Style.Success,title:`${e?"Updated":"Added"} comment`}),i(),s&&s()}catch(o){(0,W.showToast)({style:W.Toast.Style.Failure,title:`Failed to ${e?"update":"add"} comment`,message:V(o)})}}return(0,ht.jsx)(W.Form,{actions:(0,ht.jsx)(W.ActionPanel,{children:(0,ht.jsx)(W.Action.SubmitForm,{title:e?"Edit Comment":"Add Comment",onSubmit:n,icon:e?W.Icon.Pencil:W.Icon.Plus})}),children:(0,ht.jsx)(W.Form.TextArea,{id:"comment",title:"Comment",placeholder:"Leave a comment",value:c,onChange:a})})}var h=require("@raycast/api"),fi=require("date-fns"),Ii=gt(require("remove-markdown"));var di=require("@raycast/utils");function Yt(e){let{data:t,error:s,isLoading:r,mutate:i}=(0,di.useCachedPromise)(Ls,[e]);return{comments:t,commentsError:s,isLoadingComments:r,mutateComments:i}}var mi=require("@raycast/utils");function Ie(){let{linearClient:e}=P(),{data:t,error:s,isLoading:r}=(0,mi.useCachedPromise)(()=>e.viewer);return{me:t,meError:s,isLoadingMe:!t&&!s||r}}var ts=require("@raycast/api");var pi=require("@raycast/api"),es=!1;async function gi(){es=!!(await(0,pi.getApplications)()).find(s=>s.bundleId==="com.linear")}var ss=require("react/jsx-runtime");function Be({title:e,url:t,...s}){return es?(0,ss.jsx)(ts.Action.Open,{title:`${e||"Open"} in Linear`,icon:"linear-app-icon.png",target:t,application:"Linear",...s}):(0,ss.jsx)(ts.Action.OpenInBrowser,{url:t,title:`${e||"Open"} in Browser`})}var O=require("react/jsx-runtime");function is({issue:e}){let{linearClient:t}=P(),{me:s,isLoadingMe:r}=Ie(),{comments:i,isLoadingComments:c,mutateComments:a}=Yt(e.id);async function n(o){if(await(0,h.confirmAlert)({title:"Delete Comment",message:"Are you sure you want to delete this comment?",icon:{source:h.Icon.Trash,tintColor:h.Color.Red}}))try{await(0,h.showToast)({style:h.Toast.Style.Animated,title:"Deleting comment"}),await a(t.deleteComment(o),{optimisticUpdate(u){return u&&u?.filter(d=>d.id!==o)}}),await(0,h.showToast)({style:h.Toast.Style.Success,title:"Deleted comment"})}catch(u){(0,h.showToast)({style:h.Toast.Style.Failure,title:"Failed to delete comment",message:V(u)})}}return(0,O.jsxs)(h.List,{isLoading:c||r,navigationTitle:`${e.identifier} \u2022 Comments`,searchBarPlaceholder:"Filter by user or comment content",isShowingDetail:!0,children:[(0,O.jsx)(h.List.EmptyView,{title:"No comments",description:"This issue doesn't have any comments.",actions:(0,O.jsx)(h.ActionPanel,{children:(0,O.jsx)(h.Action.Push,{title:"Add Comment",icon:h.Icon.Plus,target:(0,O.jsx)(Qe,{issue:e,mutateComments:a})})})}),i?.map(o=>{let u=new Date(o.createdAt);return(0,O.jsx)(h.List.Item,{title:o.user.displayName,subtitle:o.body,icon:K(o.user),keywords:(0,Ii.default)(o.body).replace(/\n/g," ").split(" "),accessories:[{date:u,tooltip:`Created: ${(0,fi.format)(u,"EEEE d MMMM yyyy 'at' HH:mm")}`}],detail:(0,O.jsx)(h.List.Item.Detail,{markdown:o.body}),actions:(0,O.jsxs)(h.ActionPanel,{children:[(0,O.jsx)(Be,{title:"Open Comment",url:o.url}),s?.id===o.user.id?(0,O.jsxs)(h.ActionPanel.Section,{children:[(0,O.jsx)(h.Action.Push,{title:"Edit Comment",icon:h.Icon.Pencil,shortcut:h.Keyboard.Shortcut.Common.Edit,target:(0,O.jsx)(Qe,{issue:e,comment:o,mutateComments:a})}),(0,O.jsx)(h.Action,{title:"Delete Comment",icon:h.Icon.Trash,style:h.Action.Style.Destructive,shortcut:h.Keyboard.Shortcut.Common.Remove,onAction:()=>n(o.id)})]}):null,(0,O.jsx)(h.ActionPanel.Section,{children:(0,O.jsx)(h.Action.Push,{title:"Add Comment",icon:h.Icon.Plus,shortcut:{macOS:{modifiers:["cmd","shift"],key:"n"},Windows:{modifiers:["ctrl","shift"],key:"n"}},target:(0,O.jsx)(Qe,{issue:e,mutateComments:a})})}),(0,O.jsxs)(h.ActionPanel.Section,{children:[(0,O.jsx)(h.Action.CopyToClipboard,{icon:h.Icon.Clipboard,content:o.url,title:"Copy Comment URL",shortcut:h.Keyboard.Shortcut.Common.CopyPath}),(0,O.jsx)(h.Action.CopyToClipboard,{icon:h.Icon.Clipboard,content:o.body,title:"Copy Comment",shortcut:{macOS:{modifiers:["cmd","shift"],key:"'"},Windows:{modifiers:["ctrl","shift"],key:"'"}}})]}),(0,O.jsx)(h.ActionPanel.Section,{children:(0,O.jsx)(h.Action,{title:"Refresh",icon:h.Icon.ArrowClockwise,shortcut:h.Keyboard.Shortcut.Common.Refresh,onAction:a})})]})},o.id)})]})}var _e=require("@raycast/api");var yi=require("@raycast/utils");function ze(){let{linearClient:e}=P(),{data:t,error:s,isLoading:r}=(0,yi.useCachedPromise)(()=>e.issuePriorityValues,[],{initialData:[]});return{priorities:t,prioritiesError:s,isLoadingPriorities:!t&&!s||r}}var te=require("@raycast/api"),Ut=require("date-fns");var Le=require("react/jsx-runtime");function Pt({issue:e,mutateList:t,mutateSubIssues:s,priorities:r,me:i}){let{primaryAction:c}=(0,te.getPreferenceValues)(),a=[e.identifier,e.state.name,e.priorityLabel];e.assignee&&a.push(e.assignee.email,e.assignee.displayName);let n=new Date(e.updatedAt),o=e.dueDate?new Date(e.dueDate):null,u=e.estimate?{icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}},text:Tt({estimate:e.estimate,issueEstimationType:e.team.issueEstimationType})}:null,d=e.cycle?Me(e.cycle):null,S=e.project||null,j=e.labels.nodes.length>0,k=[{date:n,tooltip:`Updated: ${(0,Ut.format)(n,"EEEE d MMMM yyyy 'at' HH:mm")}`},{icon:o?jt(o):void 0,text:o?(0,Ut.format)(o,"MMM dd"):void 0,tooltip:o?`Due date: ${(0,Ut.format)(o,"MM/dd/yyyy")}`:void 0},{icon:j?te.Icon.Tag:void 0,text:j?String(e.labels.nodes.length):void 0,tooltip:j?e.labels.nodes.map(A=>A.name).join(", "):void 0},{icon:S?ue(S):void 0,tooltip:`Project: ${S?S.name:void 0}`},{icon:d?{source:d.icon}:void 0,text:d?String(d.number):void 0,tooltip:d?`Cycle: ${d.title}`:void 0},{icon:u?u.icon:void 0,text:u?u.text:void 0},{icon:z(e.state),tooltip:`Status: ${e.state.name}`},{icon:K(e.assignee),tooltip:e.assignee?`Assignee: ${e.assignee?.displayName} (${e.assignee?.email})`:"Unassigned"}],L=c==="openInLinear";return(0,Le.jsx)(te.List.Item,{title:e.title,icon:{value:{source:ce[e.priority]},tooltip:`Priority: ${e.priorityLabel}`},subtitle:e.identifier,keywords:a,accessories:k,actions:(0,Le.jsxs)(te.ActionPanel,{title:e.identifier,children:[L?(0,Le.jsx)(Be,{title:"Open Issue",url:e.url}):null,(0,Le.jsx)(te.Action.Push,{title:"Show Details",icon:te.Icon.Sidebar,target:(0,Le.jsx)(Ge,{issue:e,mutateList:t,priorities:r,me:i})}),(0,Le.jsx)(rt,{issue:e,mutateList:t,mutateSubIssues:s,priorities:r,me:i,hideOpenInLinear:L})]})},e.id)}var Te=require("react/jsx-runtime");function rs({issue:e,mutateList:t}){let{issues:s,isLoadingIssues:r,mutateList:i}=J(u=>ws(u),[e.id]),{priorities:c,isLoadingPriorities:a}=ze(),{me:n,isLoadingMe:o}=Ie();return(0,Te.jsxs)(_e.List,{isLoading:r||o||a||o,navigationTitle:`${e.identifier} \u2022 Sub-issues`,children:[(0,Te.jsx)(_e.List.EmptyView,{title:"No issues",description:"This issue doesn't have any sub-issues.",actions:(0,Te.jsx)(_e.ActionPanel,{children:(0,Te.jsx)(_e.Action.Push,{title:"Create Sub-Issue",target:(0,Te.jsx)(kt,{priorities:c,me:n,parentId:e.id,projectId:e.project?.id,cycleId:e.cycle?.id,teamId:e.team.id})})})}),s?.map(u=>(0,Te.jsx)(Pt,{issue:u,mutateList:t,mutateSubIssues:i,priorities:c,me:n},u.id))]})}var v=require("@raycast/api");function Pi(e){let t=[`Work on Linear issue ${e.identifier}:`,""],s=ar(e.branchName);if(s&&t.push(`Suggested branch name: ${s}`,""),t.push(`<issue identifier="${Ft(e.identifier)}">`),t.push(`<title>${e.title}</title>`),t.push(...ki(e.description)),e.team?.name&&t.push(`<team name="${Ft(e.team.name)}"/>`),e.labels?.nodes?.forEach(i=>{t.push(`<label>${i.name}</label>`)}),e.project?.name){let i=Ft(e.project.name);t.push(e.project.description?`<project name="${i}">${e.project.description}</project>`:`<project name="${i}"/>`)}e.parent&&t.push(...hi("parent-issue",e.parent));let r=e.children?.nodes??[];return r.length>0&&(t.push("<sub-issues>"),r.forEach(i=>t.push(...hi("sub-issue",i))),t.push("</sub-issues>")),t.push("</issue>"),t.join(`
`)}function hi(e,t){return[`<${e} identifier="${Ft(t.identifier)}">`,`<id>${t.id}</id>`,`<title>${t.title}</title>`,...ki(t.description),`</${e}>`]}function ki(e){return e?e.includes(`
`)?["<description>",e,"</description>"]:[`<description>${e}</description>`]:[]}function ar(e){return e&&e.slice(e.lastIndexOf("/")+1)}function Ft(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var se=require("react/jsx-runtime"),lr={ISSUE_TITLE:"title",ISSUE_ID:"identifier",ISSUE_URL:"url",ISSUE_BRANCH_NAME:"branchName"};function cr(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ur(e){return e.replace(/\[/g,"\\[").replace(/\]/g,"\\]")}function dr(e){return{html:`<a href="${e.url}">${cr(e.title)}</a>`,text:`[${ur(e.title)}](${e.url})`}}function os({issue:e}){let{issueCustomCopyAction:t}=(0,v.getPreferenceValues)();async function s(){let r=await(0,v.showToast)({style:v.Toast.Style.Animated,title:"Copying prompt"});try{await v.Clipboard.copy(Pi(await As(e.id))),r.style=v.Toast.Style.Success,r.title="Copied prompt to clipboard"}catch(i){r.style=v.Toast.Style.Failure,r.title="Failed copying prompt",r.message=V(i)}}return(0,se.jsxs)(v.ActionPanel.Section,{children:[(0,se.jsx)(v.Action.CopyToClipboard,{content:e.identifier,title:"Copy Issue ID",shortcut:{macOS:{modifiers:["cmd"],key:"."},Windows:{modifiers:["ctrl"],key:"."}}}),(0,se.jsx)(v.Action.CopyToClipboard,{content:{html:`<a href="${e.url}" title="${e.title}">${e.identifier}: ${e.title}</a>`,text:e.url},title:"Copy Formatted Issue URL",shortcut:v.Keyboard.Shortcut.Common.CopyPath}),(0,se.jsx)(v.Action.CopyToClipboard,{content:e.url,title:"Copy Issue URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:"u"},Windows:{modifiers:["ctrl","shift"],key:"u"}}}),(0,se.jsx)(v.Action.CopyToClipboard,{content:e.title,title:"Copy Issue Title",shortcut:{macOS:{modifiers:["cmd","shift"],key:"'"},Windows:{modifiers:["ctrl","shift"],key:"'"}}}),(0,se.jsx)(v.Action.CopyToClipboard,{content:dr(e),title:"Copy Title as Link",shortcut:{macOS:{modifiers:["cmd","shift"],key:"t"},Windows:{modifiers:["ctrl","shift"],key:"t"}}}),(0,se.jsx)(v.Action.CopyToClipboard,{content:e.branchName,title:"Copy Git Branch Name",shortcut:v.Keyboard.Shortcut.Common.CopyName}),t&&t!==""?(0,se.jsx)(v.Action.CopyToClipboard,{content:t?.replace(/\{(.*?)\}/g,(r,i)=>{let c=e[lr[i]];return c||r}),title:"Custom Copy",shortcut:{macOS:{modifiers:["cmd","opt"],key:"."},Windows:{modifiers:["ctrl","alt"],key:"."}}}):null,(0,se.jsx)(v.Action,{icon:v.Icon.Clipboard,title:"Copy as Prompt",onAction:s,shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"p"},Windows:{modifiers:["ctrl","alt","shift"],key:"p"}}})]})}var ie=require("@raycast/api"),bi=require("react");var re=require("react/jsx-runtime");function ns({issue:e,updateIssue:t}){let{linearClient:s}=P(),[r,i]=(0,bi.useState)(!1),{cycles:c,isLoadingCycles:a}=Ue(e.team.id,{execute:r}),n=e.cycle?Me(e.cycle):null,o=n?.isActive||!1,u=n?.isNext||!1;async function d(k){let L=e.cycle;t({animatedTitle:"Moving to cycle",payload:{cycleId:k?.id||null},optimisticUpdate(A){return{...A,cycle:k||void 0}},rollbackUpdate(A){return{...A,cycle:L}},successTitle:k?"Moved to cycle":"Removed from cycle",successMessage:k?.title?k.title:"",errorTitle:"Failed to move to cycle"})}async function S(){let{nodes:k}=await s.cycles({filter:{team:{id:{eq:e.team.id}}}}),L=be(k||[]),A=L.findIndex($=>$.isActive),U=(A>-1?L[A]:null)?L[A+1]:null;if(U)return d(U)}async function j(){let{nodes:k}=await s.cycles({filter:{team:{id:{eq:e.team.id}}}}),A=be(k||[]).find(X=>X.isActive);if(A)return d(A)}return(0,re.jsxs)(re.Fragment,{children:[(0,re.jsxs)(ie.ActionPanel.Submenu,{title:"Move to Cycle",icon:{source:{light:"light/cycle.svg",dark:"dark/cycle.svg"}},shortcut:ie.Keyboard.Shortcut.Common.Copy,onOpen:()=>i(!0),children:[(0,re.jsx)(ie.Action,{title:"No Cycle",icon:{source:{light:"light/no-cycle.svg",dark:"dark/no-cycle.svg"}},onAction:()=>d(null)}),!c&&a?(0,re.jsx)(ie.Action,{title:"Loading\u2026"}):be(c||[]).map(k=>(0,re.jsx)(ie.Action,{autoFocus:k.id===n?.id,title:k.title,icon:{source:k.icon},onAction:()=>d(k)},k.id))]}),o?null:(0,re.jsx)(ie.Action,{title:"Move to Active Cycle",icon:{source:{light:"light/active-cycle.svg",dark:"dark/active-cycle.svg"}},shortcut:ie.Keyboard.Shortcut.Common.Copy,onAction:()=>j()}),u?null:(0,re.jsx)(ie.Action,{title:"Move to Next Cycle",icon:{source:{light:"light/cycle.svg",dark:"dark/cycle.svg"}},shortcut:{macOS:{modifiers:["cmd","shift"],key:"n"},Windows:{modifiers:["ctrl","shift"],key:"n"}},onAction:()=>S()})]})}var oe=require("@raycast/api"),Si=require("lodash"),Ci=require("react");var ye=require("react/jsx-runtime");function as({issue:e,updateIssue:t}){let[s,r]=(0,Ci.useState)(!1),{labels:i}=Fe(e.team.id,{execute:s}),[,c]=(0,Si.partition)(i||[],o=>e.labels.nodes.map(u=>u.id).includes(o.id));async function a(o){let u=e.labels.nodes.map(d=>d.id);t({animatedTitle:"Adding label",payload:{labelIds:[...u,o.id]},optimisticUpdate(d){return{...d,labels:{...d.labels,nodes:[...d.labels.nodes,o]}}},rollbackUpdate(d){return{...d,labels:{...d.labels,nodes:d.labels.nodes.filter(S=>S.id!==o.id)}}},successTitle:"Added label",successMessage:`Label "${o.name}" added to ${e.identifier}`,errorTitle:"Failed to add label"})}async function n(o){let u=e.labels.nodes.map(d=>d.id);t({animatedTitle:"Remove label",payload:{labelIds:u.filter(d=>d!==o.id)},optimisticUpdate(d){return{...d,labels:{...d.labels,nodes:d.labels.nodes.filter(S=>S.id!==o.id)}}},rollbackUpdate(d){return{...d,labels:{...d.labels,nodes:[...d.labels.nodes,o]}}},successTitle:"Removed label",successMessage:`Label "${o.name}" removed from ${e.identifier}`,errorTitle:"Failed to remove label"})}return(0,ye.jsxs)(ye.Fragment,{children:[(0,ye.jsx)(oe.ActionPanel.Submenu,{title:"Add Label",icon:oe.Icon.Tag,shortcut:{macOS:{modifiers:["cmd","shift"],key:"l"},Windows:{modifiers:["ctrl","shift"],key:"l"}},onOpen:()=>r(!0),children:c.map(o=>(0,ye.jsx)(oe.Action,{title:o.name,icon:{source:oe.Icon.Dot,tintColor:o.color},onAction:()=>a(o)},o.id))}),e.labels.nodes.length>0?(0,ye.jsx)(oe.ActionPanel.Submenu,{title:"Remove Label",icon:oe.Icon.Tag,shortcut:{macOS:{modifiers:["cmd","shift"],key:"l"},Windows:{modifiers:["ctrl","shift"],key:"l"}},children:e.labels.nodes.map(o=>(0,ye.jsx)(oe.Action,{title:o.name,icon:{source:oe.Icon.Dot,tintColor:o.color},onAction:()=>n(o)},o.id))}):null]})}var $e=require("@raycast/api"),wi=require("react");var ot=require("react/jsx-runtime");function ls({issue:e,updateIssue:t}){let[s,r]=(0,wi.useState)(!1),{milestones:i,isLoadingMilestones:c}=Ee(e.project?.id,{execute:s});async function a(n){let o=e.projectMilestone;t({animatedTitle:"Setting milestone",payload:{projectMilestoneId:n?n.id:null},optimisticUpdate(u){return{...u,milestone:n||void 0}},rollbackUpdate(u){return{...u,milestone:o}},successTitle:n?"Set milestone":`Removed milestone from ${e.identifier}`,successMessage:n?`"${n.name}" added to ${e.identifier}`:"",errorTitle:"Failed to set milestone"})}return(0,ot.jsxs)($e.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"linear-icons/milestone.svg",tintColor:$e.Color.PrimaryText},shortcut:{modifiers:["ctrl","shift"],key:"m"},onOpen:()=>r(!0),children:[(0,ot.jsx)($e.Action,{title:"No Milestone",icon:{source:"linear-icons/no-milestone.svg"},onAction:()=>a(null)}),!i&&c?(0,ot.jsx)($e.Action,{title:"Loading\u2026"}):(i||[]).map(n=>(0,ot.jsx)($e.Action,{autoFocus:n.id===e.projectMilestone?.id,title:`${n.name}  (${n.targetDate||"No Target Date"})`,icon:Se(n),onAction:()=>a(n)},n.id))]})}var nt=require("@raycast/api"),Ai=require("react");var he=require("react/jsx-runtime");function cs({issue:e,updateIssue:t}){let[s,r]=(0,Ai.useState)(!1),{issues:i,isLoadingIssues:c}=J(tt,[],{execute:s}),a=e.parent,n=a?.id,o=!!n;async function u(d){t({animatedTitle:"Setting parent issue",payload:{parentId:d?d.id:null},optimisticUpdate(S){return{...S,parent:d||void 0}},rollbackUpdate(S){return{...S,parent:a}},successTitle:"Set parent issue",successMessage:d?`${d.identifier} set as parent issue`:`Removed parent issue from ${e.identifier}`,errorTitle:"Failed to set parent issue"})}return(0,he.jsxs)(he.Fragment,{children:[(0,he.jsx)(nt.ActionPanel.Submenu,{title:o?"Change Parent Issue":"Set Parent Issue",icon:{source:{light:"light/parent-issue.svg",dark:"dark/parent-issue.svg"}},shortcut:{modifiers:["ctrl","shift"],key:"i"},onOpen:()=>r(!0),children:!i&&c?(0,he.jsx)(nt.Action,{title:"Loading\u2026"}):(i||[]).map(d=>(0,he.jsx)(nt.Action,{autoFocus:d.id===n,title:`${d.identifier} - ${d.title}`,icon:z(d.state),onAction:()=>u(d)},d.id))}),o?(0,he.jsx)(nt.Action,{title:"Remove Parent Issue",icon:{source:{light:"light/parent-issue.svg",dark:"dark/parent-issue.svg"}},shortcut:{macOS:{modifiers:["cmd","shift"],key:"k"},Windows:{modifiers:["ctrl","shift"],key:"k"}},onAction:()=>u(null)}):null]})}var at=require("@raycast/api"),Li=require("react");var lt=require("react/jsx-runtime");function us({issue:e,updateIssue:t}){let[s,r]=(0,Li.useState)(!1),{projects:i,isLoadingProjects:c}=Ne(e.team.id,{execute:s});async function a(n){let o=e.project;t({animatedTitle:"Setting project",payload:{projectId:n?n.id:null},optimisticUpdate(u){return{...u,project:n||void 0}},rollbackUpdate(u){return{...u,project:o}},successTitle:n?"Set project":`Removed project from ${e.identifier}`,successMessage:n?`"${n.name}" added to ${e.identifier}`:"",errorTitle:"Failed to set project"})}return(0,lt.jsxs)(at.ActionPanel.Submenu,{title:"Set Project",icon:{source:{light:"light/project.svg",dark:"dark/project.svg"}},shortcut:{modifiers:["ctrl","shift"],key:"p"},onOpen:()=>r(!0),children:[(0,lt.jsx)(at.Action,{title:"No Project",icon:{source:{light:"light/no-project.svg",dark:"dark/no-project.svg"}},onAction:()=>a(null)}),!i&&c?(0,lt.jsx)(at.Action,{title:"Loading\u2026"}):(i||[]).map(n=>(0,lt.jsx)(at.Action,{autoFocus:n.id===e.project?.id,title:`${n.name} (${n.status.name})`,icon:ue(n),onAction:()=>a(n)},n.id))]})}var He=require("@raycast/api"),Ti=require("react");var Et=require("react/jsx-runtime");function ds({issue:e,updateIssue:t}){let[s,r]=(0,Ti.useState)(!1),{states:i,isLoadingStates:c}=fe(e.team.id,{execute:s}),a=Ce(i||[]);async function n(o){let u=e.state;t({animatedTitle:"Setting status",payload:{stateId:o.id},optimisticUpdate(d){return{...d,state:o}},rollbackUpdate(d){return{...d,state:u}},successTitle:"Set status",successMessage:`${e.identifier} set to ${o.name}`,errorTitle:"Failed to set status"})}return(0,Et.jsx)(He.ActionPanel.Submenu,{icon:He.Icon.Circle,title:"Set Status",shortcut:{macOS:{modifiers:["cmd","shift"],key:"s"},Windows:{modifiers:["ctrl","shift"],key:"s"}},onOpen:()=>r(!0),children:a.length===0&&c?(0,Et.jsx)(He.Action,{title:"Loading\u2026"}):a.map(o=>(0,Et.jsx)(He.Action,{autoFocus:o.id===e.state.id,title:o.name,icon:z(o),onAction:()=>n(o)},o.id))})}var b=require("react/jsx-runtime");function rt({issue:e,mutateList:t,mutateSubIssues:s,mutateDetail:r,showAttachmentsAction:i,attachments:c,priorities:a,me:n,hideOpenInLinear:o}){let{pop:u}=(0,g.useNavigation)(),{linearClient:d}=P(),S=e.assignee?.id===n?.id,j=st({issueEstimationType:e.team.issueEstimationType,issueEstimationAllowZero:e.team.issueEstimationAllowZero,issueEstimationExtended:e.team.issueEstimationExtended});async function k({animatedTitle:I,payload:T,optimisticUpdate:R,rollbackUpdate:H,successTitle:xe,successMessage:Xe,errorTitle:Je}){try{await(0,g.showToast)({style:g.Toast.Style.Animated,title:I});let G=d.updateIssue(e.id,T);await Promise.all([G,t?t(G,{optimisticUpdate(E){if(E)return E.map(Q=>Q.id===e.id?R(Q):Q)},rollbackOnError(E){if(E)return E.map(Q=>Q.id===e.id?H(Q):Q)}}):Promise.resolve(),s?s(G,{optimisticUpdate(E){if(E)return E.map(Q=>Q.id===e.id?R(Q):Q)},rollbackOnError(E){if(E)return E.map(Q=>Q.id===e.id?H(Q):Q)}}):Promise.resolve(),r?r(G,{optimisticUpdate(E){return R(E)},rollbackOnError(E){return H(E)}}):Promise.resolve()]),await(0,g.showToast)({style:g.Toast.Style.Success,title:xe,message:Xe})}catch(G){await(0,g.showToast)({style:g.Toast.Style.Failure,title:Je,message:V(G)})}}async function L(){if(await(0,g.confirmAlert)({title:"Delete Issue",message:"Are you sure you want to delete the selected issue?",icon:{source:g.Icon.Trash,tintColor:g.Color.Red}}))try{await(0,g.showToast)({style:g.Toast.Style.Animated,title:"Deleting issue"});let I=d.deleteIssue(e.id);r&&u(),await Promise.all([I,t?t(I,{optimisticUpdate(T){if(T)return T.filter(R=>R.id!==e.id)}}):Promise.resolve(),s?s(I,{optimisticUpdate(T){if(T)return T.filter(R=>R.id!==e.id)}}):Promise.resolve()]),await(0,g.showToast)({style:g.Toast.Style.Success,title:"Issue deleted",message:`"${e.title}" is deleted`})}catch(I){await(0,g.showToast)({style:g.Toast.Style.Failure,title:"Failed to delete issue",message:V(I)})}}async function A(I){let T=e.priority;k({animatedTitle:"Setting priority",payload:{priority:I.priority},optimisticUpdate(R){return{...R,priority:I.priority}},rollbackUpdate(R){return{...R,priority:T}},successTitle:"Set priority",successMessage:`${e.identifier} priority set to ${I.label}`,errorTitle:"Failed to set priority"})}async function X(I){let T=e.assignee;k({animatedTitle:"Setting assignee",payload:{assigneeId:I.id},optimisticUpdate(R){return{...R,assignee:I}},rollbackUpdate(R){return{...R,assignee:T}},successTitle:"Set assignee",successMessage:`${e.identifier} assigned to ${I.displayName}`,errorTitle:"Failed to set assignee"})}async function U(I){let T=e.assignee;k({animatedTitle:"Setting assignee",payload:{assigneeId:I?I.id:null},optimisticUpdate(R){return{...R,assignee:I||void 0}},rollbackUpdate(R){return{...R,assignee:T}},successTitle:"Set assignee",successMessage:`${e.identifier} ${I?"assigned to":"un-assigned from"} me`,errorTitle:"Failed to set assignee"})}async function $({estimate:I,label:T}){let R=e.estimate;k({animatedTitle:"Setting estimate",payload:{estimate:I},optimisticUpdate(H){return{...H,estimate:I}},rollbackUpdate(H){return{...H,estimate:R}},successTitle:"Set estimate",successMessage:`${e.identifier} estimate set to ${T}`,errorTitle:"Failed to set estimate"})}async function x(I){k({animatedTitle:I?"Setting due date":"Removing due date",payload:{dueDate:I},optimisticUpdate(T){return{...T,dueDate:I}},rollbackUpdate(T){return{...T,dueDate:T.dueDate}},successTitle:I?"Set due date":"Removed due date",successMessage:I?`${e.identifier} due date set to ${(0,ms.format)(I,"MM/dd/yyyy")}`:"",errorTitle:"Failed to set due date"})}async function q(I){if(!I){await(0,g.showToast)({style:g.Toast.Style.Failure,title:"Failed setting reminder"});return}try{await(0,g.showToast)({style:g.Toast.Style.Animated,title:"Setting reminder"}),await d.issueReminder(e.id,I),r&&u(),await(0,g.showToast)({style:g.Toast.Style.Success,title:"Reminder set",message:`${e.identifier} reminder set to ${(0,ms.format)(I,"MM/dd/yyyy")}`})}catch(T){await(0,g.showToast)({style:g.Toast.Style.Failure,title:"Failed to set reminder",message:V(T)})}}function de(){t&&t(),s&&s(),r&&r()}let[De,_]=(0,$i.useState)(""),{users:ae,supportsUserTypeahead:Pe,isLoadingUsers:me}=Oe(De);return(0,b.jsxs)(b.Fragment,{children:[o?null:(0,b.jsx)(Be,{title:"Open Issue",url:e.url}),(0,b.jsxs)(g.ActionPanel.Section,{children:[(0,b.jsx)(g.Action.Push,{title:"Edit Issue",icon:g.Icon.Pencil,shortcut:g.Keyboard.Shortcut.Common.Edit,target:(0,b.jsx)(Xt,{priorities:a,me:n,issue:e,mutateList:t,mutateSubIssues:s})}),(0,b.jsx)(ds,{issue:e,updateIssue:k}),a&&a.length>0?(0,b.jsx)(g.ActionPanel.Submenu,{icon:g.Icon.LevelMeter,title:"Set Priority",shortcut:{macOS:{modifiers:["cmd","opt"],key:"p"},Windows:{modifiers:["ctrl","alt"],key:"p"}},children:a.map(I=>(0,b.jsx)(g.Action,{autoFocus:I.priority===e.priority,title:I.label,icon:{source:ce[I.priority]},onAction:()=>A(I)},I.priority))}):null,(0,b.jsx)(g.ActionPanel.Submenu,{icon:g.Icon.AddPerson,title:"Assign to",shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},...Pe&&{onSearchTextChange:_,isLoading:me,throttle:!0},children:ae?.map(I=>(0,b.jsx)(g.Action,{autoFocus:I.id===e.assignee?.id,title:`${I.displayName} (${I.email})`,icon:K(I),onAction:()=>X(I)},I.id))}),n?(0,b.jsx)(g.Action,{title:S?"Un-Assign from Me":"Assign to Me",icon:K(n),shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>U(S?null:n)}):null,j?(0,b.jsx)(g.ActionPanel.Submenu,{title:"Set Estimate",icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}},shortcut:{macOS:{modifiers:["cmd","shift"],key:"e"},Windows:{modifiers:["ctrl","shift"],key:"e"}},children:j.map(({estimate:I,label:T})=>(0,b.jsx)(g.Action,{autoFocus:I===e.estimate,title:T,onAction:()=>$({estimate:I,label:T})},I))}):null,(0,b.jsx)(g.Action.PickDate,{title:"Set Due Date",shortcut:{macOS:{modifiers:["opt","shift"],key:"d"},Windows:{modifiers:["alt","shift"],key:"d"}},onChange:x}),(0,b.jsx)(g.Action.PickDate,{title:"Set Reminder",shortcut:{macOS:{modifiers:["cmd","shift"],key:"h"},Windows:{modifiers:["ctrl","shift"],key:"h"}},onChange:q}),(0,b.jsx)(as,{issue:e,updateIssue:k}),(0,b.jsx)(ns,{issue:e,updateIssue:k}),(0,b.jsx)(us,{issue:e,updateIssue:k}),(0,b.jsx)(ls,{issue:e,updateIssue:k}),(0,b.jsx)(cs,{issue:e,updateIssue:k}),(0,b.jsx)(g.Action,{title:"Delete Issue",shortcut:g.Keyboard.Shortcut.Common.Remove,icon:g.Icon.Trash,style:g.Action.Style.Destructive,onAction:()=>L()})]}),(0,b.jsxs)(g.ActionPanel.Section,{children:[(0,b.jsx)(g.Action.Push,{title:"Show Sub-Issues",icon:g.Icon.List,target:(0,b.jsx)(rs,{issue:e,mutateList:t}),shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}}}),(0,b.jsx)(g.Action.Push,{title:"Break Issues into Sub-Issues",icon:g.Icon.Stars,target:(0,b.jsx)(Kt,{issue:e}),shortcut:{macOS:{modifiers:["opt","shift"],key:"m"},Windows:{modifiers:["alt","shift"],key:"m"}}}),i?(0,b.jsx)(g.Action.Push,{title:"Show Issue Links",icon:g.Icon.Link,target:(0,b.jsx)(Jt,{attachments:c??[],issue:e}),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"l"},Windows:{modifiers:["ctrl","alt","shift"],key:"l"}}}):null,(0,b.jsx)(g.Action.Push,{title:"Add Attachments and Links",icon:g.Icon.NewDocument,target:(0,b.jsx)(Mt,{issue:e}),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"a"},Windows:{modifiers:["ctrl","alt","shift"],key:"a"}}}),(0,b.jsx)(g.Action.Push,{title:"Add Comment",icon:g.Icon.Plus,target:(0,b.jsx)(Qe,{issue:e}),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"n"},Windows:{modifiers:["ctrl","alt","shift"],key:"n"}}}),(0,b.jsx)(g.Action.Push,{title:"Show Comments",icon:g.Icon.Bubble,target:(0,b.jsx)(is,{issue:e}),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"c"},Windows:{modifiers:["ctrl","alt","shift"],key:"c"}}})]}),(0,b.jsx)(os,{issue:e}),(0,b.jsx)(g.ActionPanel.Section,{children:(0,b.jsx)(g.Action,{title:"Refresh",icon:g.Icon.ArrowClockwise,shortcut:g.Keyboard.Shortcut.Common.Refresh,onAction:()=>de()})})]})}var F=require("react/jsx-runtime");function Ge({issue:e,mutateList:t,priorities:s,me:r}){let{issue:i,isLoadingIssue:c,mutateDetail:a}=Ve(e),n=`# ${i?.title}`;i?.description&&(n+=`

${i.description}`);let o=i?.cycle?Me(i.cycle):null,u=i.relations?i.relations.nodes.filter(j=>j.type=="related"):null,d=i.relations?i.relations.nodes.filter(j=>j.type=="duplicate"):null,S=i.attachments?.nodes.length??0;return(0,F.jsx)(M.Detail,{markdown:n,isLoading:c,...i?{metadata:(0,F.jsxs)(M.Detail.Metadata,{children:[(0,F.jsx)(M.Detail.Metadata.Label,{title:"Status",text:i.state.name,icon:z(i.state)}),(0,F.jsx)(M.Detail.Metadata.Label,{title:"Priority",text:i.priorityLabel,icon:{source:ce[i.priority]}}),(0,F.jsx)(M.Detail.Metadata.Label,{title:"Assignee",text:i.assignee?i.assignee.displayName:"Unassigned",icon:K(i.assignee)}),i.team.issueEstimationType!=="notUsed"?(0,F.jsx)(M.Detail.Metadata.Label,{title:"Estimate",text:Tt({estimate:i.estimate,issueEstimationType:i.team.issueEstimationType}),icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}}}):null,i.labels.nodes.length>0?(0,F.jsx)(M.Detail.Metadata.TagList,{title:"Labels",children:i.labels.nodes.map(({id:j,name:k,color:L})=>(0,F.jsx)(M.Detail.Metadata.TagList.Item,{text:k,color:L},j))}):(0,F.jsx)(M.Detail.Metadata.Label,{title:"Labels",text:"No Labels"}),i.dueDate?(0,F.jsx)(M.Detail.Metadata.Label,{title:"Due Date",text:(0,Ri.format)(new Date(i.dueDate),"MM/dd/yyyy"),icon:jt(new Date(i.dueDate))}):null,S>0?(0,F.jsx)(M.Detail.Metadata.Label,{title:"Links",text:`${S>1?`${S} links`:"1 link"}`,icon:M.Icon.Link}):null,(0,F.jsx)(M.Detail.Metadata.Separator,{}),(0,F.jsx)(M.Detail.Metadata.Label,{title:"Cycle",text:o?o.title:"No Cycle",icon:{source:o?o.icon:{light:"light/no-cycle.svg",dark:"dark/no-cycle.svg"}}}),(0,F.jsx)(M.Detail.Metadata.Label,{title:"Project",text:i.project?i.project.name:"No Project",icon:ue(i.project)}),(0,F.jsx)(M.Detail.Metadata.Label,{title:"Milestone",text:i.projectMilestone?i.projectMilestone.name:"No Milestone",icon:Se(i.projectMilestone)}),(0,F.jsx)(M.Detail.Metadata.Label,{title:"Parent Issue",text:i.parent?i.parent.title:"No Issue",icon:i.parent?z(i.parent.state):{source:{light:"light/backlog.svg",dark:"dark/backlog.svg"}}}),u&&u.length>0?(0,F.jsx)(M.Detail.Metadata.TagList,{title:"Related",children:u.map(({id:j,relatedIssue:k})=>(0,F.jsx)(M.Detail.Metadata.TagList.Item,{text:k.identifier},j))}):null,d&&d.length>0?(0,F.jsx)(M.Detail.Metadata.TagList,{title:"Duplicates",children:d.map(({id:j,relatedIssue:k})=>(0,F.jsx)(M.Detail.Metadata.TagList.Item,{text:k.identifier},j))}):null]}),actions:(0,F.jsx)(M.ActionPanel,{children:(0,F.jsx)(rt,{issue:i,mutateList:t,mutateDetail:a,priorities:s,showAttachmentsAction:S>0,attachments:i.attachments?.nodes??[],me:r})})}:{}})}var f=require("react/jsx-runtime");function mr(e,t){return e==="url"?{title:"Copy Issue URL",onAction:()=>l.Clipboard.copy(t.url)}:e==="id-as-link"?{title:"Copy Issue ID as Link",onAction:()=>l.Clipboard.copy({text:`[${t.identifier}](${t.url})`,html:`<a href="${t.url}">${t.identifier}</a>`})}:e==="title"?{title:"Copy Issue Title",onAction:()=>l.Clipboard.copy(t.title)}:e==="title-as-link"?{title:"Copy Issue Title as Link",onAction:()=>l.Clipboard.copy({text:`[${t.title}](${t.url})`,html:`<a href="${t.url}">${t.title}</a>`})}:{title:"Copy Issue ID",onAction:()=>l.Clipboard.copy(t.identifier)}}function kt(e){let{push:t}=(0,l.useNavigation)(),{autofocusField:s,copyToastAction:r}=(0,l.getPreferenceValues)(),[i,c]=(0,Re.useState)(""),{teams:a,org:n,supportsTeamTypeahead:o,isLoadingTeams:u}=It(i),d=a&&a.length>1,[S,j]=(0,Re.useState)(""),{users:k,supportsUserTypeahead:L,isLoadingUsers:A}=Oe(S),{handleSubmit:X,itemProps:U,values:$,setValue:x,focus:q,reset:de,setValidationError:De}=(0,Ze.useForm)({async onSubmit(m){let D=await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Creating issue"}),ke=d?m.teamId:a?.[0]?.id;if(!ke)return De("teamId","The team is required."),!1;try{let B={teamId:ke,title:m.title,description:m.description||"",stateId:m.stateId,labelIds:m.labelIds,dueDate:m.dueDate,...E&&m.estimate?{estimate:parseInt(m.estimate)}:{},...m.assigneeId?{assigneeId:m.assigneeId}:{},...m.cycleId?{cycleId:m.cycleId}:{},...m.projectId?{projectId:m.projectId}:{},...m.milestoneId?{projectMilestoneId:m.milestoneId}:{},...m.parentId?{parentId:m.parentId}:{},priority:parseInt(m.priority)},{success:qt,issue:Ye}=await $s(B);if(qt&&Ye){D.style=l.Toast.Style.Success,D.title=`Created Issue \u2022 ${Ye?.identifier}`,D.primaryAction={title:"Open Issue",shortcut:l.Keyboard.Shortcut.Common.OpenWith,onAction:async()=>{t((0,f.jsx)(Ge,{issue:Ye,priorities:e.priorities,me:e.me})),await D.hide()}},D.secondaryAction={shortcut:l.Keyboard.Shortcut.Common.Copy,...mr(r,Ye)},de({templateId:"",title:"",description:"",estimate:"",labelIds:[],dueDate:null,parentId:"",attachments:[],links:""}),q(d&&s?s:"title");let Wt=$t(m.links);if(Wt.length>0){let ve=Wt.length===1?"link":"links";try{D.message=`Attaching ${ve}\u2026`,await Promise.all(Wt.map(je=>Lt({issueId:Ye.id,url:je}))),D.message=`Successfully attached ${ve}`}catch(je){D.style=l.Toast.Style.Failure,D.title=`Failed attaching ${ve}`,D.message=V(je)}}if(m.attachments.length>0){let ve=m.attachments.length===1?"attachment":"attachments";try{D.message=`Uploading ${ve}\u2026`,await Promise.all(m.attachments.map(je=>At({issueId:Ye.id,url:je}))),D.message=`Successfully uploaded ${ve}`}catch(je){D.style=l.Toast.Style.Failure,D.title=`Failed uploading ${ve}`,D.message=V(je)}}}}catch(B){D.style=l.Toast.Style.Failure,D.title="Failed to create issue",D.message=V(B)}x("teamId",ke)},validation:{teamId:d?Ze.FormValidation.Required:void 0,title:Ze.FormValidation.Required,stateId:Ze.FormValidation.Required,priority:Ze.FormValidation.Required},initialValues:{templateId:e.draftValues?.templateId||"",teamId:e.draftValues?.teamId||e.teamId,title:e.draftValues?.title,description:e.draftValues?.description,priority:e.draftValues?.priority,stateId:e.draftValues?.stateId,estimate:e.draftValues?.estimate,assigneeId:e.draftValues?.assigneeId||e.assigneeId,labelIds:e.draftValues?.labelIds||[],dueDate:e.draftValues?.dueDate,cycleId:e.draftValues?.cycleId||e.cycleId,projectId:e.draftValues?.projectId||e.projectId,milestoneId:e.draftValues?.milestoneId||e.milestoneId,parentId:e.draftValues?.parentId||e.parentId,links:e.draftValues?.links||""}}),_=!!$.teamId&&$.teamId.trim().length>0,{issueTemplates:ae,isLoadingIssueTemplates:Pe}=Zt($.teamId,{execute:_}),{states:me}=fe($.teamId,{execute:_}),{labels:I}=Fe($.teamId,{execute:_}),{cycles:T}=Ue($.teamId,{execute:_}),{issues:R}=J(tt,[],{execute:_}),{projects:H}=Ne($.teamId,{execute:_}),{milestones:xe}=Ee($.projectId,{execute:!!$.projectId});(0,Re.useEffect)(()=>{a?.length===1&&x("teamId",a[0].id)},[a]);let Xe=(0,Re.useRef)(!1);(0,Re.useEffect)(()=>{if(!Xe.current){Xe.current=!0;return}Je("")},[$.teamId]);function Je(m){x("templateId",m);let D=ae?.find(qt=>qt.id===m),ke={assigneeId:e.assigneeId||"",cycleId:e.cycleId||"",projectId:e.projectId||"",milestoneId:e.milestoneId||""},B=D?Ms(D,ke):_t(ke);x("title",B.title),x("description",B.description),x("stateId",B.stateId),x("priority",B.priority),x("assigneeId",B.assigneeId),x("labelIds",B.labelIds),x("estimate",B.estimate),x("dueDate",B.dueDate),x("cycleId",B.cycleId),x("projectId",B.projectId),x("milestoneId",B.milestoneId??"")}let G=a?.find(m=>m.id===$.teamId),E=G?st({issueEstimationType:G.issueEstimationType,issueEstimationAllowZero:G.issueEstimationAllowZero,issueEstimationExtended:G.issueEstimationExtended}):null,Q=Ce(me||[]),St=me&&me.length>0,p=e.priorities&&e.priorities.length>0,Z=I&&I.length>0,pe=T&&T.length>0,pt=H&&H.length>0,ys=xe&&xe.length>0,Vt=R&&R.length>0,Mi=ae&&ae.length>0;return(0,f.jsxs)(l.Form,{enableDrafts:e.enableDrafts,actions:(0,f.jsxs)(l.ActionPanel,{children:[(0,f.jsx)(l.Action.SubmitForm,{icon:l.Icon.Plus,onSubmit:X,title:"Create Issue"}),(0,f.jsxs)(l.ActionPanel.Section,{children:[(0,f.jsx)(l.Action,{title:"Focus Title",icon:l.Icon.TextInput,onAction:()=>q("title"),shortcut:l.Keyboard.Shortcut.Common.Edit}),(0,f.jsx)(l.Action,{title:"Focus Description",icon:l.Icon.TextInput,onAction:()=>q("description"),shortcut:{modifiers:["ctrl"],key:"e"}}),(0,f.jsx)(l.Action,{title:"Focus Status",icon:l.Icon.Circle,onAction:()=>q("stateId"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"s"},Windows:{modifiers:["ctrl","shift"],key:"s"}}}),(0,f.jsx)(l.Action,{title:"Focus Priority",icon:l.Icon.LevelMeter,onAction:()=>q("priority"),shortcut:l.Keyboard.Shortcut.Common.Pin}),(0,f.jsx)(l.Action,{title:"Focus Assignee",icon:l.Icon.AddPerson,onAction:()=>q("assigneeId"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}}}),E?(0,f.jsx)(l.Action,{title:"Focus Estimate",icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}},onAction:()=>q("estimate"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"e"},Windows:{modifiers:["ctrl","shift"],key:"e"}}}):null,(0,f.jsx)(l.Action,{title:"Focus Due Date",icon:l.Icon.Calendar,onAction:()=>q("dueDate"),shortcut:{macOS:{modifiers:["opt","shift"],key:"d"},Windows:{modifiers:["alt","shift"],key:"d"}}}),(0,f.jsx)(l.Action,{title:"Focus Labels",icon:l.Icon.Tag,onAction:()=>q("labelIds"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"l"},Windows:{modifiers:["ctrl","shift"],key:"l"}}}),pe?(0,f.jsx)(l.Action,{title:"Focus Cycle",icon:{source:{light:"light/cycle.svg",dark:"dark/cycle.svg"}},onAction:()=>q("cycleId"),shortcut:l.Keyboard.Shortcut.Common.Copy}):null,pt?(0,f.jsx)(l.Action,{title:"Focus Project",icon:{source:{light:"light/project.svg",dark:"dark/project.svg"}},onAction:()=>q("projectId"),shortcut:{modifiers:["ctrl","shift"],key:"p"}}):null,ys?(0,f.jsx)(l.Action,{title:"Focus Milestone",icon:{source:{light:"light/milestone.svg",dark:"dark/milestone.svg"}},onAction:()=>q("milestoneId"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}}}):null,Vt?(0,f.jsx)(l.Action,{title:"Focus Parent Issue",icon:{source:{light:"light/backlog.svg",dark:"dark/backlog.svg"}},onAction:()=>q("parentId"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}}}):null,(0,f.jsx)(l.Action,{title:"Focus Attachments",icon:l.Icon.NewDocument,onAction:()=>q("attachments"),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"a"},Windows:{modifiers:["ctrl","alt","shift"],key:"a"}}}),(0,f.jsx)(l.Action,{title:"Focus Links",icon:l.Icon.Link,onAction:()=>q("links"),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"l"},Windows:{modifiers:["ctrl","alt","shift"],key:"l"}}})]})]}),isLoading:u||A||e.isLoading,children:[(o||d)&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(l.Form.Dropdown,{title:"Team",storeValue:!0,...U.teamId,...o&&{onSearchTextChange:c,isLoading:u,throttle:!0},children:a?.map(m=>(0,f.jsx)(l.Form.Dropdown.Item,{title:m.name,value:m.id,icon:Dt(m,n)},m.id))}),(0,f.jsx)(l.Form.Separator,{})]}),_&&(Pe||Mi)?(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(l.Form.Dropdown,{id:"templateId",title:"Template",value:$.templateId||"",onChange:Je,isLoading:Pe,children:[(0,f.jsx)(l.Form.Dropdown.Item,{title:"No Template",value:"",icon:l.Icon.Document}),ae?.map(m=>(0,f.jsx)(l.Form.Dropdown.Item,{title:m.name,value:m.id,icon:l.Icon.Document},m.id))]}),(0,f.jsx)(l.Form.Separator,{})]}):null,(0,f.jsx)(l.Form.TextField,{title:"Title",placeholder:"Issue title",...s==="title"?{autoFocus:!0}:{},...U.title}),(0,f.jsx)(l.Form.TextArea,{title:"Description",placeholder:"Add some details (supports Markdown, e.g. **bold**)",enableMarkdown:!0,...U.description}),(0,f.jsx)(l.Form.Dropdown,{title:"Status",storeValue:!0,...U.stateId,children:St?Q.map(m=>(0,f.jsx)(l.Form.Dropdown.Item,{title:m.name,value:m.id,icon:z(m)},m.id)):null}),(0,f.jsx)(l.Form.Dropdown,{title:"Priority",storeValue:!0,...U.priority,children:p?e.priorities?.map(({priority:m,label:D})=>(0,f.jsx)(l.Form.Dropdown.Item,{title:D,value:String(m),icon:{source:ce[m]}},m)):null}),(0,f.jsxs)(l.Form.Dropdown,{title:"Assignee",storeValue:!0,...U.assigneeId,...L&&{onSearchTextChange:j,isLoading:A,throttle:!0},children:[(0,f.jsx)(l.Form.Dropdown.Item,{title:"Unassigned",value:"",icon:l.Icon.Person}),k?.map(m=>(0,f.jsx)(l.Form.Dropdown.Item,{title:m.name,value:m.id,icon:K(m)},m.id))]}),(0,f.jsx)(l.Form.TagPicker,{title:"Labels",placeholder:"Add label",...U.labelIds,children:Z?I.map(({id:m,name:D,color:ke})=>(0,f.jsx)(l.Form.TagPicker.Item,{title:D,value:m,icon:{source:l.Icon.Dot,tintColor:ke}},m)):null}),E?(0,f.jsxs)(l.Form.Dropdown,{title:"Estimate",...U.estimate,children:[(0,f.jsx)(l.Form.Dropdown.Item,{title:"No estimate",value:"",icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}}}),E.map(({estimate:m,label:D})=>(0,f.jsx)(l.Form.Dropdown.Item,{title:D,value:String(m),icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}}},m))]}):null,(0,f.jsx)(l.Form.DatePicker,{title:"Due Date",type:l.Form.DatePicker.Type.Date,...U.dueDate}),pe||pt||Vt?(0,f.jsx)(l.Form.Separator,{}):null,pe?(0,f.jsxs)(l.Form.Dropdown,{title:"Cycle",storeValue:!0,...U.cycleId,children:[(0,f.jsx)(l.Form.Dropdown.Item,{title:"No Cycle",value:"",icon:{source:{light:"light/no-cycle.svg",dark:"dark/no-cycle.svg"}}}),be(T).map(m=>(0,f.jsx)(l.Form.Dropdown.Item,{title:m.title,value:m.id,icon:{source:m.icon}},m.id))]}):null,pt?(0,f.jsxs)(l.Form.Dropdown,{title:"Project",storeValue:!0,...U.projectId,children:[(0,f.jsx)(l.Form.Dropdown.Item,{title:"No Project",value:"",icon:{source:{light:"light/no-project.svg",dark:"dark/no-project.svg"}}}),H.map(m=>(0,f.jsx)(l.Form.Dropdown.Item,{title:`${m.name} (${m.status.name})`,value:m.id,icon:ue(m)},m.id))]}):null,ys?(0,f.jsxs)(l.Form.Dropdown,{title:"Milestone",storeValue:!0,...U.milestoneId,children:[(0,f.jsx)(l.Form.Dropdown.Item,{title:"No Milestone",value:"",icon:{source:"linear-icons/no-milestone.svg"}}),xe.map(m=>(0,f.jsx)(l.Form.Dropdown.Item,{title:`${m.name} (${m.targetDate||"No Target Date"})`,value:m.id,icon:Se(m)},m.id))]}):null,Vt?(0,f.jsxs)(l.Form.Dropdown,{title:"Parent",...U.parentId,children:[(0,f.jsx)(l.Form.Dropdown.Item,{title:"No Issue",value:"",icon:{source:{light:"light/backlog.svg",dark:"dark/backlog.svg"}}}),R.map(m=>(0,f.jsx)(l.Form.Dropdown.Item,{title:`${m.identifier} - ${m.title}`,value:m.id,icon:z(m.state)},m.id))]}):null,(0,f.jsx)(l.Form.Separator,{}),(0,f.jsx)(l.Form.FilePicker,{title:"Attachment",...U.attachments}),(0,f.jsx)(l.Form.TextArea,{title:"Links",placeholder:`https://a.com
https://b.com
New link(s) on separate line(s)`,...U.links})]})}var Di=require("@raycast/api"),Nt=require("lodash");var ct=require("react/jsx-runtime");function ps({mutateList:e,issues:t,priorities:s,me:r}){if(!t||t&&t.length===0)return null;let i=(0,Nt.uniqBy)(t.map(n=>n.state),n=>n.id),c=Ce(i||[],["triage","started","unstarted","backlog","completed","canceled"]),a=(0,Nt.groupBy)(t,n=>n.state.id);return(0,ct.jsx)(ct.Fragment,{children:c.map(n=>{let o=a[n.id]?.length===1?"1 issue":`${a[n.id]?.length} issues`;return(0,ct.jsx)(Di.List.Section,{title:n.name,subtitle:o,children:a[n.id]?.map(u=>(0,ct.jsx)(Pt,{issue:u,mutateList:e,priorities:s,me:r},u.id))},n.id)})})}var dt=require("@raycast/api"),xi=require("@raycast/utils"),Ot=gt(require("react"));var ut=require("react/jsx-runtime");function pr({children:e}){return(0,Ot.useEffect)(()=>{gi()},[]),e}var gs=class extends Ot.default.Component{constructor(t){super(t),this.state={error:null}}static getDerivedStateFromError(t){return{error:t}}render(){let{error:t}=this.state;if(!t)return this.props.children;if(!(t.message.includes("invalid_grant")||t.message.includes("Error while fetching tokens")||t.message.includes("Could not initialize OAuth")))throw t;return(0,ut.jsx)(dt.Detail,{markdown:`# Sign In Failed

Failed to authenticate with Linear:
\`\`\`
${t.message}
\`\`\`

This can happen when the network is unreliable or the authorization code has expired. Please try signing in again.`,actions:(0,ut.jsx)(dt.ActionPanel,{children:(0,ut.jsx)(dt.Action,{title:"Sign in Again",onAction:async()=>{await Qt.client.removeTokens(),this.setState({error:null})}})})})}},gr=(0,xi.withAccessToken)(Qt)(pr);function fs({children:e}){return(0,ut.jsx)(gs,{children:(0,ut.jsx)(gr,{children:e})})}var mt=require("@raycast/api"),vi=require("@raycast/utils");var bt=require("react/jsx-runtime");function Is({issueId:e}){let{data:t,isLoading:s,error:r,revalidate:i}=(0,vi.useCachedPromise)(wt,[e]),{me:c}=Ie(),{priorities:a}=ze();return t?(0,bt.jsx)(Ge,{issue:t,me:c,priorities:a}):(0,bt.jsx)(mt.Detail,{isLoading:s,markdown:r?`# Couldn't Load Issue

Try again to open this issue.`:"",actions:r?(0,bt.jsx)(mt.ActionPanel,{children:(0,bt.jsx)(mt.Action,{title:"Retry",onAction:()=>i()})}):void 0})}var ne=require("react/jsx-runtime");function fr(){let{issues:e,isLoadingIssues:t,mutateList:s}=J(Cs),{priorities:r,isLoadingPriorities:i}=ze(),{me:c,isLoadingMe:a}=Ie();return(0,ne.jsxs)(Ke.List,{isLoading:t||i||a,searchBarPlaceholder:"Filter by ID, title, status, assignee or priority",filtering:{keepSectionOrder:!0},children:[(0,ne.jsx)(Ke.List.EmptyView,{title:"No issues",description:"There are no issues created by you.",actions:(0,ne.jsx)(Ke.ActionPanel,{children:(0,ne.jsx)(Ke.Action.Push,{title:"Create Issue",target:(0,ne.jsx)(kt,{priorities:r,me:c})})})}),(0,ne.jsx)(ps,{mutateList:s,issues:e,priorities:r,me:c})]})}function ji({launchContext:e}){return(0,ne.jsx)(fs,{children:e?.widgetIssueId?(0,ne.jsx)(Is,{issueId:e.widgetIssueId}):(0,ne.jsx)(fr,{})})}
