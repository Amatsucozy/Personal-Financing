import { openDB } from 'idb';

const DB_NAME = 'finance-tracker-db';
const DB_VERSION = 2;
const STORE_NAME = 'transactions';

export const initDB = async () => {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
        store.createIndex('date', 'date');
        store.createIndex('type', 'type');
        store.createIndex('category', 'category');
        store.createIndex('userId', 'userId');
      } else {
        // Upgrade logic for existing stores
        const store = db.transaction.objectStore(STORE_NAME);
        if (!store.indexNames.contains('userId')) {
            store.createIndex('userId', 'userId');
        }
      }
    },
  });
};

export const dbService = {
  async getAllTransactions() {
    const db = await initDB();
    return db.getAll(STORE_NAME);
  },

  async getTransactionsByUserId(userId) {
    const db = await initDB();
    return db.getAllFromIndex(STORE_NAME, 'userId', userId);
  },

  async addTransaction(transaction) {
    const db = await initDB();
    return db.add(STORE_NAME, transaction);
  },

  async updateTransaction(transaction) {
    const db = await initDB();
    return db.put(STORE_NAME, transaction);
  },

  async deleteTransaction(id) {
    const db = await initDB();
    return db.delete(STORE_NAME, id);
  },
};
