export const features = {
  AI_CHAT: false,
  COMMUNITY: false,
  PLACEMENTS: false,

  // Example future features
  DARK_MODE_TOGGLE: true,
  SEARCH_V2: false,
  RESOURCES_PREVIEW: true,
} as const;

export type FeatureKey = keyof typeof features;

export const isFeatureEnabled = (key: FeatureKey): boolean => {
  return features[key];
};
