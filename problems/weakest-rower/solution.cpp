#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> rowers(n + 1), sum(n + 1);
    for (int i = 0; i < n; i++) {
        cin >> rowers[i];
        sum[i + 1] = sum[i] + rowers[i];
    }

    vector<int> open;
    long long best = 0;
    for (int next = 0; next <= n; next++) {
        while (!open.empty() && rowers[open.back()] >= rowers[next]) {
            long long weakest = rowers[open.back()];
            open.pop_back();
            int left = open.empty() ? 0 : open.back() + 1;
            best = max(best, weakest * (sum[next] - sum[left]));
        }
        open.push_back(next);
    }

    cout << best << '\n';
}
