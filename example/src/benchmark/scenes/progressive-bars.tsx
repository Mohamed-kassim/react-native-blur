import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { ProgressiveBlurView } from '@sbaiahmed1/react-native-blur';

import { FeedList } from '../content';
import type { SceneProps } from '../scenes';

export default function ProgressiveBars({ params, running }: SceneProps) {
  // Repro: hide the top bar with display: none, then show it again.
  const [hidden, setHidden] = useState(false);
  return (
    <FeedList scrolling={running} images={params.images}>
      <Pressable
        testID="repro-toggle"
        onPress={() => setHidden((value) => !value)}
        style={styles.toggle}
      >
        <Text>{hidden ? 'Show top bar' : 'Hide top bar'}</Text>
      </Pressable>
      <ProgressiveBlurView
        blurType="light"
        blurAmount={params.amount}
        direction="blurredTopClearBottom"
        style={[styles.bar, styles.top, hidden && styles.hidden]}
      />
      <ProgressiveBlurView
        blurType="light"
        blurAmount={params.amount}
        direction="blurredBottomClearTop"
        style={[styles.bar, styles.bottom]}
      />
    </FeedList>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 120,
  },
  top: {
    top: 0,
  },
  hidden: {
    display: 'none',
  },
  toggle: {
    position: 'absolute',
    top: 300,
    left: 100,
    padding: 20,
    backgroundColor: '#FFFF00',
  },
  bottom: {
    bottom: 0,
  },
});
