#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> guests(k);
    vector<bool> soup(n + 1);
    for (int &hut : guests) {
        cin >> hut;
        soup[hut] = true;
    }
    vector<vector<pair<int, long long>>> near(n + 1);
    for (int i = 1; i < n; i++) {
        int a, b;
        long long length;
        cin >> a >> b >> length;
        near[a].push_back({b, length});
        near[b].push_back({a, length});
    }

    const long long never = -1;
    vector<long long> back(n + 1, 0), stay(n + 1, 0);
    vector<bool> needed = soup;
    vector<int> from(n + 1), list{1};
    vector<long long> way(n + 1);
    for (size_t i = 0; i < list.size(); i++) {
        int hut = list[i];
        for (auto [other, length] : near[hut]) {
            if (other == from[hut]) continue;
            from[other] = hut;
            way[other] = length;
            list.push_back(other);
        }
    }
    vector<long long> saved(n + 1, never);
    for (int i = n - 1; i >= 0; i--) {
        int hut = list[i];
        if (!needed[hut]) continue;
        saved[hut] = max(saved[hut], 0LL);
        stay[hut] = back[hut] - saved[hut];
        int above = from[hut];
        if (above == 0) continue;
        needed[above] = true;
        back[above] += back[hut] + 2 * way[hut];
        saved[above] = max(saved[above], saved[hut] + way[hut]);
    }
    cout << stay[1] << '\n';
}
