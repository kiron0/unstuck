#include <bits/stdc++.h>
using namespace std;

using Point = pair<long long, long long>;

long long turn(const Point &a, const Point &b, const Point &c) {
    return (b.first - a.first) * (c.second - a.second) - (b.second - a.second) * (c.first - a.first);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    size_t n;
    int q;
    cin >> n >> q;
    vector<Point> corners(n);
    for (Point &corner : corners) cin >> corner.first >> corner.second;
    while (q--) {
        Point skater;
        cin >> skater.first >> skater.second;
        long long first = turn(corners[0], corners[1], skater);
        long long last = turn(corners[0], corners[n - 1], skater);
        if (first < 0 || last > 0) {
            cout << "land\n";
            continue;
        }
        size_t low = 1, high = n - 1;
        while (high - low > 1) {
            size_t middle = (low + high) / 2;
            (turn(corners[0], corners[middle], skater) >= 0 ? low : high) = middle;
        }
        long long side = turn(corners[low], corners[low + 1], skater);
        if (side < 0) cout << "land\n";
        else if (side == 0 || first == 0 || last == 0) cout << "shore\n";
        else cout << "ice\n";
    }
}
