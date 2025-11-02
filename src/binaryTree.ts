// export class binaryTree<number> {
//     private binaryTree : (number | undefined)[] = [];
//     private root : number;
    
//     insert(data : number) :void{
//         //빈 배열인지 확인 후 값 부여
//         if (this.binaryTree.length === 0){
//             this.binaryTree[0] = data;
//             return;
//         }
//         //빈 배열이 아닌 경우
//         let index = 0;

//         while(true){
//             //1.루트값 or index값과 비교해 방향 정하기(오른쪽)
//             if (data > this.binaryTree[index]){
//                 let right = 2 * index + 2;
//                 //1-1. 배열 위치에 값이 없다면 값 부여 | 값이 존재 시 index 최신화
//                 if (this.binaryTree[right] === undefined){
//                     this.binaryTree[right] = data;
//                     break;
//                 } else {
//                     index = right;
//                 }
//             }
//             //2.왼쪽 이동 경우
//             else{
//                 let left = 2 * index + 1;
//                 //2-1. 배열 위치에 값이 없다면 값 부여 | 값이 존재 시 index 최신화
//                 if (this.binaryTree[left] === undefined) {
//                     this.binaryTree[left] = data;
//                     break;
//                 } else {
//                     index = left; 
//                 }
//             }
//         }
//     }

//     inOrderTraversal(): number[] {
//         const result: number[] = [];

//         const traverse = (index: number) => {
//             if (this.binaryTree[index] === undefined) return;

//             const left = 2 * index + 1;
//             const right = 2 * index + 2;

//             traverse(left); // 왼쪽
//             result.push(this.binaryTree[index]!); // 자기 자신
//             traverse(right); // 오른쪽
//         };

//         if (this.binaryTree.length > 0) traverse(0);
//         return result;
//         }


//     preOrderTraversal(): number[] {
//         const result: number[] = [];

//         const traverse = (index: number) => {
//             if (this.binaryTree[index] === undefined) return;

//             const left = 2 * index + 1;
//             const right = 2 * index + 2;

//             result.push(this.binaryTree[index]!); // 자기 자신
//             traverse(left);
//             traverse(right);
//         };

//         if (this.binaryTree.length > 0) traverse(0);
//         return result;
//         }

//     postOrderTraversal(): number[] {
//         const result: number[] = [];

//         const traverse = (index: number) => {
//             if (this.binaryTree[index] === undefined) return;

//             const left = 2 * index + 1;
//             const right = 2 * index + 2;

//             traverse(left);
//             traverse(right);
//             result.push(this.binaryTree[index]!); // 자기 자신
//         };

//         if (this.binaryTree.length > 0) traverse(0);
//         return result;
//         }

//     levelOrderTraversal(): number[] {
//         const result: number[] = [];
//         const queue: number[] = [];

//         if (this.binaryTree.length === 0) return result;
//         queue.push(0); // 루트 인덱스부터 시작

//         while (queue.length > 0) {
//             const index = queue.shift()!;
//             if (this.binaryTree[index] === undefined) continue;

//             result.push(this.binaryTree[index]!);

//             const left = 2 * index + 1;
//             const right = 2 * index + 2;

//             if (this.binaryTree[left] !== undefined) queue.push(left);
//             if (this.binaryTree[right] !== undefined) queue.push(right);
//         }

//         return result;
//         }
    
//     remove(value: number): void {
//         const allValues = this.inOrderTraversal().filter(v => v !== value);

//         this.binaryTree = [];
//         for (const val of allValues) {
//         this.insert(val);
//         }
//     }
//     search(value: number): number | null {
//         let index = 0;
//         while (index < this.binaryTree.length) {
//         const node = this.binaryTree[index];
//         if (node === undefined) break;
//         if (value === node) return node;
//         index = value < node ? 2 * index + 1 : 2 * index + 2;
//         }
//         return null;
//     }
// }

// binaryTree.ts

export class BinaryTree {
  private binaryTree: (number | undefined)[] = [];

  // ---------------------------
  // 1️⃣ insert
  // ---------------------------
  insert(data: number): void {
    if (this.binaryTree.length === 0) {
      this.binaryTree[0] = data;
      return;
    }

    let index = 0;
    while (true) {
      if (data > this.binaryTree[index]!) {
        const right = 2 * index + 2;
        if (this.binaryTree[right] === undefined) {
          this.binaryTree[right] = data;
          break;
        } else {
          index = right;
        }
      } else if (data < this.binaryTree[index]!) {
        const left = 2 * index + 1;
        if (this.binaryTree[left] === undefined) {
          this.binaryTree[left] = data;
          break;
        } else {
          index = left;
        }
      } else {
        // 중복값은 무시
        break;
      }
    }
  }

  // ---------------------------
  // 2️⃣ search
  // ---------------------------
  search(value: number): number | null {
    let index = 0;
    while (index < this.binaryTree.length) {
      const node = this.binaryTree[index];
      if (node === undefined) break;
      if (value === node) return node;
      index = value < node ? 2 * index + 1 : 2 * index + 2;
    }
    return null;
  }

  // ---------------------------
  // 3️⃣ remove
  // ---------------------------
  remove(value: number): void {
    // 배열로 관리하므로, 삭제를 간접적으로 구현해야 함
    // 1. 전체 노드 순회를 통해 트리의 모든 값을 수집
    // 2. 삭제할 값 제외 후 새 트리 재구성
    const allValues = this.inOrderTraversal().filter(v => v !== value);

    this.binaryTree = [];
    for (const val of allValues) {
      this.insert(val);
    }
  }

  // ---------------------------
  // 4️⃣ inOrderTraversal (중위)
  // ---------------------------
  inOrderTraversal(): number[] {
    const result: number[] = [];

    const traverse = (index: number) => {
      if (this.binaryTree[index] === undefined) return;
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      traverse(left);
      result.push(this.binaryTree[index]!);
      traverse(right);
    };

    if (this.binaryTree.length > 0) traverse(0);
    return result;
  }

  // ---------------------------
  // 5️⃣ preOrderTraversal (전위)
  // ---------------------------
  preOrderTraversal(): number[] {
    const result: number[] = [];

    const traverse = (index: number) => {
      if (this.binaryTree[index] === undefined) return;
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      result.push(this.binaryTree[index]!);
      traverse(left);
      traverse(right);
    };

    if (this.binaryTree.length > 0) traverse(0);
    return result;
  }

  // ---------------------------
  // 6️⃣ postOrderTraversal (후위)
  // ---------------------------
  postOrderTraversal(): number[] {
    const result: number[] = [];

    const traverse = (index: number) => {
      if (this.binaryTree[index] === undefined) return;
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      traverse(left);
      traverse(right);
      result.push(this.binaryTree[index]!);
    };

    if (this.binaryTree.length > 0) traverse(0);
    return result;
  }

  // ---------------------------
  // 7️⃣ levelOrderTraversal (레벨 순회)
  // ---------------------------
  levelOrderTraversal(): number[] {
    const result: number[] = [];
    if (this.binaryTree.length === 0) return result;

    const queue: number[] = [0];
    while (queue.length > 0) {
      const index = queue.shift()!;
      if (this.binaryTree[index] === undefined) continue;

      result.push(this.binaryTree[index]!);

      const left = 2 * index + 1;
      const right = 2 * index + 2;

      if (this.binaryTree[left] !== undefined) queue.push(left);
      if (this.binaryTree[right] !== undefined) queue.push(right);
    }
    return result;
  }
}
