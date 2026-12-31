#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, s, k;
    cin >> n >> s >> k;
    vector<vector<int>> friends(n + 1);
    for (int i = 1; i < n; i++) {
        int a, b;
        cin >> a >> b;
        friends[a].push_back(b);
        friends[b].push_back(a);
    }

    vector<int> day(n + 1, -1), order = {s};
    order.reserve(n);
    day[s] = 0;
    for (size_t i = 0; i < order.size(); i++)
        for (int other : friends[order[i]])
            if (day[other] < 0) {
                day[other] = day[order[i]] + 1;
                order.push_back(other);
            }

    string line;
    for (int person = 1; person <= n; person++)
        if (day[person] == k) line += (line.empty() ? "" : " ") + to_string(person);
    cout << (line.empty() ? "-" : line) << '\n';
}
