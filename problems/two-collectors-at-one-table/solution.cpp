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
    vector<int> mine(n), theirs(n);
    for (int& value : mine) cin >> value;
    for (int& value : theirs) cin >> value;
    vector<pair<int, int>> order(n);
    for (int i = 0; i < n; i++) order[i] = {-mine[i] - theirs[i], i};
    sort(order.begin(), order.end());
    long long lead = 0;
    for (int turn = 0; turn < n; turn++) {
        int thing = order[turn].second;
        lead += turn % 2 == 0 ? mine[thing] : -theirs[thing];
    }
    cout << lead << "\n";
}
