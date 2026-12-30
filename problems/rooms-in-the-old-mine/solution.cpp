#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<long long>> most(n + 1);
    for (int i = 1; i <= n; i++) {
        long long gold;
        cin >> gold;
        most[i] = {0, gold};
    }
    vector<int> front(n + 1);
    for (int i = 2; i <= n; i++) cin >> front[i];
    for (int room = n; room > 1; room--) {
        const vector<long long> &branch = most[room];
        const vector<long long> &list = most[front[room]];
        vector<long long> joined(list.size() + branch.size() - 1);
        for (size_t i = 1; i < list.size(); i++) {
            for (size_t j = 0; j < branch.size(); j++) joined[i + j] = max(joined[i + j], list[i] + branch[j]);
        }
        most[front[room]] = joined;
        most[room].clear();
    }
    for (int k = 1; k <= n; k++) cout << most[1][k] << (k < n ? ' ' : '\n');
}
