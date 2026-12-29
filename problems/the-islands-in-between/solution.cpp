#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> ferries;
vector<int> entered, high;
vector<bool> needed;
int clock_now = 0;

void walk(int island, int before) {
    entered[island] = high[island] = ++clock_now;
    int branches = 0;
    for (int next : ferries[island]) {
        if (entered[next]) {
            high[island] = min(high[island], entered[next]);
            continue;
        }
        walk(next, island);
        branches++;
        high[island] = min(high[island], high[next]);
        if (before && high[next] >= entered[island]) needed[island] = true;
    }
    if (!before && branches > 1) needed[island] = true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    ferries.resize(n + 1);
    entered.resize(n + 1);
    high.resize(n + 1);
    needed.resize(n + 1);
    while (m--) {
        int one, other;
        cin >> one >> other;
        ferries[one].push_back(other);
        ferries[other].push_back(one);
    }
    walk(1, 0);

    cout << count(needed.begin(), needed.end(), true) << '\n';
    for (int island = 1; island <= n; island++) {
        if (needed[island]) cout << island << ' ';
    }
    cout << '\n';
}
