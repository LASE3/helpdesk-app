export const tickets = [];

for (let i = 1; i <= 20000; i++) {
  tickets.push({
    id: `t${i}`,
    title: `Ticket ${i}`,
    waitingMinutes: i % 121,
  });
}
