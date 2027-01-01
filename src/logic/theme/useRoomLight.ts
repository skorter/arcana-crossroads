import { useEffect, useState } from "react";

import { androidLightSensor } from "@/services/androidLightSensor";

// The light in the room in lux, or null if the phone can't measure it.
export function useRoomLight() {
  const [lux, setLux] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    let stop = () => {};

    androidLightSensor
      .isAvailable()
      .then((available) => {
        if (active && available) stop = androidLightSensor.listen(setLux);
      })
      .catch(() => setLux(null));

    return () => {
      active = false;
      stop();
    };
  }, []);

  return lux;
}
