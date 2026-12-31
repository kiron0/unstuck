#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<long long, 3>> orders(n);
    for (int i = 0; i < n; i++) {
        cin >> orders[i][0] >> orders[i][1];
        orders[i][2] = i + 1;
    }
    sort(orders.begin(), orders.end());

    set<pair<long long, long long>> waiting;
    long long clock = 0;
    int next = 0;
    for (int done = 0; done < n; done++) {
        if (waiting.empty()) clock = max(clock, orders[next][0]);
        while (next < n && orders[next][0] <= clock) {
            waiting.insert({orders[next][1], orders[next][2]});
            next++;
        }
        auto [minutes, cake] = *waiting.begin();
        waiting.erase(waiting.begin());
        clock += minutes;
        cout << cake << (done + 1 < n ? ' ' : '\n');
    }
}
