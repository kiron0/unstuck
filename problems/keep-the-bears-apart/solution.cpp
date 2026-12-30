#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<int>> paths(n + 1);
    for (int i = 1; i < n; i++) {
        int a, b;
        cin >> a >> b;
        paths[a].push_back(b);
        paths[b].push_back(a);
    }

    vector<int> number(n + 1, -1), before;
    vector<pair<int, int>> waiting{{1, -1}};
    while (!waiting.empty()) {
        auto [place, above] = waiting.back();
        waiting.pop_back();
        int here = number[place] = int(before.size());
        before.push_back(above);
        for (int next : paths[place]) {
            if (number[next] < 0) waiting.push_back({next, here});
        }
    }

    vector<vector<int>> table{before};
    for (int width = 1; 2 * width <= n; width *= 2) {
        const vector<int> &last = table.back();
        vector<int> wider(last);
        for (int i = 0; i + width < n; i++) wider[i] = min(last[i], last[i + width]);
        table.push_back(wider);
    }
    auto meet = [&](int a, int b) {
        int level = 31 - __builtin_clz(unsigned(b - a));
        return min(table[level][a + 1], table[level][b + 1 - (1 << level)]);
    };

    vector<int> open(n);
    vector<bool> bear(n);
    int q;
    cin >> q;
    while (q--) {
        int k;
        cin >> k;
        vector<int> places(k);
        for (int &place : places) {
            cin >> place;
            place = number[place];
            bear[place] = true;
        }
        const vector<int> bears = places;
        int nets = 0;
        for (int place : bears) {
            if (place && bear[before[place]]) nets = -1;
        }
        if (nets == 0) {
            sort(places.begin(), places.end());
            for (int i = 1; i < k; i++) places.push_back(meet(places[i - 1], places[i]));
            sort(places.begin(), places.end());
            places.erase(unique(places.begin(), places.end()), places.end());
            for (size_t i = places.size(); i-- > 0;) {
                int place = places[i];
                if (bear[place]) nets += open[place];
                else if (open[place] > 1) nets++;
                bool passes = bear[place] || open[place] == 1;
                if (i && passes) open[meet(places[i - 1], place)]++;
                open[place] = 0;
            }
        }
        for (int place : bears) bear[place] = false;
        cout << nets << '\n';
    }
}
