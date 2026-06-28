# Mobile UX Vocabulary

Personal glossary of UX/UI design terms relevant to the components in this library.

---

## Scrolling Page Indicator / Windowed Pagination Dots

A pagination dot row with a fixed visible window. When the total page count exceeds what fits, the strip of dots slides under a clipped viewport so the active dot stays near the center. Edge dots shrink and fade (typically scale 0.3–0.5 on the dot at the very edge, ~0.75 one slot in) to signal that more pages exist beyond. Popularized by Instagram and TikTok photo carousels.

**Key parameters:** window size (how many dots visible), center band (how close to center the active dot is held — usually `floor((window-1)/2)`), edge fade depth (how many slots from the edge get shrunk).

**In this library:** `CardStackDots` (auto-windows when `count` exceeds what fits inside the available width, capped to card horizontal inset). Implemented with a translated strip clipped by an `overflow: 'hidden'` viewport; per-dot scale computed in a Reanimated worklet from distance to the window edge, gated by `leftFade`/`rightFade` factors so dots only shrink when there's actual overflow on that side.

---

## Fading Edge / Edge Fade

A gradient overlay at the top, bottom, or sides of a scrollable container that fades content out as it approaches the edge. Signals that more content exists beyond the visible boundary. Android has this built-in via `fadingEdgeLength` on ScrollView; iOS has no native equivalent — you build it yourself with gradient masks.

**In this library:** `DimmedScrollView` (wraps a ScrollView with fading edges), `FadingEdge` (standalone gradient overlay you can position over any scrollable).

---

## Scroll Affordance

Any visual cue that tells the user "you can scroll here." Fading edges are one type. Others include: scrollbar indicators, partial item visibility at the edge ("peek"), overscroll bounce, and scroll shadows. The idea is that without an affordance, users may not realize content continues beyond the viewport.

---

## Overflow Indicator

A broader category that covers anything signaling content extends beyond a container boundary. Includes fading edges, scroll shadows, truncation ellipsis (`...`), "show more" buttons, and partially visible items. The term appears in design systems like Wikimedia Codex and Material Design.

---

## Tail Truncation / Ellipsize

Clipping text that overflows its container and appending an ellipsis (`…`) at the end (`ellipsizeMode="tail"`). A specific overflow indicator for single-line text.

**In this project / React Native:** only `<Text numberOfLines={1} ellipsizeMode="tail">` ellipsizes — a `<TextInput>` does NOT (it just clips, no `…`). The shared `Input` (`react-lucky-components`) therefore renders its value as a `<Text>` instead of a `TextInput` when it's read-only **and** given a line limit (`editable={false}` + `numberOfLines`); pair it with `inputStyle={{ paddingRight }}` to keep the tail clear of a `rightIcon`. Used for the GroupSettings currency row.

---

## Scroll Shadow

A cousin of the fading edge. Instead of a color-to-transparent gradient, it renders a shadow or elevation effect at the container edge. Common in Material Design (Android). Functionally the same purpose — hinting at scrollable overflow — but with a different visual treatment.

---

## Content Masking / Gradient Mask

The rendering technique behind fading edges. You apply a gradient that transitions from opaque to transparent at the container edge, "masking" the content beneath it. In React Native this is done with SVG `LinearGradient` overlays. On the web, `mask-image: linear-gradient(...)` achieves the same effect in CSS.

---

## Scroll Fading

**Not the same as "fading edge."** Scroll fading (per Nielsen Norman Group) means page elements that fade in or out as the user scrolls to certain positions — a scroll-triggered animation. It does not affect the scroll rate or direction, it just triggers visual transitions at specific scroll offsets. Example: a section title that fades in as you scroll past it.

---

## Scrolljacking

Overriding the operating system's native scroll behavior — changing speed, direction, or snapping behavior. NN/g considers this a generally bad UX pattern because users expect scroll to behave consistently with the rest of their device. Disabling scroll on an inner container to let the outer one scroll ("canScroll blocker") edges into this territory.

