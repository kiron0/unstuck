#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k, ways = 0;
    cin >> n >> k;
    vector<long long> totals(n + 1);
    for (int i = 1; i <= n; i++) cin >> totals[i];
    vector<vector<int>> below(n + 1);
    for (int i = 2; i <= n; i++) {
        int hut;
        cin >> hut;
        below[hut].push_back(i);
    }
    unordered_map<long long, int> seen{{0, 1}};
    vector<int> stack{1};
    while (!stack.empty()) {
        int hut = stack.back();
        stack.pop_back();
        if (hut < 0) {
            seen[totals[-hut]]--;
            continue;
        }
        auto found = seen.find(totals[hut] - k);
        if (found != seen.end()) ways += found->second;
        seen[totals[hut]]++;
        stack.push_back(-hut);
        for (int next : below[hut]) {
            totals[next] += totals[hut];
            stack.push_back(next);
        }
    }
    cout << ways << '\n';
}
