#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> before(n + 1);
    vector<int> exits(n + 1), calm;
    while (m--) {
        int from, to;
        cin >> from >> to;
        before[to].push_back(from);
        exits[from]++;
    }
    for (int hut = 1; hut <= n; hut++) {
        if (!exits[hut]) calm.push_back(hut);
    }
    for (size_t i = 0; i < calm.size(); i++) {
        for (int previous : before[calm[i]]) {
            if (--exits[previous] == 0) calm.push_back(previous);
        }
    }
    sort(calm.begin(), calm.end());
    cout << calm.size() << '\n';
    for (size_t i = 0; i < calm.size(); i++) cout << calm[i] << (i + 1 < calm.size() ? ' ' : '\n');
}
