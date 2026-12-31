#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> nails(n);
    for (auto &[x, y] : nails) cin >> x >> y;
    vector<array<int, 5>> diagonals;
    diagonals.reserve(size_t(n) * n / 2);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) {
            int dx = nails[i].first - nails[j].first, dy = nails[i].second - nails[j].second;
            diagonals.push_back({nails[i].first + nails[j].first, nails[i].second + nails[j].second, dx * dx + dy * dy, dx, dy});
        }
    }
    sort(diagonals.begin(), diagonals.end());
    long long count = 0;
    int smallest = INT_MAX;
    for (size_t i = 0; i < diagonals.size(); i++) {
        const auto &one = diagonals[i];
        for (size_t j = i + 1; j < diagonals.size(); j++) {
            const auto &other = diagonals[j];
            if (!equal(one.begin(), one.begin() + 3, other.begin())) break;
            count++;
            smallest = min(smallest, abs(one[3] * other[4] - one[4] * other[3]) / 2);
        }
    }
    cout << count << ' ' << (count ? smallest : 0) << '\n';
}
