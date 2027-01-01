export class StoreInterface {
  
  async incr(_key, _ttlMs) {
    throw new Error('incr() must be implemented');
  }
  
  async get(_key) {
    throw new Error('get() must be implemented');
  }
  
  async getJson(_key) {
    throw new Error('getJson() must be implemented');
  }
  
  async setJson(_key, _value, _ttlMs) {
    throw new Error('setJson() must be implemented');
  }
  
  async getLog(_key) {
    throw new Error('getLog() must be implemented');
  }
  
  async setLog(_key, _entries, _ttlMs) {
    throw new Error('setLog() must be implemented');
  }
  async close() {}
}

export default StoreInterface;