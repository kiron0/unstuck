#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> near(n + 1);
    for (int i = 1; i < n; i++) {
        int a, b;
        cin >> a >> b;
        near[a].push_back(b);
        near[b].push_back(a);
    }
    vector<int> above(n + 1), size(n + 1, 1), depth(n + 1), top(n + 1), order{1};
    for (int i = 0; i < int(order.size()); i++) {
        int hut = order[i];
        for (int next : near[hut]) {
            if (next == above[hut]) continue;
            above[next] = hut;
            depth[next] = depth[hut] + 1;
            order.push_back(next);
        }
    }
    for (int i = n - 1; i > 0; i--) size[above[order[i]]] += size[order[i]];
    top[1] = 1;
    for (int hut : order) {
        int large = 0;
        for (int next : near[hut]) {
            if (next != above[hut] && (!large || size[next] > size[large])) large = next;
        }
        for (int next : near[hut]) {
            if (next != above[hut]) top[next] = next == large ? top[hut] : next;
        }
    }
    vector<int> groups(n + 1);
    while (m--) {
        int a, b;
        cin >> a >> b;
        groups[a]++;
        groups[b]++;
        while (top[a] != top[b]) {
            if (depth[top[a]] < depth[top[b]]) swap(a, b);
            a = above[top[a]];
        }
        int turn = depth[a] < depth[b] ? a : b;
        groups[turn]--;
        groups[above[turn]]--;
    }
    for (int i = n - 1; i > 0; i--) groups[above[order[i]]] += groups[order[i]];
    for (int i = 1; i <= n; i++) cout << groups[i] << (i < n ? ' ' : '\n');
}
