#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<vector<int>> children(n + 1);
    for (int i = 1; i <= n; i++) {
        int parent;
        cin >> parent;
        children[parent].push_back(i);
    }

    vector<int> order{0}, level(n + 1, -1), place(n + 1), first(n + 1), last(n + 1), parent(n + 1);
    for (size_t i = 0; i < order.size(); i++) {
        int person = order[i];
        place[person] = static_cast<int>(i);
        for (int child : children[person]) {
            level[child] = level[person] + 1;
            parent[child] = person;
            order.push_back(child);
        }
    }
    vector<array<int, 18>> jump(n + 1);
    for (int person : order) {
        jump[person][0] = parent[person];
        for (size_t k = 1; k < 18; k++) jump[person][k] = jump[jump[person][k - 1]][k - 1];
    }

    vector<vector<pair<int, int>>> asked(n + 1);
    vector<int> answer(q);
    for (int i = 0; i < q; i++) {
        int person, up;
        cin >> person >> up;
        if (level[person] < up) continue;
        int ancestor = person;
        for (size_t k = 0; k < 18; k++) {
            if (up >> k & 1) ancestor = jump[ancestor][k];
        }
        asked[ancestor].push_back({i, level[person]});
    }

    vector<int> seen(n + 1), stack{0};
    vector<size_t> at(n + 1);
    while (!stack.empty()) {
        int person = stack.back();
        if (at[person] == 0) {
            if (person > 0) seen[level[person]]++;
            for (auto [i, deep] : asked[person]) answer[i] -= seen[deep];
        }
        if (at[person] < children[person].size()) {
            stack.push_back(children[person][at[person]++]);
            continue;
        }
        for (auto [i, deep] : asked[person]) answer[i] += seen[deep] - 1;
        if (at[person] == 0) at[person] = 1;
        stack.pop_back();
    }
    for (int i = 0; i < q; i++) cout << answer[i] << (i + 1 < q ? ' ' : '\n');
}
