#include <bits/stdc++.h>
using namespace std;

using Pole = pair<long long, long long>;

long long area(const Pole &a, const Pole &b, const Pole &c) {
    return (b.first - a.first) * (c.second - a.second) - (b.second - a.second) * (c.first - a.first);
}

long long apart(const Pole &a, const Pole &b) {
    return (a.first - b.first) * (a.first - b.first) + (a.second - b.second) * (a.second - b.second);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Pole> poles(n), hull;
    for (auto &[x, y] : poles) cin >> x >> y;
    sort(poles.begin(), poles.end());
    for (int round = 0; round < 2; round++) {
        size_t first = hull.size();
        for (const Pole &pole : poles) {
            while (hull.size() > first + 1 && area(hull[hull.size() - 2], hull.back(), pole) <= 0) hull.pop_back();
            hull.push_back(pole);
        }
        hull.pop_back();
        reverse(poles.begin(), poles.end());
    }
    size_t corners = hull.size(), far = 1;
    long long best = 0;
    for (size_t i = 0; i < corners; i++) {
        const Pole &one = hull[i], &other = hull[(i + 1) % corners];
        while (area(one, other, hull[(far + 1) % corners]) > area(one, other, hull[far])) far = (far + 1) % corners;
        best = max({best, apart(one, hull[far]), apart(other, hull[far])});
    }
    cout << best << '\n';
}
