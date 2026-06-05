import { useEffect, useState } from 'react';
import {
  BannerAd,
  BannerAdSize,
  InterstitialAd,
  AdEventType,
  RewardedAd,
  RewardedAdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';

export const AD_UNITS = {
  BANNER: 'ca-app-pub-6718038985057828/5364644957',
  INTERSTITIAL: 'ca-app-pub-6718038985057828/4460277306',
  REWARDED: 'ca-app-pub-6718038985057828/7252441697',
};

export function useInterstitialAd() {
  const [loaded, setLoaded] = useState(false);
  const interstitial = InterstitialAd.createForAdRequest(AD_UNITS.INTERSTITIAL, {
    requestNonPersonalizedAdsOnly: false,
  });

  useEffect(() => {
    const unsubscribeLoaded = interstitial.addAdEventListener(AdEventType.LOADED, () => {
      setLoaded(true);
    });
    const unsubscribeClosed = interstitial.addAdEventListener(AdEventType.CLOSED, () => {
      setLoaded(false);
      interstitial.load();
    });
    interstitial.load();
    return () => {
      unsubscribeLoaded();
      unsubscribeClosed();
    };
  }, []);

  const showAd = () => {
    if (loaded) interstitial.show();
  };

  return { loaded, showAd };
}

export function useRewardedAd() {
  const [loaded, setLoaded] = useState(false);
  const rewarded = RewardedAd.createForAdRequest(AD_UNITS.REWARDED, {
    requestNonPersonalizedAdsOnly: false,
  });

  useEffect(() => {
    const unsubscribeLoaded = rewarded.addAdEventListener(RewardedAdEventType.LOADED, () => {
      setLoaded(true);
    });
    rewarded.load();
    return () => {
      unsubscribeLoaded();
    };
  }, []);

  const showAd = (onEarned?: () => void) => {
    if (loaded) {
      rewarded.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => {
        onEarned?.();
      });
      rewarded.show();
    }
  };

  return { loaded, showAd };
}
