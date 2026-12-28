#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    vector<int> next(n + 1), size(n + 1, 1), place(n + 1, 1), open(n + 1, 2);
    for (int point = 2; point <= n; point++) cin >> next[point];
    for (int point = n; point > 1; point--) size[next[point]] += size[point];
    for (int point = 2; point <= n; point++) {
        place[point] = open[next[point]];
        open[next[point]] += size[point];
        open[point] = place[point] + 1;
    }

    vector<long long> tree(n + 1);
    auto total = [&](int end) {
        long long sum = 0;
        for (int i = end; i > 0; i -= i & -i) sum += tree[i];
        return sum;
    };

    while (q--) {
        char kind;
        int point;
        cin >> kind >> point;
        if (kind == '+') {
            int litres;
            cin >> litres;
            for (int i = place[point]; i <= n; i += i & -i) tree[i] += litres;
        } else {
            cout << total(place[point] + size[point] - 1) - total(place[point] - 1) << '\n';
        }
    }
}
