#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long never = 1e18;
    int n, d;
    cin >> n >> d;
    vector<long long> climbs(n + 1), before(n + 1, never), now(n + 1), lowest(n + 1);
    for (int i = 1; i <= n; i++) cin >> climbs[i];
    if (d > n) {
        cout << -1 << '\n';
        return 0;
    }

    before[0] = 0;
    while (d--) {
        now[0] = never;
        vector<int> stack;
        for (int i = 1; i <= n; i++) {
            lowest[i] = before[i - 1];
            while (!stack.empty() && climbs[stack.back()] <= climbs[i]) {
                lowest[i] = min(lowest[i], lowest[stack.back()]);
                stack.pop_back();
            }
            now[i] = min(never, lowest[i] + climbs[i]);
            if (!stack.empty()) now[i] = min(now[i], now[stack.back()]);
            stack.push_back(i);
        }
        swap(before, now);
    }
    cout << before[n] << '\n';
}
