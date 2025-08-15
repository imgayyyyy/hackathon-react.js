import * as ReadLine from "readline-sync"


let memberIdCounter:number = 1;
class Member{
    memberId: number;
    name: string;
    contact: number | string;
    borrowedItems: LibraryItem[];
    constructor(memberId: number, name: string, contact: number | string) {
        this.memberId = memberIdCounter++;
        this.name = name;
        this.contact = contact;
        this.borrowedItems = [];
    }
    getDetails(): void{
        console.log(`member ID : ${this.memberId}`);
        console.log(`name : ${this.name}`);
        console.log(`contact : ${this.contact}`);
        console.log(`số sách đã mượn : ${this.borrowedItems.length}`);
    }
}
let idCounter:number = 1;
abstract class LibraryItem{
    id: number;
    tittle: string;
    isAvailable: boolean;
    constructor(id: number, tittle: string, isAvailable: boolean) {
        this.id = idCounter++;
        this.tittle = tittle;
        this.isAvailable = isAvailable;
    }
    borrowItem(): any {
        return this.isAvailable = false;
    }
    returnItem(): any{
        return this.isAvailable = true;
    }
    abstract calculateLateFee(daysOverdue: number): number;

    abstract getLoanPeriod(): number;

    abstract getItemType(): string;
}

class Book extends LibraryItem {
    author: string;

    constructor(id: number, tittle: string, isAvailable: boolean, author: string) {
    super(id,tittle,isAvailable);
    this.author = author;
    }

    calculateLateFee(daysOverdue: number): number {
        return daysOverdue * 10000;
    }

    getLoanPeriod(): number {
        return 30;
    }

    getItemType(): string {
        return "Sách";
    }
}

class Magazine extends LibraryItem {
    issueNumber: number;

    constructor(id: number, tittle: string, isAvailable: boolean,issueNumber: number) {
    super(id,tittle,isAvailable);
    this.issueNumber = issueNumber;
    }

    calculateLateFee(daysOverdue: number): number {
        return daysOverdue * 5000;
    }

    getLoanPeriod(): number {
        return 7;
    }

    getItemType(): string {
        return "Tạp chí";
    }
}
let loanCounter = 1;
class Loan {
    loanId: number;
    member: Member;
    item: LibraryItem;
    dueDate: Date;
    isReturned: boolean;

    constructor(member: Member, item: LibraryItem) {
        this.loanId = loanCounter++;
        this.member = member;
        this.item = item;
        this.dueDate = this.calculateDueDate(item.getLoanPeriod());
        this.isReturned = false;

        this.item.borrowItem();
        this.member.borrowedItems.push(item);
    }

    calculateDueDate(loanPeriod: number): Date {
        const due = new Date();
        due.setDate(due.getDate() + loanPeriod);
        return due;
    }

    getDetails(): string {
        return `Lượt mượn #${this.loanId} - Thành viên: ${this.member.name} - Tài liệu: ${this.item.tittle} (${this.item.getItemType()}) - Hạn trả: ${this.dueDate.toLocaleDateString()} - Đã trả: ${this.isReturned ? "Có" : "Chưa"}`;
    }
}


class Library{
    item: LibraryItem[];
    members: Member[];
    loans: Loan[];
    constructor() {
        this.item = [];
        this.members = [];
        this.loans = [];
    }
    addItem(item: LibraryItem): void{
        if (item instanceof LibraryItem) {
            this.item.push(item);
            console.log(`Đã thêm tài liệu: ${item.tittle} (${item.getItemType()})`);
        } else {
            console.log("Tài liệu không hợp lệ.");
        }
    }
    addMember(name: string, contact: string): Member{
        const newMember = new Member(memberIdCounter, name, contact);
        this.members.push(newMember);
        console.log(`Đã thêm thành viên: ${newMember.name} (ID: ${newMember.memberId})`);
        return newMember;
    }

    borrowItem(memberId: number, itemId: number): Loan | null {
        const member = this.members.find(m => m.memberId === memberId);
        const item = this.item.find(i => i.id === itemId && i.isAvailable);

        if (!member) {
            console.log("Không tìm thấy thành viên.");
            return null;
        }
        if (!item) {
            console.log("Tài liệu không có sẵn hoặc không tồn tại.");
            return null;
        }

        const loan = new Loan(member, item);
        this.loans.push(loan);
        console.log(`Thành viên ${member.name} đã mượn tài liệu: ${item.tittle}`);
        return loan;
    }

