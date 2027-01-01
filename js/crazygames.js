// CrazyGames SDK v3 Integration (gracefully degrades outside CrazyGames portal)
(function () {
  let sdkReady = false;
  let initPromise = null;

  function hasSDK() {
    return typeof window.CrazyGames !== 'undefined' && window.CrazyGames && window.CrazyGames.SDK;
  }

  async function init() {
    if (sdkReady) return true;
    if (initPromise) return initPromise;
    if (!hasSDK()) return false;

    initPromise = (async () => {
      try {
        await window.CrazyGames.SDK.init();
        sdkReady = true;
        return true;
      } catch (err) {
        console.warn('CrazyGames SDK init fallback:', err);
        return false;
      }
    })();
    return initPromise;
  }

  function gameplayStart() {
    if (!sdkReady || !hasSDK() || !window.CrazyGames.SDK.game) return;
    try {
      window.CrazyGames.SDK.game.gameplayStart();
    } catch (_) {}
  }

  function gameplayStop() {
    if (!sdkReady || !hasSDK() || !window.CrazyGames.SDK.game) return;
    try {
      window.CrazyGames.SDK.game.gameplayStop();
    } catch (_) {}
  }

  function happytime() {
    if (!sdkReady || !hasSDK() || !window.CrazyGames.SDK.game) return;
    try {
      window.CrazyGames.SDK.game.happytime();
    } catch (_) {}
  }

  async function requestAd(type, onSuccess, onDoneOrFail) {
    const ready = await init();
    if (!ready || !hasSDK() || !window.CrazyGames.SDK.ad) {
      if (typeof onDoneOrFail === 'function') onDoneOrFail();
      return;
    }
    try {
      window.CrazyGames.SDK.ad.requestAd(type, {
        adStarted: () => {
          if (typeof window.onCrazyGamesAdState === 'function') window.onCrazyGamesAdState(true);
        },
        adFinished: () => {
          if (typeof window.onCrazyGamesAdState === 'function') window.onCrazyGamesAdState(false);
          if (typeof onSuccess === 'function') onSuccess();
        },
        adError: () => {
          if (typeof window.onCrazyGamesAdState === 'function') window.onCrazyGamesAdState(false);
          if (typeof onDoneOrFail === 'function') onDoneOrFail();
        }
      });
    } catch (_) {
      if (typeof window.onCrazyGamesAdState === 'function') window.onCrazyGamesAdState(false);
      if (typeof onDoneOrFail === 'function') onDoneOrFail();
    }
  }

  window.CG = {
    init,
    isReady: () => sdkReady,
    gameplayStart,
    gameplayStop,
    happytime,
    requestMidgame: (onDone) => requestAd('midgame', onDone, onDone),
    requestRewarded: (onReward, onFail) => requestAd('rewarded', onReward, onFail)
  };

  init();
  window.addEventListener('load', init);
})();
