#include <bits/stdc++.h>
using namespace std;

long long lo, hi;
vector<long long> levels;

long long pairs(int from, int to) {
    if (to - from < 2) return 0;
    int middle = (from + to) / 2;
    long long result = pairs(from, middle) + pairs(middle, to);
    int first = from, last = from;
    for (int i = middle; i < to; i++) {
        while (first < middle && levels[first] < levels[i] - hi) first++;
        while (last < middle && levels[last] <= levels[i] - lo) last++;
        result += last - first;
    }
    inplace_merge(levels.begin() + from, levels.begin() + middle, levels.begin() + to);
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n >> lo >> hi;
    levels.resize(n + 1);
    for (int i = 1; i <= n; i++) {
        cin >> levels[i];
        levels[i] += levels[i - 1];
    }
    cout << pairs(0, n + 1) << '\n';
}
