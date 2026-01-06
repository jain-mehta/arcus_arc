/**
 * Tenant resolver service
 * Resolves tenant context from request headers/subdomain
 */

import { TenantConfig, TenantContext } from './tenant.types';
import { TenantRegistry } from './tenant-registry';

export class TenantResolver {
  constructor(private registry: TenantRegistry) {}

  /**
   * Resolve tenant from request headers or subdomain
   */
  async resolveTenant(headers: Record<string, string>): Promise<TenantContext | null> {
    // Extract tenant slug from subdomain or header
    const tenantSlug = this.extractTenantSlug(headers);
    
    if (!tenantSlug) {
      return null;
    }

    // Get tenant config from registry
    const tenantConfig = await this.registry.getTenant(tenantSlug);
    
    if (!tenantConfig) {
      throw new Error(`Tenant not found: ${tenantSlug}`);
    }

    return {
      tenantId: tenantConfig.id,
      tenantSlug: tenantSlug,
    };
  }

  private extractTenantSlug(headers: Record<string, string>): string | null {
    // Try header first
    const headerSlug = headers['x-tenant-slug'];
    if (headerSlug) {
      return headerSlug;
    }

    // Try host/subdomain
    const host = headers['host'] || '';
    const parts = host.split('.');
    
    if (parts.length > 2) {
      return parts[0];
    }

    return null;
  }
}
