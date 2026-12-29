#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<set<int>> songs(n + 1);
    for (int i = 1; i <= n; i++) {
        int song;
        cin >> song;
        songs[i].insert(song);
    }
    vector<int> parent(n + 1), different(n + 1);
    for (int i = 2; i <= n; i++) cin >> parent[i];

    for (int i = n; i >= 1; i--) {
        different[i] = songs[i].size();
        auto& above = songs[parent[i]];
        if (songs[i].size() > above.size()) swap(songs[i], above);
        above.insert(songs[i].begin(), songs[i].end());
        songs[i].clear();
    }

    for (int i = 1; i <= n; i++) cout << different[i] << (i < n ? ' ' : '\n');
}
