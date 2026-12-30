#include <bits/stdc++.h>
using namespace std;

using Walk = pair<long long, int>;

Walk operator+(const Walk& one, const Walk& other) {
    return {one.first + other.first, one.second + other.second};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> joy(n + 1), above(n + 1), order = {1};
    for (int i = 1; i <= n; i++) cin >> joy[i];
    vector<vector<int>> joined(n + 1);
    for (int i = 1; i < n; i++) {
        int a, b;
        cin >> a >> b;
        joined[a].push_back(b);
        joined[b].push_back(a);
    }
    for (int i = 0; i < (int)order.size(); i++) {
        for (int next : joined[order[i]]) {
            if (next == above[order[i]]) continue;
            above[next] = order[i];
            order.push_back(next);
        }
    }
    vector<Walk> down(n + 1);
    Walk best = {LLONG_MIN, 0};
    for (int i = n - 1; i >= 0; i--) {
        int place = order[i];
        Walk one, two;
        for (int next : joined[place]) {
            if (next == above[place]) continue;
            Walk way = down[next];
            if (way > one) swap(way, one);
            if (way > two) two = way;
        }
        Walk own = {joy[place], -1};
        best = max(best, own + one + two);
        down[place] = own + one;
    }
    cout << best.first << ' ' << -best.second << '\n';
}
