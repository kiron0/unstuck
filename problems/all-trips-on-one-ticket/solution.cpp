#include <bits/stdc++.h>
using namespace std;

const long long prime = 1000000007;
using Table = vector<vector<long long>>;

Table multiply(const Table &a, const Table &b) {
    size_t n = b.size();
    Table c(a.size(), vector<long long>(n));
    for (size_t i = 0; i < a.size(); i++) {
        for (size_t j = 0; j < n; j++) {
            for (size_t to = 0; to < n; to++) c[i][to] = (c[i][to] + a[i][j] * b[j][to]) % prime;
        }
    }
    return c;
}

int main() {
    int n, m;
    long long k;
    cin >> n >> m >> k;
    Table table(n + 1, vector<long long>(n + 1)), row(1, vector<long long>(n + 1));
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        table[a - 1][b - 1]++;
    }
    table[n - 1][n] = table[n][n] = row[0][0] = 1;
    for (long long steps = k + 1; steps > 0; steps /= 2) {
        if (steps % 2) row = multiply(row, table);
        if (steps > 1) table = multiply(table, table);
    }
    cout << row[0][n] << '\n';
}