---

## Nested Scrolling / Scroll Handoff

When a scrollable area lives inside another scrollable area (same direction). The gesture system must decide which container "owns" the scroll gesture at any given moment. On iOS, this is handled relatively well by default. On Android, the parent ScrollView tends to grab the gesture first, often preventing the inner one from scrolling. React Native requires `nestedScrollEnabled` on Android to help, but even then behavior can be unreliable.

**Best practice:** Avoid same-direction nested scrolling when possible. Use a single scroll container (FlatList with ListHeaderComponent, SectionList, etc.) and overlay visual treatments (like FadingEdge) on top of it.

---

## Scroll Locking

Temporarily disabling scroll on one container so another can handle the gesture. Used as a workaround for nested scrolling conflicts — e.g., locking the outer scroll while the user interacts with an inner carousel, then unlocking when they swipe vertically. Fragile and platform-dependent.

---

## Collapsible / Sticky Header

A header area that collapses (shrinks or scrolls away) as the user scrolls down, with certain elements "sticking" at the top of the screen once they reach it. Common in mobile apps for maximizing content area while keeping key navigation accessible. In React Native, typically implemented with a single FlatList/ScrollView whose `onScroll` drives `Animated.Value` transforms for the header elements.

**In this project:** The GroupDetail screen uses this pattern — the figurine and title collapse while the members row and "Add expense" button stick at the top.

---

## Virtualization / Windowing

Rendering only the items currently visible on screen (plus a small buffer), rather than the entire list. FlatList and SectionList in React Native do this automatically. This is why nesting a FlatList inside a ScrollView breaks — the ScrollView renders all children at once, defeating the virtualization. React Native warns: "VirtualizedLists should never be nested inside plain ScrollViews with the same orientation."

---

## Swipe-to-Reply

A horizontal swipe gesture on a message/card that "quotes" it as the reference for the next input — pioneered by Telegram (swipe a message right → a reply arrow reveals, the message snaps back, and a compact quote-chip appears above the composer). The item is never displaced permanently; it springs back and the reference lives in a preview chip you can dismiss.

**React Native notes:** `Gesture.Pan()` from react-native-gesture-handler with `activeOffsetX` (catch only the swipe direction) + `failOffsetY` (so vertical list scrolling still wins); a Reanimated shared `translateX` drives the card transform and an interpolated opacity/scale on the revealed icon; trigger past a threshold fires a haptic + sets reply state via `scheduleOnRN` (Reanimated v4 — `runOnJS` is deprecated). Spring back with `withSpring` on release.

**In this project:** Chat expense cards (`Chat/screen.tsx`, `SwipeToReply`) — swiping a PENDING `create_expenses` card right picks it as the refinement target. The card's `ref` is sent to the API as `context.focusRef`, which appends a "the user is replying specifically to ref=X" line to the active-drafts prompt so the model edits that one draft instead of guessing among several.

---

## Toast / Snackbar

A transient, self-dismissing notification — usually a compact pill or bar — that confirms an outcome without blocking interaction. Distinct from a modal/confirmation sheet (which demands a decision) and from a persistent banner. A countdown progress bar often visualizes the auto-dismiss timer.

**React Native notes:** Auto-dismiss best driven by a single Reanimated timing (`withTiming(0, { duration, easing: linear })` on a shared `progress`) so the visible progress bar and the dismissal stay in sync — completion callback fires the exit via `scheduleOnRN`/`runOnJS`. Enter/exit as `translateY` + `opacity` on a `styled(Animated.View)`; measure height with `onLayout` to compute a full slide-off offset. Animate bar width as a `%` string in the worklet, clipped by an `overflow: hidden` track.

**In this project:** `share-app/mobile/src/components/Toast` (in the app, not this package). Two variants — `check` (green) / `error` (orange) — black pill, 5s timer, slide-up dismiss. First used on FriendsScreen for the post-phone-verification contacts-sync result (access denied → error; granted-but-no-friends → check), replacing a ConfirmationSheet. NB: the existing `Alert`/`LightbulbAlert` are a different thing (light info/promo cards), despite the Figma node being named "Alert".

