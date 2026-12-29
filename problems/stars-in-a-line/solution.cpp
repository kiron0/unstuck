#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<pair<int, int>> stars(n);
    for (auto& [x, y] : stars) cin >> x >> y;

    int most = 0, lines = 0;
    for (int i = 0; i < n; i++) {
        map<pair<int, int>, int> seen;
        for (int j = i + 1; j < n; j++) {
            int dx = stars[j].first - stars[i].first, dy = stars[j].second - stars[i].second;
            int divisor = gcd(dx, dy);
            if (dx < 0 || (dx == 0 && dy < 0)) divisor = -divisor;
            seen[{dx / divisor, dy / divisor}]++;
        }
        for (auto [direction, amount] : seen) {
            if (amount + 1 > most) {
                most = amount + 1;
                lines = 0;
            }
            if (amount + 1 == most) lines++;
        }
    }
    cout << most << ' ' << lines << '\n';
}
