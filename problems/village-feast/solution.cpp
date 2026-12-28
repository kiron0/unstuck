#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> behind(n + 1), total(n + 1);
    for (int i = 1; i <= n; i++) cin >> behind[i];
    vector<vector<pair<int, int>>> paths(n + 1);
    for (int i = 1; i < n; i++) {
        int a, b, c;
        cin >> a >> b >> c;
        paths[a].push_back({b, c});
        paths[b].push_back({a, c});
    }

    vector<int> before(n + 1), length(n + 1), order = {1};
    for (int i = 0; i < n; i++) {
        int place = order[i];
        for (auto [next, c] : paths[place]) {
            if (next == before[place]) continue;
            before[next] = place;
            length[next] = c;
            order.push_back(next);
        }
    }

    for (int i = n - 1; i > 0; i--) {
        int place = order[i];
        behind[before[place]] += behind[place];
        total[1] += behind[place] * length[place];
    }
    for (int i = 1; i < n; i++) {
        int place = order[i];
        total[place] = total[before[place]] + (behind[1] - 2 * behind[place]) * length[place];
    }

    int best = min_element(total.begin() + 1, total.end()) - total.begin();
    cout << best << ' ' << total[best] << '\n';
}
