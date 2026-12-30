#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> violins(n);
    for (auto& [due, time] : violins) cin >> time >> due;
    sort(violins.begin(), violins.end());
    priority_queue<int> taken;
    long long total = 0;
    for (auto [due, time] : violins) {
        taken.push(time);
        total += time;
        if (total <= due) continue;
        total -= taken.top();
        taken.pop();
    }
    cout << taken.size() << ' ' << total << '\n';
}
