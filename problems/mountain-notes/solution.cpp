#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1), size(n + 1, 1);
    vector<long long> higher(n + 1);
    iota(parent.begin(), parent.end(), 0);
    auto climb = [&](int hut) {
        long long sum = 0;
        while (parent[hut] != hut) {
            sum += higher[hut];
            hut = parent[hut];
        }
        return make_pair(hut, sum);
    };

    while (q--) {
        char kind;
        int a, b;
        cin >> kind >> a >> b;
        auto [first, one] = climb(a);
        auto [second, other] = climb(b);
        if (kind == '?') {
            if (first == second) cout << other - one << '\n';
            else cout << "unknown\n";
            continue;
        }

        long long d;
        cin >> d;
        if (first == second) {
            if (other - one != d) cout << "wrong\n";
            continue;
        }
        long long gap = d + one - other;
        if (size[first] < size[second]) {
            swap(first, second);
            gap = -gap;
        }
        parent[second] = first;
        higher[second] = gap;
        size[first] += size[second];
    }
}
