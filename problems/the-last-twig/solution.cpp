#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<vector<int>> pieces(n + 1);
    for (int i = 1; i < n; i++) {
        int one, other;
        cin >> one >> other;
        pieces[one].push_back(other);
        pieces[other].push_back(one);
    }

    vector<int> below(n + 1), order = {1}, value(n + 1), goal(n + 1, -1);
    for (size_t i = 0; i < order.size(); i++) {
        for (int next : pieces[order[i]]) {
            if (next == below[order[i]]) continue;
            below[next] = order[i];
            order.push_back(next);
        }
    }
    for (int i = n - 1; i > 0; i--) value[below[order[i]]] ^= value[order[i]] + 1;

    goal[1] = 0;
    int wins = 0;
    for (int i = 1; i < n; i++) {
        int point = order[i], from = below[point];
        if (goal[from] < 0) continue;
        int needed = goal[from] ^ value[from] ^ (value[point] + 1);
        if (needed == 0) wins++;
        goal[point] = needed - 1;
    }
    cout << wins << '\n';
}
