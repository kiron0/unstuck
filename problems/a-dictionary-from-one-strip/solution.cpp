#include <bits/stdc++.h>
using namespace std;

int main() {
    string strip;
    long long left;
    cin >> strip >> left;
    int n = int(strip.size());
    vector<int> sorted(n), ranks(strip.begin(), strip.end()), next(n);
    iota(sorted.begin(), sorted.end(), 0);
    for (int half = 1;; half *= 2) {
        auto key = [&](int rest) { return pair(ranks[rest], rest + half < n ? ranks[rest + half] : 0); };
        sort(sorted.begin(), sorted.end(), [&](int a, int b) { return key(a) < key(b); });
        int kinds = 1;
        for (int i = 0; i < n; i++) {
            if (i && key(sorted[i - 1]) != key(sorted[i])) kinds++;
            next[sorted[i]] = kinds;
        }
        swap(ranks, next);
        if (kinds == n) break;
    }

    vector<int> shared(n);
    for (int rest = 0, same = 0; rest < n; rest++) {
        int i = ranks[rest] - 1;
        if (i == 0) {
            same = 0;
            continue;
        }
        int other = sorted[i - 1];
        while (max(rest, other) + same < n && strip[rest + same] == strip[other + same]) same++;
        shared[i] = same;
        if (same) same--;
    }

    for (int i = 0; i < n; i++) {
        int fresh = n - sorted[i] - shared[i];
        if (left <= fresh) {
            cout << strip.substr(sorted[i], size_t(shared[i] + left)) << '\n';
            return 0;
        }
        left -= fresh;
    }
    cout << "-\n";
}
