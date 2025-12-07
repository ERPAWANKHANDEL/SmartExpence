/**
 * SQLite Database Schema
 * Defines tables for storing transactions, balances, and app metadata
 */

import SQLite from 'react-native-sqlite-storage';

export const DATABASE_NAME = 'smartExpenseTracker.db';

// Enable debug mode for development
SQLite.DEBUG(true);

// Enable promise support
SQLite.enablePromise(true);

export const TABLES = {
  TRANSACTIONS: 'transactions',
  BANK_BALANCES: 'bank_balances',
  CATEGORIES: 'categories',
  SMS_PROCESSED: 'sms_processed',
  APP_METADATA: 'app_metadata',
};

/**
 * Initialize database and create tables
 */
export async function initializeDatabase(): Promise<SQLite.Database> {
  try {
    const db = await SQLite.openDatabase({
      name: DATABASE_NAME,
      location: 'default',
    });

    await createTables(db);
    await insertDefaultCategories(db);

    console.log('Database initialized successfully');
    return db;
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
}

/**
 * Create all tables
 */
async function createTables(db: SQLite.Database): Promise<void> {
  try {
    // Transactions table
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS ${TABLES.TRANSACTIONS} (
        id TEXT PRIMARY KEY,
        amount REAL NOT NULL,
        type TEXT NOT NULL CHECK(type IN ('debit', 'credit')),
        date DATETIME NOT NULL,
        bankName TEXT NOT NULL,
        description TEXT NOT NULL,
        category TEXT,
        smsId TEXT,
        notes TEXT,
        isManual INTEGER NOT NULL DEFAULT 0,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Bank Balances table
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS ${TABLES.BANK_BALANCES} (
        id TEXT PRIMARY KEY,
        bankName TEXT NOT NULL UNIQUE,
        balance REAL NOT NULL,
        lastUpdated DATETIME NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Categories table
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS ${TABLES.CATEGORIES} (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL UNIQUE,
        icon TEXT NOT NULL,
        color TEXT NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // SMS Processed table (to avoid processing same SMS twice)
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS ${TABLES.SMS_PROCESSED} (
        id TEXT PRIMARY KEY,
        smsId TEXT NOT NULL UNIQUE,
        transactionId TEXT NOT NULL,
        processedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (transactionId) REFERENCES ${TABLES.TRANSACTIONS}(id)
      );
    `);

    // App Metadata table
    await db.executeSql(`
      CREATE TABLE IF NOT EXISTS ${TABLES.APP_METADATA} (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create indexes for better query performance
    await db.executeSql(
      `CREATE INDEX IF NOT EXISTS idx_transactions_date ON ${TABLES.TRANSACTIONS}(date);`,
    );
    await db.executeSql(
      `CREATE INDEX IF NOT EXISTS idx_transactions_category ON ${TABLES.TRANSACTIONS}(category);`,
    );
    await db.executeSql(
      `CREATE INDEX IF NOT EXISTS idx_transactions_bankName ON ${TABLES.TRANSACTIONS}(bankName);`,
    );

    console.log('Tables created successfully');
  } catch (error) {
    console.error('Error creating tables:', error);
    throw error;
  }
}

/**
 * Insert default categories
 */
async function insertDefaultCategories(
  db: SQLite.Database,
): Promise<void> {
  try {
    const categories = [
      {
        id: 'cat_food',
        name: 'Food',
        icon: '🍔',
        color: '#F97316',
      },
      {
        id: 'cat_transport',
        name: 'Transport',
        icon: '🚗',
        color: '#06B6D4',
      },
      {
        id: 'cat_entertainment',
        name: 'Entertainment',
        icon: '🎬',
        color: '#EC4899',
      },
      {
        id: 'cat_shopping',
        name: 'Shopping',
        icon: '🛍️',
        color: '#8B5CF6',
      },
      {
        id: 'cat_bills',
        name: 'Bills',
        icon: '📄',
        color: '#6366F1',
      },
      {
        id: 'cat_healthcare',
        name: 'Healthcare',
        icon: '⚕️',
        color: '#EF4444',
      },
      {
        id: 'cat_education',
        name: 'Education',
        icon: '📚',
        color: '#3B82F6',
      },
      {
        id: 'cat_savings',
        name: 'Savings',
        icon: '💰',
        color: '#10B981',
      },
      {
        id: 'cat_other',
        name: 'Other',
        icon: '📌',
        color: '#6B7280',
      },
    ];

    for (const category of categories) {
      await db.executeSql(
        `INSERT OR IGNORE INTO ${TABLES.CATEGORIES} (id, name, icon, color) VALUES (?, ?, ?, ?)`,
        [category.id, category.name, category.icon, category.color],
      );
    }

    console.log('Default categories inserted');
  } catch (error) {
    console.error('Error inserting default categories:', error);
  }
}

/**
 * Close database connection
 */
export async function closeDatabase(
  db: SQLite.Database,
): Promise<void> {
  try {
    await db.close();
    console.log('Database closed');
  } catch (error) {
    console.error('Error closing database:', error);
  }
}

/**
 * Reset database (for development/testing)
 */
export async function resetDatabase(
  db: SQLite.Database,
): Promise<void> {
  try {
    for (const table of Object.values(TABLES)) {
      await db.executeSql(`DROP TABLE IF EXISTS ${table}`);
    }

    await createTables(db);
    console.log('Database reset successfully');
  } catch (error) {
    console.error('Error resetting database:', error);
    throw error;
  }
}
