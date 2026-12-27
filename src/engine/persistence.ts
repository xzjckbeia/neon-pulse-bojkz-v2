export const Persistence = {
  load() {
    return JSON.parse(localStorage.getItem('neonPulseSave') || '{"level":1,"money":0,"upgrades":{"dash":1,"shield":1},"unlocked":[]}');
  },
  save(data: any) {
    localStorage.setItem('neonPulseSave', JSON.stringify(data));
  },
  export() {
    return localStorage.getItem('neonPulseSave');
  },
  import(json: string) {
    localStorage.setItem('neonPulseSave', json);
  },
  reset() {
    localStorage.removeItem('neonPulseSave');
  }
};
