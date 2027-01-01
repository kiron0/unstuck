#include <iostream>
#include <utility>
#include <vector>
using namespace std;

const long long PRIME = 1000003;

long long power(long long base, long long exponent) {
    long long result = 1;
    for (; exponent > 0; exponent /= 2) {
        if (exponent % 2 == 1) result = result * base % PRIME;
        base = base * base % PRIME;
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<long long>> tests(n, vector<long long>(m + 1));
    for (auto& test : tests) {
        for (long long& value : test) cin >> value;
    }

    int used = 0;
    for (int column = 0; column < m && used < n; column++) {
        int chosen = used;
        while (chosen < n && tests[chosen][column] == 0) chosen++;
        if (chosen == n) continue;
        swap(tests[chosen], tests[used]);
        long long partner = power(tests[used][column], PRIME - 2);
        for (long long& value : tests[used]) value = value * partner % PRIME;
        for (int row = 0; row < n; row++) {
            if (row == used || tests[row][column] == 0) continue;
            long long times = PRIME - tests[row][column];
            for (int i = column; i <= m; i++) {
                tests[row][i] = (tests[row][i] + times * tests[used][i]) % PRIME;
            }
        }
        used++;
    }

    for (int row = used; row < n; row++) {
        if (tests[row][m] != 0) {
            cout << "none\n";
            return 0;
        }
    }
    if (used < m) {
        cout << "many " << m - used << "\n";
        return 0;
    }
    for (int i = 0; i < m; i++) cout << (i ? " " : "") << tests[i][m];
    cout << "\n";
}
