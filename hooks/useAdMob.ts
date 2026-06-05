export function useInterstitialAd() {
  return {
    loaded: false,
    showAd: () => {},
  };
}

export function useRewardedAd() {
  return {
    loaded: false,
    showAd: (onEarned?: () => void) => {
      onEarned?.();
    },
  };
}
