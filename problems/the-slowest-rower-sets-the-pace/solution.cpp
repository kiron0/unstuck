#include <algorithm>
#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    size_t k;
    cin >> n >> k;
    vector<pair<long long, long long>> rowers(n);
    for (auto& [pace, power] : rowers) cin >> power >> pace;
    sort(rowers.rbegin(), rowers.rend());

    priority_queue<long long, vector<long long>, greater<>> crew;
    long long strength = 0, best = 0;
    for (auto [pace, power] : rowers) {
        crew.push(power);
        strength += power;
        if (crew.size() > k) {
            strength -= crew.top();
            crew.pop();
        }
        if (crew.size() == k) best = max(best, strength * pace);
    }
    cout << best << "\n";
}
