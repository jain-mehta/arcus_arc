/**
 * Tenant types and interfaces
 */

export interface TenantConfig {
  id: string;
  name: string;
  slug: string;
  dbUrl: string;
  cacheUrl?: string;
  features: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TenantContext {
  tenantId: string;
  tenantSlug: string;
  userId?: string;
  permissions?: string[];
}

export interface TenantRequest {
  tenant?: TenantContext;
}
