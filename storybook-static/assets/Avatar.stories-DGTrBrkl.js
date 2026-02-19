import{j as a}from"./iframe-YWiCWDxw.js";import{Y as o}from"./styled-components.native.esm-DYg20-CJ.js";import{t as z}from"./theme-B3g8TZOb.js";import{S as P,P as h}from"./xml-BVlSvmEI.js";import{P as V}from"./index-p3Ug9eXO.js";import"./preload-helper-Zf8nSx-t.js";import"./index-D0S7HY_H.js";const N=o.View`
  align-items: center;
`,W=o.View`
  position: relative;
  width: ${({size:e})=>`${e}px`};
  height: ${({size:e})=>`${e}px`};
`,M=o.Image`
  position: absolute;
  width: 108px;
  height: 109px;
  top: -36px;
  right: -35px;
  z-index: 10;
`,B=o.Image`
  position: absolute;
  width: 88px;
  height: 89px;
  left: -13px;
  bottom: -13px;
  z-index: 10;
`,D=o.View`
  width: ${({size:e})=>`${e}px`};
  height: ${({size:e})=>`${e}px`};
  border-radius: ${({size:e})=>`${e/2}px`};
  background-color: ${({backgroundColor:e})=>e};
  border-width: 1px;
  border-color: ${({borderColor:e})=>e};
  overflow: hidden;
`,R=o.Image`
  width: ${({size:e})=>`${e}px`};
  height: ${({size:e})=>`${e}px`};
`,_=o.Text`
  font-size: ${({size:e})=>`${Math.max(12,Math.floor(e*.4))}px`};
  color: ${({textColor:e})=>e};
  font-weight: ${z.fontWeight.semibold};
  text-align: center;
  line-height: ${({size:e})=>`${e}px`};
`,O=o.View`
  border-radius: 100%;
  right: 10px;
  bottom: 10px;
  padding: 12px;
  position: absolute;
  z-index: 2;
  justify-content: center;
  align-items: center;
  background-color: ${({backgroundColor:e})=>e};
  border-width: 1px;
  border-color: ${({borderColor:e})=>e};
`,U=o.View`
  margin-top: 16px;
`,J=o.Text`
  overflow: hidden;
  color: #2C2C2C;
  text-overflow: ellipsis;
  text-align: center;
  font-family: "SF Pro";
  font-size: 32px;
  font-weight: 590;
  letter-spacing: 0.16px;
  margin-bottom: 4px;
`,H=o.Text`
  overflow: hidden;
  color: #738295;
  text-align: center;
  text-overflow: ellipsis;
  font-family: "SF Pro";
  font-size: 16px;
  font-weight: 400;
  letter-spacing: 0.08px;
`,Z=40,K="?",r={background:"#E5E5EA",text:"#1C1C1E",border:"#FFFFFF",editBadgeBackground:"#2C2C2C",editBadgeIcon:"#FFFFFF"};function Y(e){if(e==null||e.trim().length===0)return K;const t=e.trim().split(/\s+/);return t.length===1?t[0].charAt(0).toUpperCase():`${t[0].charAt(0)}${t[t.length-1].charAt(0)}`.toUpperCase()}function w({size:e=20,color:t=r.editBadgeIcon}){return a.jsxs(P,{width:e,height:e,viewBox:"0 0 24 24",fill:"none",children:[a.jsx(h,{d:"M6 3.5V7M4.25 5.25H7.75",stroke:t,strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"}),a.jsx(h,{d:"M4.25 9.5C4.25 8.95 4.7 8.5 5.25 8.5H8L9.2 6.75H14.8L16 8.5H18.75C19.3 8.5 19.75 8.95 19.75 9.5V17.25C19.75 17.8 19.3 18.25 18.75 18.25H5.25C4.7 18.25 4.25 17.8 4.25 17.25V9.5Z",stroke:t,strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"}),a.jsx(h,{d:"M12 15.25C13.38 15.25 14.5 14.13 14.5 12.75C14.5 11.37 13.38 10.25 12 10.25C10.62 10.25 9.5 11.37 9.5 12.75C9.5 14.13 10.62 15.25 12 15.25Z",stroke:t,strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"})]})}w.__docgenInfo={description:"",methods:[],displayName:"EditPhotoIcon",props:{size:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"20",computed:!1}},color:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'#FFFFFF'",computed:!1}}}};const G=""+new URL("romb-DzECZAk8.png",import.meta.url).href;function A({imageSource:e,name:t,email:x,size:s=Z,style:C,backgroundColor:v=r.background,textColor:S=r.text,shapes:g,onPhotoChange:b,testID:F,accessibilityLabel:k}){const I=Y(t),$=k??(t?`${t} avatar`:"User avatar"),f=20,y={romb:G},q=g&&a.jsxs(a.Fragment,{children:[a.jsx(M,{source:y[g],accessible:!1,importantForAccessibility:"no-hide-descendants"}),a.jsx(B,{source:y[g],accessible:!1,importantForAccessibility:"no-hide-descendants"})]}),T=a.jsx(D,{size:s,backgroundColor:v,borderColor:r.border,children:e?a.jsx(R,{source:e,size:s}):a.jsx(_,{size:s,textColor:S,children:I})}),E=()=>{},L=a.jsxs(W,{testID:F,accessibilityRole:"image",accessibilityLabel:$,size:s,children:[q,T,b&&a.jsx(O,{as:V,onPress:E,size:f,accessible:!0,accessibilityRole:"button",accessibilityLabel:"Edit profile photo",importantForAccessibility:"no-hide-descendants",testID:"edit-avatar-button",backgroundColor:r.editBadgeBackground,borderColor:r.border,children:a.jsx(w,{size:f,color:r.editBadgeIcon})})]}),j=a.jsxs(U,{children:[t&&a.jsx(J,{numberOfLines:1,children:t}),x&&a.jsx(H,{numberOfLines:1,children:x})]});return a.jsxs(N,{style:C,children:[L,j]})}A.__docgenInfo={description:"",methods:[],displayName:"Avatar",props:{imageSource:{required:!1,tsType:{name:"ImageSourcePropType"},description:"Avatar image source. When omitted, initials are shown."},name:{required:!1,tsType:{name:"string"},description:"Name used to derive initials and accessibility label."},email:{required:!1,tsType:{name:"string"},description:"Email address to display below the name."},size:{required:!1,tsType:{name:"number"},description:"Avatar diameter in pixels.",defaultValue:{value:"40",computed:!1}},style:{required:!1,tsType:{name:"StyleProp",elements:[{name:"ViewStyle"}],raw:"StyleProp<ViewStyle>"},description:"Optional container style override."},backgroundColor:{required:!1,tsType:{name:"string"},description:"Fallback background color when no image is provided.",defaultValue:{value:"'#E5E5EA'",computed:!1}},textColor:{required:!1,tsType:{name:"string"},description:"Fallback initials text color when no image is provided.",defaultValue:{value:"'#1C1C1E'",computed:!1}},secondaryTextColor:{required:!1,tsType:{name:"string"},description:"Fallback secondary text color when no image is provided."},shapes:{required:!1,tsType:{name:"literal",value:"'romb'"},description:"Decorative shape treatment around avatar."},onPhotoChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(imageUri: string) => void",signature:{arguments:[{type:{name:"string"},name:"imageUri"}],return:{name:"void"}}},description:"Called when the user taps the edit badge. Use this to open gallery/camera and then pass the selected image to your API."},testID:{required:!1,tsType:{name:"string"},description:"Forwarded to root container."},accessibilityLabel:{required:!1,tsType:{name:"string"},description:"Custom accessibility label."}}};const se={component:A,title:"Avatar",tags:["autodocs"],parameters:{layout:"centered"}},n={args:{name:"Jane Doe"}},i={args:{name:"John Smith",imageSource:{uri:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80"}}},c={args:{name:"Alex Morgan",size:200}},d={args:{name:"Alex Morgan",size:200,imageSource:{uri:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80"}}},p={args:{name:"Taylor Kim",size:120,onPhotoChange:()=>{},imageSource:{uri:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"}}},l={args:{name:"Alex Morgan",size:200,onPhotoChange:()=>{},shapes:"romb",imageSource:{uri:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80"}}},m={args:{name:"Anastasiia Didenko",email:"Natya77dd@gmail.com",size:200,onPhotoChange:()=>{},imageSource:{uri:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"}}},u={args:{name:"Jane Doe",size:120,imageSource:{uri:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80"}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jane Doe'
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'John Smith',
    imageSource: {
      uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80'
    }
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Alex Morgan',
    size: 200
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Alex Morgan',
    size: 200,
    imageSource: {
      uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80'
    }
  }
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Taylor Kim',
    size: 120,
    onPhotoChange: () => {},
    imageSource: {
      uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80'
    }
  }
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Alex Morgan',
    size: 200,
    onPhotoChange: () => {},
    shapes: 'romb',
    imageSource: {
      uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80'
    }
  }
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Anastasiia Didenko',
    email: 'Natya77dd@gmail.com',
    size: 200,
    onPhotoChange: () => {},
    imageSource: {
      uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80'
    }
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jane Doe',
    size: 120,
    imageSource: {
      uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80'
    }
  }
}`,...u.parameters?.docs?.source}}};const ne=["Initials","WithImage","Large","LargeWithImage","Editable","RombShapes","WithNameAndEmail","WithNameOnly"];export{p as Editable,n as Initials,c as Large,d as LargeWithImage,l as RombShapes,i as WithImage,m as WithNameAndEmail,u as WithNameOnly,ne as __namedExportsOrder,se as default};
