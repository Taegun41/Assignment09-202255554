export class BinaryTree<T> {
  private binaryTree: (T | undefined)[] = [];

  insert(data: T): void {
    //1.배열이 비어있을 때
    if (this.binaryTree.length === 0) {
      this.binaryTree[0] = data;
      return;
    } 
    //2.배열에 값이 존재할때 -> 위치 찾기 
    let index = 0;
    while (true) {
      const node = this.binaryTree[index]!;
      if (data > node) {
        const right = 2 * index + 2;
        if (this.binaryTree[right] === undefined) {
          this.binaryTree[right] = data;
          break;
        } else {
          index = right;
        }
      } else {
        const left = 2 * index + 1;
        if (this.binaryTree[left] === undefined) {
          this.binaryTree[left] = data;
          break;
        } else {
          index = left;
        }
      }
    }
  }

  inOrderTraversal(): T[] {
    //결과 값
    const result: T[] = [];

    //재귀함수 시작 
    const traverse = (i: number) => {
      if (this.binaryTree[i] === undefined) return;
      traverse(2 * i + 1); //왼쪽
      result.push(this.binaryTree[i]!); // 중앙
      traverse(2 * i + 2); // 오른쪽 
    };
    if (this.binaryTree[0] !== undefined) traverse(0); //종료조건
    return result;
  }

  preOrderTraversal(): T[] {
    const result: T[] = [];
    const traverse = (i: number) => {
      if (this.binaryTree[i] === undefined) return;
      result.push(this.binaryTree[i]!);
      traverse(2 * i + 1);
      traverse(2 * i + 2);
    };
    if (this.binaryTree[0] !== undefined) traverse(0);
    return result;
  }

  postOrderTraversal(): T[] {
    const result: T[] = [];
    const traverse = (i: number) => {
      if (this.binaryTree[i] === undefined) return;
      traverse(2 * i + 1);
      traverse(2 * i + 2);
      result.push(this.binaryTree[i]!);
    };
    if (this.binaryTree[0] !== undefined) traverse(0);
    return result;
  }

  levelOrderTraversal(): T[] {
    const result: T[] = [];
    const queue: number[] = [];
    //1.배열이 비었을때
    if (this.binaryTree[0] === undefined) return result;


    //2.배열에 값이 있을때
    queue.push(0);
    while (queue.length > 0) {
      const i = queue.shift()!;
      if (this.binaryTree[i] === undefined) continue;
      result.push(this.binaryTree[i]!);
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      if (this.binaryTree[left] !== undefined) queue.push(left);
      if (this.binaryTree[right] !== undefined) queue.push(right);
    }
    return result;
  }

  search(value: T): T | null {
    let i = 0;
    while (this.binaryTree[i] !== undefined) {
      const node = this.binaryTree[i]!;
      if (value === node) return node;
      i = value < node ? 2 * i + 1 : 2 * i + 2;
    }
    return null;
  }

  remove(value: T): void {
    const getLeft = (i: number) => 2 * i + 1;
    const getRight = (i: number) => 2 * i + 2;

    const findMinIndex = (i: number): number => {
      let cur = i;
      while (this.binaryTree[getLeft(cur)] !== undefined) {
        cur = getLeft(cur);
      }
      return cur;
    };

    const removeNode = (i: number): void => {
      const node = this.binaryTree[i];
      if (node === undefined) return;

      if (value < node) return removeNode(getLeft(i));
      if (value > node) return removeNode(getRight(i));

      const left = getLeft(i);
      const right = getRight(i);
      const leftNode = this.binaryTree[left];
      const rightNode = this.binaryTree[right];

      if (leftNode === undefined && rightNode === undefined) {
        this.binaryTree[i] = undefined;
        return;
      }

      if (leftNode === undefined) {
        this.binaryTree[i] = rightNode;
        this.binaryTree[right] = undefined;
        return;
      }
      //??
      if (rightNode === undefined) {
        this.binaryTree[i] = leftNode;
        this.binaryTree[left] = undefined;
        return;
      }

      const minIndex = findMinIndex(right);
      this.binaryTree[i] = this.binaryTree[minIndex];
      this.binaryTree[minIndex] = undefined;
    };

    if (this.binaryTree[0] !== undefined) removeNode(0);
  }

}
