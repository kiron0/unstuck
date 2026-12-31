#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

struct Best {
    int length = 0;
    long long count = 0;
};

Best join(const Best &one, const Best &other) {
    if (one.length != other.length) return one.length > other.length ? one : other;
    return {one.length, (one.count + other.count) % MOD};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> peaks(n);
    for (int &peak : peaks) cin >> peak;
    vector<int> heights = peaks;
    sort(heights.begin(), heights.end());
    heights.erase(unique(heights.begin(), heights.end()), heights.end());
    int most = int(heights.size());
    vector<Best> tree(most + 1);
    Best all;
    for (int peak : peaks) {
        int rank = int(lower_bound(heights.begin(), heights.end(), peak) - heights.begin());
        Best best;
        for (int i = rank; i > 0; i -= i & -i) best = join(best, tree[i]);
        if (best.length == 0) best.count = 1;
        best.length++;
        for (int i = rank + 1; i <= most; i += i & -i) tree[i] = join(tree[i], best);
        all = join(all, best);
    }
    cout << all.length << ' ' << all.count << '\n';
}
