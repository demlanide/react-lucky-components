import{j as e,r as i}from"./iframe-YWiCWDxw.js";import{P as m}from"./Picker-UcwVemGs.js";import"./preload-helper-Zf8nSx-t.js";import"./expo-blur.web-DTKt54jw.js";import"./index-D0S7HY_H.js";import"./xml-BVlSvmEI.js";import"./styled-components.native.esm-DYg20-CJ.js";import"./index-p3Ug9eXO.js";import"./index-Cz2gwB90.js";const U={component:m,title:"Picker",tags:["autodocs"],decorators:[r=>e.jsx("div",{style:{width:408,height:600},children:e.jsx(r,{})})]},o=[{label:"USD · $",subtitle:"US · Dollar",value:"USD",country:["United States","US","USA"]},{label:"EUR · €",subtitle:"Euro",value:"EUR",country:["Germany","France","Italy","Spain","Portugal","Greece"]},{label:"GBP · £",subtitle:"UK · British Pound",value:"GBP",country:["United Kingdom","UK"]},{label:"JPY · ¥",subtitle:"Japan · Yen",value:"JPY",country:["Japan"]},{label:"CHF · ₣",subtitle:"Switzerland · Swiss Franc",value:"CHF",country:["Switzerland"]},{label:"AUD · $",subtitle:"Australia · Dollar",value:"AUD",country:["Australia"]},{label:"CAD · $",subtitle:"Canada · Dollar",value:"CAD",country:["Canada"]},{label:"CNY · ¥",subtitle:"China · Yuan",value:"CNY",country:["China"]}];function n(r){const[u,d]=i.useState(r.selectedValue);return e.jsx(m,{...r,selectedValue:u,onValueChange:d})}const a={render:()=>e.jsx(n,{items:o,selectedValue:"EUR",searchPlaceholder:"Search by country or currency"})},l={render:()=>{const[r,u]=i.useState("EUR");return e.jsx(n,{items:o,selectedValue:r,onValueChange:u,title:"Preferred Currency",onBack:()=>console.log("Back pressed"),onSave:d=>console.log("Save pressed:",d),searchPlaceholder:"Search by country or currency"})}},t={render:()=>e.jsx(n,{items:o,selectedValue:"USD",searchable:!1})},s={args:{items:o,searchPlaceholder:"Search by country or currency"}},c={render:()=>e.jsx(n,{items:[{label:"English",value:"en"},{label:"Русский",value:"ru"},{label:"Deutsch",value:"de"},{label:"Français",value:"fr"},{label:"日本語",value:"ja"}],selectedValue:"en",searchPlaceholder:"Search language"})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <ControlledPicker items={CURRENCY_ITEMS} selectedValue="EUR" searchPlaceholder="Search by country or currency" />
}`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [selected, setSelected] = useState('EUR');
    return <ControlledPicker items={CURRENCY_ITEMS} selectedValue={selected} onValueChange={setSelected} title="Preferred Currency" onBack={() => console.log('Back pressed')} onSave={v => console.log('Save pressed:', v)} searchPlaceholder="Search by country or currency" />;
  }
}`,...l.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <ControlledPicker items={CURRENCY_ITEMS} selectedValue="USD" searchable={false} />
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    items: CURRENCY_ITEMS,
    searchPlaceholder: 'Search by country or currency'
  }
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <ControlledPicker items={[{
    label: 'English',
    value: 'en'
  }, {
    label: 'Русский',
    value: 'ru'
  }, {
    label: 'Deutsch',
    value: 'de'
  }, {
    label: 'Français',
    value: 'fr'
  }, {
    label: '日本語',
    value: 'ja'
  }]} selectedValue="en" searchPlaceholder="Search language" />
}`,...c.parameters?.docs?.source}}};const E=["Default","WithHeaderAndSave","WithoutSearch","NoSelection","SimpleItems"];export{a as Default,s as NoSelection,c as SimpleItems,l as WithHeaderAndSave,t as WithoutSearch,E as __namedExportsOrder,U as default};
