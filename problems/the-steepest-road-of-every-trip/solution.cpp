#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 3>> roads(n - 1);
    for (auto &[steep, a, b] : roads) cin >> a >> b >> steep;
    sort(roads.begin(), roads.end());

    vector<int> above(n + 1);
    vector<long long> sizes(n + 1, 1);
    iota(above.begin(), above.end(), 0);
    auto find = [&](int village) {
        while (above[village] != village) village = above[village] = above[above[village]];
        return village;
    };

    long long total = 0;
    for (auto [steep, a, b] : roads) {
        int top = find(a), other = find(b);
        total += steep * sizes[top] * sizes[other];
        if (sizes[top] < sizes[other]) swap(top, other);
        above[other] = top;
        sizes[top] += sizes[other];
    }
    cout << total << '\n';
}
