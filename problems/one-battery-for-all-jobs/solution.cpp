#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<long long, long long>> jobs(n);
    for (auto& [use, need] : jobs) cin >> use >> need;
    sort(jobs.begin(), jobs.end(), [](const auto& a, const auto& b) {
        return a.second - a.first < b.second - b.first;
    });

    long long amount = 0;
    for (auto [use, need] : jobs) amount = max(amount + use, need);
    cout << amount << "\n";
}
