interface GuestbookEntry {
    id: string;
    name: string;
    message: string;
    createdAt: string;
}

const entries: GuestbookEntry[] = [];
   
const testEntry: GuestbookEntry = {
    id: crypto.randomUUID(),
    name: "Annie",
    message: "Hello!",
    createdAt: new Date().toISOString(),
};

entries.push(testEntry);
console.log(entries);