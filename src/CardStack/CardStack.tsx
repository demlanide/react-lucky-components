import React, { useImperativeHandle, forwardRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import { CARD_STACK_TOKENS as T } from './constants';
import { useSwipeGesture } from './useSwipeGesture';
import { StackCard } from './StackCard';
import { CardStackDots } from './CardStackDots';
import type { CardStackProps, CardStackRef } from './types';

function CardStackInner<Item>(
  {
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
  }: CardStackProps<Item>,
  ref: React.Ref<CardStackRef>
) {
  const canCommitSwipe = data.length > 1;
  const {
    pan,
    tx,
    ty,
    progress,
    activeIndexSv,
    flyingIndex,
    flyTx,
    flyTy,
    triggerSwipe,
    resetSwipe,
  } = useSwipeGesture({
    activeIndex,
    dataLength: data.length,
    swipeThreshold,
    swipeVelocity,
    swipeCommitDuration,
    canCommitSwipe,
    onSwipeRelease,
    onSwiped,
  });

  useImperativeHandle(ref, () => ({ swipe: triggerSwipe, reset: resetSwipe }), [triggerSwipe, resetSwipe]);

  if (data.length === 0) return null;

  const cards: React.ReactNode[] = [];
  const dotsIndex = dotsActiveIndex ?? activeIndex;
  const flatCardStyle = cardStyle
    ? StyleSheet.flatten([styles.card, cardStyle])
    : styles.card;

  for (let di = 0; di < data.length; di++) {
    const item = data[di];
    const key = keyExtractor(item, di);
    // React's view of the top card — used only for pointerEvents. Visual
    // position derives from activeIndexSv inside the card's worklet, so a
    // committed swipe restyles all cards atomically on the UI thread instead
    // of waiting for this component to re-render.
    const isTop = (di - activeIndex + data.length) % data.length === 0;

    cards.push(
      <StackCard
        key={key}
        index={di}
        dataLength={data.length}
        isTop={isTop}
        activeIndexSv={activeIndexSv}
        flyingIndex={flyingIndex}
        flyTx={flyTx}
        flyTy={flyTy}
        tx={tx}
        ty={ty}
        progress={progress}
        maxVisible={maxVisible}
        style={flatCardStyle}
      >
        {renderCard(item, { index: di })}
      </StackCard>
    );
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

        {/* ONE detector for the whole stack: the pan is index-agnostic (the
            top card is resolved via activeIndexSv inside the worklets), and
            per-card detectors that pass a shared gesture instance around
            break the handler on backward index jumps (wrap-around / dot
            press back) — attach-before-detach drops the fresh handlerTag. */}
        <GestureDetector gesture={pan}>
          <View style={styles.cardsViewport}>{cards}</View>
        </GestureDetector>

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

export const CardStack = forwardRef(CardStackInner) as <Item>(
  props: CardStackProps<Item> & { ref?: React.Ref<CardStackRef> }
) => React.ReactElement | null;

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
    paddingHorizontal: T.cardHorizontalInset,
  },
  dotsBottom: {
    marginTop: 8,
    alignItems: 'center',
    paddingHorizontal: T.cardHorizontalInset,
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
