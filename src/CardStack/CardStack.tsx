import React from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import { CARD_STACK_TOKENS as T } from './constants';
import { useSwipeGesture } from './useSwipeGesture';
import { BehindCard } from './BehindCard';
import { CardStackDots } from './CardStackDots';
import type { CardStackProps } from './types';

export function CardStack<Item>({
  data,
  activeIndex,
  onSwipeRelease,
  onSwiped,
  showDots = false,
  dotsActiveIndex,
  dotsPosition = 'bottom',
  onDotPress,
  dotsStyle,
  renderCard,
  keyExtractor,
  maxVisible = T.maxVisible,
  swipeThreshold = T.swipeThreshold,
  swipeVelocity = T.swipeVelocity,
  swipeCommitDuration = T.swipeCommitDuration,
  style,
  cardStyle,
}: CardStackProps<Item>) {
  const canCommitSwipe = data.length > 1;
  const { pan, topStyle, progress } = useSwipeGesture({
    activeIndex,
    swipeThreshold,
    swipeVelocity,
    swipeCommitDuration,
    maxVisible,
    canCommitSwipe,
    onSwipeRelease,
    onSwiped,
  });

  if (data.length === 0) return null;

  const count = Math.min(maxVisible, data.length);
  const cards: React.ReactNode[] = [];
  const dotsIndex = dotsActiveIndex ?? activeIndex;
  const flatCardStyle = cardStyle
    ? StyleSheet.flatten([styles.card, cardStyle])
    : styles.card;

  for (let i = count - 1; i >= 0; i--) {
    const di = (activeIndex + i) % data.length;
    const item = data[di];
    const key = keyExtractor(item, di);

    if (i === 0) {
      cards.push(
        <GestureDetector key={`top-${key}`} gesture={pan}>
          <Animated.View style={[flatCardStyle, topStyle]}>
            {renderCard(item, { index: di })}
          </Animated.View>
        </GestureDetector>
      );
    } else {
      cards.push(
        <BehindCard
          key={`bg-${key}-${i}`}
          position={i}
          progress={progress}
          maxVisible={maxVisible}
          style={flatCardStyle}
        >
          {renderCard(item, { index: di })}
        </BehindCard>
      );
    }
  }

  const dots = showDots && onDotPress ? (
    <CardStackDots
      count={data.length}
      activeIndex={dotsIndex}
      onDotPress={onDotPress}
      position={dotsPosition}
      style={dotsStyle}
    />
  ) : null;

  const isVerticalDots = dotsPosition === 'left' || dotsPosition === 'right';

  return (
    <View style={[styles.stack, style]}>
      {dots && !isVerticalDots && dotsPosition === 'top' && (
        <View style={[styles.dotsSlot, styles.dotsTop]}>{dots}</View>
      )}

      <View style={isVerticalDots ? styles.contentRow : styles.contentColumn}>
        {dots && isVerticalDots && dotsPosition === 'left' && (
          <View style={[styles.dotsSlot, styles.dotsLeft]}>{dots}</View>
        )}

        <View style={styles.cardsViewport}>{cards}</View>

        {dots && isVerticalDots && dotsPosition === 'right' && (
          <View style={[styles.dotsSlot, styles.dotsRight]}>{dots}</View>
        )}
      </View>

      {dots && !isVerticalDots && dotsPosition === 'bottom' && (
        <View style={[styles.dotsSlot, styles.dotsBottom]}>{dots}</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    flex: 1,
  },
  contentColumn: {
    flex: 1,
  },
  contentRow: {
    flex: 1,
    flexDirection: 'row',
  },
  cardsViewport: {
    flex: 1,
    position: 'relative',
  },
  dotsSlot: {
    zIndex: T.maxVisible + 1,
  },
  dotsTop: {
    marginBottom: 8,
    alignItems: 'center',
  },
  dotsBottom: {
    marginTop: 8,
    alignItems: 'center',
  },
  dotsLeft: {
    justifyContent: 'center',
  },
  dotsRight: {
    justifyContent: 'center',
  },
  card: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: T.cardHorizontalInset,
    right: T.cardHorizontalInset,
  },
});
