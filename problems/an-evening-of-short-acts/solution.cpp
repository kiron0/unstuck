#include <bits/stdc++.h>
using namespace std;

const long long prime = 1000000007;
int n, total;
vector<array<int, 2>> acts;
vector<array<long long, 4>> known;

long long count_ways(int used, int last, int rest) {
    if (rest == 0) return 1;
    long long &result = known[used][last];
    if (result >= 0) return result;
    result = 0;
    for (int i = 0; i < n; i++) {
        auto [length, kind] = acts[i];
        if (used >> i & 1 || kind == last || length > rest) continue;
        result += count_ways(used | 1 << i, kind, rest - length);
    }
    return result %= prime;
}

int main() {
    cin >> n >> total;
    acts.resize(n);
    for (auto &[length, kind] : acts) cin >> length >> kind;
    known.assign(1 << n, {-1, -1, -1, -1});
    cout << count_ways(0, 0, total) << '\n';
}
