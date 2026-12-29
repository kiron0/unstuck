#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> cakes(n);
    for (auto& cherries : cakes) cin >> cherries;

    vector<long long> lead = cakes;
    for (int to = 1; to < n; to++) {
        for (int from = to - 1; from >= 0; from--) {
            lead[from] = max(cakes[from] - lead[from + 1], cakes[to] - lead[from]);
        }
    }

    long long total = accumulate(cakes.begin(), cakes.end(), 0LL);
    cout << (total + lead[0]) / 2 << ' ' << (total - lead[0]) / 2 << '\n';
}
