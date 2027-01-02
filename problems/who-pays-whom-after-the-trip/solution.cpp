#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<long long> balance(n);
    while (m--) {
        int a, b, coins;
        cin >> a >> b >> coins;
        balance[a - 1] += coins;
        balance[b - 1] -= coins;
    }
    balance.erase(remove(balance.begin(), balance.end(), 0), balance.end());
    int open = balance.size();
    vector<long long> sum(1 << open);
    vector<int> groups(1 << open);
    for (int team = 1; team < 1 << open; team++) {
        for (int i = 0; i < open; i++) {
            if (!(team >> i & 1)) continue;
            int rest = team ^ (1 << i);
            sum[team] = sum[rest] + balance[i];
            groups[team] = max(groups[team], groups[rest]);
        }
        if (sum[team] == 0) groups[team]++;
    }
    cout << open - groups.back() << "\n";
}
