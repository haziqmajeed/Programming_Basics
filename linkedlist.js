class Node {
    constructor(value) {
        this.value = value
        this.next = null
    }
}


class linkedList {
    constructor() {
        this.head = null
    }
    append(value) {
        const node = new Node(value)

        if (this.head == null) {
            this.head = node
            return
        }
        let current  = this.head // 1 -> 2 -> 3
        while (current) {
            if (current.next == null) {
                current.next = node
                break
            }
            current = current.next
        } 
        
    }

    print() {
        let linkedList = this.head
        while (linkedList!=null) {
            console.log(linkedList.value)
            linkedList = linkedList.next
        }

    }
}

let list = new linkedList()
list.append(1)
list.append(3)
list.append(3)
list.append(4)
list.print()