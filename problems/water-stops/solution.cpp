#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int l, n;
    cin >> l >> n;
    vector<int> places(n + 2), order(n + 2), previous(n + 2), next(n + 2);
    for (int i = 0; i < n; i++) cin >> places[i];
    places[n] = 0;
    places[n + 1] = l;
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int one, int other) { return places[one] < places[other]; });

    int longest = 0, count = 0;
    auto look = [&](int from, int to) {
        int stretch = places[to] - places[from];
        if (stretch > longest) longest = stretch, count = 0;
        if (stretch == longest) count++;
    };
    for (int i = 0; i <= n; i++) {
        next[order[i]] = order[i + 1];
        previous[order[i + 1]] = order[i];
        look(order[i], order[i + 1]);
    }

    vector<pair<int, int>> answers(n);
    for (int stop = n - 1; stop >= 0; stop--) {
        answers[stop] = {longest, count};
        int before = previous[stop], after = next[stop];
        next[before] = after;
        previous[after] = before;
        look(before, after);
    }

    for (auto [stretch, times] : answers) cout << stretch << ' ' << times << '\n';
}
