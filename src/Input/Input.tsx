import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, type NativeSyntheticEvent, type TextInputFocusEventData } from 'react-native';
import {
  AnimatedPlaceholderWrap,
  Container,
  FloatingPlaceholderText,
  FloatingRequiredAsterisk,
  InputRow,
  InputWrapper,
  PlaceholderText,
  RequiredAsterisk,
  RightIconWrap,
  StyledInput,
  SupportingText,
} from './styles';
import { INPUT_TOKENS } from './constants';
import type { InputProps } from './types';

const ANIM_DURATION = 180;

const EMPTY_Y = (INPUT_TOKENS.wrapperHeight - INPUT_TOKENS.input.lineHeight) / 2;
const FLOAT_Y = INPUT_TOKENS.wrapperPaddingTop;

export function Input({
  placeholder,
  required = false,
  value,
  defaultValue,
  helperText,
  errorText,
  editable = true,
  disabled = false,
  rightIcon,
  onFocus,
  onBlur,
  placeholderTextColor,
  containerStyle,
  inputWrapperStyle,
  inputStyle,
  ...textInputProps
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? '');
  const isControlled = value !== undefined;
  const currentValue = isControlled ? (value ?? '') : uncontrolledValue;
  const hasError = errorText != null && errorText.length > 0;
  const hasPlaceholder = placeholder != null && placeholder.length > 0;
  const hasValue = currentValue.toString().trim().length > 0;
  const shouldFloat = hasValue || isFocused;

  const anim = useRef(new Animated.Value(shouldFloat ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: shouldFloat ? 1 : 0,
      duration: ANIM_DURATION,
      useNativeDriver: true,
    }).start();
  }, [shouldFloat, anim]);

  const translateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [EMPTY_Y, FLOAT_Y],
  });

  const emptyOpacity = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });

  const floatOpacity = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const wrapperState = useMemo(() => {
    if (hasError) return 'error' as const;
    if (isFocused) return 'focused' as const;
    return 'default' as const;
  }, [hasError, isFocused]);

  const handleFocus = useCallback(
    (event: NativeSyntheticEvent<TextInputFocusEventData>) => {
      setIsFocused(true);
      onFocus?.(event);
    },
    [onFocus],
  );

  const handleBlur = useCallback(
    (event: NativeSyntheticEvent<TextInputFocusEventData>) => {
      setIsFocused(false);
      onBlur?.(event);
    },
    [onBlur],
  );

  const handleChangeText = useCallback(
    (text: string) => {
      if (!isControlled) setUncontrolledValue(text);
      textInputProps.onChangeText?.(text);
    },
    [isControlled, textInputProps.onChangeText],
  );

  const supportingText = hasError ? errorText : helperText;

  return (
    <Container style={containerStyle}>
      <InputWrapper
        $state={wrapperState}
        $isDisabled={disabled}
        style={inputWrapperStyle}
      >
        {hasPlaceholder && (
          <AnimatedPlaceholderWrap
            style={{ transform: [{ translateY }] }}
            pointerEvents="none"
          >
            <Animated.View style={{ flexDirection: 'row', position: 'absolute', opacity: emptyOpacity }}>
              <PlaceholderText>{placeholder}</PlaceholderText>
              {required && <RequiredAsterisk>*</RequiredAsterisk>}
            </Animated.View>
            <Animated.View style={{ flexDirection: 'row', opacity: floatOpacity }}>
              <FloatingPlaceholderText>{placeholder}</FloatingPlaceholderText>
              {required && <FloatingRequiredAsterisk>*</FloatingRequiredAsterisk>}
            </Animated.View>
          </AnimatedPlaceholderWrap>
        )}
        <InputRow>
          <StyledInput
            {...textInputProps}
            value={isControlled ? value : undefined}
            defaultValue={isControlled ? undefined : defaultValue}
            onChangeText={handleChangeText}
            editable={editable}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholderTextColor={placeholderTextColor ?? INPUT_TOKENS.input.placeholderColor}
            style={[{ flex: 1 }, inputStyle]}
          />
        </InputRow>
        {rightIcon != null && <RightIconWrap>{rightIcon}</RightIconWrap>}
      </InputWrapper>
      {supportingText != null && supportingText.length > 0 && (
        <SupportingText $isError={hasError}>{supportingText}</SupportingText>
      )}
    </Container>
  );
}
