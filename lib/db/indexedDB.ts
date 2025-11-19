// Purpose: Initialize and manage IndexedDB connection
// Single source of truth for database operations

import { openDB, DBSchema, IDBPDatabase } from 'idb'

// Database configuration
const DB_NAME = 'GlobalBushTravelDB'
const DB_VERSION = 1
const STORE_NAME = 'globalbushCache'
// Prefix to namespace all keys stored in IndexedDB for this app
export const CACHE_KEY_PREFIX = 'gbt_v1:'

// Internal helper to ensure all keys are consistently prefixed
function prefixKey(key: string): string {
  return `${CACHE_KEY_PREFIX}${key}`
}

// Environment guard: IndexedDB is only available in the browser
function hasIndexedDB(): boolean {
  return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined'
}

// Database schema interface
interface TravelDBSchema extends DBSchema {
  globalbushCache: {
    key: string
    value: CachedData<any>
    indexes: {
      'by-expiry': number
      'by-version': string
    }
  }
}

// Generic cached data wrapper
interface CachedData<T> {
  key: string
  data: T
  timestamp: number
  expiresAt: number
  version: string
  metadata?: {
    recordCount?: number
    size?: number
  }
}

// Singleton database instance
let dbInstance: IDBPDatabase<TravelDBSchema> | null = null

/**
 * Initialize database connection
 * Creates object stores and indexes on first run or upgrade
 */
export async function initDB(): Promise<IDBPDatabase<TravelDBSchema>> {
  if (!hasIndexedDB()) {
    throw new Error('IndexedDB not available in this environment')
  }
  if (dbInstance) {
    return dbInstance
  }

  try {
    dbInstance = await openDB<TravelDBSchema>(DB_NAME, DB_VERSION, {
      upgrade(db, oldVersion, newVersion, transaction) {
        // Create object store if doesn't exist
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'key' })

          // Create indexes for efficient querying
          store.createIndex('by-expiry', 'expiresAt')
          store.createIndex('by-version', 'version')
        }
      },
      blocked() {
        console.warn('Database upgrade blocked by another tab')
      },
      blocking() {
        console.warn('This tab is blocking database upgrade')
      },
    })

    return dbInstance
  } catch (error) {
    console.error('Failed to initialize IndexedDB:', error)
    throw error
  }
}

/**
 * Get data from cache
 */
export async function getCachedData<T>(key: string): Promise<T | null> {
  try {
    if (!hasIndexedDB()) {
      return null
    }
    const db = await initDB()
    const cached = await db.get(STORE_NAME, prefixKey(key))

    if (!cached) {
      return null
    }

    // Validate expiry invariants
    if (!cached.expiresAt || cached.expiresAt <= cached.timestamp) {
      await db.delete(STORE_NAME, cached.key)
      return null
    }

    // Check if expired
    if (Date.now() > cached.expiresAt) {
      await db.delete(STORE_NAME, cached.key)
      return null
    }

    // Log remaining time until expiry for observability
    if(process.env.NODE_ENV === 'development') {
      const remainingMs = cached.expiresAt - Date.now()
      const remainingSec = Math.max(0, Math.floor(remainingMs / 1000))
      console.info(`Cache TTL key "${key}": ${remainingSec}s`)

      console.log('===========================')
      console.log('♻ Get Cache Data', key)
      console.log('♻ Cached data', cached.data)
      console.log('===========================')
    }
    return cached.data as T
  } catch (error) {
    console.error('Error getting cached data:', error)
    return null
  }
}

/**
 * Save data to cache
 */
export async function setCachedData<T>(
  key: string,
  data: T,
  ttlDays: number = 5,
  version: string = '1.0.0'
): Promise<void> {
  try {
    if (!hasIndexedDB()) {
      return
    }

    if(!data) {
      console.warn('No data to cache')
      return
    }

    const db = await initDB()
    const now = Date.now()
    const expiresAt = now + ttlDays * 12 * 60 * 60 * 1000

    const cachedData: CachedData<T> = {
      key: prefixKey(key),
      data,
      timestamp: now,
      expiresAt,
      version,
      metadata: {
        recordCount: Array.isArray(data) ? data.length : undefined,
        size: new Blob([JSON.stringify(data)]).size,
      },
    }

    await db.put(STORE_NAME, cachedData)

    if(process.env.NODE_ENV === 'development') {
    console.log('===========================')
    console.log("♻ Set Cache Data", key)
    console.log("♻ Cached data", cachedData)
    console.log('===========================')
    
    // Log remaining time until expiry for observability
    const remainingMs = expiresAt - now
    const remainingSec = Math.max(0, Math.floor(remainingMs / 1000))
    console.info(`Cache TTL key "${key}": ${remainingSec}s`)
    }


  } catch (error) {
    // Handle quota exceeded error gracefully
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      console.warn('Storage quota exceeded, clearing old cache')
      await clearOldestEntries(1)
      // Retry once
      try {
        const db = await initDB()
        await db.put(STORE_NAME, {
          key: prefixKey(key),
          data,
          timestamp: Date.now(),
          expiresAt: Date.now() + ttlDays * 12 * 60 * 60 * 1000,
          version,
        })
      } catch (retryError) {
        console.error('Failed to cache after quota cleanup:', retryError)
      }
    } else {
      console.error('Error setting cached data:', error)
    }
  }
}

/**
 * Delete specific cache entry
 */
export async function deleteCachedData(key: string): Promise<void> {
  try {
    if (!hasIndexedDB()) {
      return
    }
    const db = await initDB()
    await db.delete(STORE_NAME, prefixKey(key))
  } catch (error) {
    console.error('Error deleting cached data:', error)
  }
}

/**
 * Clear all cache entries
 */
export async function clearAllCache(): Promise<void> {
  try {
    if (!hasIndexedDB()) {
      return
    }
    const db = await initDB()
    await db.clear(STORE_NAME)
  } catch (error) {
    console.error('Error clearing cache:', error)
  }
}
 
/**
 * Clear oldest entries (for quota management)
 */
async function clearOldestEntries(count: number): Promise<void> {
  try {
    const db = await initDB()
    const tx = db.transaction(STORE_NAME, 'readwrite')
    const entries = await tx.store.getAll()

    // Sort by timestamp (oldest first)
    entries.sort((a, b) => a.timestamp - b.timestamp)

    // Delete oldest entries
    await Promise.all(
      entries.slice(0, count).map((entry) => tx.store.delete(entry.key))
    )

    await tx.done
  } catch (error) {
    console.error('Error clearing oldest entries:', error)
  }
}

// Export types
export type { CachedData, TravelDBSchema }
