export declare class FinanceController {
    constructor();
    getInvoices(req: any): {
        id: string;
        orderId: string;
        amount: number;
        status: string;
        date: string;
    }[];
    getPayments(req: any): {
        id: string;
        invoiceId: string;
        amount: number;
        method: string;
        date: string;
    }[];
    getTaxes(req: any): {
        id: string;
        type: string;
        amount: number;
        status: string;
        period: string;
    }[];
    getCreditNotes(req: any): {
        id: string;
        customerId: string;
        amount: number;
        reason: string;
        status: string;
    }[];
    createSettlement(req: any, body: any): any;
}
