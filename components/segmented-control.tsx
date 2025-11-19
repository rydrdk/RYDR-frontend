import React, { useEffect, useRef, useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Animated, LayoutChangeEvent } from 'react-native';

type Props = {
  values: string[];
  activeIndex: number;
  onChange: (index: number) => void;
  style?: any;
};

export default function SegmentedControl({ values, activeIndex, onChange, style }: Props) {
  const [containerWidth, setContainerWidth] = useState(0);
  const translateX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (containerWidth === 0) return;
    const segmentWidth = containerWidth / values.length;
    Animated.spring(translateX, {
      toValue: segmentWidth * activeIndex,
      useNativeDriver: true,
      speed: 20,
      bounciness: 6,
    }).start();
  }, [activeIndex, containerWidth, translateX, values.length]);

  function onLayout(e: LayoutChangeEvent) {
    setContainerWidth(e.nativeEvent.layout.width);
  }

  const segmentWidth = containerWidth ? containerWidth / values.length : 0;

  return (
    <View style={[styles.container, style]} onLayout={onLayout}>
      <View style={styles.row}>
        {values.map((v, i) => (
          <TouchableOpacity
            key={v}
            style={styles.segment}
            activeOpacity={0.7}
            onPress={() => onChange(i)}
            accessibilityRole="tab"
            accessibilityState={{ selected: i === activeIndex }}
          >
            <Text style={[styles.label, i === activeIndex ? styles.labelActive : undefined]}>{v}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {containerWidth > 0 && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.underline,
            { width: segmentWidth - 8, transform: [{ translateX: Animated.add(translateX, new Animated.Value(4)) }] },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', alignItems: 'center' },
  row: { flexDirection: 'row', width: '100%' },
  segment: { flex: 1, paddingVertical: 10, alignItems: 'center' },
  label: { color: '#222', fontWeight: '600' },
  labelActive: { color: '#fff' },
  underline: {
    height: 36,
    position: 'absolute',
    top: 6,
    left: 0,
    borderRadius: 12,
    backgroundColor: '#ff914d',
  },
});
