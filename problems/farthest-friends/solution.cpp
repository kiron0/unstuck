#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<vector<pair<int, int>>> paths(n + 1);
    for (int i = 1; i < n; i++) {
        int a, b, c;
        cin >> a >> b >> c;
        paths[a].push_back({b, c});
        paths[b].push_back({a, c});
    }

    vector<int> above(n + 1), length(n + 1), order = {1};
    for (int i = 0; i < n; i++) {
        int place = order[i];
        for (auto [next, c] : paths[place]) {
            if (next == above[place]) continue;
            above[next] = place;
            length[next] = c;
            order.push_back(next);
        }
    }

    vector<long long> deepest(n + 1), many(n + 1, 1);
    long long longest = 0, pairs = 0;
    for (int i = n - 1; i > 0; i--) {
        int place = order[i], up = above[place];
        long long far = deepest[place] + length[place];
        if (deepest[up] + far > longest) {
            longest = deepest[up] + far;
            pairs = 0;
        }
        if (deepest[up] + far == longest) pairs += many[up] * many[place];
        if (far > deepest[up]) {
            deepest[up] = far;
            many[up] = many[place];
        } else if (far == deepest[up]) {
            many[up] += many[place];
        }
    }

    cout << longest << ' ' << pairs << '\n';
}
