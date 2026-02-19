import{P as y,r as o,j as e}from"./iframe-YWiCWDxw.js";import{B as U}from"./expo-blur.web-DTKt54jw.js";import{S as _,C as W,P as $}from"./xml-BVlSvmEI.js";import{Y as t}from"./styled-components.native.esm-DYg20-CJ.js";import{P as C}from"./index-p3Ug9eXO.js";import{F as Y}from"./index-Cz2gwB90.js";const T="#2C2C2C",k="#738295",X="rgba(120, 120, 128, 0.16)",Z="#727272",j="#727272",E=100,Q=11,w=21,b=12,K=1.5,J="#C7C7CC",I="#94E80F",a=16,ee=14,te=8,ne=44,h=44,oe="#2C2C2C",re="#2C2C2C",se="#FFFFFF",ie=50,ae=12,le=t.View`
  flex: 1;
  background: transparent;
`,ce=t.View`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
`,de=t.View`
  flex-direction: row;
  align-items: center;
  height: ${h}px;
  padding-horizontal: ${a}px;
`,pe=t(C)`
  width: ${h}px;
  height: ${h}px;
  align-items: center;
  justify-content: center;
  margin-left: -8px;
`,ue=t.Text`
  flex: 1;
  color: ${T};
  text-align: center;

  font-family: "SB Sans Text";
  font-size: 16px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: -0.32px;
`,he=t.View`
  width: ${h}px;
  height: ${h}px;
`,xe=t(C)`
  height: ${ie}px;
  border-radius: ${ae}px;
  background-color: ${re};
  align-items: center;
  justify-content: center;
  margin-horizontal: ${a}px;
  margin-bottom: ${a}px;
`,ge=t.Text`
  font-size: 17px;
  font-weight: 600;
  line-height: 22px;
  letter-spacing: -0.43px;
  color: ${se};
`,L=t.View`
  padding-horizontal: ${a}px;
  padding-bottom: ${a}px;
  background: transparent;
`,fe=t.View(()=>({position:"relative",overflow:"hidden",borderRadius:E,...y.select({ios:{shadowColor:"#000",shadowOffset:{width:0,height:6},shadowOpacity:.08,shadowRadius:16},android:{elevation:3},default:{}})})),me=t.View`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`,we=t.View`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: ${y.OS==="ios"?"rgba(255, 255, 255, 0.06)":"rgba(255, 255, 255, 0.35)"};
`,be=t.View`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  border-radius: ${E}px;
  border-width: 1px;
  border-color: rgba(255, 255, 255, 0.5);
`,ye=t.View`
  position: absolute;
  top: 0;
  left: 16px;
  right: 16px;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.72);
`,Ce=t.View`
  flex-direction: row;
  align-items: center;
  gap: 8px;
  background-color: ${X};
  border-radius: ${E}px;
  padding: ${Q}px;
`,Te=t.TextInput.attrs({placeholderTextColor:Z})`
  flex: 1;
  font-size: 17px;
  font-weight: 400;
  line-height: 22px;
  letter-spacing: -0.08px;
  color: ${T};
  padding: 0;
`,Ee=t(C)`
  flex-direction: row;
  align-items: center;
  padding: ${a}px;
  gap: ${te}px;
`,Se=t.View`
  flex: 1;
  height: ${ne}px;
  flex-direction: row;
  align-items: center;
`,ve=t.View`
  flex-shrink: 1;
  justify-content: center;
  padding-bottom: 2px;
`,Re=t.Text`
  font-size: 17px;
  font-weight: 400;
  line-height: 22px;
  letter-spacing: -0.43px;
  color: ${T};
`,Oe=t.Text`
  font-size: 13px;
  font-weight: 400;
  line-height: 18px;
  letter-spacing: -0.08px;
  color: ${k};
`,je=t.View`
  width: ${w}px;
  height: ${w}px;
  border-radius: ${w/2}px;
  border-width: ${K}px;
  border-color: ${({$selected:n})=>n?I:J};
  background-color: transparent;
  align-items: center;
  justify-content: center;
`,Le=t.View`
  width: ${({$selected:n})=>n?b:0}px;
  height: ${({$selected:n})=>n?b:0}px;
  border-radius: ${b/2}px;
  background-color: ${I};
`,_e=t.View`
  padding: ${a*2}px;
  align-items: center;
`,$e=t.Text`
  font-size: 17px;
  font-weight: 400;
  line-height: 22px;
  letter-spacing: -0.43px;
  color: ${k};
`;function ke(){return e.jsx(_,{width:24,height:24,viewBox:"0 0 24 24",fill:"none",children:e.jsx($,{d:"M15 18L9 12L15 6",stroke:oe,strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"})})}function Ie(){return e.jsxs(_,{width:17,height:17,viewBox:"0 0 17 17",fill:"none",children:[e.jsx(W,{cx:7.5,cy:7.5,r:5.75,stroke:j,strokeWidth:1.5}),e.jsx($,{d:"M11.5 11.5L15 15",stroke:j,strokeWidth:1.5,strokeLinecap:"round"})]})}function Ae({item:n,selected:i,onPress:d}){const l=o.useCallback(()=>{d(n.value)},[n.value,d]);return e.jsxs(Ee,{onPress:l,accessibilityRole:"radio",accessibilityState:{selected:i},children:[e.jsx(Se,{children:e.jsxs(ve,{children:[e.jsx(Re,{numberOfLines:1,children:n.label}),n.subtitle!=null&&e.jsx(Oe,{numberOfLines:1,children:n.subtitle})]})}),e.jsx(je,{$selected:i,children:e.jsx(Le,{$selected:i})})]})}function Pe({items:n,selectedValue:i,onValueChange:d,searchable:l=!0,searchPlaceholder:S="Search",title:g,onBack:f,onSave:m,style:A,testID:P}){const[p,V]=o.useState(""),s=g!=null&&f!=null,[v,R]=o.useState(0),H=o.useMemo(()=>{if(!p)return n;const r=p.toLowerCase();return n.filter(c=>c.label.toLowerCase().includes(r)||(c.subtitle?.toLowerCase().includes(r)??!1)||(c.country?.some(x=>x.toLowerCase().includes(r))??!1))},[n,p]),O=o.useCallback(r=>{d?.(r)},[d]),D=o.useCallback(({item:r})=>e.jsx(Ae,{item:r,selected:r.value===i,onPress:O}),[i,O]),B=o.useCallback(r=>r.value,[]),u=o.useMemo(()=>l?e.jsxs(fe,{children:[e.jsx(me,{pointerEvents:"none",children:e.jsx(U,{intensity:20,tint:y.OS==="ios"?"systemChromeMaterialLight":"light",style:{flex:1}})}),e.jsx(we,{pointerEvents:"none"}),e.jsx(be,{pointerEvents:"none"}),e.jsx(ye,{pointerEvents:"none"}),e.jsxs(Ce,{children:[e.jsx(Ie,{}),e.jsx(Te,{value:p,onChangeText:V,placeholder:S,autoCapitalize:"none",autoCorrect:!1,returnKeyType:"search"})]})]}):null,[l,S,p]),G=o.useMemo(()=>!l||s||u==null?null:e.jsx(L,{children:u}),[l,s,u]),N=o.useMemo(()=>e.jsx(_e,{children:e.jsx($e,{children:"No results"})}),[]),F=o.useMemo(()=>s?e.jsxs(de,{children:[e.jsx(pe,{onPress:f,accessibilityLabel:"Go back",accessibilityRole:"button",children:e.jsx(ke,{})}),e.jsx(ue,{children:g}),e.jsx(he,{})]}):null,[s,g,f]),M=o.useCallback(r=>{const c=Math.round(r.nativeEvent.layout.height);R(x=>x===c?x:c)},[]);o.useEffect(()=>{s||R(0)},[s]);const q=o.useMemo(()=>({paddingTop:s?v:0}),[s,v]),z=o.useMemo(()=>{if(m==null)return null;const r=()=>m(i??"");return e.jsx(xe,{onPress:r,accessibilityLabel:"Save",accessibilityRole:"button",testID:"picker-save-button",children:e.jsx(ge,{children:"Save"})})},[m,i]);return e.jsxs(le,{style:A,testID:P,accessibilityRole:"radiogroup",children:[s&&e.jsxs(ce,{onLayout:M,pointerEvents:"box-none",children:[F,u!=null&&e.jsx(L,{style:{paddingTop:ee},children:u})]}),e.jsx(Y,{data:H,renderItem:D,keyExtractor:B,ListHeaderComponent:G,ListEmptyComponent:N,keyboardShouldPersistTaps:"handled",contentContainerStyle:q,style:{flex:1}}),z]})}Pe.__docgenInfo={description:"",methods:[],displayName:"Picker",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"PickerItem"}],raw:"PickerItem[]"},description:"List of selectable options"},selectedValue:{required:!1,tsType:{name:"string"},description:"Currently selected value"},onValueChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:"Called with the new value when the user taps an item"},searchable:{required:!1,tsType:{name:"boolean"},description:"Show the search field above the list. @default true",defaultValue:{value:"true",computed:!1}},searchPlaceholder:{required:!1,tsType:{name:"string"},description:"Placeholder for the search field. @default 'Search'",defaultValue:{value:"'Search'",computed:!1}},title:{required:!1,tsType:{name:"string"},description:"Header title. When provided with onBack, shows header with back chevron"},onBack:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Called when the back chevron is pressed"},onSave:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:"When provided, shows Save button; called with current selected value when pressed"},style:{required:!1,tsType:{name:"StyleProp",elements:[{name:"ViewStyle"}],raw:"StyleProp<ViewStyle>"},description:"Style applied to the outer container"},testID:{required:!1,tsType:{name:"string"},description:"Forwarded to the root View"}}};export{Pe as P};
