#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<long long, long long>> boats(n);
    for (auto &[distance, speed] : boats) cin >> distance >> speed;
    sort(boats.begin(), boats.end());

    pair<long long, long long> leader = {0, 1};
    int groups = 0, size = 0, largest = 0;
    for (const auto &boat : boats) {
        if (boat.first * leader.second > leader.first * boat.second) {
            leader = boat;
            groups++;
            size = 0;
        }
        size++;
        largest = max(largest, size);
    }
    cout << groups << ' ' << largest << '\n';
}
