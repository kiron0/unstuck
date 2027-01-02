#include <array>
#include <iostream>
using namespace std;

using Table = array<array<long long, 4>, 4>;
const long long PRIME = 1000000007, ORDER = PRIME - 1;

Table multiply(const Table& a, const Table& b) {
    Table result{};
    for (int i = 0; i < 4; i++)
        for (int j = 0; j < 4; j++)
            for (int k = 0; k < 4; k++) result[i][j] = (result[i][j] + a[i][k] * b[k][j]) % ORDER;
    return result;
}

long long power(long long base, long long exponent) {
    long long result = 1;
    for (; exponent > 0; exponent /= 2) {
        if (exponent % 2) result = result * base % PRIME;
        base = base * base % PRIME;
    }
    return result;
}

int main() {
    long long n, k;
    cin >> n >> k;
    array<long long, 3> row;
    for (long long& number : row) cin >> number;
    if (n <= 3) {
        cout << row[n - 1] << "\n";
        return 0;
    }
    Table jump{{{1, 0, 0, 0}, {0, 1, 0, 0}, {0, 0, 1, 0}, {0, 0, 0, 1}}};
    Table step{{{1, 1, 1, 1}, {1, 0, 0, 0}, {0, 1, 0, 0}, {0, 0, 0, 1}}};
    for (long long steps = n - 3; steps > 0; steps /= 2) {
        if (steps % 2) jump = multiply(jump, step);
        step = multiply(step, step);
    }
    long long answer = power(k, jump[0][3]);
    for (int i = 0; i < 3; i++) answer = answer * power(row[2 - i], jump[0][i]) % PRIME;
    cout << answer << "\n";
}
