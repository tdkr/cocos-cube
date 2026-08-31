/*uuid:4babe869-b8eb-4ba6-b6ba-addcb3a135f8,compressedUuid:4babehpuOtLpra6rdyzoTX4*/
import { parseLevelData } from "./LevelDataParser";
/*generateKey:*/
export class LevelManager {
    currentLevelData = null;
    deps;
    constructor(e) {
        this.currentLevelData = null;
        this.deps = e;
    }
    get levelData() {
        return this.currentLevelData;
    }
    createLevel(e?) {
        void 0 === e && (e = this.deps.saveService.getState().levelIndex);
        this.clearCurrentLevel();
        var t = parseLevelData(this.deps.levelJsonProvider(e));
        this.currentLevelData = t;
        this.deps.objectManager.initialize(t);
        this.deps.dockManager.initialize(t.dockCount);
        this.deps.placeableManager.initialize(t.blasterData);
        this.deps.levelStateManager.initialize(this.deps.objectManager.remainingTargetableCount);
        return t;
    }
    retryLevel() {
        return this.createLevel(this.deps.saveService.getState().levelIndex);
    }
    completeLevel() {
        return !!this.deps.levelStateManager.isWin && (this.deps.saveService.setLastResult('win'), !0);
    }
    nextLevel() {
        var e = this.deps.saveService.getState().levelIndex + 1;
        this.deps.saveService.setLevelIndex(e);
        return this.createLevel(e);
    }
    clearCurrentLevel() {
        this.deps.objectManager.clear();
        this.deps.placeableManager.clear();
        this.deps.dockManager.clear();
        this.deps.levelStateManager.reset();
        this.currentLevelData = null;
    }
}
