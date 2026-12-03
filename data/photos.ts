/**
 * AUTHORISED PHOTOGRAPHS
 * ---------------------------------------------------------------------------
 * Photos supplied by Ejaz Hussain Falconry for use on this website.
 * Files live in assets/photos/ (cropped, resized, location metadata removed).
 * Alt text and captions are translated in locales/en.ts and locales/ar.ts
 * under `photos.<key>`.
 *
 * To replace a photo: overwrite the file in assets/photos/ with the same name
 * (keep a similar shape), or import a new file below.
 */
import ejazWhiteFalcon from "@/assets/photos/ejaz-white-falcon.jpg";
import ejazFalconEmbrace from "@/assets/photos/ejaz-falcon-embrace.jpg";
import ejazFalconEvent from "@/assets/photos/ejaz-falcon-event.jpg";
import falconTrackingTransmitter from "@/assets/photos/falcon-tracking-transmitter.jpg";
import falconTransmitterProfile from "@/assets/photos/falcon-transmitter-profile.jpg";
import falconDesertSky from "@/assets/photos/falcon-desert-sky.jpg";
import falconBathing from "@/assets/photos/falcon-bathing.jpg";

export const photos = {
  ejazWhiteFalcon,
  ejazFalconEmbrace,
  ejazFalconEvent,
  falconTrackingTransmitter,
  falconTransmitterProfile,
  falconDesertSky,
  falconBathing,
};

export type PhotoKey = keyof typeof photos;
