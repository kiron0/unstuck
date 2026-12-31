#include <bits/stdc++.h>
using namespace std;

string beads;
int k;

int longest(size_t from, size_t to) {
    array<int, 26> counts{};
    for (size_t i = from; i < to; i++) counts[beads[i] - 'a']++;

    auto rare = [&](size_t i) { return counts[beads[i] - 'a'] < k; };
    int best = 0;
    size_t start = from;
    bool whole = true;
    for (size_t i = from; i <= to; i++) {
        if (i < to && !rare(i)) continue;
        if (i == to && whole) return (int)(to - from);
        whole = false;
        if (i > start) best = max(best, longest(start, i));
        start = i + 1;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    size_t n;
    cin >> n >> k >> beads;
    cout << longest(0, n) << '\n';
}