    listAvailableItems(): void {
        const availableItems = this.item.filter(item => item.isAvailable);
        if (availableItems.length === 0) {
            console.log("Không có tài liệu nào đang có sẵn.");
        } else {
            console.log("Danh sách tài liệu có sẵn:");
            availableItems.forEach(item => {
                console.log(`ID: ${item.id} - Tiêu đề: ${item.tittle} - Loại: ${item.getItemType()}`);
            });
        }
    }
    listMemberLoans(memberId: number): void {
        const member = this.members.find(m => m.memberId === memberId);
        if (!member) {
            console.log("Không tìm thấy thành viên.");
            return;
        }
        const borrowedItems = member.borrowedItems.filter(item => !item.isAvailable);
        if (borrowedItems.length === 0) {
            console.log("Thành viên này không có tài liệu đang mượn.");
        } else {
            console.log(`Các tài liệu thành viên ${member.name} đang mượn:`);
            borrowedItems.forEach(item => {
                console.log(`ID: ${item.id} - Tiêu đề: ${item.tittle} - Loại: ${item.getItemType()}`);
            });
        }
    }
}




const library = new Library();

let a :boolean= true;
while (a) {
    console.log(`_________________________`);
    console.log(`quản lý hệ thống thư viện`);
    console.log(`1.thêm thành viên mới`);
    console.log(`2.Thêm tài liệu mới (cho chọn loại: Sách, Tạp chí)`);
    console.log(`3.Mượn tài liệu (chọn thành viên, chọn tài liệu)`);
    console.log(`4.Trả tài liệu (hiển thị phí phạt nếu có).`);
    console.log(`5.Hiển thị danh sách tài liệu có sẵn (sử dụng filter)`);
    console.log(`6.Hiển thị danh sách tài liệu đang mượn của một thành viên (sử dụng filter)`);
    console.log(`7.Tính và hiển thị tổng phí phạt đã thu (sử dụng reduce)`);
    console.log(`8.Thống kê số lượng từng loại tài liệu (sử dụng reduce hoặc map)`);
    console.log(`9.Cập nhật tiêu đề một tài liệu (sử dụng findIndex).`);
    console.log(`10.Tìm kiếm thành viên hoặc tài liệu theo ID (sử dụng hàm generic đã tạo).`);
    console.log(`11.thoát`);
    let choice = ReadLine.questionInt(`nhap lua chon : `);
    switch (choice) {
        case 1:
            const name = ReadLine.question("Nhap ten: ");
            const contact = ReadLine.question("Nhap thong ton lien he: ");
            library.addMember(name, contact);
            break;
        case 2:
            console.log("Loai tai lieu: 1.sach  2.tap chi");
            const itemType = ReadLine.questionInt("Lua chon: ");
            const tittle = ReadLine.question("Nhap tieu de: ");
            let newItem: LibraryItem | null = null;

            if (itemType === 1) {
                const author = ReadLine.question("Nhap ten tac gia: ");
                newItem = new Book(idCounter, tittle, true, author);
            } else if (itemType === 2) {
                const issueNumber = ReadLine.questionInt("Nhap so phat hanh");
                newItem = new Magazine(idCounter, tittle, true, issueNumber);
            } else {
                console.log("Khong hop le.");
            }

            if (newItem) {
                library.addItem(newItem);
            }
            break;
        case 3:
            const memberId = ReadLine.questionInt("Nhap ID thanh vien: ");
            const itemId = ReadLine.questionInt("Nhap ID tai lieu: ");
            library.borrowItem(memberId, itemId);
            break;
        case 4:
            break;
        case 5:
            library.listAvailableItems();
            break;
        case 6:
            const memberIdToView = ReadLine.questionInt("Nhap id nguoi muon: ");
            library.listMemberLoans(memberIdToView);
            break;
        case 7:
            break;
        case 8:
            break;
        case 9:
            break;
        case 10:
            break;
        case 11:
            console.log(`thoat`);
            a = false;
            break;
        default:
            console.log("khong hop le");
            break;
    }
}