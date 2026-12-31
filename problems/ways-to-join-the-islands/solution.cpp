#include <bits/stdc++.h>
using namespace std;

const long long mod = 1000000007;

long long power(long long base, long long exponent) {
    long long result = 1;
    for (; exponent > 0; exponent /= 2) {
        if (exponent % 2) result = result * base % mod;
        base = base * base % mod;
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<long long>> table(n + 1, vector<long long>(n + 1));
    while (m--) {
        int a, b;
        cin >> a >> b;
        table[a][a]++;
        table[b][b]++;
        table[a][b] = (table[a][b] + mod - 1) % mod;
        table[b][a] = (table[b][a] + mod - 1) % mod;
    }

    long long result = 1;
    for (int column = 1; column < n; column++) {
        int row = column;
        while (row < n && table[row][column] == 0) row++;
        if (row == n) {
            cout << 0 << '\n';
            return 0;
        }
        if (row != column) {
            swap(table[row], table[column]);
            result = mod - result;
        }
        result = result * table[column][column] % mod;
        long long inverse = power(table[column][column], mod - 2);
        for (int below = column + 1; below < n; below++) {
            long long factor = table[below][column] * inverse % mod;
            if (factor == 0) continue;
            for (int i = column; i < n; i++)
                table[below][i] = (table[below][i] + mod - factor * table[column][i] % mod) % mod;
        }
    }
    cout << result << '\n';
}
