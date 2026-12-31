#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<int, int>> cloths(n);
    for (auto &[width, depth] : cloths) cin >> width >> depth;
    sort(cloths.rbegin(), cloths.rend());
    vector<array<int, 3>> spots(q);
    for (int i = 0; i < q; i++) {
        cin >> spots[i][0] >> spots[i][1];
        spots[i][2] = i;
    }
    sort(spots.rbegin(), spots.rend());

    const int size = 1000000;
    vector<int> counts(size + 1), answers(q);
    int next = 0;
    for (const auto &[x, y, place] : spots) {
        for (; next < n && cloths[next].first >= x; next++) {
            for (int i = cloths[next].second; i <= size; i += i & -i) counts[i]++;
        }
        answers[place] = next;
        for (int i = y - 1; i > 0; i &= i - 1) answers[place] -= counts[i];
    }
    for (int answer : answers) cout << answer << '\n';
}
