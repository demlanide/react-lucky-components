import{r as o,j as t}from"./iframe-YWiCWDxw.js";import{Y as n}from"./styled-components.native.esm-DYg20-CJ.js";import{A as s}from"./Animated-DzEtxrKg.js";const e={borderWidth:1,borderRadius:12,borderColor:{default:"#EFF4F7"},backgroundColor:{default:"#EFF4F7",disabled:"#F2F2F7"},floatingPlaceholder:{fontFamily:"SB Sans Text",fontSize:12,fontWeight:"500",lineHeight:16,letterSpacing:-.32,color:"#8E8E93"},requiredAsteriskColor:"#FF3B30",input:{fontFamily:"SB Sans Text",fontSize:16,fontWeight:"500",lineHeight:20,letterSpacing:0,color:"#1C1C1E",placeholderColor:"#8E8E93"},supporting:{fontFamily:"SB Sans Text",fontSize:16,fontWeight:"500",lineHeight:20,letterSpacing:-.32,color:{helper:"#636366",error:"#FF5C16"}},containerGap:0,wrapperHeight:56,wrapperPaddingTop:8,paddingHorizontal:16,paddingVertical:6,disabledOpacity:.7},O=n.View`
  width: 100%;
  gap: ${e.containerGap}px;
`,N=n.View`
  height: ${e.wrapperHeight}px;
  border-width: ${e.borderWidth}px;
  border-radius: ${e.borderRadius}px;
  border-color: ${e.borderColor.default};
  background-color: ${({$isDisabled:i})=>i?e.backgroundColor.disabled:e.backgroundColor.default};
  opacity: ${({$isDisabled:i})=>i?e.disabledOpacity:1};
  padding-horizontal: ${e.paddingHorizontal}px;
  padding-vertical: ${e.paddingVertical}px;
  position: relative;
  justify-content: flex-end;
  padding-bottom: 8px;
`,D=n(s.View)`
  position: absolute;
  left: ${e.paddingHorizontal}px;
  right: ${e.paddingHorizontal}px;
  top: 0;
`,Y=n.Text`
  font-family: ${e.input.fontFamily};
  font-size: ${e.input.fontSize}px;
  font-weight: ${e.input.fontWeight};
  line-height: ${e.input.lineHeight}px;
  letter-spacing: ${e.input.letterSpacing}px;
  color: ${e.input.placeholderColor};
`,_=n.Text`
  font-family: ${e.input.fontFamily};
  font-size: ${e.input.fontSize}px;
  font-weight: ${e.input.fontWeight};
  line-height: ${e.input.lineHeight}px;
  letter-spacing: ${e.input.letterSpacing}px;
  color: ${e.requiredAsteriskColor};
  margin-left: 2px;
`,B=n.Text`
  font-family: 'SF Pro Display Regular';
  font-size: ${e.floatingPlaceholder.fontSize}px;
  font-weight: ${e.floatingPlaceholder.fontWeight};
  line-height: ${e.floatingPlaceholder.lineHeight}px;
  letter-spacing: ${e.floatingPlaceholder.letterSpacing}px;
  color: ${e.floatingPlaceholder.color};
`,M=n.Text`
  font-family: ${e.floatingPlaceholder.fontFamily};
  font-size: ${e.floatingPlaceholder.fontSize}px;
  font-weight: ${e.floatingPlaceholder.fontWeight};
  line-height: ${e.floatingPlaceholder.lineHeight}px;
  letter-spacing: ${e.floatingPlaceholder.letterSpacing}px;
  color: ${e.requiredAsteriskColor};
  margin-left: 2px;
`,U=n.View`
  flex-direction: row;
  align-items: center;
`,G=n.View`
  margin-left: 8px;
  justify-content: center;
  align-items: center;
`,K=n.TextInput`
  font-family: ${e.input.fontFamily};
  font-size: ${e.input.fontSize}px;
  font-weight: ${e.input.fontWeight};
  line-height: ${e.input.lineHeight}px;
  letter-spacing: ${e.input.letterSpacing}px;
  color: ${e.input.color};
  padding: 0;
  margin: 0;
`,L=n.Text`
  font-family: ${e.supporting.fontFamily};
  font-size: ${e.supporting.fontSize}px;
  font-weight: ${e.supporting.fontWeight};
  line-height: ${e.supporting.lineHeight}px;
  letter-spacing: ${e.supporting.letterSpacing}px;
  color: ${({$isError:i})=>i?e.supporting.color.error:e.supporting.color.helper};
`,J=180,Q=(e.wrapperHeight-e.input.lineHeight)/2,X=e.wrapperPaddingTop;function Z({placeholder:i,required:x=!1,value:c,defaultValue:y,helperText:b,errorText:d,editable:m=!0,rightIcon:S,onFocus:$,onBlur:w,placeholderTextColor:F,containerStyle:C,inputWrapperStyle:P,inputStyle:V,...u}){const[g,T]=o.useState(!1),[z,H]=o.useState(y??""),l=c!==void 0,j=l?c??"":z,p=d!=null&&d.length>0,E=i!=null&&i.length>0,h=j.toString().trim().length>0||g,a=o.useRef(new s.Value(h?1:0)).current;o.useEffect(()=>{s.timing(a,{toValue:h?1:0,duration:J,useNativeDriver:!0}).start()},[h,a]);const R=a.interpolate({inputRange:[0,1],outputRange:[Q,X]}),W=a.interpolate({inputRange:[0,1],outputRange:[1,0]}),k=a.interpolate({inputRange:[0,1],outputRange:[0,1]}),q=o.useMemo(()=>p?"error":g?"focused":"default",[p,g]),I=o.useCallback(r=>{T(!0),$?.(r)},[$]),v=o.useCallback(r=>{T(!1),w?.(r)},[w]),A=o.useCallback(r=>{l||H(r),u.onChangeText?.(r)},[l,u.onChangeText]),f=p?d:b;return t.jsxs(O,{style:C,children:[t.jsxs(N,{$state:q,$isDisabled:!m,style:P,children:[E&&t.jsxs(D,{style:{transform:[{translateY:R}]},pointerEvents:"none",children:[t.jsxs(s.View,{style:{flexDirection:"row",position:"absolute",opacity:W},children:[t.jsx(Y,{children:i}),x&&t.jsx(_,{children:"*"})]}),t.jsxs(s.View,{style:{flexDirection:"row",opacity:k},children:[t.jsx(B,{children:i}),x&&t.jsx(M,{children:"*"})]})]}),t.jsxs(U,{children:[t.jsx(K,{...u,value:l?c:void 0,defaultValue:l?void 0:y,onChangeText:A,editable:m,onFocus:I,onBlur:v,placeholderTextColor:F??e.input.placeholderColor,style:[{flex:1},V]}),S!=null&&t.jsx(G,{children:S})]})]}),f!=null&&f.length>0&&t.jsx(L,{$isError:p,children:f})]})}Z.__docgenInfo={description:"",methods:[],displayName:"Input",props:{required:{required:!1,tsType:{name:"boolean"},description:"When true, a red asterisk is shown after the placeholder (in floating placeholder)",defaultValue:{value:"false",computed:!1}},helperText:{required:!1,tsType:{name:"string"},description:"Helper text shown below the field when there is no error"},errorText:{required:!1,tsType:{name:"string"},description:"Error text shown below the field and highlights the border in red"},rightIcon:{required:!1,tsType:{name:"ReactNode"},description:"Element rendered on the right side of the input (e.g. chevron icon)"},containerStyle:{required:!1,tsType:{name:"StyleProp",elements:[{name:"ViewStyle"}],raw:"StyleProp<ViewStyle>"},description:"Style for the outer container"},inputWrapperStyle:{required:!1,tsType:{name:"StyleProp",elements:[{name:"ViewStyle"}],raw:"StyleProp<ViewStyle>"},description:"Style for the input shell (border + background)"},inputStyle:{required:!1,tsType:{name:"StyleProp",elements:[{name:"TextStyle"}],raw:"StyleProp<TextStyle>"},description:"Style for the native TextInput"},editable:{defaultValue:{value:"true",computed:!1},required:!1}},composes:["Omit"]};export{Z as I};
