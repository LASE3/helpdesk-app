export const agents = [
    { id: 'e1', name: 'Ahmad', capacity: 3 }, { id: 'e2', name: 'Sara', capacity: 2 }, { id: 'e3', name: 'Omar', capacity: 1 },
];
export const initialTickets = [
    { id: 't1', title: 'مشكلة تسجيل الدخول', priority: 'Urgent', status: 'Open', agentId: 'e1' },
    { id: 't2', title: 'فشل عملية الدفع', priority: 'Normal', status: 'Pending', agentId: 'e1' },
    { id: 't3', title: 'مشكلة البريد الإلكتروني', priority: 'Urgent', status: 'Open', agentId: 'e2' },
    { id: 't4', title: 'تعذّر فتح التقرير', priority: 'Normal', status: 'Open', agentId: null },
    { id: 't5', title: 'تعذّر رفع الصورة', priority: 'Urgent', status: 'Open', agentId: null },
    { id: 't6', title: 'مشكلة تنزيل الملف', priority: 'Normal', status: 'Closed', agentId: 'e3' },
];
export const isActive = ticket => ticket.status === 'Open' || ticket.status === 'Pending';
export const agentLoad = (tickets, agentId) => tickets.filter(t => isActive(t) && t.agentId === agentId).length;
