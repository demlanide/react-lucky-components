import{j as t,r as o}from"./iframe-YWiCWDxw.js";import{Y as n}from"./styled-components.native.esm-DYg20-CJ.js";import{P as ve}from"./index-p3Ug9eXO.js";import{A as d}from"./Animated-DzEtxrKg.js";import{P as Te}from"./Picker-UcwVemGs.js";import{u as be}from"./SafeAreaContext-BZD2OA5b.js";import{M as Ce}from"./index-BmZEoCll.js";import{V as we}from"./index-D0S7HY_H.js";import"./preload-helper-Zf8nSx-t.js";import"./index-Cz2gwB90.js";import"./expo-blur.web-DTKt54jw.js";import"./xml-BVlSvmEI.js";import"./index-Bs6szUbj.js";const K=64,O=28,T=2,D=39,H=24,N=K-T*2-D,U=10,ye=T+(N-1)/2,v=10,xe=T+D+(N-v)/2,Se="#2C2C2C",G="#738295",b=44,Pe=24,B=2,Ve="#C7C7CC",Ae="switch",ke="#B2F549",Ie="#738295",Re="#FFFFFF",Ee=n.View`
  width: ${({$size:e})=>`${e}px`};
  height: ${({$size:e})=>`${e}px`};
  align-items: center;
  justify-content: center;
`,Oe=n.View`
  width: 8.5px;
  height: 8.5px;
  border-top-width: ${B}px;
  border-right-width: ${B}px;
`;function M({color:e=Ve,size:a=Pe,style:r}){return t.jsx(Ee,{$size:a,style:r,children:t.jsx(Oe,{style:{borderColor:e,transform:[{rotate:"45deg"}]}})})}M.__docgenInfo={description:`A simple right-pointing chevron (">") built with View borders.
Matches the 24 × 24 icon container from the Figma design.`,methods:[],displayName:"Chevron",props:{color:{required:!1,tsType:{name:"string"},description:"Stroke colour. @default '#C7C7CC'",defaultValue:{value:"'#C7C7CC'",computed:!1}},size:{required:!1,tsType:{name:"number"},description:"Outer container size. @default 24",defaultValue:{value:"24",computed:!1}},style:{required:!1,tsType:{name:"StyleProp",elements:[{name:"ViewStyle"}],raw:"StyleProp<ViewStyle>"},description:""}}};const _e=n(d.View)`
  width: ${K}px;
  height: ${O}px;
  border-radius: ${O/2}px;
  overflow: hidden;
  opacity: ${({$disabled:e})=>e?.5:1};
`,$e=n(d.View)`
  position: absolute;
  top: ${T}px;
  left: ${T}px;
  width: ${D}px;
  height: ${H}px;
  border-radius: ${H/2}px;
`,De=n(d.View)`
  position: absolute;
  left: ${ye}px;
  top: ${(O-U)/2}px;
  width: 1px;
  height: ${U}px;
  border-radius: 0.5px;
`,Ne=n(d.View)`
  position: absolute;
  left: ${xe}px;
  top: ${(O-v)/2}px;
  width: ${v}px;
  height: ${v}px;
  border-radius: ${v/2}px;
  border-width: 1.5px;
  background-color: transparent;
`,Fe=n(ve)`
  flex-direction: row;
  align-items: center;
  padding: 16px;
  gap: 8px;
  opacity: ${({$dimmed:e})=>e?.5:1};
`,Le=n.View`
  flex: 1;
  height: ${b}px;
  flex-direction: row;
  align-items: center;
  gap: ${({$withImage:e})=>e?8:0}px;
`,qe=n.View`
  width: ${b}px;
  height: ${b}px;
  border-radius: 6px;
  overflow: hidden;
  border-width: 0.5px;
  border-color: rgba(0, 0, 0, 0.06);
`,je=n.Image`
  width: ${b}px;
  height: ${b}px;
  border-radius: 6px;
`,We=n.View`
  flex-shrink: 1;
  justify-content: center;
  padding-bottom: 2px;
`,He=n.Text`
  font-size: 17px;
  font-weight: 400;
  line-height: 22px;
  letter-spacing: -0.43px;
  color: ${Se};
`,Ue=n.Text`
  font-size: 13px;
  font-weight: 400;
  line-height: 18px;
  letter-spacing: -0.08px;
  color: ${G};
`,Be=n.View`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`,Ke=n.Text`
  font-size: 17px;
  font-weight: 400;
  line-height: 22px;
  letter-spacing: -0.43px;
  color: ${G};
`;function Y({trackBg:e,translateX:a,indicatorOpacity:r,circleOpacity:i,thumbColor:s,disabled:l=!1}){return t.jsxs(_e,{$disabled:l,style:{backgroundColor:e},children:[t.jsx(De,{style:{opacity:r,backgroundColor:s}}),t.jsx(Ne,{style:{opacity:i,borderColor:s}}),t.jsx($e,{style:{backgroundColor:s,transform:[{translateX:a}]}})]})}Y.__docgenInfo={description:"Presentational track + knob + indicator. No press handling or animation logic.",methods:[],displayName:"SwitchTrack",props:{trackBg:{required:!0,tsType:{name:"Animated.AnimatedInterpolation",elements:[{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]}],raw:"Animated.AnimatedInterpolation<string | number>"},description:"Animated track background (interpolated color)"},translateX:{required:!0,tsType:{name:"Animated.AnimatedInterpolation",elements:[{name:"number"}],raw:"Animated.AnimatedInterpolation<number>"},description:"Animated knob translateX"},indicatorOpacity:{required:!0,tsType:{name:"Animated.AnimatedInterpolation",elements:[{name:"number"}],raw:"Animated.AnimatedInterpolation<number>"},description:"Animated indicator opacity"},circleOpacity:{required:!0,tsType:{name:"Animated.AnimatedInterpolation",elements:[{name:"number"}],raw:"Animated.AnimatedInterpolation<number>"},description:"Animated circle opacity (off state)"},thumbColor:{required:!0,tsType:{name:"string"},description:"Knob and indicator colour"},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};function Ge(e,{activeTrackColor:a,inactiveTrackColor:r}){const i=o.useRef(new d.Value(e?1:0)).current;o.useEffect(()=>{d.spring(i,{toValue:e?1:0,useNativeDriver:!1,bounciness:2,speed:15}).start()},[e,i]);const s=i.interpolate({inputRange:[0,1],outputRange:[0,N]}),l=i.interpolate({inputRange:[0,1],outputRange:[r,a]}),c=i.interpolate({inputRange:[0,.5,1],outputRange:[0,0,1]}),u=i.interpolate({inputRange:[0,.5,1],outputRange:[1,0,0]});return{translateX:s,trackBg:l,indicatorOpacity:c,circleOpacity:u}}function Me({disabled:e,isSwitchTrailing:a,isSelectorTrailing:r,value:i,onValueChange:s,onPress:l,onSelectorPress:c}){return()=>{if(!e){if(a){s?.(!i);return}if(r){c?.();return}l?.()}}}function Ye({isSwitchTrailing:e,value:a,disabled:r}){return e?{checked:a,disabled:r}:{disabled:r}}function F({title:e,subtitle:a,image:r,style:i,disabled:s=!1,testID:l,trailing:c=Ae,value:u=!1,onValueChange:z,activeTrackColor:X=ke,inactiveTrackColor:J=Ie,thumbColor:Z=Re,detail:L,onPress:Q,items:p=[],selectedValue:g,onSelectValue:_,pickerTitle:ee,pickerSearchPlaceholder:te="Search"}){const{translateX:re,trackBg:ne,indicatorOpacity:ae,circleOpacity:se}=Ge(u,{activeTrackColor:X,inactiveTrackColor:J}),ie=t.jsx(Y,{trackBg:ne,translateX:re,indicatorOpacity:ae,circleOpacity:se,thumbColor:Z,disabled:s}),m=c==="switch",h=c==="selector",[oe,$]=o.useState(!1),[le,q]=o.useState(g),ce=o.useMemo(()=>!h||p.length===0?void 0:p.find(fe=>fe.value===g)?.label??"Select…",[h,p,g]),j=h?L??ce:L,de=o.useCallback(()=>{q(g),$(!0)},[g]),W=o.useCallback(()=>$(!1),[]),ue=o.useCallback(f=>{q(f),_?.(f)},[]),pe=o.useCallback(f=>{$(!1),_?.(f)},[_]),ge=Me({disabled:s,isSwitchTrailing:m,isSelectorTrailing:h,value:u,onValueChange:z,onPress:Q,onSelectorPress:de}),me=Ye({isSwitchTrailing:m,value:u,disabled:s}),he=be();return t.jsxs(Fe,{onPress:ge,disabled:s,testID:l,accessibilityRole:m?"switch":"button",accessibilityState:me,$dimmed:!m&&s,style:i,children:[t.jsxs(Le,{$withImage:r!=null,children:[r!=null&&t.jsx(qe,{children:t.jsx(je,{source:r})}),t.jsxs(We,{children:[t.jsx(He,{numberOfLines:1,children:e}),a!=null&&t.jsx(Ue,{numberOfLines:2,children:a})]})]}),m?ie:t.jsxs(Be,{children:[j!=null&&t.jsx(Ke,{numberOfLines:1,children:j}),t.jsx(M,{})]}),h&&p.length>0&&t.jsx(Ce,{visible:oe,animationType:"slide",presentationStyle:"fullScreen",onRequestClose:W,children:t.jsx(we,{style:{flex:1,backgroundColor:"#FFF",paddingTop:he.top},children:t.jsx(Te,{items:p,selectedValue:le,onValueChange:ue,title:ee??e??"Select",onBack:W,onSave:pe,searchPlaceholder:te})})})]})}F.__docgenInfo={description:"",methods:[],displayName:"ListCell",props:{title:{required:!1,tsType:{name:"string"},description:"Primary label. When provided the component renders as a full list-cell row."},subtitle:{required:!1,tsType:{name:"string"},description:"Secondary label shown below the title"},image:{required:!1,tsType:{name:"ImageSourcePropType"},description:"Leading image (44 x 44, rounded 6 px)"},style:{required:!1,tsType:{name:"StyleProp",elements:[{name:"ViewStyle"}],raw:"StyleProp<ViewStyle>"},description:"Style applied to the outer container in list-cell mode"},disabled:{required:!1,tsType:{name:"boolean"},description:"Disables interaction and lowers opacity",defaultValue:{value:"false",computed:!1}},testID:{required:!1,tsType:{name:"string"},description:"Forwarded to the root Pressable"},trailing:{required:!1,tsType:{name:"union",raw:"'switch' | 'navigation' | 'selector'",elements:[{name:"literal",value:"'switch'"},{name:"literal",value:"'navigation'"},{name:"literal",value:"'selector'"}]},description:`Determines the trailing (right-side) accessory of the list cell.

- \`'switch'\`     - animated toggle switch (default)
- \`'navigation'\` - optional detail text + chevron arrow
- \`'selector'\`   - selected item label + chevron; opens Picker in modal when pressed

When no \`title\` is provided the component always renders as a
standalone toggle regardless of this prop.

@default 'switch'`,defaultValue:{value:"'switch'",computed:!1}},value:{required:!1,tsType:{name:"boolean"},description:"Whether the switch is on",defaultValue:{value:"false",computed:!1}},onValueChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"value"}],return:{name:"void"}}},description:"Called with the new value when the switch is toggled"},activeTrackColor:{required:!1,tsType:{name:"string"},description:"Track colour when on. @default '#B2F549' (brand green)",defaultValue:{value:"'#B2F549'",computed:!1}},inactiveTrackColor:{required:!1,tsType:{name:"string"},description:"Track colour when off. @default colors.gray300",defaultValue:{value:"'#738295'",computed:!1}},thumbColor:{required:!1,tsType:{name:"string"},description:"Knob colour. @default colors.white",defaultValue:{value:"'#FFFFFF'",computed:!1}},detail:{required:!1,tsType:{name:"string"},description:"Detail text shown before the chevron (trailing='navigation')"},onPress:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Called when the cell is pressed (trailing='navigation')"},items:{required:!1,tsType:{name:"Array",elements:[{name:"PickerItem"}],raw:"PickerItem[]"},description:"Options for the Picker (trailing='selector'); required when trailing is 'selector'",defaultValue:{value:"[]",computed:!1}},selectedValue:{required:!1,tsType:{name:"string"},description:"Currently selected value (trailing='selector')"},onSelectValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:"Called when the user selects and saves in the Picker (trailing='selector')"},pickerTitle:{required:!1,tsType:{name:"string"},description:"Header title for the Picker modal. @default title or 'Select'"},pickerSearchPlaceholder:{required:!1,tsType:{name:"string"},description:"Placeholder for the search field in the Picker modal. @default 'Search'",defaultValue:{value:"'Search'",computed:!1}}}};const ct={component:F,title:"ListCell",tags:["autodocs"]},C={args:{value:!1,onValueChange:e=>console.log("value",e)}},w={args:{value:!0,onValueChange:e=>console.log("value",e)}},y={args:{value:!1,disabled:!0}},x={args:{value:!0,disabled:!0}},S={args:{value:!1,title:"Notifications",onValueChange:e=>console.log("value",e)}},P={args:{value:!0,title:"Notifications",subtitle:"About transactions, debt, new expenses",onValueChange:e=>console.log("value",e)}},V={args:{value:!0,title:"Dark mode",subtitle:"Use system or manual setting",activeTrackColor:"#6366f1",inactiveTrackColor:"#e2e8f0",thumbColor:"#fff",onValueChange:e=>console.log("value",e)}},A={args:{trailing:"navigation",title:"Preferred Currency",detail:"£ · GBR",onPress:()=>console.log("pressed")}},k={args:{trailing:"navigation",title:"Language",detail:"Eng",onPress:()=>console.log("pressed")}},I={args:{trailing:"navigation",title:"Policies and terms",onPress:()=>console.log("pressed")}},R={args:{trailing:"navigation",title:"Account management",disabled:!0,onPress:()=>console.log("pressed")}},ze=[{label:"USD · $",subtitle:"US · Dollar",value:"USD"},{label:"EUR · €",subtitle:"Euro",value:"EUR"},{label:"GBP · £",subtitle:"UK · British Pound",value:"GBP"},{label:"JPY · ¥",subtitle:"Japan · Yen",value:"JPY"},{label:"CHF · ₣",subtitle:"Switzerland · Swiss Franc",value:"CHF"}],E={render:function(){const[a,r]=o.useState("EUR");return t.jsx(F,{trailing:"selector",title:"Preferred Currency",items:ze,selectedValue:a,onSelectValue:r,pickerTitle:"Preferred Currency"})}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    value: false,
    onValueChange: v => console.log('value', v)
  }
}`,...C.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    value: true,
    onValueChange: v => console.log('value', v)
  }
}`,...w.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    value: false,
    disabled: true
  }
}`,...y.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    value: true,
    disabled: true
  }
}`,...x.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    value: false,
    title: 'Notifications',
    onValueChange: v => console.log('value', v)
  }
}`,...S.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    value: true,
    title: 'Notifications',
    subtitle: 'About transactions, debt, new expenses',
    onValueChange: v => console.log('value', v)
  }
}`,...P.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    value: true,
    title: 'Dark mode',
    subtitle: 'Use system or manual setting',
    activeTrackColor: '#6366f1',
    inactiveTrackColor: '#e2e8f0',
    thumbColor: '#fff',
    onValueChange: v => console.log('value', v)
  }
}`,...V.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    trailing: 'navigation',
    title: 'Preferred Currency',
    detail: '£ · GBR',
    onPress: () => console.log('pressed')
  }
}`,...A.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    trailing: 'navigation',
    title: 'Language',
    detail: 'Eng',
    onPress: () => console.log('pressed')
  }
}`,...k.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    trailing: 'navigation',
    title: 'Policies and terms',
    onPress: () => console.log('pressed')
  }
}`,...I.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    trailing: 'navigation',
    title: 'Account management',
    disabled: true,
    onPress: () => console.log('pressed')
  }
}`,...R.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: function SelectorWithItemsStory() {
    const [selected, setSelected] = useState('EUR');
    return <ListCell trailing="selector" title="Preferred Currency" items={CURRENCY_ITEMS} selectedValue={selected} onSelectValue={setSelected} pickerTitle="Preferred Currency" />;
  }
}`,...E.parameters?.docs?.source}}};const dt=["ToggleOff","ToggleOn","ToggleDisabled","ToggleDisabledOn","SwitchWithTitle","SwitchWithTitleAndSubtitle","SwitchCustomColors","NavigationWithDetail","NavigationWithShortDetail","NavigationChevronOnly","NavigationDisabled","SelectorWithItems"];export{I as NavigationChevronOnly,R as NavigationDisabled,A as NavigationWithDetail,k as NavigationWithShortDetail,E as SelectorWithItems,V as SwitchCustomColors,S as SwitchWithTitle,P as SwitchWithTitleAndSubtitle,y as ToggleDisabled,x as ToggleDisabledOn,C as ToggleOff,w as ToggleOn,dt as __namedExportsOrder,ct as default};
