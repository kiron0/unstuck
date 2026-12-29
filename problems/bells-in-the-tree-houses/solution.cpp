#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<vector<int>> near(n + 1);
    for (int i = 1; i < n; i++) {
        int one, other;
        cin >> one >> other;
        near[one].push_back(other);
        near[other].push_back(one);
    }

    vector<int> front(n + 1), order{1};
    for (int i = 0; i < n; i++) {
        int house = order[i];
        for (int next : near[house]) {
            if (next == front[house]) continue;
            front[next] = house;
            order.push_back(next);
        }
    }

    vector<int> with(n + 1, 1), silent(n + 1), base(n + 1), extra(n + 1, n);
    int bells = 0;
    for (int i = n - 1; i >= 0; i--) {
        int house = order[i], top = front[house];
        int heard = base[house] + extra[house];
        int cheap = min(with[house], heard);
        with[top] += min(cheap, silent[house]);
        silent[top] = min(n, silent[top] + heard);
        base[top] += cheap;
        extra[top] = min(extra[top], with[house] - cheap);
        bells = cheap;
    }
    cout << bells << '\n';
}
