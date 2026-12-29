#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> roads(m), trucks(q);
    for (auto& [c, a, b] : roads) cin >> a >> b >> c;
    for (int i = 0; i < q; i++) {
        cin >> trucks[i][1] >> trucks[i][0];
        trucks[i][2] = i;
    }
    sort(roads.rbegin(), roads.rend());
    sort(trucks.rbegin(), trucks.rend());

    vector<int> above(n + 1), size(n + 1, 1), answers(q);
    iota(above.begin(), above.end(), 0);
    auto top = [&](int town) {
        while (above[town] != town) town = above[town] = above[above[town]];
        return town;
    };

    int next = 0;
    for (auto [height, town, place] : trucks) {
        for (; next < m && roads[next][0] >= height; next++) {
            int one = top(roads[next][1]), other = top(roads[next][2]);
            if (one == other) continue;
            if (size[one] < size[other]) swap(one, other);
            above[other] = one;
            size[one] += size[other];
        }
        answers[place] = size[top(town)];
    }
    for (int answer : answers) cout << answer << '\n';
}
