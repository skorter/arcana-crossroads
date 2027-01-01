// What the app needs from a light sensor. The rest of the app only knows this.
export type LightSource = {
  isAvailable: () => Promise<boolean>;
  // Calls onChange with the room light in lux. Returns a function that stops it.
  listen: (onChange: (lux: number) => void) => () => void;
};
