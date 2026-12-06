import { track, type AnalyticsProps } from "@vercel/analytics";

const listenerHost = "listen.slughouse.com";

export const beforeSendAnalytics: NonNullable<AnalyticsProps["beforeSend"]> = (event) => {
  const url = new URL(event.url);
  if (url.hostname !== listenerHost) return null;

  url.search = "";
  url.hash = "";
  return { ...event, url: url.toString() };
};

export function trackRecordedPlay(trackId: string) {
  if (window.location.hostname !== listenerHost) return;

  try {
    track("Track Play", { track_id: trackId });
  } catch (error) {
    console.warn("Could not send play analytics", error);
  }
}
