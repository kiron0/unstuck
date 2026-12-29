#include <bits/stdc++.h>
using namespace std;

const long long NONE = 4e18;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, k;
    cin >> n >> m >> k;
    vector<vector<long long>> table(n, vector<long long>(n, NONE));
    while (m--) {
        long long a, b, c;
        cin >> a >> b >> c;
        table[a - 1][b - 1] = min(table[a - 1][b - 1], c);
    }

    auto join = [&](const vector<long long>& row) {
        vector<long long> result(n, NONE);
        for (int middle = 0; middle < n; middle++) {
            if (row[middle] == NONE) continue;
            for (int city = 0; city < n; city++) {
                if (table[middle][city] < NONE) result[city] = min(result[city], row[middle] + table[middle][city]);
            }
        }
        return result;
    };

    vector<long long> best(n, NONE);
    best[0] = 0;
    for (; k; k /= 2) {
        if (k % 2) best = join(best);
        auto next = table;
        for (int city = 0; city < n; city++) next[city] = join(table[city]);
        table = next;
    }
    cout << (best[n - 1] == NONE ? -1 : best[n - 1]) << '\n';
}
