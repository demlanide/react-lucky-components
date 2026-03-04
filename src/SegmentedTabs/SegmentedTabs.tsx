import { useEffect } from 'react';
import { Pressable, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import styled from 'styled-components/native';

import type { SegmentedTabsProps } from './types';

const TRACK_BG = '#EFF4F7';
const ACTIVE_TEXT = '#262626';
const INACTIVE_TEXT = '#738295';

const TIMING = { duration: 200, easing: Easing.out(Easing.ease) };

export function SegmentedTabs<T extends string>({ tabs, value, onChange }: SegmentedTabsProps<T>) {
  const trackWidth = useSharedValue(0);
  const activeIndex = useSharedValue(tabs.findIndex(t => t.value === value));

  useEffect(() => {
    const index = tabs.findIndex(t => t.value === value);
    activeIndex.value = withTiming(index, TIMING);
  }, [value]);

  const pillStyle = useAnimatedStyle(() => {
    const pillWidth = trackWidth.value / tabs.length;
    return {
      width: pillWidth,
      transform: [{ translateX: activeIndex.value * pillWidth }],
    };
  });

  return (
    <Track onLayout={e => { trackWidth.value = e.nativeEvent.layout.width; }}>
      <Pill style={pillStyle} />
      {tabs.map((tab, index) => {
        const isActive = tab.value === value;
        const nextIsActive = index + 1 < tabs.length && tabs[index + 1].value === value;
        const showDivider = !isActive && index < tabs.length - 1 && !nextIsActive;

        return (
          <Tab key={tab.value} onPress={() => onChange(tab.value)}>
            <LabelBox $showDivider={showDivider}>
              <Label $active={isActive}>{tab.label}</Label>
            </LabelBox>
          </Tab>
        );
      })}
    </Track>
  );
}

const Track = styled(View)`
  background-color: ${TRACK_BG};
  border-radius: 8px;
  flex-direction: row;
  height: 40px;
  width: 90%;
  align-self: center;
`;

const Pill = styled(Animated.View)`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  background-color: #ffffff;
  border-radius: 8px;
  border-width: 2px;
  border-color: ${TRACK_BG};
`;

const Tab = styled(Pressable)`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

const LabelBox = styled(View)<{ $showDivider: boolean }>`
  width: 100%;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding-horizontal: 12px;
  border-right-width: ${({ $showDivider }) => ($showDivider ? 1 : 0)}px;
  border-right-color: #ffffff;
`;

const Label = styled.Text<{ $active: boolean }>`
  font-size: 14px;
  font-weight: 500;
  line-height: 18px;
  letter-spacing: -0.28px;
  color: ${({ $active }) => ($active ? ACTIVE_TEXT : INACTIVE_TEXT)};
  text-align: center;
`;
