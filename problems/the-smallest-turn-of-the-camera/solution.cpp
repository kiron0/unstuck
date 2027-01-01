#include <bits/stdc++.h>
using namespace std;

using Arrow = complex<long long>;

long long cross(Arrow a, Arrow b) { return a.real() * b.imag() - a.imag() * b.real(); }
long long dot(Arrow a, Arrow b) { return a.real() * b.real() + a.imag() * b.imag(); }
bool lower_half(Arrow a) { return a.imag() < 0 || (a.imag() == 0 && a.real() < 0); }

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<Arrow, int>> towers(n);
    for (int i = 0; i < n; i++) {
        long long x, y;
        cin >> x >> y;
        towers[i] = {Arrow(x, y), i + 1};
    }
    sort(towers.begin(), towers.end(), [](const auto &a, const auto &b) {
        bool first = lower_half(a.first), second = lower_half(b.first);
        return first != second ? second : cross(a.first, b.first) > 0;
    });

    vector<tuple<Arrow, int, int>> turns;
    for (int i = 0; i < n; i++) {
        auto [a, one] = towers[i];
        auto [b, other] = towers[(i + 1) % n];
        turns.push_back({Arrow(dot(a, b), llabs(cross(a, b))), min(one, other), max(one, other)});
    }
    auto best = *min_element(turns.begin(), turns.end(), [](const auto &a, const auto &b) {
        long long side = cross(get<0>(a), get<0>(b));
        if (side != 0) return side > 0;
        return make_pair(get<1>(a), get<2>(a)) < make_pair(get<1>(b), get<2>(b));
    });
    cout << get<1>(best) << ' ' << get<2>(best) << '\n';
}
