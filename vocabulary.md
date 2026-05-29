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
