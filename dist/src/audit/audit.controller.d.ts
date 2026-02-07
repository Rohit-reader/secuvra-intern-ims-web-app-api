import { AuditService } from './audit.service';
export declare class AuditController {
    private readonly auditService;
    constructor(auditService: AuditService);
    findAll(req: any): Promise<({
        user: {
            email: string;
            fullName: string;
        };
    } & {
        id: string;
        userId: string;
        action: string;
        entity: string;
        entityId: string;
        details: import(".prisma/client").Prisma.JsonValue | null;
        ipAddress: string | null;
        userAgent: string | null;
        createdAt: Date;
    })[]>;
}
