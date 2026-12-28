#include <bits/stdc++.h>
using namespace std;

int n, k, c, best = INT_MAX;
vector<int> heavy;
vector<pair<int, int>> vans;

void place(int i) {
    if (i == n) {
        best = max_element(vans.begin(), vans.end())->first;
        return;
    }
    set<pair<int, int>> tried;
    for (auto &van : vans) {
        if (van.second == c || van.first + heavy[i] >= best || !tried.insert(van).second) continue;
        van.first += heavy[i];
        van.second++;
        place(i + 1);
        van.first -= heavy[i];
        van.second--;
    }
}

int main() {
    cin >> n >> k >> c;
    heavy.resize(n);
    for (int &box : heavy) cin >> box;
    sort(heavy.rbegin(), heavy.rend());
    vans.resize(k);

    place(0);
    cout << best << '\n';
}
