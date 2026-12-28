#include <bits/stdc++.h>
using namespace std;

using Boat = pair<long long, long long>;

vector<Boat> boats;

long long nearest(int from, int to) {
    if (to - from < 2) return LLONG_MAX;
    int middle = (from + to) / 2;
    long long border = boats[middle].first;
    long long best = min(nearest(from, middle), nearest(middle, to));

    vector<Boat> strip;
    for (int i = from; i < to; i++) {
        long long side = boats[i].first - border;
        if (side * side < best) strip.push_back({boats[i].second, boats[i].first});
    }
    sort(strip.begin(), strip.end());
    for (size_t i = 0; i < strip.size(); i++) {
        for (size_t j = i + 1; j < strip.size(); j++) {
            long long gap = strip[j].first - strip[i].first;
            long long side = strip[j].second - strip[i].second;
            if (gap * gap >= best) break;
            best = min(best, gap * gap + side * side);
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    boats.resize(n);
    for (auto& [x, y] : boats) cin >> x >> y;
    sort(boats.begin(), boats.end());

    cout << nearest(0, n) << '\n';
}
