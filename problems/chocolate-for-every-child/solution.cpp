#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> best(m, -1);
    best[0] = 0;
    while (n--) {
        long long box;
        cin >> box;
        vector<long long> next = best;
        for (long long sum : best)
            if (sum >= 0) next[(sum + box) % m] = max(next[(sum + box) % m], sum + box);
        best = next;
    }
    cout << best[0] << '\n';
}
