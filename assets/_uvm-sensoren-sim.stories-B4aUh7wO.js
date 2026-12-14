import{j as o}from"./jsx-runtime-CCjYJYRa.js";import m from"./UvmSensorenSIM--CQqxgz3.js";import{s as _,u as l}from"./_story-helpers-CBV-penb.js";import"./index-uubelm5h.js";import"./index-B5l0g2s-.js";import"./Section-C0IdFwVH.js";import"./index-D3eZ-H7s.js";import"./setPrototypeOf-Bdmw9Av6.js";import"./index-DcQjGrIY.js";import"./MeinStandpunktMarkerMitKompass-DuJV2lwr.js";import"./InKartePositionierenText-CajWVikY.js";import"./Logo_DigiTalZwilling-SJwNBH0r.js";import"./index-Le0AXOiQ.js";import"./genericSecondaryInfoFooterFactory-BXv5x0MD.js";import"./chartWithZoom-DoHuaf-p.js";import"./Modal-B9C5Nfso.js";const c=[{type:"Feature",id:"urn:ngsi-ld:W_ENV_AQMesh_1932",properties:{entityType:"AirQualityObserved",id:"urn:ngsi-ld:W_ENV_AQMesh_1932",pressure:1011.9,no:-1.5,o3:50.5,no2:38.4,dateCreated:"2026-04-29 22:40:46+02:00",temperature:17.2,dateObserved:"2026-04-29 19:30:00+02:00",relativeHumidity:.365,carmaInfo:{}},geometry:{type:"Point",coordinates:[7.088338136672974,51.235844918508235]}},{type:"Feature",id:"urn:ngsi-ld:W_ENV_AQMesh_1935",properties:{entityType:"AirQualityObserved",id:"urn:ngsi-ld:W_ENV_AQMesh_1935",pressure:1006.5,no:-.2,o3:50.4,no2:14.9,dateCreated:"2026-04-29 22:40:46+02:00",temperature:18,dateObserved:"2026-04-29 19:30:00+02:00",relativeHumidity:.372,carmaInfo:{}},geometry:{type:"Point",coordinates:[7.131457328796387,51.25594599501676]}},{type:"Feature",id:"urn:ngsi-ld:W_ENV_AQMesh_1937",properties:{entityType:"AirQualityObserved",id:"urn:ngsi-ld:W_ENV_AQMesh_1937",pressure:1007.9,no:-4.9,o3:55.7,no2:19.8,dateCreated:"2026-04-29 22:40:46+02:00",temperature:17.1,dateObserved:"2026-04-29 19:30:00+02:00",relativeHumidity:.353,carmaInfo:{}},geometry:{type:"Point",coordinates:[7.1473681926727295,51.26076679772763]}},{type:"Feature",id:"urn:ngsi-ld:W_ENV_AQMesh_4485",properties:{entityType:"AirQualityObserved",id:"urn:ngsi-ld:W_ENV_AQMesh_4485",pressure:1008.2,no:-13,o3:41.6,no2:23.5,dateCreated:"2026-04-29 22:40:46+02:00",temperature:17.8,dateObserved:"2026-04-29 19:30:00+02:00",relativeHumidity:.315,carmaInfo:{}},geometry:{type:"Point",coordinates:[7.1833741664886475,51.264962767365546]}},{type:"Feature",id:"urn:ngsi-ld:W_ENV_AQMesh_1933",properties:{entityType:"AirQualityObserved",id:"urn:ngsi-ld:W_ENV_AQMesh_1933",pressure:1005.8,no:-.2,o3:48.5,no2:17.5,dateCreated:"2026-04-29 22:40:46+02:00",temperature:17,dateObserved:"2026-04-29 19:30:00+02:00",relativeHumidity:.367,carmaInfo:{}},geometry:{type:"Point",coordinates:[7.194103002548218,51.272427289535074]}},{type:"Feature",id:"urn:ngsi-ld:W_ENV_AQMesh_1936",properties:{entityType:"AirQualityObserved",id:"urn:ngsi-ld:W_ENV_AQMesh_1936",pressure:1001.8,no:-2.9,o3:59,no2:24.8,dateCreated:"2026-04-29 22:40:46+02:00",temperature:17.4,dateObserved:"2026-04-29 19:30:00+02:00",relativeHumidity:.371,carmaInfo:{}},geometry:{type:"Point",coordinates:[7.2067201137542725,51.281487804776845]}}],f={features:c},s={};var a;for(const e of f.features){const t=((a=e.properties)==null?void 0:a.id)??e.id??"",r=String(t).match(/_(\d+)$/),y=`AQMesh ${r?r[1]:t}`;s[y]=e}const n=Object.keys(s),C={title:"UVM Luftqualität",argTypes:_(n)},i={args:{Beispiele:n[0],Feature:void 0},render:({Beispiele:e,Feature:t})=>{l(n,e);let r;return t!==void 0&&JSON.stringify(t)!=="{}"?r=t:r=s[e],o.jsx("div",{id:"myMenu",children:o.jsx(m,{feature:r,setOpen:()=>{},versionString:"myVersion",inStorybook:!0})})}};var d,u,p;i.parameters={...i.parameters,docs:{...(d=i.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    Beispiele: dataKeys[0],
    Feature: undefined
  },
  render: ({
    Beispiele,
    Feature: feature
  }: Args) => {
    useFeatureNavigation(dataKeys, Beispiele);
    let _feature;
    if (feature !== undefined && JSON.stringify(feature) !== "{}") {
      _feature = feature;
    } else {
      _feature = data[Beispiele];
    }
    return <div id="myMenu">
        <Sim feature={_feature} setOpen={() => {}} versionString="myVersion" inStorybook={true} />
      </div>;
  }
}`,...(p=(u=i.parameters)==null?void 0:u.docs)==null?void 0:p.source}}};const H=["SecondaryInfo"];export{i as SecondaryInfo,H as __namedExportsOrder,C as default};
