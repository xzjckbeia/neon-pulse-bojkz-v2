export class AbilityManager {
  dashLevel = 1;
  shieldLevel = 1;
  activeSkills: string[] = [];
  upgradeDash() { if (this.dashLevel < 5) this.dashLevel++; }
  upgradeShield() { if (this.shieldLevel < 5) this.shieldLevel++; }
}
