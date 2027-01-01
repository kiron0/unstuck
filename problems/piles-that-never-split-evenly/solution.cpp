#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> copies(3001), value(3001);
    vector<vector<int>> ways(3001);
    for (int size = 1; size <= 3000; size++) {
        vector<int> &way = ways[size];
        for (int a = 1, b = size - 1; a < b; a++, b--) {
            size_t joined = static_cast<size_t>(value[a] ^ value[b]);
            if (way.size() <= joined) way.resize(joined + 1);
            way[joined]++;
        }
        while (value[size] < static_cast<int>(way.size()) && way[value[size]] > 0) value[size]++;
    }

    int total = 0;
    for (int i = 0; i < n; i++) {
        int size;
        cin >> size;
        copies[size]++;
        total ^= value[size];
    }
    long long moves = 0;
    for (int size = 1; size <= 3000; size++) {
        int wanted = total ^ value[size];
        if (wanted < static_cast<int>(ways[size].size())) moves += static_cast<long long>(copies[size]) * ways[size][wanted];
    }
    cout << moves << '\n';
}
