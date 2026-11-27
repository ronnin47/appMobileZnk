
import React, { useEffect, useState } from "react";
import { View, TouchableOpacity, Vibration } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  Easing,
  cancelAnimation,
} from "react-native-reanimated";
import { useAudioPlayer } from "expo-audio";

const COLUMNS = 6;
const ROWS = 2;
const FRAMES = 12;

const FRAME_WIDTH = 110;
const FRAME_HEIGHT = 190;
const CROP_BOTTOM = 25;

export const Animaciones = ({ scaleSize = 0.5 }) => {
  const frame = useSharedValue(0);

  const [duration, setDuration] = useState(800);
  const [flip, setFlip] = useState(false);

  const player = useAudioPlayer(
    require("../assets/nakaSound.mp3"),
    { volume: 0.1 }
  );

  const reproducirSonidoSeleccion = async () => {
    try {
      await player.seekTo(0);
      player.play();
    } catch (error) {
      console.log("Error reproduciendo sonido:", error);
    }
  };

  const startAnimation = () => {
    cancelAnimation(frame);

    const current = frame.value % FRAMES;

    frame.value = current;

    frame.value = withRepeat(
      withTiming(FRAMES + current, {
        duration: duration,
        easing: Easing.steps(FRAMES),
      }),
      -1,
      false
    );
  };

  useEffect(() => {
    startAnimation();
  }, [duration]);

  const handlePress = () => {
    Vibration.vibrate(120);

    reproducirSonidoSeleccion();

    setFlip((prev) => !prev);

    setDuration(250);

    setTimeout(() => {
      setDuration(800);
    }, 1500);
  };

  const animatedStyle = useAnimatedStyle(() => {
    const f = Math.floor(frame.value % FRAMES);

    const col = f % COLUMNS;
    const row = Math.floor(f / COLUMNS);

    return {
      transform: [
        { translateX: -col * FRAME_WIDTH },
        { translateY: -row * FRAME_HEIGHT },
      ],
    };
  });

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
      <View
        style={{
          width: FRAME_WIDTH,
          height: FRAME_HEIGHT - CROP_BOTTOM,
          overflow: "hidden",
          transform: [
            { scale: scaleSize },
            { scaleX: flip ? -1 : 1 },
          ],
        }}
      >
        <Animated.Image
          source={require("../assets/naka.png")}
          style={[
            {
              width: FRAME_WIDTH * COLUMNS,
              height: FRAME_HEIGHT * ROWS,
            },
            animatedStyle,
          ]}
          resizeMode="cover"
        />
      </View>
    </TouchableOpacity>
  );
};
