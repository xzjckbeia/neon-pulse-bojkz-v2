export class LevelManager {
  currentLevel = 1;
  getLevelData(level: number) {
    return { type: 'survival', goal: 1000 };
  }
}
