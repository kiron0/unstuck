#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<vector<int>> coming(n + 1);
    vector<int> open(n + 1);
    while (m--) {
        int a, b;
        cin >> a >> b;
        coming[b].push_back(a);
        open[a]++;
    }

    string result(n + 1, 'D');
    queue<int> islands;
    auto decide = [&](int island, char letter) {
        result[island] = letter;
        islands.push(island);
    };

    for (int island = 1; island <= n; island++) {
        if (open[island] == 0) decide(island, 'L');
    }
    while (!islands.empty()) {
        int island = islands.front();
        islands.pop();
        for (int from : coming[island]) {
            if (result[from] != 'D') continue;
            if (result[island] == 'L') decide(from, 'W');
            else if (--open[from] == 0) decide(from, 'L');
        }
    }

    cout << result.substr(1) << '\n';
}
