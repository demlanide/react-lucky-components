import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Keyboard,
  Modal,
  Platform,
  StyleSheet,
  type KeyboardEvent,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Input } from '../Input/Input';
import { Icon } from '../Icon';
import { Picker } from '../Picker/Picker';
import { INPUT_TOKENS } from '../Input/constants';
import type { SelectProps } from './types';
import {
  KeyboardInsetFill,
  ModalContainer,
  Overlay,
  Pressable,
  SheetBackdrop,
} from './styles';

const BACKDROP_FADE_IN_DURATION = 120;
const BACKDROP_FADE_OUT_DURATION = 140;
const SHEET_SLIDE_OUT_DURATION = 220;
const SHEET_TOP_CLEARANCE = 16;

export function Select({
  items,
  selectedValue,
  onValueChange,
  placeholder,
  required = false,
  helperText,
  errorText,
  disabled = false,
  sheetTitle,
  searchable = true,
  searchPlaceholder,
  showSave = true,
  containerStyle,
  inputWrapperStyle,
  testID,
  closeModalOnValueChange = false,
  renderTrigger,
}: SelectProps) {
  const [visible, setVisible] = useState(false);
  const [isModalMounted, setIsModalMounted] = useState(false);
  const [pendingValue, setPendingValue] = useState(selectedValue);
  const [keyboardInset, setKeyboardInset] = useState(0);
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const backdropOpacity = useRef(new Animated.Value(0)).current;
  const sheetTranslateY = useRef(new Animated.Value(windowHeight)).current;
  const activeAnimationRef = useRef<Animated.CompositeAnimation | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const visibleRef = useRef(visible);

  useEffect(() => {
    visibleRef.current = visible;
  }, [visible]);

  const selectedLabel = useMemo(() => {
    if (selectedValue == null) return '';
    const item = items.find((i) => i.value === selectedValue);
    return item?.label ?? '';
  }, [items, selectedValue]);

  const maxSheetHeight = useMemo(
    () => Math.max(320, windowHeight - insets.top - SHEET_TOP_CLEARANCE),
    [insets.top, windowHeight],
  );

  const stopActiveAnimation = useCallback(() => {
    activeAnimationRef.current?.stop();
    activeAnimationRef.current = null;

    if (animationFrameRef.current != null) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  }, []);

  const resetModalState = useCallback(() => {
    stopActiveAnimation();
    setIsModalMounted(false);
    setKeyboardInset(0);
    backdropOpacity.setValue(0);
    sheetTranslateY.setValue(windowHeight);
  }, [backdropOpacity, sheetTranslateY, stopActiveAnimation, windowHeight]);

  const open = useCallback(() => {
    if (disabled) return;
    Keyboard.dismiss();
    setPendingValue(selectedValue);
    backdropOpacity.setValue(0);
    sheetTranslateY.setValue(windowHeight);
    setIsModalMounted(true);
    setVisible(true);
  }, [backdropOpacity, disabled, selectedValue, sheetTranslateY, windowHeight]);

  const close = useCallback(() => {
    setVisible(false);
  }, []);

  const handlePickerChange = useCallback((value: string) => {
    setPendingValue(value);
    onValueChange?.(value);
    if (closeModalOnValueChange) {
      close();
    }
  }, [close, closeModalOnValueChange, onValueChange]);

  const handleSave = useCallback(
    () => close(),
    [close],
  );

  const handleBack = useCallback(() => {
    close();
  }, [close]);

  useEffect(() => {
    if (visible) return;
    if (isModalMounted) return;

    sheetTranslateY.setValue(windowHeight);
  }, [isModalMounted, sheetTranslateY, visible, windowHeight]);

  useEffect(() => {
    if (!isModalMounted) return;

    stopActiveAnimation();

    if (visible) {
      animationFrameRef.current = requestAnimationFrame(() => {
        activeAnimationRef.current = Animated.sequence([
          Animated.timing(backdropOpacity, {
            toValue: 1,
            duration: BACKDROP_FADE_IN_DURATION,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.spring(sheetTranslateY, {
            toValue: 0,
            damping: 24,
            mass: 0.9,
            stiffness: 240,
            useNativeDriver: true,
          }),
        ]);

        activeAnimationRef.current.start(({ finished }) => {
          if (finished) {
            activeAnimationRef.current = null;
          }
        });

        animationFrameRef.current = null;
      });
    } else {
      activeAnimationRef.current = Animated.sequence([
        Animated.timing(sheetTranslateY, {
          toValue: windowHeight,
          duration: SHEET_SLIDE_OUT_DURATION,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 0,
          duration: BACKDROP_FADE_OUT_DURATION,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]);

      activeAnimationRef.current.start(({ finished }) => {
        activeAnimationRef.current = null;

        if (finished && !visibleRef.current) {
          resetModalState();
        }
      });
    }

    return stopActiveAnimation;
  }, [
    backdropOpacity,
    isModalMounted,
    resetModalState,
    sheetTranslateY,
    stopActiveAnimation,
    visible,
    windowHeight,
  ]);

  useEffect(() => {
    if (!isModalMounted) return;

    const handleShow = (event: KeyboardEvent) => {
      setKeyboardInset(Math.round(event.endCoordinates.height));
    };

    const handleHide = () => {
      setKeyboardInset(0);
    };

    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSubscription = Keyboard.addListener(showEvent, handleShow);
    const hideSubscription = Keyboard.addListener(hideEvent, handleHide);

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, [isModalMounted]);

  useEffect(() => stopActiveAnimation, [stopActiveAnimation]);

  return (
    <>
      {renderTrigger ? (
        renderTrigger({ open, selectedLabel, disabled })
      ) : (
        <Pressable
          onPress={open}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityState={{ disabled }}
          testID={testID}
        >
          <Input
            placeholder={placeholder}
            required={required}
            value={selectedLabel}
            helperText={helperText}
            errorText={errorText}
            editable={false}
            rightIcon={<Icon name="chevron-down" />}
            containerStyle={containerStyle}
            inputWrapperStyle={inputWrapperStyle}
            pointerEvents="none"
          />
        </Pressable>
      )}

      <Modal
        visible={isModalMounted}
        animationType="none"
        transparent
        onRequestClose={close}
      >
        <SheetBackdrop>
          <Animated.View style={[styles.overlayContainer, { opacity: backdropOpacity }]}>
            <Overlay onPress={close} />
          </Animated.View>

          <Animated.View style={{ transform: [{ translateY: sheetTranslateY }] }}>
            <ModalContainer style={{ maxHeight: maxSheetHeight }}>
              <Picker
                items={items}
                selectedValue={pendingValue}
                onValueChange={handlePickerChange}
                title={sheetTitle ?? placeholder}
                onBack={handleBack}
                onSave={showSave ? handleSave : undefined}
                searchable={searchable}
                searchPlaceholder={searchPlaceholder}
                grabber={true}
                fitContent={true}
                keyboardInset={keyboardInset}
                maxHeight={maxSheetHeight}
                headerBackgroundColor={INPUT_TOKENS.backgroundColor.default}
              />
            </ModalContainer>
            <KeyboardInsetFill style={{ height: keyboardInset }} />
          </Animated.View>
        </SheetBackdrop>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
  },
});
