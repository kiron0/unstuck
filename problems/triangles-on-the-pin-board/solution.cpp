#include <bits/stdc++.h>
using namespace std;

long long pairsBelow(double limit, const vector<double> &angles) {
    long long total = 0;
    size_t ahead = 0;
    for (size_t i = 0; i < angles.size() / 2; i++) {
        while (angles[ahead] - angles[i] < limit) ahead++;
        total += (long long)(ahead - i);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;
    vector<pair<int, int>> pins(n);
    for (auto &[x, y] : pins) cin >> x >> y;

    const double quarter = acos(-1.0) / 2, tiny = 1e-9;
    long long right = 0, obtuse = 0, flat = 0;
    for (auto [x, y] : pins) {
        vector<double> angles;
        for (auto [a, b] : pins)
            if (a != x || b != y) angles.push_back(atan2(b - y, a - x));
        sort(angles.begin(), angles.end());
        size_t once = angles.size();
        for (size_t i = 0; i < once; i++) angles.push_back(angles[i] + 4 * quarter);

        long long acutePairs = pairsBelow(quarter - tiny, angles);
        long long rightPairs = pairsBelow(quarter + tiny, angles);
        long long obtusePairs = pairsBelow(2 * quarter - tiny, angles);
        long long flatPairs = pairsBelow(2 * quarter + tiny, angles);
        right += rightPairs - acutePairs;
        obtuse += obtusePairs - rightPairs;
        flat += flatPairs - obtusePairs;
    }
    long long all = n * (n - 1) * (n - 2) / 6;
    cout << all - right - obtuse - flat / 2 << ' ' << right << ' ' << obtuse << '\n';
}
