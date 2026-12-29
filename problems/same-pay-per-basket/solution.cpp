#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<pair<long long, long long>> people(n);
    for (auto& [baskets, wish] : people) cin >> baskets >> wish;
    sort(people.begin(), people.end(), [](auto& one, auto& other) {
        return one.second * other.first < other.second * one.first;
    });

    priority_queue<long long> team;
    long long total = 0, best = LLONG_MAX;
    for (auto [baskets, wish] : people) {
        team.push(baskets);
        total += baskets;
        if ((int)team.size() > k) {
            total -= team.top();
            team.pop();
        }
        if ((int)team.size() == k) best = min(best, (total * wish + baskets - 1) / baskets);
    }
    cout << best << '\n';
}