---

## Avatar Stack (overlapping)

A compact cluster of circular avatars that overlap horizontally (each shifted left by a negative margin so only a sliver of the one behind shows), used to represent "a group of people" in a single tight footprint. The featured member is painted on top by giving earlier siblings a higher `zIndex` (descending with index).

**React Native notes:** overlap via per-item `marginRight: -OVERLAP` (last item 0); `zIndex: count - index` so the first (featured) avatar wins the paint order. Each avatar gets a white border ring so overlaps read as separated.

**In this project:** `MemberDebtCard` (GroupDetail) — when smart debt is ON, the members row collapses to one card whose stack shows the other active members with the largest-net counterparty in front. See [[smart-debt-membersrow]].

---

## Consolidated Debt Card

A single horizontal card that summarizes "who you settle with" instead of listing every member: avatar(s) + a primary counterparty's name + one directional balance badge ("Вам должны X" / "Вы должны X") + a trailing chevron. Replaces a per-member carousel when the relationship can be reduced to one headline (two-person group, or simplified/smart-debt mode).

**In this project:** `MemberDebtCard` — used for the two-person and smart-debt-ON states of the GroupDetail members row.

---

## Balance Legend / Color Key

A small inline key (colored dot + label pills) that decodes the color coding of nearby badges — here green dot = "they owe you", blue dot = "you owe" — so amount-only badges stay readable. Sits directly under the data it explains; often carries an info affordance.

**In this project:** `BalanceLegend` — shown under the avatar carousel only in the direct (smart-debt-off) members-row state, where per-member badges show amounts without direction words.

---

## Error Boundary / Graceful Degradation

A component that catches a JavaScript error thrown during rendering of its child tree and shows a fallback UI instead of letting the error propagate and unmount the whole React tree. Without one, an uncaught render error in dev shows the RedBox and in production crashes to a blank/white screen. "Graceful degradation" is the broader principle: a localized failure should shrink to a recoverable placeholder, not take down the app.

**React Native notes:** Must be a class component — there is no Hook for `getDerivedStateFromError` / `componentDidCatch`. Only catches errors during render/lifecycle/constructors of descendants, NOT async code, event handlers, or the boundary's own render. To recover, you clear the boundary's error state (a "Try again" reset) or remount it. React Navigation 7's `screenLayout` prop wraps every screen in a navigator with one declaration, making it the natural seam for per-screen boundaries.

**Fallback UI:** the placeholder a boundary renders once it has caught an error — typically a glyph + apology message + recovery actions ("Try again" to reset, "Go back" to escape a persistently-broken screen). Show raw error text only in `__DEV__`.

**In this project:** `ErrorBoundary` (headless), `ErrorState` (branded fallback, mirrors `OfflineState`), `ScreenErrorBoundary`, and `screenErrorBoundaryLayout` (drop-in `screenLayout` value). Layered: an app-root boundary in `App.tsx` + per-screen boundaries on every stack navigator. Reports caught errors to Sentry.

---

## Delayed Loader / Spinner Debounce

A loading indicator that is held back for a short grace period (≈300–500ms) after loading starts, so a fast fetch resolves before the spinner ever appears. Prevents the jarring flash-of-loader when data arrives almost instantly; only genuinely slow loads ever show the indicator. The flag resets the instant loading ends, so it never lingers.

**React Native notes:** Implemented with a `setTimeout` that sets a boolean true after the delay and a cleanup that clears it on unmount or when loading flips false. Gate the loader render on this flag instead of the raw `isLoading`.

**In this project:** `useDelayedFlag(active, delayMs = 500)` hook (`src/hooks/useDelayedFlag.ts`). First use: GroupSettings screen — `SectionLoader` only renders once the group fetch has lasted past 1s.
