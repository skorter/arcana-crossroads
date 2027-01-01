import { LightSensor } from "expo-sensors";

import type { LightSource } from "./lightSource";

// The light sensor at the front of an Android phone.
export const androidLightSensor: LightSource = {
  isAvailable: () => LightSensor.isAvailableAsync(),

  listen: (onChange) => {
    LightSensor.setUpdateInterval(500); // twice a second is enough
    const subscription = LightSensor.addListener(({ illuminance }) =>
      onChange(illuminance),
    );
    return () => subscription.remove();
  },
};
