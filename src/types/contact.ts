export type ContactField = 'name' | 'email' | 'projectType' | 'message';

export type ContactResponse = { ok: true } | { ok: false; errors?: Partial<Record<ContactField, string>> };
