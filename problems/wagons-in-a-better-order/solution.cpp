#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    string train;
    cin >> n >> k >> train;

    vector<int> tree(n + 1);
    for (int i = 1; i <= n; i++) tree[i] = i & -i;
    auto waiting = [&](int place) {
        int count = 0;
        for (int i = place; i > 0; i -= i & -i) count += tree[i];
        return count;
    };

    vector<queue<int>> places(26);
    for (int i = 0; i < n; i++) places[train[i] - 'a'].push(i);

    string word;
    while ((int)word.size() < n)
        for (auto &list : places) {
            if (list.empty()) continue;
            int place = list.front(), cost = waiting(place);
            if (cost > k) continue;
            k -= cost;
            for (int i = place + 1; i <= n; i += i & -i) tree[i]--;
            list.pop();
            word += train[place];
            break;
        }
    cout << word << '\n';
}
