import{j as e,r as h}from"./iframe-YWiCWDxw.js";import{I as p}from"./Input-Ch9x-Rzt.js";import"./preload-helper-Zf8nSx-t.js";import"./styled-components.native.esm-DYg20-CJ.js";import"./Animated-DzEtxrKg.js";import"./index-D0S7HY_H.js";import"./index-Cz2gwB90.js";const f={component:p,title:"Input",tags:["autodocs"],decorators:[t=>e.jsx("div",{style:{width:360,padding:16},children:e.jsx(t,{})})]};function r(t){const[c,u]=h.useState(t.value??"");return e.jsx(p,{...t,value:c,onChangeText:u})}const l={render:()=>e.jsx(r,{placeholder:"Type something"})},s={render:()=>e.jsx(r,{helperText:"Use a short and clear name.",placeholder:"Weekend trip"})},d={render:()=>e.jsx(r,{value:"not-an-email",errorText:"Please enter a valid email address.",keyboardType:"email-address",autoCapitalize:"none",placeholder:"name@example.com"})},n={args:{value:"USD",editable:!1,placeholder:"Currency"}},a={render:()=>e.jsx(r,{placeholder:"Write the name group or country ",required:!0,helperText:"Floating placeholder with red asterisk"})},i={render:()=>e.jsx(r,{placeholder:"Write the name group or country ",required:!0,value:"China"})},o={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:24,width:360},children:[e.jsx(r,{placeholder:"Placeholder"}),e.jsx(r,{placeholder:"Required ",required:!0}),e.jsx(r,{value:"China",placeholder:"Write the name group or country ",required:!0}),e.jsx(r,{helperText:"Helper text",placeholder:"With helper"}),e.jsx(r,{value:"invalid",errorText:"Error message",placeholder:"Error state"}),e.jsx(p,{value:"Disabled value",editable:!1,placeholder:"Disabled"})]})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <ControlledInput placeholder="Type something" />
}`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <ControlledInput helperText="Use a short and clear name." placeholder="Weekend trip" />
}`,...s.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <ControlledInput value="not-an-email" errorText="Please enter a valid email address." keyboardType="email-address" autoCapitalize="none" placeholder="name@example.com" />
}`,...d.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'USD',
    editable: false,
    placeholder: 'Currency'
  }
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <ControlledInput placeholder="Write the name group or country " required helperText="Floating placeholder with red asterisk" />
}`,...a.parameters?.docs?.source},description:{story:"Floating placeholder stays on top when filled; red asterisk when required",...a.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <ControlledInput placeholder="Write the name group or country " required value="China" />
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
    width: 360
  }}>
      <ControlledInput placeholder="Placeholder" />
      <ControlledInput placeholder="Required " required />
      <ControlledInput value="China" placeholder="Write the name group or country " required />
      <ControlledInput helperText="Helper text" placeholder="With helper" />
      <ControlledInput value="invalid" errorText="Error message" placeholder="Error state" />
      <Input value="Disabled value" editable={false} placeholder="Disabled" />
    </div>
}`,...o.parameters?.docs?.source},description:{story:"All Figma variations in one view — compare with DS node 120-4768",...o.parameters?.docs?.description}}};const I=["Default","WithHelper","ErrorState","Disabled","FloatingPlaceholderRequired","FilledWithFloatingPlaceholder","AllVariations"];export{o as AllVariations,l as Default,n as Disabled,d as ErrorState,i as FilledWithFloatingPlaceholder,a as FloatingPlaceholderRequired,s as WithHelper,I as __namedExportsOrder,f as default};
