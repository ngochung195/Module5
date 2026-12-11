// Hàm đệ quy trả về giá trị Fibonacci tại vị trí n (bắt đầu từ 0: 0, 1, 1, 2, 3, 5, ...)
function fibonacci(n: number): number {
    if (n <= 0) {
        return 0;
    }
    if (n === 1) {
        return 1;
    }
    return fibonacci(n - 1) + fibonacci(n - 2);
}

const n: number = 10; // Số lượng phần tử cần hiển thị
let sum: number = 0;

console.log(`Dãy số Fibonacci gồm ${n} phần tử đầu tiên:`);

for (let i: number = 0; i < n; i++) {
    const value: number = fibonacci(i);
    console.log(`F(${i}) = ${value}`);
    sum += value;
}

console.log(`Tổng của ${n} số Fibonacci đầu tiên là: ${sum}`);
