#include <bits/stdc++.h>
using namespace std;

struct Fenwick {
    vector<long long> tree;

    Fenwick(int size) : tree(size + 1) {}

    void add(int i, long long value) {
        for (; i < (int)tree.size(); i += i & -i) tree[i] += value;
    }

    long long sum(int i) const {
        long long total = 0;
        for (; i > 0; i -= i & -i) total += tree[i];
        return total;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> speeds(n);
    for (int &speed : speeds) cin >> speed;

    vector<int> sorted = speeds;
    sort(sorted.begin(), sorted.end());

    Fenwick singles(n), pairs(n);
    long long trios = 0;
    for (int speed : speeds) {
        int below = lower_bound(sorted.begin(), sorted.end(), speed) - sorted.begin();
        trios += pairs.sum(below);
        pairs.add(below + 1, singles.sum(below));
        singles.add(below + 1, 1);
    }

    cout << trios << '\n';
}
