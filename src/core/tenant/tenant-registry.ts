/**
 * Tenant registry
 * Manages tenant configuration and caching
 */

import { TenantConfig } from './tenant.types';

export class TenantRegistry {
  private cache: Map<string, TenantConfig> = new Map();

  /**
   * Get tenant configuration by slug
   */
  async getTenant(slug: string): Promise<TenantConfig | null> {
    // Check cache first
    if (this.cache.has(slug)) {
      return this.cache.get(slug) || null;
    }

    // TODO: Fetch from control plane database
    // const tenant = await controlPlaneDb.tenants.findOne({ slug });
    
    // if (tenant) {
    //   this.cache.set(slug, tenant);
    // }

    return null;
  }

  /**
   * Register a new tenant
   */
  async registerTenant(config: TenantConfig): Promise<void> {
    // TODO: Save to control plane database
    // await controlPlaneDb.tenants.save(config);
    this.cache.set(config.slug, config);
  }

  /**
   * Clear cache for a tenant
   */
  clearCache(slug: string): void {
    this.cache.delete(slug);
  }

  /**
   * Clear all cache
   */
  clearAllCache(): void {
    this.cache.clear();
  }
}
