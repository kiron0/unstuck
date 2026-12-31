#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> roads(m);
    for (auto &[a, b, price] : roads) {
        cin >> a >> b >> price;
        a--, b--;
    }
    int capital = 0;
    long long total = 0;
    while (true) {
        vector<int> cheapest(n, INT_MAX), from(n), names(n, -1), seen(n, -1);
        for (const auto &[a, b, price] : roads) {
            if (price < cheapest[b]) {
                cheapest[b] = price;
                from[b] = a;
            }
        }
        cheapest[capital] = 0;
        if (*max_element(cheapest.begin(), cheapest.end()) == INT_MAX) {
            cout << -1 << '\n';
            return 0;
        }
        total = accumulate(cheapest.begin(), cheapest.end(), total);
        int count = 0;
        for (int start = 0; start < n; start++) {
            int town = start;
            while (town != capital && names[town] < 0 && seen[town] != start) {
                seen[town] = start;
                town = from[town];
            }
            if (town == capital || names[town] >= 0) continue;
            for (; names[town] < 0; town = from[town]) names[town] = count;
            count++;
        }
        if (!count) break;
        for (int &name : names) {
            if (name < 0) name = count++;
        }
        vector<array<int, 3>> rest;
        for (const auto &[a, b, price] : roads) {
            if (names[a] != names[b]) rest.push_back({names[a], names[b], price - cheapest[b]});
        }
        roads = rest;
        n = count;
        capital = names[capital];
    }
    cout << total << '\n';
}
