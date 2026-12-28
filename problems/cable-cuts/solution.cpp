#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> cables(m);
    for (auto &[a, b] : cables) cin >> a >> b;
    vector<int> cuts(q);
    vector<char> fails(m);
    for (int &cut : cuts) {
        cin >> cut;
        cut--;
        fails[cut] = true;
    }

    vector<int> leader(n + 1);
    iota(leader.begin(), leader.end(), 0);
    int groups = n;

    auto find = [&](int house) {
        while (leader[house] != house) {
            leader[house] = leader[leader[house]];
            house = leader[house];
        }
        return house;
    };
    auto join = [&](int cable) {
        int a = find(cables[cable].first);
        int b = find(cables[cable].second);
        if (a != b) groups--;
        leader[a] = b;
    };

    for (int i = 0; i < m; i++) {
        if (!fails[i]) join(i);
    }

    vector<int> answer(q);
    for (int i = q - 1; i >= 0; i--) {
        answer[i] = groups;
        join(cuts[i]);
    }

    for (int i = 0; i < q; i++) cout << answer[i] << " \n"[i == q - 1];
}
